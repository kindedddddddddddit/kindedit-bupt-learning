#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""按分类集原题号构建例题库。原始转录只读，勘误和合并关系单独维护。
运行 python tools/import_workbench.py，附加 --dry-run 只检查数据。
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tools" / "workbench_source" / "exercises_all.json"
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
    text = re.sub(r"^((?:题面|记号)[^\n]+\n)(?:附加)?(?:[一二三四五六七八九十]+、|\d+[.．])(?:（\d+分）)?", r"\1", stem)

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
    text = re.sub(r"\n答案[^\n]+\n(?=另解)", "\n\n", solution.rstrip())
    m = re.search(r"\n+\s*答案\s*(\$[^$]+\$|\$\$.*?\$\$)\s*$", text, re.S)
    if m:
        return text[:m.start()].rstrip(), m.group(1).strip()
    m = re.search(r"\n+\s*答案\s*([^\n]+)\s*$", text)
    if m:
        return text[:m.start()].rstrip(), m.group(1).strip()
    return text, None


def md_to_html(src):
    """把题库的 Markdown 子集转成站点 HTML：段落 / 无序列表 / 有序列表 / 块级公式。"""
    if not src:
        return ""

    # 公式跨行时不要在定界符内插入 <br>，否则自动排版无法识别。
    src = re.sub(r"(\$\$?)(.+?)\1", lambda m: m.group().replace("\n", " "), src, flags=re.S)
    src = re.sub(r"(?<![a-zA-Z\\])det(?=[A-Z(])", r"\\det ", src)
    # 还原转录时在等号处换行的同一个式子，并把选项分行。
    src = re.sub(r"=\$\s+\$(?!\$)", "=", src)
    src = re.sub(r"(?<=[．。$]) +(?=[ABCD]\.)", "\n", src)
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
    out = out.replace("</p><p><div class=\"formula\">", "</p><div class=\"formula\">")
    out = re.sub(r"</div><p></p><p>", "</div><p>", out)
    return out.replace("<p><br>", "<p>").replace("<br></p>", "</p>")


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
    if parts and parts[0].strip():
        tail += " · " + parts[0].strip()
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
        "/* 分类例题：第 %d 章 %s（%d 道）" % (chapter_no_, CHAPTER_TITLES[chapter_no_], len(items)),
        "   由 tools/import_workbench.py 生成，请勿手工编辑；改源数据后重新运行脚本。 */",
        "window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([",
    ]
    for it in items:
        lines.append("  {")
        lines.append("    id: %s, no: %s, chapter: %s, kind: '%s'," % (
            js_string(it["id"]), js_string(it["no"]), js_string(it["chapter"]), it["kind"]))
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
        if it.get("alsoIn"):
            lines.append("    alsoIn: %s," % js_string(it["alsoIn"]))
        if it.get("topic"):
            lines.append("    topic: %s," % js_string(it["topic"]))
        lines.append("  },")
    lines.append("]);")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    dry = "--dry-run" in sys.argv

    def load(path):
        return json.loads(path.read_text(encoding="utf-8"))

    records = load(SRC)
    by_id = {q["id"]: q for q in records}
    assert len(by_id) == len(records) == 353
    for filename in ("proof_corrections.json", "edition_corrections.json"):
        for wid, fields in load(ROOT / "tools" / filename).items():
            by_id[wid].update(fields)

    mapping = load(ROOT / "tools" / "reconciled.json")
    same = mapping["same"]
    assert not set(same.values()) & set(same)

    def key(wid):
        assert wid in by_id
        return "w-" + same.get(wid, wid).replace(".", "-")

    aliases = {old: key(wid) for old, wid in mapping["legacy"].items()}
    aliases.update({"w-" + old.replace(".", "-"): key(wid) for old, wid in same.items()})
    variants = load(ROOT / "tools" / "extra_practice.json")
    assert set(aliases).isdisjoint(q["id"] for q in variants)
    buckets = {n: [] for n in CHAPTER_TITLES}
    for item in records:
        wid = item["id"]
        if wid in same:
            continue
        ch = chapter_no(item["pdf_chapter"])
        assert ch == int(wid[0])
        solution, _ = strip_trailing_answer(item["solution_md"])
        question = strip_serial(item["stem_md"])
        more = [by_id[k] for k, target in same.items() if target == wid]
        # 题号、页码和出处始终取自同一条记录。重复题沿用一份题解，保留每份原卷。
        repeat = "；".join(f'{q["id"]} · {build_source(q)}（PDF {q["page_ex"]} / {q["page_sol"]}）'
                          for q in more)
        row = {
            "id": key(wid), "no": wid, "chapter": f"ch{ch}",
            "kind": "exam", "source": build_source(item),
            "title": lmain(item)["name"],
            "question": md_to_html(question),
            "answer": md_to_html(item["quick_answer_md"]),
            "explain": md_to_html(solution.removeprefix("解").lstrip()),
            **meta_of(item)
        }
        if repeat:
            row["alsoIn"] = repeat
        assert row["question"] and row["answer"] and row["explain"], wid
        buckets[ch].append(row)
    for q in variants:
        buckets[int(q["chapter"][2:])].append(q)
    ids = {q["id"] for rows in buckets.values() for q in rows}
    assert len(ids) == len(records) - len(same) + len(variants)
    assert set(aliases.values()) <= ids
    print(f'{len(records)} 条出处，{len(records)-len(same)} 道真题，{len(variants)} 道补充练习。')
    if dry:
        return
    for ch, items in buckets.items():
        write_examples(DATA / f"supp-ch{ch}.js", ch, items)
    write_lcodes()
    (DATA / "la-meta.js").write_text(
        "/* 旧链接和跨卷同题的跳转表，由 tools/import_workbench.py 生成。 */\n"
        + "window.LA_ALIASES = " + json.dumps(aliases, indent=2) + ";\n", encoding="utf-8")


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
