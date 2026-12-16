# BUPT 期末复习合集

三门课的复习站点，同一个仓库维护，同时在线。纯静态页面，没有构建步骤，也没有任何第三方依赖。

由 **kindedit** 整理并维护，内容由 AI 协助完成。三站各自带一份自洽的授权文件：站点代码 MIT，题库与笔记 CC BY-NC-SA 4.0（不得商用）。

| 站点 | 内容 | 在线地址 | 分支 |
| --- | --- | --- | --- |
| **线代复习簿** · 线性代数与几何 | 9 章 · 39 节 · 382 道例题 · L01–L60 考点编号 | [打开 ↗](https://kindedddddddddddit.github.io/kindedit-bupt-learning/linear-algebra/) | `linear-algebra` |
| **C++ 复习簿** · 程序设计语言基础 | 8 章 · 284 道真题 · 洛谷 32 讲 / STL 25 条 | [打开 ↗](https://kindedddddddddddit.github.io/kindedit-bupt-learning/c-fundamentals/) | `c-fundamentals` |
| **大英复习簿** · 新工科大学英语（A级） | 8 单元 · 663 词条 · 51 条短语 · 195 道自测 · 四级 2024-06 第一套 + 33 页复习 PDF | [打开 ↗](https://kindedddddddddddit.github.io/kindedit-bupt-learning/english-review/) | `english-review` |

合集入口（三站任选）：<https://kindedddddddddddit.github.io/kindedit-bupt-learning/>

三者都支持浅色 / 深色主题，手机端可用，考点按章分页，例题、易错点、自测和真题都在同一个页面里串起来。

## 仓库结构

```
kindedit-bupt-learning
├── main             本说明、构建脚本、自动发布配置（不含站点代码）
├── linear-algebra   线代复习簿 · 完整站点 + 全部提交历史
├── c-fundamentals   C++ 复习簿 · 完整站点 + 全部提交历史
├── english-review   大英复习簿 · 完整站点 + 全部提交历史
└── gh-pages         发布分支 · 由脚本生成，勿手改
    ├── index.html
    ├── linear-algebra/
    ├── c-fundamentals/
    └── english-review/
```

**`main` 分支里没有站点代码。** 这是刻意设计的：三个站点各自住在一个分支里，切分支就是换项目，互不干扰。

## 本地看

```bash
git clone https://github.com/kindedddddddddddit/kindedit-bupt-learning.git
cd kindedit-bupt-learning

git switch linear-algebra     # 线代
git switch c-fundamentals     # C++
git switch english-review     # 大英
```

切过去之后，`index.html` 直接双击就能打开；也可以起个本地服务器：

```bash
python -m http.server 8000
```

站点目录结构都是 `index.html` + `assets/` + `data/`：样式和逻辑在 `assets`，题目与笔记数据在 `data`，按章节拆成多个文件，改某一章不用碰其他章节。

## 改完之后怎么发布

在任意站点分支上正常改、正常提交、正常 push 就行，发布是自动的：

```bash
git switch c-fundamentals
# ……改文件……
git commit -am "feat: 补写第 6 章例题"
git push
```

push 之后 GitHub Actions 会重新生成 `gh-pages`，一两分钟后线上就是新版本。

推送动作在 `.github/workflows/publish-pages.yml` 里被监听；生成逻辑在 `tools/build-pages.sh`，也可以手动跑：

```bash
bash tools/build-pages.sh             # 生成并推送 gh-pages
NO_PUSH=1 bash tools/build-pages.sh   # 只生成本地分支，不推送
```

改合集入口页（`tools/pages-index.html`）也要跑一次这个脚本 —— 它在 `main` 分支上，不在站点分支机构里。

> `gh-pages` 是生成物。它的内容由三条站点分支的目录树直接拼装而来，手改会在下次发布时被覆盖。

## 为什么是分支，不是两个子目录

三个站点是同一套骨架长出来的：顶层都是 `index.html` / `assets` / `data`，路径完全重合。放进同一条分支的不同子目录，每次改动都要处理同名文件的归属，历史和 diff 会搅在一起。

用分支隔离之后：

- 每个站点保留自己的完整提交历史、提交信息和作者信息
- 切换分支时工作区整体替换，不存在"这个 assets 是谁的"这种问题
- 站点内部全部使用相对路径（`assets/...`、`data/...`），所以发布时塞进子目录不用改任何一行代码

> **看到「Compare & pull request」不用点。** 这些站点分支与 `main` 没有共同祖先（`english-review` 同样以孤儿分支创建），GitHub 拒绝为它们创建 PR（实测报 `no history in common`），所以那个绿按钮点进去也没有可合并的东西。仓库首页那条 "recent pushes" 横幅只是推送后的临时提示，约两小时后自动消失，且只对推送者本人可见，不是错误、也无需处理。唯一能永久消除它的办法是把站点拆回独立仓库——那正好是当初要避免的。

## 授权

代码与内容分开授权，各部分独立、不构成单一作品：

- **站点代码**（`index.html`、`assets/`、`tools/`、`.github/`）—— MIT
- **题库与笔记等整理成果**（三条站点分支的 `data/`，大英站另含 `assets/pdf/` 讲义）—— CC BY-NC-SA 4.0，**不得商用**
- **原始试题、课件、教材等第三方材料** —— 权利归各自权利人，本仓库不主张著作权

完整条款与逐分支的文件清单见 [`LICENSE`](LICENSE)；题源与致谢见各分支 README 的「题源与授权」「鸣谢」。

> 注意：站点题库的文件扩展名是 `.js`，但它们承载的是题目与讲解内容，**不适用 MIT**。

## 来源

线代与 C++ 两个站点原先各自一个仓库，现已合并到这里并归档，代码仍可 clone；大英复习簿直接在本仓库的 `english-review` 分支创建：

- [OnlyBUPT-FreshmanLinearAlgebraReviewSet](https://github.com/kindedddddddddddit/OnlyBUPT-FreshmanLinearAlgebraReviewSet) → `linear-algebra`
- [C-ProgrammingLanguageFundamentals-review](https://github.com/kindedddddddddddit/C-ProgrammingLanguageFundamentals-review) → `c-fundamentals`

大英复习簿的材料来源：课本照片逐页转录；四级真题取自公开仓库 [Aron0525/English-past-papers](https://github.com/Aron0525/English-past-papers) 并与公开答案速查交叉核对；写作句式来自两份自备 PDF 资料（已在站点数据中标注出处）。

它们已停止更新，内容停在归档时的快照。后续一切改动都在本仓库的分支上进行。
