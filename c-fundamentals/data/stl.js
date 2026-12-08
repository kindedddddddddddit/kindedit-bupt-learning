/* STL 速查：容器 / 算法 / 迭代器与技巧
   每条 code 都是可直接编译运行的完整程序，验证过 g++ 16 */
window.CPP_STL = [
  /* ---------------- 容器 ---------------- */
  {
    id: 'stl-vector', group: '容器', title: 'vector 动态数组', level: '必会',
    summary: '最常用的容器：尾部增删 O(1)，随机访问 O(1)，中间插入删除 O(n)。算法题里的“数组”基本都用它。',
    syntax: [
      { sig: 'vector<int> v;', note: '空数组' },
      { sig: 'vector<int> v(n, x);', note: 'n 个 x' },
      { sig: 'vector<int> v{1, 2, 3};', note: '初始化列表' },
      { sig: 'v.push_back(x) / v.pop_back()', note: '尾部增删' },
      { sig: 'v.size() / v.empty() / v.clear()', note: '大小、判空、清空' },
      { sig: 'v.resize(n) / v.assign(n, x)', note: '改大小 / 重填' },
      { sig: 'v.begin() / v.end()', note: '首尾迭代器，配合算法用' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<int> a(3, 7);            // 3 个 7
    vector<int> v{5, 1, 4};
    v.push_back(2);
    cout << v.size() << " " << v[0] << " " << v.back() << "\\n";  // 4 5 2
    v.pop_back();
    sort(v.begin(), v.end());
    for (int x : v) cout << x << " ";   // 1 4 5
    cout << "\\n";

    vector<vector<int>> g(3);       // 二维：3 行，每行空
    g[0].push_back(9);
    cout << g.size() << " " << g[0][0] << "\\n";  // 3 9

    a.resize(1);
    cout << a.size() << "\\n";       // 1
    return 0;
}`,
    tips: [
      '提前 reserve(n) 能避免反复扩容，n 已知时建议写。',
      'v[i] 不检查越界，v.at(i) 越界会抛异常；调试期可以用 at。',
      'vector<bool> 是特化版本，取元素得到的是代理对象，别对它取地址。'
    ],
    complexity: '尾部插入均摊 O(1)，随机访问 O(1)，中间插删 O(n)'
  },
  {
    id: 'stl-array', group: '容器', title: 'array 定长数组', level: '可选',
    summary: '长度编译期固定的数组，比裸数组安全（不会退化成指针），支持 size() 和范围 for。',
    syntax: [
      { sig: 'array<int, 5> a{};', note: '5 个 0' },
      { sig: 'a.size() / a.fill(x)', note: '元素个数 / 全部赋 x' },
      { sig: 'a.begin() / a.end()', note: '可直接传给 sort' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    array<int, 5> a{};            // 全部初始化为 0
    a.fill(3);
    a[1] = 9;
    int s = 0;
    for (int x : a) s += x;
    cout << a.size() << " " << s << "\\n";   // 5 21
    sort(a.begin(), a.end());
    cout << a.front() << " " << a.back() << "\\n"; // 3 9
    return 0;
}`,
    tips: [
      '作为函数参数时不会退化成指针，sizeof 仍然正确。',
      '长度必须是编译期常量，动态长度还是用 vector。'
    ],
    complexity: '全部操作与裸数组相同'
  },
  {
    id: 'stl-deque', group: '容器', title: 'deque 双端队列', level: '可选',
    summary: '两端都能 O(1) 增删，也支持随机访问；单调队列、0-1 BFS 常用它。',
    syntax: [
      { sig: 'deque<int> q;', note: '空' },
      { sig: 'q.push_back(x) / q.push_front(x)', note: '两端进' },
      { sig: 'q.pop_back() / q.pop_front()', note: '两端出' },
      { sig: 'q.front() / q.back() / q[i]', note: '访问' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    deque<int> q;
    q.push_back(2);
    q.push_back(3);
    q.push_front(1);
    cout << q.front() << " " << q.back() << "\\n";  // 1 3
    q.pop_front();
    cout << q.size() << " " << q[0] << "\\n";       // 2 2
    return 0;
}`,
    tips: [
      'deque 的内存不是连续的，别把 &q[0] 当数组首地址传出去。',
      '只需要队尾进、队头出时，queue 语义更清楚。'
    ],
    complexity: '两端插删 O(1)，随机访问 O(1)'
  },
  {
    id: 'stl-stack', group: '容器', title: 'stack 栈', level: '必会',
    summary: '后进先出（LIFO）。括号匹配、表达式求值、DFS 非递归、单调栈都用它。',
    syntax: [
      { sig: 'stack<int> st;', note: '空栈' },
      { sig: 'st.push(x) / st.pop()', note: '入栈 / 出栈（pop 无返回值）' },
      { sig: 'st.top() / st.empty() / st.size()', note: '取栈顶 / 判空 / 大小' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s = "([]{})";
    stack<char> st;
    bool ok = true;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) { ok = false; break; }
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) { ok = false; break; }
        }
    }
    if (!st.empty()) ok = false;
    cout << (ok ? "匹配" : "不匹配") << "\\n";
    return 0;
}`,
    tips: [
      'pop() 不返回值，要取值必须先 top() 再 pop()。',
      'top() 前必须判空，空栈取顶是未定义行为。'
    ],
    complexity: '每次操作 O(1)'
  },
  {
    id: 'stl-queue', group: '容器', title: 'queue 队列', level: '必会',
    summary: '先进先出（FIFO）。BFS 的标准容器。',
    syntax: [
      { sig: 'queue<int> q;', note: '空队列' },
      { sig: 'q.push(x) / q.pop()', note: '入队 / 出队' },
      { sig: 'q.front() / q.back()', note: '队头 / 队尾' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    queue<int> q;
    for (int i = 1; i <= 3; i++) q.push(i);
    while (!q.empty()) {
        cout << q.front() << " ";
        q.pop();
    }
    cout << "\\n";   // 1 2 3
    return 0;
}`,
    tips: [
      'BFS 里记得入队时立刻打 vis 标记，否则同一层会重复入队、内存爆炸。',
      '要按“层”处理时，先记下 q.size() 再循环那么多次。'
    ],
    complexity: '每次操作 O(1)'
  },
  {
    id: 'stl-priority-queue', group: '容器', title: 'priority_queue 优先队列（堆）', level: '必会',
    summary: '默认大根堆，取最大值 O(1)、插入删除 O(log n)。Dijkstra、合并果子、贪心都靠它。',
    syntax: [
      { sig: 'priority_queue<int> pq;', note: '大根堆' },
      { sig: 'priority_queue<int, vector<int>, greater<int>> pq;', note: '小根堆' },
      { sig: 'pq.push(x) / pq.pop() / pq.top()', note: '插入 / 弹出堆顶 / 取堆顶' },
      { sig: 'priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;', note: '按 first 再按 second 的小根堆' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    priority_queue<int> big;                       // 大根堆
    priority_queue<int, vector<int>, greater<int>> small; // 小根堆
    for (int x : {5, 1, 4, 2}) { big.push(x); small.push(x); }
    cout << big.top() << " " << small.top() << "\\n";  // 5 1

    // 带权最短路常用：pair 默认按 first 小的在前
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;
    pq.push({3, 1});
    pq.push({1, 2});
    cout << pq.top().first << " " << pq.top().second << "\\n"; // 1 2
    return 0;
}`,
    tips: [
      '自定义结构体要重载 operator<，而且语义是“反的”：return a.w > b.w; 才是小根堆。',
      '要修改堆中元素只能“重新 push 一份”，Dijkstra 里靠这个做懒惰删除。'
    ],
    complexity: 'push / pop O(log n)，top O(1)'
  },
  {
    id: 'stl-set', group: '容器', title: 'set 有序集合', level: '必会',
    summary: '自动去重并升序排列，基于红黑树；查找、插入、删除都是 O(log n)。',
    syntax: [
      { sig: 'set<int> s;', note: '空集合' },
      { sig: 's.insert(x)', note: '插入（已存在则无效）' },
      { sig: 's.erase(x) / s.erase(it)', note: '按值 / 按迭代器删' },
      { sig: 's.count(x) / s.find(x)', note: '是否存在 / 找迭代器' },
      { sig: 's.lower_bound(x) / s.upper_bound(x)', note: '第一个 ≥x / 第一个 >x' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    set<int> s;
    for (int x : {3, 1, 4, 1, 5}) s.insert(x);
    cout << s.size() << "\\n";              // 4，自动去重
    for (int x : s) cout << x << " ";       // 1 3 4 5
    cout << "\\n";

    auto it = s.lower_bound(3);
    cout << *it << " ";
    cout << (s.count(9) ? "有" : "无") << "\\n";  // 3 无
    s.erase(3);
    cout << s.size() << "\\n";              // 3
    return 0;
}`,
    tips: [
      'set 不能用 s[i] 下标访问，只能靠迭代器。',
      '要允许重复值就用 multiset；只想判重且不在乎顺序用 unordered_set 更快。',
      '删除时先 find 再 erase(it)，直接 erase(x) 会把所有等于 x 的都删掉（multiset 里尤其要注意）。'
    ],
    complexity: '增删查 O(log n)'
  },
  {
    id: 'stl-map', group: '容器', title: 'map 有序映射', level: '必会',
    summary: '键值对，按键升序排列，O(log n)。统计出现次数、离散化、按 key 查值都用它。',
    syntax: [
      { sig: 'map<string, int> mp;', note: '空映射' },
      { sig: 'mp[key] = v', note: '写入（key 不存在会先插入 0）' },
      { sig: 'mp.count(key) / mp.find(key)', note: '是否存在 / 找迭代器' },
      { sig: 'mp.erase(key)', note: '删除' },
      { sig: 'for (auto &p : mp)', note: 'p.first 是 key，p.second 是 value' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s = "hello";
    map<char, int> cnt;
    for (char c : s) cnt[c]++;
    for (auto &p : cnt) cout << p.first << p.second << " ";  // e1 h1 l2 o1
    cout << "\\n";

    cout << cnt['z'] << "\\n";   // 0，注意：这一步把 z 插进去了
    cout << cnt.size() << "\\n"; // 5

    map<int, string> name;
    name[2] = "李四";
    name[1] = "张三";
    for (auto &p : name) cout << p.first << p.second << " "; // 1张三 2李四
    cout << "\\n";
    return 0;
}`,
    tips: [
      'mp[k] 在 k 不存在时会插入默认值，只想查询用 find / count，别用 []。',
      'map 的 key 必须能比较（内置 <），自定义结构体要重载 operator<。',
      '只要哈希不要顺序时用 unordered_map，平均 O(1)。'
    ],
    complexity: '增删查 O(log n)'
  },
  {
    id: 'stl-unordered', group: '容器', title: 'unordered_map / unordered_set 哈希表', level: '常用',
    summary: '不排序、平均 O(1) 的映射与集合，适合大量判重与计数。',
    syntax: [
      { sig: 'unordered_map<int, int> mp;', note: '哈希映射' },
      { sig: 'mp.reserve(n)', note: '预分配桶，防止被卡' },
      { sig: 'unordered_set<int> st;', note: '哈希集合' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    unordered_map<long long, int> mp;
    mp.reserve(1024);
    long long a[] = {10, 20, 10, 30};
    for (long long x : a) mp[x]++;
    cout << mp[10] << " " << mp.size() << "\\n";  // 2 3

    unordered_set<int> st{1, 2, 2, 3};
    cout << st.size() << " " << st.count(2) << "\\n"; // 3 1
    return 0;
}`,
    tips: [
      '哈希表可能被特殊数据卡成 O(n)，Codeforces 上的经典 hack；洛谷一般不会，但 reserve 一下更稳。',
      '遍历顺序不确定，需要有序输出要先排序或改用 map。'
    ],
    complexity: '平均 O(1)，最坏 O(n)'
  },
  {
    id: 'stl-pair', group: '容器', title: 'pair / tuple 二元组与多元组', level: '必会',
    summary: '把两个（或多个）值打包成一个整体，自带字典序比较，排序、存边、优先队列都好用。',
    syntax: [
      { sig: 'pair<int,int> p{1, 2};', note: 'p.first / p.second' },
      { sig: 'make_pair(a, b)', note: '自动推导类型' },
      { sig: 'tuple<int,int,int> t{1,2,3};', note: 'get<0>(t) 取值' },
      { sig: 'tie(a, b) = p;', note: '一次拆包' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<pair<int,int>> v{{3, 9}, {1, 5}, {1, 2}};
    sort(v.begin(), v.end());          // 先比 first，再比 second
    for (auto &p : v) cout << p.first << "," << p.second << " ";  // 1,2 1,5 3,9
    cout << "\\n";

    tuple<int, string, double> t{1, "abc", 2.5};
    cout << get<0>(t) << get<1>(t) << "\\n";

    int a; string b;
    tie(a, b) = make_pair(7, string("x"));
    cout << a << b << "\\n";
    return 0;
}`,
    tips: [
      'pair 的比较是先 first 后 second，很多题靠这一点省掉自定义比较函数。',
      'C++17 可以用结构化绑定：auto [x, y] = p;'
    ],
    complexity: '访问 O(1)，比较 O(1)'
  },
  {
    id: 'stl-string', group: '容器', title: 'string 字符串', level: '必会',
    summary: '可变长字符串，支持拼接、截取、查找、比较，比 char[] 安全得多。',
    syntax: [
      { sig: 'string s = "abc";', note: '构造' },
      { sig: 's.size() / s.empty()', note: '长度 / 判空' },
      { sig: 's += "de" / s.push_back(c)', note: '拼接' },
      { sig: 's.substr(pos, len)', note: '截取子串' },
      { sig: 's.find("bc")', note: '找子串，找不到返回 string::npos' },
      { sig: 'stoi(s) / to_string(x)', note: '字符串↔整数' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s = "hello";
    s += " world";
    cout << s.size() << " " << s.substr(6, 5) << "\\n";   // 11 world
    cout << s.find("lo") << " " << (int)s.find("zz") << "\\n"; // 3 -1

    int x = stoi("123");
    string t = to_string(x + 1);
    cout << t << " " << t.size() << "\\n";   // 124 3

    reverse(s.begin(), s.end());
    cout << s.substr(0, 5) << "\\n";        // dlrow
    return 0;
}`,
    tips: [
      'find 找不到返回 string::npos（很大的一坨），判断要写 == string::npos，别写 < 0。',
      '把 npos 转成 int 是 -1，打印时先强转再看。',
      '逐字符处理时 for (char c : s) 最方便；要改就用 for (char &c : s)。'
    ],
    complexity: '拼接均摊 O(1)，查找 O(n·m)，截取 O(len)'
  },
  {
    id: 'stl-bitset', group: '容器', title: 'bitset 定长位集', level: '进阶',
    summary: '把一堆 0/1 压进机器字，位运算一次处理 64 位，常用于布尔 DP 与状态压缩。',
    syntax: [
      { sig: 'bitset<100> b;', note: '100 位，默认全 0' },
      { sig: 'b[i] / b.set(i) / b.reset(i)', note: '取值 / 置 1 / 置 0' },
      { sig: 'b.count()', note: '1 的个数' },
      { sig: 'b << 1 / b | c', note: '整体移位、按位或' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    bitset<8> b(10);            // 00001010
    cout << b << " " << b.count() << "\\n";   // 00001010 2
    b <<= 1;                    // 00010100
    cout << b.to_ulong() << "\\n";            // 20
    b.set(0);
    cout << b[0] << " " << b.test(7) << "\\n"; // 1 0
    return 0;
}`,
    tips: [
      '位数必须是编译期常量。',
      'bitset 的 & | ^ 是逐位运算，配合左移可以写出很短的背包可行性 DP。'
    ],
    complexity: '单次位运算 O(n/64)'
  },
  {
    id: 'stl-io', group: '容器', title: 'cin / cout 与快速读入', level: '必会',
    summary: 'C++ 的标准输入输出。数据量大时必须关同步或改用 scanf，否则 TLE。',
    syntax: [
      { sig: 'ios::sync_with_stdio(false); cin.tie(nullptr);', note: '加速，必须写在所有 IO 之前' },
      { sig: 'cout << fixed << setprecision(2)', note: '保留两位小数' },
      { sig: 'getline(cin, s)', note: '读一整行（含空格）' },
      { sig: 'printf("%d %.2f\\n", a, b)', note: 'C 风格格式化输出' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n; double d; string line;
    cin >> n >> d;
    cin.ignore();                 // 吃掉换行，否则 getline 读到空串
    getline(cin, line);
    cout << n << " " << fixed << setprecision(2) << d << " [" << line << "]\\n";
    return 0;
}`,
    tips: [
      '关了同步就不要再用 scanf/printf 混着读，顺序会乱。',
      'endl 会 flush，循环里一律用 "\\n"。',
      '要读 1e6 级整数时，手写 getchar 快读还能再快一倍。'
    ],
    complexity: '加速后接近 scanf'
  },

  /* ---------------- 算法 ---------------- */
  {
    id: 'stl-sort', group: '算法', title: 'sort 排序', level: '必会',
    summary: '内省排序，平均 O(n log n)，是算法题里出现频率最高的函数。',
    syntax: [
      { sig: 'sort(v.begin(), v.end());', note: '升序' },
      { sig: 'sort(v.begin(), v.end(), greater<int>());', note: '降序' },
      { sig: 'sort(v.begin(), v.end(), cmp);', note: '自定义比较' },
      { sig: 'sort(a, a + n);', note: '普通数组' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
struct Node { int w, id; };
bool cmp(const Node &a, const Node &b) {
    if (a.w != b.w) return a.w > b.w;  // 权值大的在前
    return a.id < b.id;                // 权值相同按编号升序
}
int main() {
    vector<int> v{3, 1, 4, 1, 5};
    sort(v.begin(), v.end());
    for (int x : v) cout << x << " ";   // 1 1 3 4 5
    cout << "\\n";
    sort(v.begin(), v.end(), greater<int>());
    for (int x : v) cout << x << " ";   // 5 4 3 1 1
    cout << "\\n";

    vector<Node> a{{2, 1}, {5, 2}, {2, 3}};
    sort(a.begin(), a.end(), cmp);
    for (auto &x : a) cout << x.w << ":" << x.id << " ";  // 5:2 2:1 2:3
    cout << "\\n";
    return 0;
}`,
    tips: [
      '比较函数必须满足“严格弱序”：相等时返回 false，绝不能写 <=，否则会越界崩溃。',
      '排序范围是左闭右开 [begin, end)。',
      '要稳定排序（相等元素保持原顺序）用 stable_sort。'
    ],
    complexity: 'O(n log n)'
  },
  {
    id: 'stl-unique', group: '算法', title: 'unique 去重', level: '必会',
    summary: '把相邻的重复元素搬到末尾，返回新的逻辑结尾；配合 erase 才是真去重。',
    syntax: [
      { sig: 'sort(v.begin(), v.end());', note: '必须先排序，让相同元素相邻' },
      { sig: 'v.erase(unique(v.begin(), v.end()), v.end());', note: '标准两行去重' },
      { sig: 'int m = unique(a, a + n) - a;', note: '数组版，m 是新长度' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<int> v{3, 1, 3, 2, 1, 3};
    sort(v.begin(), v.end());
    v.erase(unique(v.begin(), v.end()), v.end());
    cout << v.size() << ": ";
    for (int x : v) cout << x << " ";   // 3: 1 2 3
    cout << "\\n";

    int a[] = {5, 5, 6, 6, 6, 7};
    int m = unique(a, a + 6) - a;
    cout << m << "\\n";                 // 3
    return 0;
}`,
    tips: [
      'unique 只去“相邻”重复，不排序直接用等于没去重。',
      '它不改变容器大小，必须自己 erase 掉尾巴。',
      '离散化就是 sort + unique + lower_bound 三件套。'
    ],
    complexity: 'O(n)'
  },
  {
    id: 'stl-binary-search', group: '算法', title: 'lower_bound / upper_bound 二分', level: '必会',
    summary: '在有序区间里二分查找，O(log n)。lower_bound 找第一个 ≥x，upper_bound 找第一个 >x。',
    syntax: [
      { sig: 'lower_bound(v.begin(), v.end(), x)', note: '第一个 ≥ x 的位置' },
      { sig: 'upper_bound(v.begin(), v.end(), x)', note: '第一个 > x 的位置' },
      { sig: 'lower_bound(a, a + n, x) - a', note: '数组里转成下标' },
      { sig: 'binary_search(...)', note: '只判断存不存在，返回 bool' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<int> v{1, 3, 3, 5, 7};
    int l = lower_bound(v.begin(), v.end(), 3) - v.begin();
    int r = upper_bound(v.begin(), v.end(), 3) - v.begin();
    cout << l << " " << r << " " << r - l << "\\n";  // 1 3 2（3 出现 2 次）

    int a[] = {1, 4, 6, 9};
    cout << (lower_bound(a, a + 4, 5) - a) << "\\n";  // 2（第一个 ≥5 的下标）
    cout << binary_search(a, a + 4, 9) << "\\n";      // 1
    return 0;
}`,
    tips: [
      '区间必须已经有序，否则结果无意义。',
      '找不到时返回 end()，减 begin() 得到 n，注意别越界访问。',
      '要按结构体的某个字段二分，写第四个参数比较函数或重载 <。'
    ],
    complexity: 'O(log n)'
  },
  {
    id: 'stl-reverse', group: '算法', title: 'reverse 反转', level: '必会',
    summary: '原地反转区间，数组、字符串、vector 都能用。',
    syntax: [
      { sig: 'reverse(v.begin(), v.end());', note: '整体反转' },
      { sig: 'reverse(s.begin(), s.end());', note: '字符串反转' },
      { sig: 'reverse(a + l, a + r + 1);', note: '反转下标 [l, r]' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s = "abcdef";
    reverse(s.begin(), s.end());
    cout << s << "\\n";                 // fedcba

    int a[] = {1, 2, 3, 4, 5};
    reverse(a + 1, a + 4);              // 反转下标 1..3
    for (int x : a) cout << x << " ";   // 1 4 3 2 5
    cout << "\\n";
    return 0;
}`,
    tips: [
      '区间左闭右开，要反转 [l, r] 就写 a + l, a + r + 1。',
      'reverse 常和 next_permutation 配合做“下一个排列”。'
    ],
    complexity: 'O(n)'
  },
  {
    id: 'stl-permutation', group: '算法', title: 'next_permutation 全排列', level: '常用',
    summary: '把区间变成“下一个字典序排列”，配合 do-while 可以枚举全排列，自动处理重复元素。',
    syntax: [
      { sig: 'next_permutation(v.begin(), v.end())', note: '有下一个返回 true' },
      { sig: 'prev_permutation(...)', note: '上一个排列' },
      { sig: 'sort 后 do { } while (next_permutation(...));', note: '标准写法' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<int> v{1, 2, 3};
    do {
        for (int x : v) cout << x;
        cout << " ";
    } while (next_permutation(v.begin(), v.end()));
    cout << "\\n";   // 123 132 213 231 312 321

    string s = "aba";
    sort(s.begin(), s.end());
    int cnt = 0;
    do { cnt++; } while (next_permutation(s.begin(), s.end()));
    cout << cnt << "\\n";   // 3，自动去重
    return 0;
}`,
    tips: [
      '必须从最小排列开始（先 sort），否则只枚举出一部分。',
      '它会把区间原地改掉；要保留原数组先备份。',
      'n 大了（>11）排列数爆炸，别用枚举。'
    ],
    complexity: '单次 O(n)，总枚举 O(n!)'
  },
  {
    id: 'stl-accumulate', group: '算法', title: 'accumulate 求和', level: '常用',
    summary: '把区间累加成一个值，第三个参数决定初始值与类型。',
    syntax: [
      { sig: 'accumulate(v.begin(), v.end(), 0)', note: '求和' },
      { sig: 'accumulate(v.begin(), v.end(), 0LL)', note: '用 long long 累加' },
      { sig: 'accumulate(v.begin(), v.end(), 1, multiplies<int>())', note: '求积' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<int> v{1, 2, 3, 4};
    cout << accumulate(v.begin(), v.end(), 0) << "\\n";     // 10
    cout << accumulate(v.begin(), v.end(), 0LL) << "\\n";   // 10（long long）
    cout << accumulate(v.begin(), v.end(), 1, multiplies<int>()) << "\\n"; // 24
    return 0;
}`,
    tips: [
      '第三个参数写 0 会用 int 累加，1e5 个 1e9 直接溢出——写 0LL。',
      '它不支持“边加边取模”，要取模请手写循环。'
    ],
    complexity: 'O(n)'
  },
  {
    id: 'stl-fill', group: '算法', title: 'fill / iota 批量赋值', level: '常用',
    summary: 'fill 把区间填成同一个值；iota 填成递增序列，初始化并查集、排列编号很方便。',
    syntax: [
      { sig: 'fill(v.begin(), v.end(), 0)', note: '全部填 0' },
      { sig: 'fill(a, a + n, -1)', note: '数组填 -1' },
      { sig: 'iota(v.begin(), v.end(), 1)', note: '依次填 1,2,3…' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<int> v(5);
    fill(v.begin(), v.end(), 7);
    for (int x : v) cout << x << " ";   // 7 7 7 7 7
    cout << "\\n";
    iota(v.begin(), v.end(), 1);
    for (int x : v) cout << x << " ";   // 1 2 3 4 5
    cout << "\\n";

    int fa[6];
    iota(fa, fa + 6, 0);                // 并查集初始化：fa[i] = i
    cout << fa[0] << fa[5] << "\\n";    // 05
    return 0;
}`,
    tips: [
      'memset 只能按字节填（0 或 -1 安全），填别的值要用 fill。',
      '多维数组清零用 memset(a, 0, sizeof(a)) 最快，但 -1 以外别用 memset。'
    ],
    complexity: 'O(n)'
  },
  {
    id: 'stl-count-find', group: '算法', title: 'count / find / max_element', level: '常用',
    summary: '统计出现次数、查找元素、求最值，一行搞定，省掉手写循环。',
    syntax: [
      { sig: 'count(v.begin(), v.end(), x)', note: 'x 出现几次' },
      { sig: 'find(v.begin(), v.end(), x)', note: '返回迭代器，找不到是 end()' },
      { sig: '*max_element(v.begin(), v.end())', note: '最大值（返回迭代器）' },
      { sig: 'minmax_element(...)', note: '一次求最小和最大' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<int> v{3, 1, 4, 1, 5, 1};
    cout << count(v.begin(), v.end(), 1) << "\\n";    // 3

    auto it = find(v.begin(), v.end(), 4);
    cout << (it != v.end() ? it - v.begin() : -1) << "\\n";  // 2

    cout << *max_element(v.begin(), v.end()) << " ";
    cout << *min_element(v.begin(), v.end()) << "\\n";       // 5 1

    auto mm = minmax_element(v.begin(), v.end());
    cout << *mm.first << " " << *mm.second << "\\n";         // 1 5
    return 0;
}`,
    tips: [
      'find 找不到返回 end()，直接解引用会崩。',
      'max_element 返回的是迭代器，取值要加 *。',
      '要同时拿下标就用 max_element(...) - v.begin()。'
    ],
    complexity: 'O(n)'
  },
  {
    id: 'stl-nth-element', group: '算法', title: 'nth_element 第 k 小', level: '进阶',
    summary: '平均 O(n) 把第 k 小的元素放到正确位置，左边都不大于它、右边都不小于它。',
    syntax: [
      { sig: 'nth_element(v.begin(), v.begin() + k, v.end());', note: '第 k 小（0 开始）在下标 k' },
      { sig: 'nth_element(a, a + k, a + n, greater<int>());', note: '第 k 大' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<int> v{7, 2, 9, 4, 1, 8};
    int k = 2;                       // 找第 3 小（下标 2）
    nth_element(v.begin(), v.begin() + k, v.end());
    cout << v[k] << "\\n";           // 4
    for (int x : v) cout << x << " "; // 左边 ≤4，右边 ≥4（内部顺序不定）
    cout << "\\n";
    return 0;
}`,
    tips: [
      '只要第 k 小就用它，比 sort 的 O(n log n) 快。',
      '它只保证第 k 位正确，两侧不保证有序。',
      '数据量大时用它替代“排序后取中间”。'
    ],
    complexity: '平均 O(n)'
  },

  /* ---------------- 迭代器与技巧 ---------------- */
  {
    id: 'stl-iterator', group: '技巧', title: '迭代器与范围 for', level: '必会',
    summary: '迭代器是容器的“通用指针”，begin() 指向首元素，end() 指向最后一个元素的下一位。',
    syntax: [
      { sig: 'for (auto it = v.begin(); it != v.end(); ++it)', note: '经典写法' },
      { sig: 'for (auto &x : v)', note: '范围 for（要改就加 &）' },
      { sig: 'v.begin() + k', note: '随机访问容器可直接加偏移' },
      { sig: 'next(it) / prev(it)', note: '前后移动一格' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<int> v{10, 20, 30};
    for (auto it = v.begin(); it != v.end(); ++it) cout << *it << " ";
    cout << "\\n";

    for (int &x : v) x *= 2;          // 加 & 才能改
    for (int x : v) cout << x << " ";  // 20 40 60
    cout << "\\n";

    auto it = v.begin();
    cout << *it << " " << *(it + 2) << "\\n";  // 20 60
    return 0;
}`,
    tips: [
      '范围 for 里写 auto x 是拷贝，改不了原容器，必须 auto &x。',
      'set / map 的迭代器不支持 +k，只能 ++ 或 next()。',
      '循环中删除元素要用 it = v.erase(it)，不能 erase 之后继续 ++it。'
    ],
    complexity: '++ / * 均摊 O(1)'
  },
  {
    id: 'stl-lambda', group: '技巧', title: 'auto 与 lambda 表达式', level: '常用',
    summary: '匿名函数，写在用的地方，配合 sort、for_each 特别顺手。',
    syntax: [
      { sig: '[&](int a, int b) { return a > b; }', note: '捕获外部变量（引用）' },
      { sig: '[=](int x) { return x * k; }', note: '按值捕获' },
      { sig: 'auto f = [](int x) { return x + 1; };', note: '存成变量反复用' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<int> v{3, 1, 4, 2};
    sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
    for (int x : v) cout << x << " ";   // 4 3 2 1
    cout << "\\n";

    int k = 10;
    auto addk = [&](int x) { return x + k; };
    cout << addk(5) << "\\n";          // 15

    for_each(v.begin(), v.end(), [](int x) { cout << x * 2 << " "; }); // 8 6 4 2
    cout << "\\n";
    return 0;
}`,
    tips: [
      '捕获列表里 [&] 是引用捕获，[=] 是值捕获；改外部变量必须用 [&]。',
      '递归 lambda 需要 std::function 或者把自己当参数传进去。',
      '比较函数返回 bool，别写成 int。'
    ],
    complexity: '与手写函数相同'
  },
  {
    id: 'stl-compare', group: '技巧', title: '自定义比较与重载运算符', level: '常用',
    summary: '结构体排序、优先队列、set 去重都依赖比较规则，写错就会崩或者顺序反。',
    syntax: [
      { sig: 'bool operator<(const Node &o) const', note: '成员版，用于 sort / set / priority_queue' },
      { sig: 'bool cmp(const Node &a, const Node &b)', note: '全局函数版，传给 sort' },
      { sig: 'priority_queue<Node>', note: '默认按 < 取“最大”' }
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
struct Node {
    int w, id;
    bool operator<(const Node &o) const {  // 权值小的优先（小根堆）
        if (w != o.w) return w > o.w;
        return id > o.id;
    }
};
int main() {
    priority_queue<Node> pq;
    pq.push({5, 1});
    pq.push({2, 2});
    pq.push({2, 3});
    while (!pq.empty()) {
        cout << pq.top().w << ":" << pq.top().id << " ";
        pq.pop();
    }
    cout << "\\n";   // 2:2 2:3 5:1
    return 0;
}`,
    tips: [
      'operator< 的语义是“谁排前面”，priority_queue 取的是“按这个顺序的最后一名”，所以想小根堆要写 >。',
      '比较函数里相等必须返回 false（严格弱序），写 <= 会让 sort 越界。',
      'set 里两个元素“相等”的判定是 !(a<b) && !(b<a)，只比一个字段会误判重复。'
    ],
    complexity: '比较 O(1)'
  }
];
