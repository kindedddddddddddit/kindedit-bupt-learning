#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把 workbench 线性代数题库并入本站。

输入：
  tools/workbench_source/exercises_all.json   题库原文（353 道，Markdown + LaTeX）
  tools/workbench_source/match_result.json    与本站已有 150 题的配对结果
输出：
  data/supp-ch<N>.js   待补入的题目（按章拆分）
  data/la-meta.js      已有题目的元数据覆盖层（L 编号 / 前置知识 / 页码 / 同题另见）

内容约定：
  - 题干、答案、解析统一转成 HTML，公式保留 $...$ / $$...$$，由前端 KaTeX 渲染
  - 站点已有内容用的是手写 <span class="mat"> 标记，不含 $，因此不会互相干扰
  - 解析末尾重复的「答案…」段会剥离，答案单独走 answer 字段

用法：
  python tools/import_workbench.py            # 生成到 data/
  python tools/import_workbench.py --dry-run  # 只打印统计，不写文件
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tools" / "workbench_source" / "exercises_all.json"
MAP = ROOT / "tools" / "workbench_source" / "match_result.json"
LEGEND = ROOT / "tools" / "workbench_source" / "l_legend.json"
DATA = ROOT / "data"

# L 编号总表是权威来源：源数据里的 main_l_name 字段有 7 处被截断
# （如 L45 被截成「二」、L31 被截成「齐」），一律以总表命名为准。
L_NAMES = json.loads(LEGEND.read_text(encoding="utf-8")) if LEGEND.exists() else {}

# 站点章标题（与 data/ch*.js 中 LA_CHAPTERS 保持一致）
CHAPTER_TITLES = {
    1: "行列式",
    2: "矩阵",
    3: "向量代数、平面与直线",
    4: "向量组的线性相关性",
    5: "线性方程组",
    6: "特征值与特征向量",
    7: "二次型",
    8: "空间曲面与曲线",
    9: "线性空间与线性变换",
}


# ---------------------------------------------------------------- Markdown → HTML

BLOCK_SPLIT = re.compile(r"\n\s*\n")
LIST_ITEM = re.compile(r"^\s{0,3}([-*])\s+(.*)$")
ORDER_ITEM = re.compile(r"^\s{0,3}(\d+)[.．]\s+(.*)$")


def escape_html(text):
    """转义 HTML 特殊字符。数学区内的 & < > 同样转义，浏览器解析后会还原成原文。"""
    return (text.replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;"))


def join_display_blocks(text):
    """把跨行的 $$...$$ 合并成一个整块，避免按空行切分时被拆散。"""
    out = []
    i = 0
    while True:
        start = text.find("$$", i)
        if start < 0:
            out.append(text[i:])
            break
        end = text.find("$$", start + 2)
        if end < 0:
            out.append(text[i:])
            break
        out.append(text[i:start])
        out.append("\x00" + text[start:end + 2].strip() + "\x00")
        i = end + 2
    return "".join(out)


def strip_serial(stem):
    """清理题干开头的编号噪声：题号（`12.` / `二、` / `附加四、`）、分值标记（`（8分）`），
    以及源数据里混进题面的考点标签（如 `次 L33非齐次方程组的通解五、`）。"""
    text = stem

    # 1) 整个首行都是考点标签（如 `次 L39相似矩阵与相似不变量 次 L48合同变换与惯性指数`）
    #    注意：标签名里可能含「、」（如「数量积、向量积」），只认「中文数字 + 、」这种题号
    first, _, rest = text.partition("\n")
    if (re.match(r"^\s*(?:主|次)\s*L\d+", first)
            and not re.search(r"[。．.？！?]", first)
            and not re.search(r"[一二三四五六七八九十]\s*、", first)):
        text = rest if rest.strip() else text

    # 2) 考点标签与题号粘连成一行（如 `次 L33非齐次方程组的通解五、`）
    text = re.sub(r"^\s*(?:主|次)\s*L\d+\s*.*?[一二三四五六七八九十]+\s*、\s*", "", text)

    # 3) 开头题号（可带「附加」前缀）
    text = re.sub(r"^\s*(?:附加)?\s*(?:\d+\s*[.．、]|[一二三四五六七八九十]+\s*、)\s*", "", text)

    # 4) 分值标记：开头、行首、小问括号之后
    score = r"[（(]\s*\d+\s*分\s*[)）]"
    text = re.sub(r"^\s*" + score + r"\s*", "", text)
    text = re.sub(r"(?:(?<=[，。；！？．.：:\n])|^)\s*(?:附加)?\s*[一二三四五六七八九十]+\s*、\s*"
                  + score + r"\s*", "", text, flags=re.M)
    text = re.sub(r"(?<=[)）])\s*" + score + r"\s*", "", text)
    text = re.sub(r"(?<=\n)\s*" + score + r"\s*", "", text)

    return text.strip()


def strip_trailing_answer(solution):
    """解析末尾常重复一遍答案，剥离并返回 (正文, 被剥离的答案)。"""
    text = solution.rstrip()
    m = re.search(r"\n+\s*答案\s*(\$[^$]+\$|\$\$.*?\$\$)\s*$", text, re.S)
    if m:
        return text[:m.start()].rstrip(), m.group(1).strip()
    m = re.search(r"\n+\s*答案\s*([^\n]{1,200})\s*$", text)
    if m:
        return text[:m.start()].rstrip(), m.group(1).strip()
    return text, None


def md_to_html(src):
    """把题库的 Markdown 子集转成站点 HTML：段落 / 无序列表 / 有序列表 / 块级公式。"""
    if not src:
        return ""

    text = join_display_blocks(src.replace("\r\n", "\n"))
    blocks = [b.strip() for b in BLOCK_SPLIT.split(text) if b.strip()]
    html = []

    for block in blocks:
        # 单独的块级公式
        if block.startswith("\x00") and block.endswith("\x00"):
            inner = block.strip("\x00").strip()
            html.append('<div class="formula">%s</div>' % escape_html(inner))
            continue

        lines = [ln for ln in block.split("\n") if ln.strip()]

        # 无序列表
        if all(LIST_ITEM.match(ln) for ln in lines):
            items = "".join("<li>%s</li>" % escape_html(LIST_ITEM.match(ln).group(2).strip())
                            for ln in lines)
            html.append('<ul class="md-list">%s</ul>' % items)
            continue

        # 有序列表（仅当整块都是列表，避免把题干里的题号误判）
        if len(lines) > 1 and all(ORDER_ITEM.match(ln) for ln in lines):
            items = "".join("<li>%s</li>" % escape_html(ORDER_ITEM.match(ln).group(2).strip())
                            for ln in lines)
            html.append('<ol class="md-list">%s</ol>' % items)
            continue

        # 普通段落：块内单换行视为软换行
        body = escape_html(block)
        # 块内残留的 $$...$$ 单独成行
        body = re.sub(r"(?<!\x00)(\x00)(.*?)(\x00)",
                      lambda m: "</p><div class=\"formula\">%s</div><p>" % m.group(2),
                      body)
        html.append("<p>%s</p>" % body.replace("\n", "<br>"))

    out = "".join(html)
    out = re.sub(r"<p></p>", "", out)
    out = re.sub(r"</p><p><div class=\"formula\">", '<div class="formula">', out)
    out = re.sub(r"</div><p></p><p>", "</div><p>", out)
    return out


# ---------------------------------------------------------------- 元数据

def chapter_no(pdf_chapter):
    m = re.search(r"第\s*([1-9])\s*章", pdf_chapter or "")
    return int(m.group(1)) if m else None


def norm_year(year):
    return (year or "").replace("-", "–")


def paper_label(paper):
    semester = ""
    if "第一学期" in paper:
        semester = "第一学期"
    elif "第二学期" in paper:
        semester = "第二学期"
    return semester


def build_source(item):
    """拼出与站点现有风格一致的出处：2025–2026 学年第一学期期末 A 卷一、2"""
    year = norm_year(item.get("year"))
    semester = paper_label(item.get("paper", ""))
    juan = ""
    m = re.search(r"[（(]\s*([AB])\s*[)）]", item.get("paper", "")) or \
        re.search(r"([AB])\s*卷", item.get("paper", ""))
    if m:
        juan = "%s 卷" % m.group(1)

    num = ""
    parts = (item.get("origin_ref") or "").split("·")
    if len(parts) >= 2:
        num = parts[1].strip()

    head = "%s 学年%s期末" % (year, semester) if year else ""
    tail = (juan + num).strip() if (juan or num) else ""
    return (head + (" " + tail if tail else "")).strip()


def lmain(item):
    code = item.get("main_l_code") or ""
    name = ""
    if not code:
        for part in re.split(r"(?=(?:主|次)\s*L\d+)", item.get("ex_tags") or ""):
            m = re.match(r"主\s*(L\d+)\s*(.+?)\s*$", part.strip())
            if m:
                code, name = m.group(1), m.group(2)
                break
    name = L_NAMES.get(code) or name or (item.get("main_l_name") or "")
    return {"code": code, "name": name} if code else None


def lsub(item):
    out = []
    for t in item.get("sub_l_tags") or []:
        code = t.get("code")
        if code:
            out.append({"code": code, "name": L_NAMES.get(code) or (t.get("name") or "")})
    return out


def meta_of(item):
    return {
        "lmain": lmain(item),
        "lsub": lsub(item),
        "prereq": item.get("prereq_sections") or [],
        "pages": {"ex": item.get("page_ex"), "sol": item.get("page_sol")},
        "synth": bool(item.get("is_synthesis")),
        "topic": item.get("topic_name") or "",
    }


# ---------------------------------------------------------------- 输出

def js_string(value):
    return json.dumps(value, ensure_ascii=False)


def write_examples(path, chapter_no_, items):
    lines = [
        "/* 补充例题：第 %d 章 %s（%d 道）" % (chapter_no_, CHAPTER_TITLES[chapter_no_], len(items)),
        "   由 tools/import_workbench.py 生成，请勿手工编辑；改源数据后重新运行脚本。 */",
        "window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([",
    ]
    for it in items:
        lines.append("  {")
        lines.append("    id: %s, no: %s, chapter: %s, kind: 'exam'," % (
            js_string(it["id"]), js_string(it["no"]), js_string(it["chapter"])))
        lines.append("    source: %s," % js_string(it["source"]))
        lines.append("    title: %s," % js_string(it["title"]))
        lines.append("    question: %s," % js_string(it["question"]))
        lines.append("    answer: %s," % js_string(it["answer"]))
        lines.append("    explain: %s," % js_string(it["explain"]))
        if it.get("lmain"):
            lines.append("    lmain: %s," % json.dumps(it["lmain"], ensure_ascii=False))
        if it.get("lsub"):
            lines.append("    lsub: %s," % json.dumps(it["lsub"], ensure_ascii=False))
        if it.get("prereq"):
            lines.append("    prereq: %s," % json.dumps(it["prereq"], ensure_ascii=False))
        if it.get("pages"):
            lines.append("    pages: %s," % json.dumps(it["pages"], ensure_ascii=False))
        if it.get("synth"):
            lines.append("    synth: true,")
        if it.get("topic"):
            lines.append("    topic: %s," % js_string(it["topic"]))
        lines.append("  },")
    lines.append("]);")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    dry = "--dry-run" in sys.argv

    exercises = json.loads(SRC.read_text(encoding="utf-8"))
    by_id = {e["id"]: e for e in exercises}
    mapping = json.loads(MAP.read_text(encoding="utf-8"))

    # 保留原始转录数据，在生成时补上证明要点并修正错位公式。
    corrections = json.loads((ROOT / "tools" / "proof_corrections.json").read_text(encoding="utf-8"))
    for wid, fields in corrections.items():
        by_id[wid].update(fields)

    accepted = mapping["accepted"]
    import_ids = mapping["import_ids"]

    wb_by_our = {a["our"]: a for a in accepted}

    # ---- 待补题目
    buckets = {n: [] for n in CHAPTER_TITLES}
    skipped = []
    for wid in import_ids:
        item = by_id[wid]
        ch = chapter_no(item.get("pdf_chapter"))
        if ch is None:
            skipped.append(wid)
            continue

        stem = strip_serial(item.get("stem_md") or "")
        solution_raw = item.get("solution_md") or ""
        solution, tail_answer = strip_trailing_answer(solution_raw)

        answer_md = (item.get("quick_answer_md") or "").strip()
        if not answer_md and tail_answer:
            answer_md = tail_answer
        if not answer_md and "答案" in solution:
            # 兜底：解析里若仍含「答案X」，取最后一段
            m = re.search(r"答案\s*([^\n]{1,200})$", solution.strip())
            if m:
                answer_md = m.group(1).strip()

        buckets[ch].append({
            "id": "w-%s" % wid.replace(".", "-"),
            "chapter": "ch%d" % ch,
            "source": build_source(item),
            "title": item.get("topic_name") or "补充题",
            "question": md_to_html(stem),
            "answer": md_to_html(answer_md),
            "explain": md_to_html(solution),
            **meta_of(item),
        })

    # 全局编号：接在已有 150 题之后，按章递增
    n = 151
    for ch in sorted(buckets):
        for it in buckets[ch]:
            it["no"] = "例 %d" % n
            n += 1

    # ---- 已有题目的元数据覆盖层
    overlay = {}
    for our_id, pair in wb_by_our.items():
        item = by_id[pair["wb"]]
        entry = meta_of(item)
        if pair["by"] == "内容":
            entry["alsoIn"] = build_source(item)
        overlay[our_id] = entry

    # ---- 统计
    total = sum(len(v) for v in buckets.values())
    print("=" * 56)
    print("待补入 %d 道（源 %d 道，已收录 %d 道）" % (total, len(exercises), len(accepted)))
    for ch in sorted(buckets):
        if buckets[ch]:
            print("  ch%d %-14s %3d 道" % (ch, CHAPTER_TITLES[ch], len(buckets[ch])))
    if skipped:
        print("  ! 章节无法识别而跳过：%s" % skipped)
    print("已有题目元数据 %d 条（其中同题另见 %d 条）"
          % (len(overlay), sum(1 for v in overlay.values() if v.get("alsoIn"))))

    empty_answer = sum(1 for v in buckets.values() for it in v if not it["answer"].strip())
    empty_explain = sum(1 for v in buckets.values() for it in v if not it["explain"].strip())
    print("空答案 %d 道 / 空解析 %d 道" % (empty_answer, empty_explain))
    print("L 编号覆盖 %d/%d，前置知识 %d/%d，综合题 %d"
          % (sum(1 for v in buckets.values() for it in v if it.get("lmain")), total,
             sum(1 for v in buckets.values() for it in v if it.get("prereq")), total,
             sum(1 for v in buckets.values() for it in v if it.get("synth"))))

    if dry:
        print("（dry-run，未写文件）")
        return

    for ch in sorted(buckets):
        if buckets[ch]:
            write_examples(DATA / ("supp-ch%d.js" % ch), ch, buckets[ch])
    write_lcodes()

    meta_lines = [
        "/* 已有例题的元数据覆盖层（L 编号 / 前置知识 / 原书页码 / 同题另见）",
        "   由 tools/import_workbench.py 生成；不改动原题目内容，运行时合并。 */",
        "window.LA_META = %s;" % json.dumps(overlay, ensure_ascii=False, indent=1),
    ]
    (DATA / "la-meta.js").write_text("\n".join(meta_lines) + "\n", encoding="utf-8")
    print("已写出 data/supp-ch*.js 与 data/la-meta.js")


def write_lcodes():
    """输出 L 编号总表（60 个），供「考点编号」索引页使用。"""
    legend = json.loads((ROOT / "tools" / "workbench_source" / "l_legend.json")
                        .read_text(encoding="utf-8"))
    codes = [{"code": c, "name": n} for c, n in
             sorted(legend.items(), key=lambda kv: int(kv[0][1:]))]
    body = json.dumps(codes, ensure_ascii=False, indent=1)
    (DATA / "l-codes.js").write_text(
        "/* L 编号总表（考点分级编码），来源 tools/workbench_source/l_legend.json */\n"
        "window.LA_LCODES = %s;\n" % body, encoding="utf-8")
    print("已写出 data/l-codes.js（%d 个编号）" % len(codes))


if __name__ == "__main__":
    main()
