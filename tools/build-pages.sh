#!/usr/bin/env bash
# 从 linear-algebra / c-fundamentals / english-review 三条分支生成 gh-pages 分支（子目录部署）
#
# 用法：
#   bash tools/build-pages.sh              # 生成并推送到 origin/gh-pages
#   NO_PUSH=1 bash tools/build-pages.sh    # 只生成本地分支，不推送
#
# 可在任意分支下执行：内容一律按分支引用读取，与当前工作区无关。
# 实现方式：用 git 底层命令拼装目录树（ls-tree -> mktree -> commit-tree），
# 不产生临时工作区，也不触碰任何已有文件。

set -euo pipefail

ROOT=$(git rev-parse --show-toplevel)
cd "$ROOT"

LA_BRANCH=${LA_BRANCH:-linear-algebra}
CF_BRANCH=${CF_BRANCH:-c-fundamentals}
EN_BRANCH=${EN_BRANCH:-english-review}
PAGES_BRANCH=${PAGES_BRANCH:-gh-pages}
# 顶层的维护文件与开发脚本不进站点：README/.gitignore 是仓库说明，
# tools/ 是内容生产脚本与来源数据，只供仓库侧复现，不需要对外提供访问。
EXCLUDE_RE=${EXCLUDE_RE:-'^(README[.]md|[.]gitignore|tools)$'}

for ref in "$LA_BRANCH" "$CF_BRANCH" "$EN_BRANCH"; do
  git rev-parse --verify -q "$ref^{commit}" >/dev/null || { echo "错误：找不到引用 $ref" >&2; exit 1; }
done
[ -f tools/pages-index.html ] || { echo "错误：缺少 tools/pages-index.html" >&2; exit 1; }

# 取分支的顶层树，同时剔掉 README.md / .gitignore 这类维护文件
subtree() {
  git ls-tree "$1" | awk -v ex="$EXCLUDE_RE" '$4 !~ ex' | git mktree
}

echo "==> 读取 $LA_BRANCH"
LA_TREE=$(subtree "$LA_BRANCH")
echo "==> 读取 $CF_BRANCH"
CF_TREE=$(subtree "$CF_BRANCH")
echo "==> 读取 $EN_BRANCH"
EN_TREE=$(subtree "$EN_BRANCH")

INDEX_BLOB=$(git hash-object -w tools/pages-index.html)
NOJEKYLL_BLOB=$(printf '' | git hash-object -w --stdin)

# 拼装 gh-pages 的根树
ROOT_TREE=$(
  printf '040000 tree %s\t%s\n' "$LA_TREE" linear-algebra
  printf '040000 tree %s\t%s\n' "$CF_TREE" c-fundamentals
  printf '040000 tree %s\t%s\n' "$EN_TREE" english-review
  printf '100644 blob %s\t%s\n' "$INDEX_BLOB" index.html
  printf '100644 blob %s\t%s\n' "$NOJEKYLL_BLOB" .nojekyll
) 
ROOT_TREE=$(printf '%s\n' "$ROOT_TREE" | git mktree)

# 本地可能有 gh-pages 分支；在 CI 的干净检出里没有，就退回用 origin/gh-pages 作父提交，
# 否则会在远端已有历史时造出孤儿提交、push 被拒。
OLD=""
LOCAL_REF=0
if git rev-parse --verify -q "refs/heads/$PAGES_BRANCH" >/dev/null; then
  OLD=$(git rev-parse "refs/heads/$PAGES_BRANCH")
  LOCAL_REF=1
elif git rev-parse --verify -q "refs/remotes/origin/$PAGES_BRANCH" >/dev/null; then
  OLD=$(git rev-parse "refs/remotes/origin/$PAGES_BRANCH")
fi
if [ -n "$OLD" ] && [ "$(git rev-parse "$OLD^{tree}")" = "$ROOT_TREE" ]; then
  echo "==> 内容无变化（$PAGES_BRANCH 已是最新）"
  exit 0
fi

MSG="build: 由 $LA_BRANCH / $CF_BRANCH / $EN_BRANCH 生成三站点（$(date '+%Y-%m-%d %H:%M')）"
if [ -n "$OLD" ]; then
  NEW=$(git commit-tree "$ROOT_TREE" -p "$OLD" -m "$MSG")
  if [ "$LOCAL_REF" = "1" ]; then
    git update-ref -m "build-pages" "refs/heads/$PAGES_BRANCH" "$NEW" "$OLD"
  else
    # 本地还没有这条分支（CI 场景），直接以远端 gh-pages 的提交为父新建本地引用
    git update-ref -m "build-pages" "refs/heads/$PAGES_BRANCH" "$NEW"
  fi
else
  NEW=$(git commit-tree "$ROOT_TREE" -m "$MSG")
  git update-ref -m "build-pages" "refs/heads/$PAGES_BRANCH" "$NEW"
fi
echo "==> 已生成 $PAGES_BRANCH @ $(git rev-parse --short "$NEW")"

if [ "${NO_PUSH:-0}" = "1" ]; then
  echo "==> NO_PUSH=1，未推送"
else
  git push -q origin "refs/heads/$PAGES_BRANCH" && echo "==> 已推送到 origin/$PAGES_BRANCH"
fi
