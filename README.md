# BUPT 课程复习资料合集

两份独立的复习站点合并在这一个仓库里，用**分支**隔离，各自的文件与提交历史完整保留，互不覆盖。

| 分支 | 内容 | 来源仓库 |
| --- | --- | --- |
| `linear-algebra` | 线性代数与几何复习簿（9 章 39 节 / 150 道例题） | `OnlyBUPT-FreshmanLinearAlgebraReviewSet` |
| `c-fundamentals` | C 语言程序设计复习（8 章课件 / 284 道真题库 / 拓展区） | `C-ProgrammingLanguageFundamentals-review` |
| `main` | 本说明文件，不含站点代码 | — |

## 在线访问（GitHub Pages）

两个站点同时在线，从同一个仓库发布：

- 合集入口：<https://kindedddddddddddit.github.io/kindedit-bupt-learning/>
- 线性代数：<https://kindedddddddddddit.github.io/kindedit-bupt-learning/linear-algebra/>
- C++ 复习簿：<https://kindedddddddddddit.github.io/kindedit-bupt-learning/c-fundamentals/>

发布源是 **`gh-pages` 分支**，两个站点分别位于该分支的 `/linear-algebra/` 和 `/c-fundamentals/` 子目录。
`gh-pages` 是**生成物**，不要手动编辑；它由 `tools/build-pages.sh` 从两条站点分支自动拼装：

```bash
bash tools/build-pages.sh          # 生成 gh-pages 并推送
NO_PUSH=1 bash tools/build-pages.sh  # 只生成，不推送
```

也可以在 GitHub Actions 里自动完成：向 `linear-algebra` 或 `c-fundamentals` 推代码后，
`.github/workflows/publish-pages.yml` 会重新生成 `gh-pages`。

> 因为站点里全部使用相对路径（`assets/...`、`data/...`），放进子目录无需修改任何一行代码。

## 使用方式

```bash
git clone https://github.com/kindedddddddddddit/kindedit-bupt-learning.git
cd kindedit-bupt-learning
git branch -a                       # 查看全部分支

git switch linear-algebra           # 切到线性代数
git switch c-fundamentals           # 切到 C 语言
git switch main                     # 回到说明页
```

两条分支没有共同父提交（互不相关的历史），切换分支时工作区整体替换：

- 两个项目都从 `index.html` 起，目录结构相同（`index.html` / `assets` / `data`），
  如果合成一条主线会直接冲突，所以采用分支隔离。
- 原始提交记录、提交信息与作者信息均按原样保留。
- `main` 分支只有这份 README，因此仓库首页会显示这段说明。

## 本地预览

切到任一分支后，`index.html` 是纯静态页面，直接双击打开，或在分支目录下起一个静态服务器：

```bash
python -m http.server 8000
```

## 同步原仓库的后续更新

原仓库仍可独立演进，改动可以拉进对应分支：

```bash
git remote add lin https://github.com/kindedddddddddddit/OnlyBUPT-FreshmanLinearAlgebraReviewSet.git
git remote add cf  https://github.com/kindedddddddddddit/C-ProgrammingLanguageFundamentals-review.git

git fetch lin
git switch linear-algebra
git merge lin/main

git fetch cf
git switch c-fundamentals
git merge cf/main
```

> 之前的两个仓库可以保留不动，也可以归档；合并后日常开发只需在本仓库的分支上进行。
