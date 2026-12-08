/* 洛谷算法手册 · 下篇：动态规划、图论、树与区间、字符串、数学
   每条 code 都是可直接编译运行的完整程序，已在 g++ 16 下编译通过 */
window.CPP_ALGO = (window.CPP_ALGO || []).concat([
  {
    id: 'algo-dp-linear', group: '动态规划', title: '线性 DP 与 LIS', level: '普及+',
    summary: '状态沿一个方向递推，是最容易上手的一类 DP。最大子段和、最长上升子序列都是它。',
    points: [
      '最大子段和：cur = max(a[i], cur + a[i])，含义是“以 i 结尾的最大和”。',
      'LIS 的 O(n²) 写法：f[i] = max(f[j]) + 1，其中 j < i 且 a[j] < a[i]。',
      'LIS 的 O(n log n) 写法：维护一个“长度为 len 的上升子序列的最小结尾”数组 tail。',
      '严格上升用 lower_bound，非降用 upper_bound。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    scanf("%d", &n);
    vector<int> a(n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    // 1. 最大子段和
    long long best = a[0], cur = a[0];
    for (int i = 1; i < n; i++) {
        cur = max((long long)a[i], cur + a[i]);   // 要么接着上一段，要么另起一段
        best = max(best, cur);
    }
    printf("%lld\\n", best);

    // 2. LIS（严格上升）O(n log n)
    vector<int> tail;
    for (int x : a) {
        auto it = lower_bound(tail.begin(), tail.end(), x);
        if (it == tail.end()) tail.push_back(x);
        else *it = x;            // 用更小的结尾替换，后面更有希望接上
    }
    printf("%d\\n", (int)tail.size());
    return 0;
}`,
    complexity: '最大子段和 O(n)，LIS O(n log n)',
    problems: [
      { id: 'P1115', name: '最大子段和', idea: '最裸的线性 DP，注意全负数的情况。' },
      { id: 'P1020', name: '导弹拦截', idea: '第一问最长不升子序列，第二问 Dilworth 定理转 LIS。' },
      { id: 'P1091', name: '合唱队形', idea: '正反各跑一遍 LIS，枚举中间最高点。' },
      { id: 'P1216', name: '数字三角形', idea: '从下往上递推，f[i][j] = a[i][j] + max(下一层两个)。' }
    ],
    traps: ['tail 数组不是真正的 LIS，只是“每个长度的最小结尾”，别拿它输出方案。', '最大子段和要求非空，全负时答案是最大的那个负数。']
  },
  {
    id: 'algo-knapsack', group: '动态规划', title: '背包问题（01 / 完全 / 多重）', level: '普及+',
    summary: '背包是 DP 的原型：每个物品选或不选。01 背包倒序枚举容量，完全背包正序，这一字之差最关键。',
    points: [
      '01 背包：f[j] = max(f[j], f[j-w] + v)，j 必须从大到小，保证每个物品只用一次。',
      '完全背包：j 从小到大，允许同一物品重复选。',
      '多重背包：把“c 个”拆成 1,2,4,… 的二进制组，转成 01 背包。',
      '求方案数时把 max 换成加号，初始化 f[0] = 1。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, W;
    scanf("%d%d", &n, &W);
    vector<int> w(n + 1), v(n + 1);
    for (int i = 1; i <= n; i++) scanf("%d%d", &w[i], &v[i]);

    // 01 背包：容量倒序
    vector<int> f(W + 1, 0);
    for (int i = 1; i <= n; i++)
        for (int j = W; j >= w[i]; j--)
            f[j] = max(f[j], f[j - w[i]] + v[i]);
    printf("01: %d\\n", f[W]);

    // 完全背包：容量正序
    vector<int> g(W + 1, 0);
    for (int i = 1; i <= n; i++)
        for (int j = w[i]; j <= W; j++)
            g[j] = max(g[j], g[j - w[i]] + v[i]);
    printf("完全: %d\\n", g[W]);
    return 0;
}`,
    complexity: 'O(nW)',
    problems: [
      { id: 'P1048', name: '采药', idea: '01 背包模板，时间就是容量。' },
      { id: 'P1060', name: '开心的金明', idea: '01 背包，价值是价格 × 重要度。' },
      { id: 'P1616', name: '疯狂的采药', idea: '完全背包，容量必须正序枚举。' },
      { id: 'P1049', name: '装箱问题', idea: '把“体积”同时当价值和容量，求能装多少。' }
    ],
    traps: ['01 背包写成正序就变成了完全背包，这是最经典的错。', '容量是 1e5、物品 1e3 时 O(nW) 是 1e8，要留意常数。']
  },
  {
    id: 'algo-dp-interval', group: '动态规划', title: '区间 DP', level: '普及+',
    summary: '状态是一段区间 [i, j]，转移靠枚举“分割点”。石子合并是标准模板。',
    points: [
      '按区间长度从小到大枚举，保证子区间先算好。',
      '转移：f[i][j] = min/max(f[i][k] + f[k+1][j]) + 合并代价。',
      '环形问题把数组复制一倍，答案取长度为 n 的窗口。',
      '合并代价通常用前缀和 O(1) 求出。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 305;
const int INF = 0x3f3f3f3f;
int a[N], s[N], f[N][N];

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) { scanf("%d", &a[i]); s[i] = s[i - 1] + a[i]; }

    for (int len = 2; len <= n; len++) {           // 区间长度
        for (int i = 1; i + len - 1 <= n; i++) {   // 左端点
            int j = i + len - 1;
            f[i][j] = INF;
            for (int k = i; k < j; k++) {          // 分割点
                int cost = f[i][k] + f[k + 1][j] + s[j] - s[i - 1];
                if (cost < f[i][j]) f[i][j] = cost;
            }
        }
    }
    printf("%d\\n", f[1][n]);
    return 0;
}`,
    complexity: 'O(n³)',
    problems: [
      { id: 'P1880', name: '[NOI1995] 石子合并', idea: '环形区间 DP，数组开两倍分别求最小和最大。' },
      { id: 'P1220', name: '关路灯', idea: '区间 DP + 当前站在左端还是右端。' }
    ],
    traps: ['一定要先枚举长度，按左端点直接算会用到还没算好的子区间。', '环形要先复制数组，答案扫所有长度为 n 的区间。']
  },
  {
    id: 'algo-dp-tree', group: '动态规划', title: '树形 DP', level: '普及+',
    summary: '在树上做 DP：先递归处理儿子，再用儿子的答案更新自己。没有上司的舞会是标准模板。',
    points: [
      '定义 f[u][0/1] 表示“u 不选/选”的最优值。',
      '转移：f[u][0] = Σ max(f[v][0], f[v][1])；f[u][1] = a[u] + Σ f[v][0]。',
      '先找根（入度为 0 的点），再从根 DFS，避免走回父亲。',
      '树的答案常在根处，或所有点里取最大。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 6005;
vector<int> g[N];
int a[N], f[N][2], deg[N];

void dfs(int u, int p) {
    f[u][0] = 0;
    f[u][1] = a[u];
    for (int v : g[u]) {
        if (v == p) continue;            // 不走回父亲
        dfs(v, u);
        f[u][0] += max(f[v][0], f[v][1]); // u 不去，儿子随意
        f[u][1] += f[v][0];               // u 去了，儿子不能去
    }
}

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    for (int i = 1; i < n; i++) {
        int u, v;
        scanf("%d%d", &u, &v);           // v 是 u 的上司
        g[v].push_back(u);
        deg[u]++;
    }
    int root = 1;
    for (int i = 1; i <= n; i++) if (!deg[i]) { root = i; break; }

    dfs(root, 0);
    printf("%d\\n", max(f[root][0], f[root][1]));
    return 0;
}`,
    complexity: 'O(n)',
    problems: [
      { id: 'P1352', name: '没有上司的舞会', idea: '树形 DP 入门，两状态转移。' },
      { id: 'P2015', name: '二叉苹果树', idea: '树上背包，边数作为容量。' }
    ],
    traps: ['多棵树（森林）时答案要把每棵树的根加起来。', '递归深度等于树高，退化成链时 n 大了会爆栈。']
  },
  {
    id: 'algo-dp-bitmask', group: '动态规划', title: '状压 DP', level: '提高',
    summary: '把“哪些元素已经选过”压成一个二进制数当状态，适合 n ≤ 20 的选/不选问题。',
    points: [
      '状态 f[mask]：mask 的第 i 位为 1 表示第 i 个元素已处理。',
      '转移：从 mask 出发，枚举一个还没选的 j，转移到 mask | (1<<j)。',
      '按 popcount(mask) 决定当前处理到第几个，天然保证顺序。',
      'n > 22 就别想了，2^n 直接爆内存。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 16;
const long long INF = (long long)4e18;
int c[N][N];
long long f[1 << N];

int main() {
    int n;
    scanf("%d", &n);                       // n <= 15
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) scanf("%d", &c[i][j]);

    int full = 1 << n;
    for (int mask = 0; mask < full; mask++) f[mask] = INF;
    f[0] = 0;

    for (int mask = 0; mask < full; mask++) {
        int i = __builtin_popcount(mask);  // 已经安排了 i 个人
        if (i == n) continue;
        for (int j = 0; j < n; j++) {
            if (mask >> j & 1) continue;   // 这个任务已经有人做
            long long nv = f[mask] + c[i][j];
            int nm = mask | (1 << j);
            if (nv < f[nm]) f[nm] = nv;
        }
    }
    printf("%lld\\n", f[full - 1]);
    return 0;
}`,
    complexity: 'O(2^n · n)',
    problems: [
      { id: 'P1896', name: '[SCOI2005] 互不侵犯', idea: '按行状压，枚举合法行状态 + 相邻行兼容判断。' },
      { id: 'P1879', name: '[USACO06NOV] Corn Fields', idea: '状压 DP 入门，先筛掉同行冲突的状态。' }
    ],
    traps: ['1 << 20 是 1048576，long long 数组 ~8MB，开两个就爆内存了。', '位运算优先级低，mask & 1 << j 要写成 (mask >> j & 1)。']
  },

  {
    id: 'algo-graph', group: '图论', title: '存图与遍历', level: '普及',
    summary: 'n 小用邻接矩阵，边多用邻接表（vector 数组）。遍历就是 DFS 或 BFS，两者都要标记访问。',
    points: [
      '邻接表：vector<int> g[N]，无向边要 push 两次。',
      '带权边：vector<pair<int,int>> g[N]，存 {终点, 权值}。',
      'DFS 适合判连通、求环；BFS 适合求最少边数。',
      '点数 1e5、边数 1e5 时，邻接表比邻接矩阵省一个数量级的内存。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 100005;
vector<int> g[N];
bool vis[N];
int n, m;

void dfs(int u) {
    vis[u] = true;
    printf("%d ", u);
    for (int v : g[u]) if (!vis[v]) dfs(v);
}

int main() {
    scanf("%d%d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d%d", &u, &v);
        g[u].push_back(v);
        g[v].push_back(u);        // 无向图，反向也要加
    }

    dfs(1);
    printf("\\n");

    // BFS 求 1 到各点的最少边数
    vector<int> dis(n + 1, -1);
    queue<int> q;
    q.push(1); dis[1] = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : g[u]) if (dis[v] == -1) {
            dis[v] = dis[u] + 1;
            q.push(v);
        }
    }
    for (int i = 1; i <= n; i++) printf("%d ", dis[i]);
    printf("\\n");
    return 0;
}`,
    complexity: 'O(n + m)',
    problems: [
      { id: 'P5318', name: '【深基18.例3】查找文献', idea: '同一张图分别做 DFS 和 BFS，注意先给邻接表排序。' },
      { id: 'P3916', name: '图的遍历', idea: '反向建图 + BFS，从大编号往小扩展。' }
    ],
    traps: ['无向图只加一条边是最常见的错。', 'DFS 递归深度可能达到 n，链状图 n = 1e5 会爆栈。']
  },
  {
    id: 'algo-dijkstra', group: '图论', title: '堆优化 Dijkstra 最短路', level: '普及+',
    summary: '单源最短路，要求边权非负。每次取出当前距离最小的点去松弛邻居，复杂度 O(m log n)。',
    points: [
      '优先队列存 {距离, 点}，用 greater 变形成小根堆。',
      '出队时若距离已经大于 dist[u]，说明是过期数据，直接跳过（懒惰删除）。',
      '有负权边不能用 Dijkstra，要用 SPFA 或 Bellman-Ford。',
      '距离数组开 long long，初始化为一个足够大的值（如 1e18）。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 100005;
const long long INF = (long long)4e18;
vector<pair<int,int>> g[N];      // {终点, 边权}
long long dist[N];

int main() {
    int n, m, s;
    scanf("%d%d%d", &n, &m, &s);
    for (int i = 0; i < m; i++) {
        int u, v, w;
        scanf("%d%d%d", &u, &v, &w);
        g[u].push_back({v, w});
    }

    for (int i = 1; i <= n; i++) dist[i] = INF;
    dist[s] = 0;

    priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<pair<long long,int>>> pq;
    pq.push({0, s});

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;          // 过期状态，跳过
        for (auto [v, w] : g[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }

    for (int i = 1; i <= n; i++) printf("%lld ", dist[i] == INF ? -1 : dist[i]);
    printf("\\n");
    return 0;
}`,
    complexity: 'O((n + m) log n)',
    problems: [
      { id: 'P3371', name: '【模板】单源最短路径（弱化版）', idea: 'Dijkstra 模板，注意输出格式与 long long。' },
      { id: 'P4779', name: '【模板】单源最短路径（标准版）', idea: '数据更强，必须用堆优化版本。' },
      { id: 'P1629', name: '邮递员送信', idea: '正反建两张图各跑一次 Dijkstra。' }
    ],
    traps: ['dist 初始值别用 0x3f3f3f3f 就以为是无穷，加上边权可能溢出。', '稠密图（m ≈ n²）时朴素 O(n²) 反而比堆优化快。']
  },
  {
    id: 'algo-floyd', group: '图论', title: 'Floyd 全源最短路', level: '普及',
    summary: '三重循环求任意两点间最短路，代码极短，n ≤ 500 时首选。',
    points: [
      'd[i][j] 初始为边权，自己到自己为 0，无边为 INF。',
      '外层必须枚举“中转点 k”，写在最里层就错了。',
      'Floyd 也能求传递闭包：把 min/+ 换成 or/and，判断连通性。',
      '有负权边也能用（只要没有负环）。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 105;
const int INF = 0x3f3f3f3f;
int d[N][N];

int main() {
    int n, m;
    scanf("%d%d", &n, &m);
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++) d[i][j] = (i == j ? 0 : INF);

    for (int i = 0; i < m; i++) {
        int u, v, w;
        scanf("%d%d%d", &u, &v, &w);
        d[u][v] = min(d[u][v], w);   // 重边取最小
        d[v][u] = min(d[v][u], w);   // 无向图
    }

    for (int k = 1; k <= n; k++)              // 中转点必须最外层
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= n; j++)
                if (d[i][k] + d[k][j] < d[i][j])
                    d[i][j] = d[i][k] + d[k][j];

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) printf("%d ", d[i][j] >= INF ? -1 : d[i][j]);
        printf("\\n");
    }
    return 0;
}`,
    complexity: 'O(n³)',
    problems: [
      { id: 'P1359', name: '租用游艇', idea: '有向图全源最短路，输出 1 到 n 的答案。' },
      { id: 'P2419', name: 'Cow Contest', idea: '传递闭包统计每个点能确定名次的个数。' }
    ],
    traps: ['k 写到内层是最经典的错误，会得到错误答案而不是报错。', 'd[i][k] + d[k][j] 可能溢出，INF 别开太大（0x3f3f3f3f 足够）。']
  },
  {
    id: 'algo-mst', group: '图论', title: '最小生成树 Kruskal', level: '普及+',
    summary: '把所有边按权值排序，能加就加（不成环），加够 n−1 条就是最小生成树。',
    points: [
      '判环用并查集：两端已经在同一个集合里，这条边就会成环。',
      'n 个点的生成树恰有 n−1 条边，提前结束即可。',
      '图不连通时得不到生成树，要输出 orz 之类的提示。',
      'Prim 适合稠密图，Kruskal 适合稀疏图。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 5005, M = 200005;
struct Edge { int u, v, w; };
Edge e[M];
int fa[N];

int find(int x) { return fa[x] == x ? x : fa[x] = find(fa[x]); }

int main() {
    int n, m;
    scanf("%d%d", &n, &m);
    for (int i = 0; i < m; i++) scanf("%d%d%d", &e[i].u, &e[i].v, &e[i].w);
    sort(e, e + m, [](const Edge &a, const Edge &b) { return a.w < b.w; });

    for (int i = 1; i <= n; i++) fa[i] = i;

    long long ans = 0;
    int cnt = 0;
    for (int i = 0; i < m && cnt < n - 1; i++) {
        int ru = find(e[i].u), rv = find(e[i].v);
        if (ru == rv) continue;          // 已在同一集合，加了会成环
        fa[ru] = rv;
        ans += e[i].w;
        cnt++;
    }

    if (cnt == n - 1) printf("%lld\\n", ans);
    else printf("orz\\n");
    return 0;
}`,
    complexity: 'O(m log m)',
    problems: [
      { id: 'P3366', name: '【模板】最小生成树', idea: 'Kruskal 模板，注意判不连通输出 orz。' },
      { id: 'P1195', name: '口袋的天空', idea: '连成 k 棵树，答案就是前 n−k 条边。' }
    ],
    traps: ['边权可能为负，ans 要用 long long 并从 0 开始累加。', '并查集别忘了先初始化 fa[i] = i。']
  },
  {
    id: 'algo-topo', group: '图论', title: '拓扑排序', level: '普及+',
    summary: '有向无环图（DAG）上的一种线性序：每条边的起点都排在终点前面。',
    points: [
      '统计入度，先把入度为 0 的点入队，出队时把邻居入度减 1，减到 0 就入队。',
      '若最终出队点数小于 n，说明图里有环。',
      '拓扑序可以用来做 DAG 上的 DP（最长路、方案数），按拓扑序转移即可。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 100005;
vector<int> g[N];
int deg[N];

int main() {
    int n, m;
    scanf("%d%d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d%d", &u, &v);
        g[u].push_back(v);
        deg[v]++;
    }

    queue<int> q;
    for (int i = 1; i <= n; i++) if (!deg[i]) q.push(i);

    vector<int> order;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : g[u])
            if (--deg[v] == 0) q.push(v);
    }

    if ((int)order.size() != n) printf("有环\\n");
    else {
        for (int u : order) printf("%d ", u);
        printf("\\n");
    }
    return 0;
}`,
    complexity: 'O(n + m)',
    problems: [
      { id: 'P1113', name: '杂务', idea: '拓扑序上求最长路，f[v] = max(f[u] + 时间)。' },
      { id: 'P4017', name: '最大食物链计数', idea: '拓扑排序 + 路径计数 DP。' }
    ],
    traps: ['有多余的重边时入度会重复累加，题目不保证无重边要先判重。', '拓扑序不唯一，题目要求“字典序最小”时要改用优先队列。']
  },
  {
    id: 'algo-dsu', group: '图论', title: '并查集', level: '普及',
    summary: '维护“谁和谁是一伙的”，支持合并与查询两个操作，均摊接近 O(1)。',
    points: [
      '初始化 fa[i] = i，每个点自成一派。',
      '查找带路径压缩：fa[x] = find(fa[x])，一次查询把整条链拍平。',
      '合并时可以按秩/按大小，把小的挂到大的下面，树高更小。',
      '带权并查集额外记“到根的距离”，用来做区间关系题。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 10005;
int fa[N], sz[N];

int find(int x) {
    return fa[x] == x ? x : fa[x] = find(fa[x]);   // 路径压缩
}

void merge(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return;
    if (sz[ra] < sz[rb]) swap(ra, rb);             // 小的挂到大的上
    fa[rb] = ra;
    sz[ra] += sz[rb];
}

int main() {
    int n, m;
    scanf("%d%d", &n, &m);
    for (int i = 1; i <= n; i++) { fa[i] = i; sz[i] = 1; }

    while (m--) {
        int op, a, b;
        scanf("%d%d%d", &op, &a, &b);
        if (op == 1) merge(a, b);
        else printf("%s\\n", find(a) == find(b) ? "Y" : "N");
    }
    return 0;
}`,
    complexity: '均摊 O(α(n)) ≈ O(1)',
    problems: [
      { id: 'P3367', name: '【模板】并查集', idea: '合并 + 查询，最裸的模板。' },
      { id: 'P1551', name: '亲戚', idea: '判断两个人是否同一家族。' },
      { id: 'P1525', name: '关押罪犯', idea: '按怨气值从大到小，用并查集判矛盾。' }
    ],
    traps: ['递归 find 在链很长时会爆栈，加了路径压缩基本不会。', '合并方向错了不报错，但会让复杂度退化。']
  },

  {
    id: 'algo-bit', group: '树与区间', title: '树状数组', level: '普及+',
    summary: '支持“单点修改 + 前缀查询”，代码只有十几行，常数极小。也能求逆序对。',
    points: [
      'tree[i] 管辖 (i − lowbit(i), i] 这一段，lowbit(i) = i & -i。',
      '修改：i += lowbit(i) 往上跳；查询：i -= lowbit(i) 往下跳。',
      '区间和 = sum(r) − sum(l−1)。',
      '求逆序对：从右往左扫，答案 += sum(a[i]−1)，再 add(a[i], 1)；值域大要先离散化。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 500005;
int n;
long long tree[N];

void add(int i, long long v) {
    for (; i <= n; i += i & -i) tree[i] += v;
}

long long sum(int i) {
    long long s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
}

int main() {
    int m;
    scanf("%d%d", &n, &m);
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        add(i, x);                  // 建树：也可以先读进数组再 O(n) 建
    }
    while (m--) {
        int op, x, y;
        scanf("%d%d%d", &op, &x, &y);
        if (op == 1) add(x, y);
        else printf("%lld\\n", sum(y) - sum(x - 1));
    }
    return 0;
}`,
    complexity: '单次操作 O(log n)',
    problems: [
      { id: 'P3374', name: '【模板】树状数组 1', idea: '单点加 + 区间和，最裸的模板。' },
      { id: 'P3368', name: '【模板】树状数组 2', idea: '差分 + 树状数组，实现区间加、单点查。' },
      { id: 'P1908', name: '逆序对', idea: '离散化后用树状数组统计，或直接归并排序。' }
    ],
    traps: ['下标必须从 1 开始，i = 0 会让 lowbit 死循环。', 'tree 数组要开 n + 2，add 时 i 可能超过 n。']
  },
  {
    id: 'algo-segtree', group: '树与区间', title: '线段树（区间加 + 区间和）', level: '提高',
    summary: '把区间切成 O(log n) 个节点来维护，懒标记让“区间修改”也能 O(log n)。',
    points: [
      '每个节点存 sum，lazy 存“还没下发给儿子的加法”。',
      'pushDown：把 lazy 传给两个儿子，并更新儿子的 sum。',
      '修改/查询区间与当前区间不相交就返回，完全包含就直接用。',
      '数组要开 4n，否则递归建树会越界。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 100005;
long long a[N], tree[N * 4], lazy[N * 4];

void build(int p, int l, int r) {
    if (l == r) { tree[p] = a[l]; return; }
    int mid = (l + r) >> 1;
    build(p << 1, l, mid);
    build(p << 1 | 1, mid + 1, r);
    tree[p] = tree[p << 1] + tree[p << 1 | 1];
}

void pushDown(int p, int l, int r) {
    if (!lazy[p]) return;
    int mid = (l + r) >> 1;
    tree[p << 1] += lazy[p] * (mid - l + 1);
    lazy[p << 1] += lazy[p];
    tree[p << 1 | 1] += lazy[p] * (r - mid);
    lazy[p << 1 | 1] += lazy[p];
    lazy[p] = 0;
}

void update(int p, int l, int r, int ql, int qr, long long v) {
    if (ql <= l && r <= qr) {
        tree[p] += v * (r - l + 1);
        lazy[p] += v;
        return;
    }
    pushDown(p, l, r);
    int mid = (l + r) >> 1;
    if (ql <= mid) update(p << 1, l, mid, ql, qr, v);
    if (qr > mid) update(p << 1 | 1, mid + 1, r, ql, qr, v);
    tree[p] = tree[p << 1] + tree[p << 1 | 1];
}

long long query(int p, int l, int r, int ql, int qr) {
    if (ql <= l && r <= qr) return tree[p];
    pushDown(p, l, r);
    int mid = (l + r) >> 1;
    long long s = 0;
    if (ql <= mid) s += query(p << 1, l, mid, ql, qr);
    if (qr > mid) s += query(p << 1 | 1, mid + 1, r, ql, qr);
    return s;
}

int main() {
    int n, m;
    scanf("%d%d", &n, &m);
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    build(1, 1, n);

    while (m--) {
        int op, l, r;
        scanf("%d%d%d", &op, &l, &r);
        if (op == 1) {
            long long v;
            scanf("%lld", &v);
            update(1, 1, n, l, r, v);
        } else {
            printf("%lld\\n", query(1, 1, n, l, r));
        }
    }
    return 0;
}`,
    complexity: '每次操作 O(log n)',
    problems: [
      { id: 'P3372', name: '【模板】线段树 1', idea: '区间加 + 区间和，本题就是它的模板。' },
      { id: 'P3373', name: '【模板】线段树 2', idea: '加法与乘法两个懒标记，注意下传顺序。' }
    ],
    traps: ['节点数要开 4n，开 2n 会越界。', 'pushDown 之后别忘了把 lazy 清零。']
  },
  {
    id: 'algo-monotone', group: '树与区间', title: '单调栈与单调队列', level: '普及+',
    summary: '用一个“保持单调”的栈/队列，把“找左边第一个更大的数”“滑动窗口最值”降到 O(n)。',
    points: [
      '单调栈求“每个数左右第一个比它大的位置”：弹出比当前小的元素，弹掉的答案就是当前元素。',
      '单调队列求滑动窗口最值：队首是答案，队尾进新元素前弹掉比它差的。',
      '队列里存下标而不是值，方便判断是否滑出窗口。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 1000005;
int a[N], q[N];                 // q 存下标

int main() {
    int n, k;
    scanf("%d%d", &n, &k);
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);

    int head = 0, tail = 0;
    for (int i = 1; i <= n; i++) {
        while (head < tail && q[head] <= i - k) head++;              // 滑出窗口
        while (head < tail && a[q[tail - 1]] >= a[i]) tail--;        // 维护递增
        q[tail++] = i;
        if (i >= k) printf("%d ", a[q[head]]);                       // 队首最小
    }
    printf("\\n");

    head = tail = 0;
    for (int i = 1; i <= n; i++) {
        while (head < tail && q[head] <= i - k) head++;
        while (head < tail && a[q[tail - 1]] <= a[i]) tail--;        // 维护递减
        q[tail++] = i;
        if (i >= k) printf("%d ", a[q[head]]);                       // 队首最大
    }
    printf("\\n");
    return 0;
}`,
    complexity: 'O(n)',
    problems: [
      { id: 'P1886', name: '滑动窗口 /【模板】单调队列', idea: '同时输出窗口最小值和最大值。' },
      { id: 'P5788', name: '【模板】单调栈', idea: '求每个数后面第一个更大的数的下标。' },
      { id: 'P1725', name: '琪露诺', idea: '单调队列优化 DP，转移窗口取最大值。' }
    ],
    traps: ['队列存下标，判断滑出用 q[head] <= i - k。', '单调栈里弹掉元素时要先记答案，别弹完就忘了。']
  },

  {
    id: 'algo-kmp', group: '字符串', title: 'KMP 字符串匹配', level: '提高',
    summary: '预处理模式串的“最长相同前后缀”（next 数组），失配时不回退主串指针，O(n+m)。',
    points: [
      'next[i] 表示 pattern[0..i] 的最长相等真前缀真后缀长度。',
      '匹配时若字符不同，就顺着 next 往回跳，而不是把 i 退回去。',
      '把模式串 + 分隔符 + 文本串拼起来跑一遍，next 等于模式串长度的位置就是一次出现。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

vector<int> buildNext(const string &p) {
    int m = p.size();
    vector<int> nxt(m, 0);
    for (int i = 1, j = 0; i < m; i++) {
        while (j && p[i] != p[j]) j = nxt[j - 1];
        if (p[i] == p[j]) j++;
        nxt[i] = j;
    }
    return nxt;
}

int main() {
    string s, p;
    cin >> s >> p;                       // 文本串、模式串
    vector<int> nxt = buildNext(p);

    for (int i = 0, j = 0; i < (int)s.size(); i++) {
        while (j && s[i] != p[j]) j = nxt[j - 1];
        if (s[i] == p[j]) j++;
        if (j == (int)p.size()) {
            printf("%d\\n", i - j + 2);   // 题目要求 1 开始的下标
            j = nxt[j - 1];
        }
    }

    for (int x : nxt) printf("%d ", x);  // 洛谷 P3375 还要输出 next 数组
    printf("\\n");
    return 0;
}`,
    complexity: 'O(n + m)',
    problems: [
      { id: 'P3375', name: '【模板】KMP字符串匹配', idea: '输出每次匹配的位置和 next 数组。' },
      { id: 'P4391', name: '[BOI2009] Radio Transmission', idea: '答案就是 n − next[n−1]，循环节结论。' }
    ],
    traps: ['next 数组的下标约定各家不同，抄模板前先看清是 0 开始还是 1 开始。', '匹配成功后要 j = nxt[j-1] 继续找下一次，不能直接 return。']
  },
  {
    id: 'algo-hash', group: '字符串', title: '字符串哈希', level: '普及+',
    summary: '把字符串映射成一个整数，比较两个子串是否相等只要 O(1)。',
    points: [
      '常用自然溢出：h[i] = h[i-1] * base + s[i]，用 unsigned long long 自动取模 2^64。',
      '子串哈希：h[r] − h[l−1] * base^(r−l+1)。',
      'base 取 131 或 13331，冲突概率很低。',
      '怕被卡就双哈希（两组 base/mod）或改用后缀数组。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
typedef unsigned long long ull;
const int N = 100005;
const ull BASE = 131;
ull h[N], pw[N];

int main() {
    string s;
    cin >> s;
    int n = s.size();
    s = " " + s;                       // 下标从 1 开始

    pw[0] = 1;
    for (int i = 1; i <= n; i++) {
        pw[i] = pw[i - 1] * BASE;
        h[i] = h[i - 1] * BASE + (ull)s[i];
    }

    auto get = [&](int l, int r) -> ull {
        return h[r] - h[l - 1] * pw[r - l + 1];
    };

    printf("%d\\n", (int)(get(1, 3) == get(4, 6)));  // 前 3 位与后 3 位是否相同
    printf("%llu\\n", get(1, n));
    return 0;
}`,
    complexity: '预处理 O(n)，查询 O(1)',
    problems: [
      { id: 'P3370', name: '【模板】字符串哈希', idea: '给 n 个字符串去重，哈希后排序统计。' },
      { id: 'P5270', name: '国境以南', idea: '哈希 + 枚举，判断前后缀拼接。' }
    ],
    traps: ['自然溢出在有些平台上等价于对 2^64 取模，是“被允许的溢出”，但不要依赖它做负数运算。', 'pw 数组要预处理到 n，别在查询里现算幂。']
  },
  {
    id: 'algo-trie', group: '字符串', title: 'Trie 字典树', level: '普及+',
    summary: '把字符串按字符逐层挂到树上，公共前缀只存一份。插入和查询都是 O(长度)。',
    points: [
      'son[u][c] 存“节点 u 走字符 c 到达的节点编号”，0 表示没有。',
      '每个节点可以顺便记 cnt（有几个串经过）、end（有几个串在这里结束）。',
      '小写字母 26 个，n 个长度 L 的串最多需要 n×L 个节点，数组要开够。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 100005;
int son[N][26], cnt[N], tot = 0;

void insert(const string &s) {
    int u = 0;
    for (char ch : s) {
        int c = ch - 'a';
        if (!son[u][c]) son[u][c] = ++tot;
        u = son[u][c];
        cnt[u]++;
    }
}

int query(const string &s) {          // 有多少个串以 s 为前缀
    int u = 0;
    for (char ch : s) {
        int c = ch - 'a';
        if (!son[u][c]) return 0;
        u = son[u][c];
    }
    return cnt[u];
}

int main() {
    int n, m;
    scanf("%d%d", &n, &m);
    char buf[100];
    for (int i = 0; i < n; i++) { scanf("%s", buf); insert(buf); }
    for (int i = 0; i < m; i++) {
        scanf("%s", buf);
        printf("%d\\n", query(buf));
    }
    return 0;
}`,
    complexity: 'O(总长度)',
    problems: [
      { id: 'P2580', name: '于是他错误的点名开始了', idea: 'Trie 记 end 计数，区分“没出现/出现过/重复点名”。' },
      { id: 'P8306', name: '【模板】字典树', idea: '统计有多少个串以查询串为前缀。' }
    ],
    traps: ['节点数组开小了会越界写坏内存，按 n × 最长长度估。', '多组数据要清空 son 数组，或用 tot 归零 + 只清用过的节点。']
  },

  {
    id: 'algo-fastpow', group: '数学', title: '快速幂', level: '普及',
    summary: '把指数二进制拆分，O(log b) 算出 a^b mod p，是所有“大指数取模”题的基础。',
    points: [
      '每一步把底数平方、指数减半，遇到奇数位就乘进答案。',
      '指数要用 long long，b 可能有 1e18。',
      '矩阵快速幂把“乘法”换成矩阵乘法，可以 O(k³ log n) 求递推第 n 项。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

long long qpow(long long a, long long b, long long mod) {
    long long r = 1 % mod;
    a %= mod;
    while (b) {
        if (b & 1) r = r * a % mod;
        a = a * a % mod;
        b >>= 1;
    }
    return r;
}

int main() {
    long long a, b, p;
    scanf("%lld%lld%lld", &a, &b, &p);
    printf("%lld^%lld mod %lld=%lld\\n", a, b, p, qpow(a, b, p));
    return 0;
}`,
    complexity: 'O(log b)',
    problems: [
      { id: 'P1226', name: '【模板】快速幂||取余运算', idea: '注意 b = 0、p = 1 的边界，答案要从 1 % p 开始。' },
      { id: 'P3390', name: '【模板】矩阵快速幂', idea: '把快速幂的乘法换成矩阵乘法。' }
    ],
    traps: ['r 要初始化为 1 % mod，mod = 1 时答案应为 0。', 'a * a 可能超过 long long，模数接近 1e9 时要用 __int128。']
  },
  {
    id: 'algo-gcd', group: '数学', title: 'gcd、exgcd 与乘法逆元', level: '提高',
    summary: 'gcd 求最大公约数；exgcd 解 ax + by = gcd(a,b)；逆元是“模意义下的除法”。',
    points: [
      'gcd(a, b) = gcd(b, a % b)，边界 gcd(a, 0) = a。',
      'exgcd 能求出一组整数解 x, y，通解是 x + k·(b/g)、y − k·(a/g)。',
      'a 在模 p 下的逆元 = a^(p−2) mod p（p 为质数），也可用 exgcd 解 ax ≡ 1 (mod p)。',
      '裴蜀定理：ax + by = c 有整数解当且仅当 gcd(a,b) 整除 c。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

long long exgcd(long long a, long long b, long long &x, long long &y) {
    if (!b) { x = 1; y = 0; return a; }
    long long g = exgcd(b, a % b, y, x);
    y -= a / b * x;
    return g;
}

int main() {
    long long a, b;
    scanf("%lld%lld", &a, &b);
    long long x, y;
    long long g = exgcd(a, b, x, y);
    printf("gcd=%lld, x=%lld, y=%lld\\n", g, x, y);

    // 求 a 在模 b 下的逆元（要求 gcd(a,b)=1）
    long long inv = (x % b + b) % b;
    printf("inv=%lld, check=%lld\\n", inv, a * inv % b);
    return 0;
}`,
    complexity: 'O(log min(a,b))',
    problems: [
      { id: 'P1082', name: '[NOIP2012] 同余方程', idea: '解 ax ≡ 1 (mod b)，exgcd 直接出答案。' },
      { id: 'P3811', name: '【模板】乘法逆元', idea: '线性递推求 1..n 的逆元，O(n)。' },
      { id: 'P4549', name: '【模板】裴蜀定理', idea: '所有数加减能得到的最小正整数就是 gcd。' }
    ],
    traps: ['exgcd 的递归写法里 y -= a/b*x 用的是交换后的 x，抄的时候别改顺序。', '逆元要求 gcd(a,p)=1，p 不是质数时不能用费马小定理。']
  },
  {
    id: 'algo-prime', group: '数学', title: '素数筛与质因数分解', level: '普及',
    summary: '线性筛在 O(n) 内求出所有素数和最小质因子，是数论题的第一步。',
    points: [
      '埃氏筛：对每个素数，把它的倍数标记为合数，O(n log log n)。',
      '线性筛：每个合数只被它的最小质因子筛一次，O(n)。',
      '筛的同时记下最小质因子，就能 O(log n) 分解质因数。',
      '判断单个数是否素数只需试除到 √n。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 10000005;
int primes[N / 10], cnt = 0;
bool comp[N];

int main() {
    int n;
    scanf("%d", &n);

    for (int i = 2; i <= n; i++) {
        if (!comp[i]) primes[cnt++] = i;
        for (int j = 0; j < cnt && i * primes[j] <= n; j++) {
            comp[i * primes[j]] = true;
            if (i % primes[j] == 0) break;   // 保证每个合数只被最小质因子筛一次
        }
    }

    printf("素数个数: %d\\n", cnt);
    printf("前 5 个: ");
    for (int i = 0; i < min(cnt, 5); i++) printf("%d ", primes[i]);
    printf("\\n");
    return 0;
}`,
    complexity: 'O(n)',
    problems: [
      { id: 'P3383', name: '【模板】线性筛素数', idea: '直接套模板，注意询问次数多要用快读。' },
      { id: 'P1218', name: '[USACO1.5] 特殊的质数肋骨', idea: '边搜边判素数，剪枝很有效。' }
    ],
    traps: ['i * primes[j] 会超过 int，n 大时用 long long 或先判 i > n / primes[j]。', 'comp[0] 与 comp[1] 要单独处理为“非素数”。']
  }
]);
