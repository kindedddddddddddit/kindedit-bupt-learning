/* 洛谷算法手册 · 上篇：起步、查找排序、贪心递推、搜索
   每条 code 都是可直接编译运行的完整程序，已在 g++ 16 下编译通过 */
window.CPP_ALGO = [
  {
    id: 'algo-scale', group: '起步', title: '看数据范围选算法', level: '入门',
    summary: '拿到题先看 n 和数据范围，再决定写什么复杂度的算法——这是最省时间的一步，比背模板重要得多。',
    points: [
      '把 n 代入估算：1 秒大约能跑 1e8 次简单运算，超了就会 TLE。',
      '先想最暴力的做法，再看能不能降到下一档；降不下来就换思路。',
      '答案范围也要看：n ≤ 1e5 每个数 ≤ 1e9，和会到 1e14，必须 long long。'
    ],
    table: {
      head: ['n 的范围', '可以接受的复杂度', '典型做法'],
      rows: [
        ['n ≤ 10', 'O(n!)', '全排列、暴力搜'],
        ['n ≤ 20', 'O(2^n)', '状压 DP、子集枚举'],
        ['n ≤ 100', 'O(n^3)', 'Floyd、区间 DP'],
        ['n ≤ 2000', 'O(n^2)', '二维 DP、朴素最短路'],
        ['n ≤ 1e5', 'O(n log n)', '排序、二分、线段树、堆'],
        ['n ≤ 1e6', 'O(n)', '前缀和、双指针、线性筛'],
        ['n ≤ 1e8', 'O(n) 且常数极小', '快读 + 简单循环']
      ]
    },
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    scanf("%d", &n);
    long long s = 0;
    for (int i = 1; i <= n; i++) s += i;   // 1+2+...+n
    // n = 1e9 时 s ≈ 5e17，int 早就溢出了，所以用 long long
    printf("%lld\\n", s);
    return 0;
}`,
    complexity: 'O(n)',
    problems: [
      { id: 'P1001', name: 'A + B Problem', idea: '最基础的输入输出，先把编译器环境跑通。' },
      { id: 'P1000', name: '超级玛丽游戏', idea: '纯输出题，练格式与换行，不涉及算法。' }
    ],
    traps: ['int 上限约 2.1e9，题目只要出现“求和”就先想 long long。', '多组数据时记得每组都把数组、标记清干净。']
  },
  {
    id: 'algo-io', group: '起步', title: '快速读入与输出', level: '入门',
    summary: '数据到 1e6 时，cin 不关同步就会超时；手写 getchar 快读还能再快一截。',
    points: [
      '第一招：ios::sync_with_stdio(false); cin.tie(nullptr); 写在 main 开头。',
      '第二招：手写 readInt()，逐字符解析，比格式化输入快一倍以上。',
      '输出多时用 "\\n" 代替 endl，或统一攒进字符串一次输出。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int readInt() {
    int x = 0, f = 1;
    char c = getchar();
    while ((c < '0' || c > '9') && c != '-') {
        if (c == EOF) return 0;      // 读到文件尾要退出，否则死循环
        c = getchar();
    }
    if (c == '-') { f = -1; c = getchar(); }
    while (c >= '0' && c <= '9') {
        x = x * 10 + (c - '0');
        c = getchar();
    }
    return x * f;
}

int main() {
    int n = readInt();
    long long s = 0;
    for (int i = 0; i < n; i++) s += readInt();
    printf("%lld\\n", s);
    return 0;
}`,
    complexity: 'O(输入长度)',
    problems: [
      { id: 'P1001', name: 'A + B Problem', idea: '用快读重写一遍，对比运行时间。' },
      { id: 'P2249', name: '【深基13.例1】查找', idea: '输入量大，适合练快读 + 二分。' }
    ],
    traps: ['关了同步后不要再混用 scanf/printf 读同一个流，顺序会乱。', 'freopen 重定向后 getchar 读的是文件，本地调试别忘了改回来。']
  },
  {
    id: 'algo-prefix', group: '起步', title: '前缀和', level: '普及',
    summary: '把“区间求和”从 O(n) 降到 O(1)：预处理 s[i] = a[1]+…+a[i]，查询就是 s[r] − s[l−1]。',
    points: [
      '一维：s[i] = s[i-1] + a[i]，区间和 = s[r] - s[l-1]。',
      '二维：s[i][j] = s[i-1][j] + s[i][j-1] - s[i-1][j-1] + a[i][j]，子矩阵用容斥减。',
      '前缀和还能求“有多少个前缀满足条件”，配合 map 计数（如求和为 k 的子数组个数）。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 100005;
long long s[N];                 // s[i] = a[1] + ... + a[i]

int main() {
    int n, m;
    scanf("%d%d", &n, &m);
    for (int i = 1; i <= n; i++) {
        int x;
        scanf("%d", &x);
        s[i] = s[i - 1] + x;    // 一边读一边累加
    }
    while (m--) {
        int l, r;
        scanf("%d%d", &l, &r);
        printf("%lld\\n", s[r] - s[l - 1]);
    }
    return 0;
}`,
    complexity: '预处理 O(n)，每次查询 O(1)',
    problems: [
      { id: 'P1115', name: '最大子段和', idea: '枚举右端点，用前缀和减掉“最小的前缀”。' },
      { id: 'P2004', name: '领地选择', idea: '二维前缀和模板，注意容斥的加减号。' },
      { id: 'P2367', name: '语文成绩', idea: '差分 + 前缀和还原，和本题互为逆运算。' }
    ],
    traps: ['下标从 1 开始，s[0] = 0，能省掉一堆边界判断。', '和可能超过 int，前缀和数组开 long long。']
  },
  {
    id: 'algo-diff', group: '起步', title: '差分', level: '普及',
    summary: '把“区间加同一个值”从 O(n) 降到 O(1)：改两个端点，最后前缀和还原。',
    points: [
      '差分数组 d[i] = a[i] - a[i-1]；对 [l, r] 全体加 v，就是 d[l] += v, d[r+1] -= v。',
      '所有操作做完再求一遍前缀和，就得到最终数组。',
      '差分也用于“统计每个点被多少区间覆盖”，此时 d 里只记 +1 / -1。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 100005;
int a[N], d[N];

int main() {
    int n, m;
    scanf("%d%d", &n, &m);
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    for (int i = 1; i <= n; i++) d[i] = a[i] - a[i - 1];   // 建差分

    while (m--) {
        int l, r, v;
        scanf("%d%d%d", &l, &r, &v);
        d[l] += v;
        d[r + 1] -= v;             // r+1 可能等于 n+1，数组开大一点
    }

    int cur = 0;
    for (int i = 1; i <= n; i++) {
        cur += d[i];               // 前缀和还原
        printf("%d ", cur);
    }
    return 0;
}`,
    complexity: '每次修改 O(1)，最后还原 O(n)',
    problems: [
      { id: 'P2367', name: '语文成绩', idea: '区间加、最后输出，最裸的差分。' },
      { id: 'P5019', name: '铺设道路', idea: '把“每天填一段”看成差分，答案是所有正差分之和。' },
      { id: 'P1969', name: '积木大赛', idea: '与铺设道路同题，练“差分正项求和”的结论。' }
    ],
    traps: ['r + 1 会用到 n + 1，数组要开到 n + 2。', '差分与前缀和是互逆操作，别把两个数组搞混。']
  },

  {
    id: 'algo-sort', group: '查找与排序', title: '排序与离散化', level: '普及',
    summary: '排序本身很少是答案，但它常常是二分、双指针、离散化的前置步骤。',
    points: [
      '多关键字排序：先比第一关键字，相等再比第二关键字。',
      '离散化：值域很大（1e9）但个数不多（1e5）时，把值映射成 1..m 的名次再处理。',
      '离散化三步：排序 → 去重 → lower_bound 查名次。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    scanf("%d", &n);
    vector<int> a(n), xs;
    for (int i = 0; i < n; i++) { scanf("%d", &a[i]); xs.push_back(a[i]); }

    sort(xs.begin(), xs.end());                                  // 1. 排序
    xs.erase(unique(xs.begin(), xs.end()), xs.end());            // 2. 去重

    for (int i = 0; i < n; i++) {
        int id = lower_bound(xs.begin(), xs.end(), a[i]) - xs.begin() + 1;  // 3. 查名次
        printf("%d ", id);
    }
    printf("\\n");
    printf("不同的值共 %d 个\\n", (int)xs.size());
    return 0;
}`,
    complexity: 'O(n log n)',
    problems: [
      { id: 'P1177', name: '【模板】快速排序', idea: '直接 sort 即可 AC，用来确认排序写法。' },
      { id: 'P1093', name: '奖学金', idea: '多关键字排序：总分降序、语文降序、学号升序。' },
      { id: 'P1908', name: '逆序对', idea: '归并排序或树状数组；离散化后更好写。' }
    ],
    traps: ['排序比较函数相等时必须返回 false，写 <= 会数组越界。', '离散化后原值就丢了，要用时记得先存一份。']
  },
  {
    id: 'algo-bsearch', group: '查找与排序', title: '二分查找（手写边界）', level: '普及',
    summary: '在有序区间里每次砍一半。手写二分的难点不在思路，而在 l、r、mid 的边界。',
    points: [
      '统一用“答案在 [l, r)”的写法：while (l < r)，mid = l + (r-l)/2，能避免死循环。',
      '求第一个 ≥ x：a[mid] >= x 时 r = mid，否则 l = mid + 1。',
      '求最后一个 ≤ x：a[mid] <= x 时 l = mid + 1，答案在 l-1。',
      'mid 写成 l + (r - l) / 2，防止 l + r 溢出。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 100005;
int a[N];

// 第一个 >= x 的下标；不存在返回 n
int lowerBound(int n, int x) {
    int l = 0, r = n;              // 答案范围 [l, r)
    while (l < r) {
        int mid = l + (r - l) / 2;
        if (a[mid] >= x) r = mid;  // mid 可能是答案，保留
        else l = mid + 1;          // mid 不可能是答案，丢掉
    }
    return l;
}

int main() {
    int n, m;
    scanf("%d%d", &n, &m);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    while (m--) {
        int x;
        scanf("%d", &x);
        int p = lowerBound(n, x);
        if (p < n && a[p] == x) printf("%d\\n", p + 1);  // 题目多用 1 开始的下标
        else printf("-1\\n");
    }
    return 0;
}`,
    complexity: 'O(log n)',
    problems: [
      { id: 'P2249', name: '【深基13.例1】查找', idea: '找第一个等于 x 的位置，最标准的二分入门。' },
      { id: 'P1102', name: 'A-B 数对', idea: '排序后对每个数二分找 A-B=C 的搭档。' },
      { id: 'P1678', name: '烦恼的高考志愿', idea: '二分找最接近的分数线，注意左右两个候选都要看。' }
    ],
    traps: ['while (l <= r) 与 while (l < r) 的 mid 更新方式必须配套，混用会死循环。', '答案可能落在 n（全都比 x 小），取 a[p] 前要判 p < n。']
  },
  {
    id: 'algo-bsearch-answer', group: '查找与排序', title: '二分答案', level: '普及+',
    summary: '当“求最大/最小的可行值”且可行性随值单调时，不去推公式，直接二分这个值再写 check。',
    points: [
      '两个前提：答案有上下界；check(x) 随 x 单调（真→真→假，或假→假→真）。',
      '套路：二分答案 mid，写一个 O(n) 的 check(mid)，总复杂度 O(n log 值域)。',
      '求“最大可行”用 ans 记录 + l = mid + 1；求“最小可行”用 ans 记录 + r = mid - 1。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 1000005;
int n;
long long m, h[N];

// 高度为 H 时能砍到多少木材
bool check(int H) {
    long long s = 0;
    for (int i = 0; i < n; i++)
        if (h[i] > H) s += h[i] - H;
    return s >= m;
}

int main() {
    scanf("%d%lld", &n, &m);
    int maxh = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &h[i]);
        if (h[i] > maxh) maxh = (int)h[i];
    }

    int l = 0, r = maxh, ans = 0;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (check(mid)) { ans = mid; l = mid + 1; }  // 可行，试着再高一点
        else r = mid - 1;
    }
    printf("%d\\n", ans);
    return 0;
}`,
    complexity: 'O(n log maxh)',
    problems: [
      { id: 'P1873', name: '砍树', idea: '最经典的二分答案：高度越高，砍到的木材越少。' },
      { id: 'P1182', name: '数列分段 Section II', idea: '二分“最大段和”，check 里贪心分段。' },
      { id: 'P2678', name: '跳石头', idea: '二分“最短跳跃距离”，check 里数要搬走的石头。' },
      { id: 'P2440', name: '木材加工', idea: '二分每段长度，check 里算能切几段。' }
    ],
    traps: ['check 里的累加要用 long long，1e5 个 1e9 会溢出 int。', '二分上界别只开到 1e9，可能是答案的答案（如“最多搬几块”）要开到 n。']
  },
  {
    id: 'algo-twopointers', group: '查找与排序', title: '双指针与滑动窗口', level: '普及+',
    summary: '两个下标同向扫描，把 O(n²) 的区间枚举降成 O(n)。前提是“区间扩大/缩小时答案单调”。',
    points: [
      '滑动窗口：右端点扩张，不满足条件时左端点收缩，全程每个元素最多进出各一次。',
      '常见形态：最短的“和 ≥ S”子数组、最长的不含重复字符子串、定长窗口最大值。',
      '双指针也用于有序数组的两数之和（一个头一个尾往中间夹）。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 100005;
int a[N];

int main() {
    int n;
    long long s;
    scanf("%d%lld", &n, &s);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    int l = 0, ans = n + 1;
    long long sum = 0;
    for (int r = 0; r < n; r++) {
        sum += a[r];                       // 右端扩张
        while (sum >= s) {                 // 满足条件就尽量缩
            ans = min(ans, r - l + 1);
            sum -= a[l++];
        }
    }
    printf("%d\\n", ans == n + 1 ? 0 : ans);
    return 0;
}`,
    complexity: 'O(n)',
    problems: [
      { id: 'P1638', name: '逛画展', idea: '最短的包含全部画家的区间，标准滑动窗口。' },
      { id: 'P1102', name: 'A-B 数对', idea: '排序后双指针统计差值等于 C 的对数。' },
      { id: 'P3143', name: 'Diamond Collector S', idea: '排序后两个方向各跑一次双指针。' }
    ],
    traps: ['窗口收缩用 while 不是 if，一次可能要缩很多步。', '左右指针只增不减，别再写 for 里套 for 退化成 O(n²)。']
  },

  {
    id: 'algo-greedy', group: '贪心与递推', title: '贪心', level: '普及+',
    summary: '每步都选当前看起来最好的，且要能证明“局部最优能推出全局最优”。证不出来就换 DP。',
    points: [
      '区间调度：按右端点排序，能选就选，得到最多的不相交区间。',
      '合并果子：每次取最小的两堆合并（用小根堆），总代价最小。',
      '排序不等式：大的配大的（或大的配小的），取决于题目要最大化还是最小化。',
      '贪心最常见的错法是“按左端点排序”或“按长度排序”，选错关键字直接 WA。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    scanf("%d", &n);
    vector<pair<int,int>> seg(n);   // {右端点, 左端点}
    for (int i = 0; i < n; i++) scanf("%d%d", &seg[i].second, &seg[i].first);
    sort(seg.begin(), seg.end());    // 按右端点升序

    int cnt = 0, last = INT_MIN;
    for (auto &s : seg) {
        if (s.second >= last) {      // 与上一个不重叠
            cnt++;
            last = s.first;          // 更新“上一个的右端点”
        }
    }
    printf("%d\\n", cnt);
    return 0;
}`,
    complexity: 'O(n log n)（排序占主导）',
    problems: [
      { id: 'P1803', name: '凌乱的yyy / 线段覆盖', idea: '按右端点排序的区间调度模板题。' },
      { id: 'P1090', name: '合并果子', idea: '小根堆每次取两个最小，累加合并代价。' },
      { id: 'P1223', name: '排队接水', idea: '按接水时间升序，总等待时间最小（排序不等式）。' },
      { id: 'P1094', name: '纪念品分组', idea: '排序后双指针，最大配最小。' }
    ],
    traps: ['贪心要能说清“为什么这样选不会更差”，说不清就老老实实写 DP。', '按右端点排序后判断条件写 >= 还是 > 取决于“端点能否重合”，看清题意。']
  },
  {
    id: 'algo-recursion', group: '贪心与递推', title: '递推与记忆化', level: '普及',
    summary: '把大问题拆成同类的子问题：能自底向上填表就是递推，自顶向下加缓存就是记忆化搜索。',
    points: [
      '先写状态：f[i] 表示“前 i 个/到第 i 步”的答案，再写转移方程。',
      '记忆化 = 递归 + 一个 memo 数组，访问过就直接返回，复杂度与递推相同。',
      '边界一定要写全：f[0]、f[1] 通常是手工填的。',
      '结果增长快时（斐波那契、方案数）要开 long long 或取模。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 100;
long long memo[N];

long long fib(int n) {
    if (n <= 1) return n;
    if (memo[n]) return memo[n];        // 算过就直接用
    return memo[n] = fib(n - 1) + fib(n - 2);
}

int main() {
    int n;
    scanf("%d", &n);
    printf("%lld\\n", fib(n));

    // 等价的递推写法
    long long f[N] = {0, 1};
    for (int i = 2; i <= n; i++) f[i] = f[i - 1] + f[i - 2];
    printf("%lld\\n", f[n]);
    return 0;
}`,
    complexity: 'O(n)（朴素递归是 O(2^n)）',
    problems: [
      { id: 'P1255', name: '数楼梯', idea: 'f[i] = f[i-1] + f[i-2]，答案很大要配合高精度。' },
      { id: 'P1028', name: '数的计算', idea: '递推计数，f[i] 由更小的数累加而来。' },
      { id: 'P1044', name: '栈', idea: '卡特兰数，递推式 f[i] = Σ f[j]·f[i-1-j]。' }
    ],
    traps: ['memo 初值 0 与“答案就是 0”冲突时，改用 -1 标记未访问。', '递归深度上万会爆栈，改成递推或加大栈空间。']
  },

  {
    id: 'algo-dfs', group: '搜索', title: 'DFS 与剪枝', level: '普及+',
    summary: '一条路走到黑，走不通就回退。搜索树大的题必须剪枝，否则必然超时。',
    points: [
      '标准结构：判断边界 → 枚举下一步 → 标记 → 递归 → 撤销标记。',
      '剪枝三类：可行性剪枝（已经不可能满足条件）、最优性剪枝（已经比当前最优差）、顺序剪枝（先搜更容易出解的分支）。',
      '去重技巧：有重复元素的全排列，先排序，再规定“相同的数只按顺序取”。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int n, ans = 0;
bool col[30], d1[60], d2[60];        // 列、主对角线、副对角线

void dfs(int row) {
    if (row == n) { ans++; return; }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[row + c] || d2[row - c + n]) continue;   // 剪枝：冲突直接跳过
        col[c] = d1[row + c] = d2[row - c + n] = true;
        dfs(row + 1);
        col[c] = d1[row + c] = d2[row - c + n] = false;           // 回溯
    }
}

int main() {
    scanf("%d", &n);
    dfs(0);
    printf("%d\\n", ans);
    return 0;
}`,
    complexity: 'O(n!) 级别，靠剪枝压下来',
    problems: [
      { id: 'P1219', name: '八皇后', idea: '经典回溯，注意输出前三个解。' },
      { id: 'P1706', name: '全排列问题', idea: 'DFS 枚举排列，或用 next_permutation。' },
      { id: 'P2404', name: '自然数的拆分问题', idea: '规定“下一个数不小于上一个”来去重。' }
    ],
    traps: ['标记一定要撤销，否则后面的分支会被错误地挡住。', '递归层数 = 搜索深度，n 大到 20 以上就要考虑换算法。']
  },
  {
    id: 'algo-bfs', group: '搜索', title: 'BFS 与最短路', level: '普及+',
    summary: '一层一层往外扩，第一次到达某个点时的步数就是最短步数（边权都为 1 时）。',
    points: [
      '队列存“待扩展的状态”，入队时立刻标记访问，避免重复入队。',
      '网格题四个方向用 dx/dy 数组，八个方向就写 8 组。',
      '要输出路径就记一个 pre 数组，最后从终点倒推。',
      '边权只有 0 和 1 时用 0-1 BFS（双端队列），比 Dijkstra 快。'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
const int N = 405;
int n, m, sx, sy, ex, ey;
int dis[N][N];
char g[N][N];
int dx[8] = {-2, -2, -1, -1, 1, 1, 2, 2};
int dy[8] = {-1, 1, -2, 2, -2, 2, -1, 1};

int main() {
    scanf("%d%d", &n, &m);
    for (int i = 1; i <= n; i++) scanf("%s", g[i] + 1);
    sx = sy = 1;                     // 以 (1,1) 为起点演示
    memset(dis, -1, sizeof(dis));

    queue<pair<int,int>> q;
    q.push({sx, sy});
    dis[sx][sy] = 0;

    while (!q.empty()) {
        auto [x, y] = q.front(); q.pop();
        for (int k = 0; k < 8; k++) {
            int nx = x + dx[k], ny = y + dy[k];
            if (nx < 1 || nx > n || ny < 1 || ny > m) continue;
            if (g[nx][ny] == '#' || dis[nx][ny] != -1) continue;
            dis[nx][ny] = dis[x][y] + 1;
            q.push({nx, ny});
        }
    }

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) printf("%d ", dis[i][j]);
        printf("\\n");
    }
    return 0;
}`,
    complexity: 'O(n·m)',
    problems: [
      { id: 'P1443', name: '马的遍历', idea: '八方向 BFS 模板，输出每个格子的最少步数。' },
      { id: 'P1135', name: '奇怪的电梯', idea: '一维状态 BFS，注意楼层边界。' },
      { id: 'P1162', name: '填涂颜色', idea: '从外圈灌水 BFS，没被灌到的 0 就是被包围的。' }
    ],
    traps: ['入队时就标记，出队再标记会让同一状态重复入队，内存和时间的双重浪费。', 'dis 初始化成 -1 表示未访问，和“距离为 0”区分开。']
  }
];
