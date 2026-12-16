/* 关键字速查表：题面、代码、笔记里出现的 C++ 关键字都能点开看用法与示例
   auto: true 表示会在正文里自动标记首现；false 的只出现在关键字总表里 */
window.CPP_GLOSSARY = [
  /* ---------------- 类型 ---------------- */
  {
    key: 'int', kind: '类型', auto: true,
    brief: '最常用的整数类型，通常 4 字节，范围 −2^31 ~ 2^31−1。',
    syntax: 'int a = 10, b[5];\nint f(int x);',
    example: 'int a = 2147483647;\na = a + 1;      // 溢出，变成负数（未定义行为）\nlong long b = a; // 需要更大范围时换 long long',
    note: '洛谷题里 1e9 以内的加法可能溢出 int，答案要对 1e9+7 取模时一律用 long long 存中间结果。'
  },
  {
    key: 'long', kind: '类型', auto: true,
    brief: '长整型。单独写 long 在 64 位下就是 8 字节，等价于 long long。',
    syntax: 'long long x = 1LL << 60;\nunsigned long long y;',
    example: 'long long s = 0;\nfor (int i = 1; i <= 1000000; i++) s += i; // 500000500000，int 装不下\ncout << s;',
    note: '字面量要写 1LL，写成 1<<40 会先在 int 里算再提升，结果错。'
  },
  {
    key: 'short', kind: '类型', auto: true,
    brief: '短整型，2 字节，范围 −32768 ~ 32767。',
    syntax: 'short s = 100;',
    example: 'short s = 40000; // 越界，实际存进去的是 -25536\ncout << s;',
    note: '平时很少用；读入时 cin >> short 也照样按整数解析。'
  },
  {
    key: 'char', kind: '类型', auto: true,
    brief: '字符类型，1 字节，本质是 −128~127 的小整数（ASCII 码）。',
    syntax: "char c = 'A';\nchar s[10] = \"hello\";",
    example: "char c = 'a';\ncout << c - 'a';   // 0\ncout << (char)(c - 32); // 'A'",
    note: "中文一个字符占多字节，不能塞进 char；判断字母用 isalpha / isdigit 更稳。"
  },
  {
    key: 'float', kind: '类型', auto: true,
    brief: '单精度浮点，约 7 位有效数字，4 字节。',
    syntax: 'float f = 1.5f;',
    example: 'float a = 0.1f;\nprintf("%.10f\\n", a); // 0.1000000015，精度不够\nprintf("%.10f\\n", 0.1); // 0.1000000000',
    note: '算法题里几乎只用 double；float 只在题目明确要求省内存时用。'
  },
  {
    key: 'double', kind: '类型', auto: true,
    brief: '双精度浮点，约 15~16 位有效数字，8 字节，算法题默认用它。',
    syntax: 'double x = 3.14159;\nprintf("%.6f", x);',
    example: 'int a = 1, b = 3;\ndouble r = (double)a / b; // 0.333333，注意先转再除\nprintf("%.6f", r);',
    note: '比较浮点数不要用 ==，写成 fabs(a-b) < 1e-8；输出别用 cout 默认精度。'
  },
  {
    key: 'bool', kind: '类型', auto: true,
    brief: '布尔类型，只有 true / false 两个值，占 1 字节。',
    syntax: 'bool ok = true;\nbool vis[N];',
    example: 'bool ok = (3 > 2);\ncout << ok;        // 1\ncout << boolalpha << ok; // true',
    note: '非 0 转 bool 得 true，0 转 bool 得 false；输出默认打印 1/0。'
  },
  {
    key: 'void', kind: '类型', auto: true,
    brief: '“无类型”。修饰返回值表示不返回，写在参数表里表示不收参数。',
    syntax: 'void f(void);\nint main() { return 0; }',
    example: 'void swap2(int &a, int &b) { int t = a; a = b; b = t; }\nint main() { int x = 1, y = 2; swap2(x, y); cout << x << y; }',
    note: 'void* 是“万能指针”，能接任何地址，但要用必须强转回具体类型。'
  },
  {
    key: 'unsigned', kind: '类型', auto: true,
    brief: '无符号修饰，把符号位也让给数值，范围翻倍但不会为负。',
    syntax: 'unsigned int u = 4000000000u;\nunsigned long long h;',
    example: 'unsigned int u = 0;\nu = u - 1;      // 4294967295，不是 -1\ncout << (u > 0); // 1',
    note: 'unsigned 与 int 混算会整体转成 unsigned，减法“回绕”是常见 WA 来源；哈希用 unsigned long long 反而正好。'
  },
  {
    key: 'size_t', kind: '类型', auto: true,
    brief: '无符号整数，用来表示“大小 / 下标”，是 sizeof 与 size() 的返回类型。',
    syntax: 'size_t n = s.size();\nfor (size_t i = 0; i < n; i++) ...',
    example: 'string s = "abc";\nfor (int i = s.size() - 1; i >= 0; i--) cout << s[i]; // 注意：空串时 s.size()-1 会回绕',
    note: '拿 size() 当循环上界时，最好先取成 int，别在条件里直接写 i < s.size()。'
  },
  {
    key: 'auto', kind: '类型', auto: true,
    brief: '让编译器从初始化表达式推导类型（C++11）。',
    syntax: 'auto x = 3;        // int\nauto it = mp.begin();',
    example: 'map<string, int> mp;\nfor (auto &p : mp) cout << p.first << p.second; // p 是 pair 的引用',
    note: '遍历容器要写 auto&，写 auto 会拷贝一份，改不动原容器。'
  },
  {
    key: 'wchar_t', kind: '类型', auto: true,
    brief: '宽字符类型，通常 2 字节，用来放非 ASCII 字符。',
    syntax: "wchar_t w = L'中';\nwstring ws = L\"中文\";",
    example: "setlocale(LC_ALL, \"\");\nwchar_t w = L'中';\nwcout << w << endl;",
    note: '算法题基本用不到；处理中文用 UTF-8 的 string 即可。'
  },

  /* ---------------- 限定符 ---------------- */
  {
    key: 'const', kind: '限定符', auto: true,
    brief: '声明“只读”。修饰变量、参数、成员函数，编译期就阻止修改。',
    syntax: 'const int N = 100005;\nvoid f(const string &s);\nint size() const;',
    example: 'const int N = 5;\nint a[N];        // 合法：N 是编译期常量\n// N = 6;        // 错误\nvoid show(const vector<int> &v) { /* 不能改 v */ }',
    note: 'const 在 * 左边锁“值”，在 * 右边锁“指针”；成员函数后面加 const 表示不修改对象。'
  },
  {
    key: 'constexpr', kind: '限定符', auto: true,
    brief: '声明“编译期常量表达式”，比 const 更严格（C++11）。',
    syntax: 'constexpr int N = 100005;\nconstexpr int sqr(int x) { return x * x; }',
    example: 'constexpr int N = 10;\nint a[N];              // 一定合法\nconstexpr int k = sqr(3); // 编译期算出 9',
    note: '数组大小要常量时优先 constexpr；普通 const 在个别编译器下不保证是常量表达式。'
  },
  {
    key: 'static', kind: '限定符', auto: true,
    brief: '改变“生存期或链接性”：局部 static 只初始化一次，全局 static 只在本文件可见。',
    syntax: 'static int cnt = 0;        // 函数内：跨调用保留\nstatic int g;              // 文件内：内部链接',
    example: 'int f() { static int c = 0; return ++c; }\nint main() { cout << f() << f() << f(); } // 123',
    note: '算法题里 static 数组会自动清零且放在静态区，开 1e7 的数组要放全局或加 static，别放函数栈上。'
  },
  {
    key: 'extern', kind: '限定符', auto: true,
    brief: '声明“这个变量/函数在别处定义”，用于跨文件共享。',
    syntax: 'extern int g;\n extern "C" { void f(); }',
    example: '// a.cpp: int g = 10;\n// b.cpp: extern int g;  int main(){ cout << g; }',
    note: '单文件题用不到；extern "C" 是让 C++ 按 C 的方式命名，调 C 库时用。'
  },
  {
    key: 'register', kind: '限定符', auto: true,
    brief: '建议把变量放进寄存器（早期优化手段），C++17 起已废弃。',
    syntax: 'register int i;   // C++11 还能编译，C++17 起报错',
    example: '// C++14 之前可以写：for (register int i = 0; ...)\n// C++17 起该关键字被废弃，写了直接编译报错\nlong long sum = 0;\nfor (int i = 0; i < n; i++) sum += a[i];   // 现在统一这么写',
    note: '只能修饰局部变量，不能取地址（&i 非法）。考试里常作为“四个存储类说明符”之一出现：auto / static / extern / register。'
  },
  {
    key: 'inline', kind: '限定符', auto: true,
    brief: '建议编译器把函数体直接展开，减少函数调用开销；也用于在头文件里定义函数。',
    syntax: 'inline int add(int a, int b) { return a + b; }',
    example: 'inline int max2(int a, int b) { return a > b ? a : b; }\n// 定义在头文件里不会重复定义（inline 允许）',
    note: '现代编译器自己会决定是否内联，inline 更多是“允许在头文件定义”的作用。'
  },
  {
    key: 'volatile', kind: '限定符', auto: true,
    brief: '告诉编译器“这个值可能被外部改变”，每次都从内存重读，不要优化掉。',
    syntax: 'volatile int flag;',
    example: 'volatile int flag = 0;\nwhile (!flag) { /* 每次都会真正读内存 */ }',
    note: '算法题基本不用；它不保证原子性，多线程要 atomic。'
  },
  {
    key: 'mutable', kind: '限定符', auto: true,
    brief: '允许在 const 成员函数里修改这个成员。',
    syntax: 'mutable int cache;',
    example: 'struct A {\n  mutable int cnt = 0;\n  void f() const { cnt++; } // 没有 mutable 就编译不过\n};',
    note: '用于“逻辑上不改变对象状态”的缓存、计数。'
  },
  {
    key: 'typedef', kind: '限定符', auto: true,
    brief: '给类型起别名（老写法），现在更推荐 using。',
    syntax: 'typedef long long ll;\ntypedef pair<int,int> pii;',
    example: 'typedef long long ll;\nll x = 1LL << 40;',
    note: 'using ll = long long; 更好读，功能等价且能配合模板。'
  },
  {
    key: 'using', kind: '限定符', auto: true,
    brief: '两种用途：引入命名空间的名字，或给类型起别名（C++11）。',
    syntax: 'using namespace std;\nusing ll = long long;',
    example: 'using ll = long long;\nusing pii = pair<int, int>;\nll x = 1;',
    note: '头文件里别写 using namespace std;，会污染别人的命名空间。'
  },

  /* ---------------- 类与对象 ---------------- */
  {
    key: 'class', kind: '类与对象', auto: true,
    brief: '定义类，成员默认 private。',
    syntax: 'class A {\npublic:\n  A();\n  ~A();\nprivate:\n  int x;\n};',
    example: 'class Point {\npublic:\n  Point(int x = 0, int y = 0) : x_(x), y_(y) {}\n  int sum() const { return x_ + y_; }\nprivate:\n  int x_, y_;\n};',
    note: '别忘了类定义末尾的分号；struct 与 class 只差默认访问权限。'
  },
  {
    key: 'struct', kind: '类与对象', auto: true,
    brief: '定义结构体，成员默认 public，最常用于打包几个字段。',
    syntax: 'struct Node { int u, v, w; };',
    example: 'struct Edge { int to, w; };\nvector<Edge> g[100005];\ng[1].push_back({2, 5});',
    note: '算法题里常用 struct + 自定义排序：bool operator<(const Node& o) const { return w < o.w; }'
  },
  {
    key: 'union', kind: '类与对象', auto: true,
    brief: '所有成员共用同一块内存，大小等于最大成员。',
    syntax: 'union U { int i; float f; };',
    example: 'union U { int i; char c[4]; };\nU u; u.i = 0x41424344; // 通过 c 能看到 4 个字节',
    note: '用于省内存或看字节序；同一时刻只有一个成员有效。'
  },
  {
    key: 'enum', kind: '类与对象', auto: true,
    brief: '定义枚举，把一组整型常量起名字。',
    syntax: 'enum Color { RED, GREEN, BLUE };',
    example: 'enum Dir { UP = 0, DOWN = 1, LEFT = 2, RIGHT = 3 };\nint dx[] = {-1, 1, 0, 0};\nint dy[] = {0, 0, -1, 1};',
    note: '枚举值默认从 0 递增；C++11 的 enum class 不会隐式转 int，更安全。'
  },
  {
    key: 'public', kind: '类与对象', auto: true,
    brief: '访问权限：谁都能访问；也是继承方式之一。',
    syntax: 'class A { public: int x; };',
    example: 'class A {\npublic:\n  int x = 1;\n};\nA a; a.x = 2; // 合法',
    note: 'public 继承时基类的 public 成员在派生类里仍是 public。'
  },
  {
    key: 'private', kind: '类与对象', auto: true,
    brief: '访问权限：只有本类的成员函数能访问（派生类也不行）。',
    syntax: 'class A { private: int x; };',
    example: 'class A {\n  int x;   // class 里默认就是 private\npublic:\n  void set(int v) { x = v; }\n};',
    note: 'private 成员会被继承（占空间），但派生类看不见、改不了。'
  },
  {
    key: 'protected', kind: '类与对象', auto: true,
    brief: '访问权限：本类和派生类能访问，外部不行。',
    syntax: 'class A { protected: int x; };',
    example: 'class A { protected: int x = 1; };\nclass B : public A { public: int get() { return x; } };',
    note: '考试常考：protected 继承会把基类 public 成员降为 protected。'
  },
  {
    key: 'virtual', kind: '类与对象', auto: true,
    brief: '声明虚函数，实现运行时多态（动态绑定）。',
    syntax: 'virtual void f();\nvirtual ~A();',
    example: 'struct B { virtual void f() { cout << "B"; } };\nstruct D : B { void f() override { cout << "D"; } };\nB *p = new D; p->f(); // 输出 D',
    note: '基类指针指向派生类对象时，只有 virtual 才调派生类版本；基类析构函数一定要 virtual。'
  },
  {
    key: 'friend', kind: '类与对象', auto: true,
    brief: '声明友元：允许某个函数或类访问本类的 private 成员。',
    syntax: 'friend ostream& operator<<(ostream&, const A&);',
    example: 'class A {\n  int x = 42;\n  friend ostream& operator<<(ostream &o, const A &a) { return o << a.x; }\n};',
    note: '友元不是成员函数，没有 this；能少用就少用，破坏封装。'
  },
  {
    key: 'explicit', kind: '类与对象', auto: true,
    brief: '禁止构造函数的隐式类型转换（单参数构造时用）。',
    syntax: 'explicit A(int x);',
    example: 'struct A { explicit A(int) {} };\nA a1 = 10;  // 错误：被 explicit 挡住\nA a2(10);   // 正确',
    note: 'vector<int> v(10) 与 vector<int> v = 10 的区别就来自这里。'
  },
  {
    key: 'operator', kind: '类与对象', auto: true,
    brief: '运算符重载：给 +、<、<< 等运算符定义自己类型的语义。',
    syntax: 'bool operator<(const Node &o) const;\nA operator+(const A &o);',
    example: 'struct Node { int w; };\nbool operator<(const Node &a, const Node &b) { return a.w < b.w; }\npriority_queue<Node> pq; // 按 w 排序',
    note: '注意 priority_queue 用 < 但取出的是“最大”，想要小根堆要写 > 或把符号反过来。'
  },
  {
    key: 'this', kind: '类与对象', auto: true,
    brief: '成员函数里的指针，指向当前对象。',
    syntax: 'return this->x;\n*this = other;',
    example: 'struct A {\n  int x;\n  A& set(int x) { this->x = x; return *this; } // 形参同名时用 this 区分\n};',
    note: '静态成员函数里没有 this。'
  },
  {
    key: 'new', kind: '类与对象', auto: true,
    brief: '在堆上申请内存并调用构造函数，必须配对 delete。',
    syntax: 'int *p = new int(5);\nint *a = new int[n];\ndelete p; delete[] a;',
    example: 'int *a = new int[10];\nfor (int i = 0; i < 10; i++) a[i] = i;\ndelete[] a; // 数组要 delete[]',
    note: '算法题更推荐 vector / 全局数组，避免忘记释放和 new 的开销。'
  },
  {
    key: 'delete', kind: '类与对象', auto: true,
    brief: '释放 new 出来的内存，数组要写 delete[]。',
    syntax: 'delete p;\ndelete[] arr;',
    example: 'int *p = new int;\n*p = 1;\ndelete p;\np = nullptr; // 防止悬空指针',
    note: '同一个地址 delete 两次是未定义行为；delete 后立刻置空。'
  },
  {
    key: 'template', kind: '类与对象', auto: true,
    brief: '定义模板，让一份代码适配多种类型。',
    syntax: 'template <class T> T max(T a, T b);\ntemplate <typename T> struct Node { T v; };',
    example: 'template <class T>\nT myMax(T a, T b) { return a > b ? a : b; }\ncout << myMax(3, 5) << myMax(1.5, 0.5);',
    note: '模板的定义要放在头文件或同一个 cpp 里，否则链接时找不到实例。'
  },
  {
    key: 'typename', kind: '类与对象', auto: true,
    brief: '在模板里声明类型参数，或告诉编译器“后面这个名字是类型”。',
    syntax: 'template <typename T> void f();\ntypename T::value_type x;',
    example: 'template <typename T>\nvoid show(const T &v) { typename T::const_iterator it = v.begin(); (void)it; }',
    note: '模板里 T::iterator 默认被当成静态成员，加 typename 才认作类型。'
  },

  /* ---------------- 语句 ---------------- */
  {
    key: 'if', kind: '语句', auto: true,
    brief: '条件分支。条件里非 0 为真。',
    syntax: 'if (cond) { ... } else if (cond2) { ... } else { ... }',
    example: 'int x = 5;\nif (x > 0) cout << "正";\nelse if (x == 0) cout << "零";\nelse cout << "负";',
    note: '别写 if (a = 1)，赋值也是表达式且值为 1，永远为真。'
  },
  {
    key: 'else', kind: '语句', auto: true,
    brief: '与最近的、尚未配对的 if 结合（悬空 else）。',
    syntax: 'if (a) ... else ...',
    example: 'int x = -1;\nif (x > 0)\n  if (x < 50) cout << "A";\n  else cout << "B"; // 属于内层 if，x<0 时整句跳过，什么都不输出',
    note: '嵌套 if 一定要加花括号，否则 else 的归属和缩进不一致。'
  },
  {
    key: 'for', kind: '语句', auto: true,
    brief: '计数循环，也支持范围 for（C++11）。',
    syntax: 'for (int i = 0; i < n; i++)\nfor (auto &x : v)',
    example: 'for (int i = 0; i < 5; i++) cout << i;\nvector<int> v{1, 2, 3};\nfor (int x : v) cout << x;',
    note: '范围 for 里想改元素必须写 auto&；遍历时不要修改容器大小。'
  },
  {
    key: 'while', kind: '语句', auto: true,
    brief: '先判断后执行，条件为真就重复。',
    syntax: 'while (cond) { ... }',
    example: 'int n = 123, s = 0;\nwhile (n) { s += n % 10; n /= 10; } // 数位和',
    note: '循环变量忘记更新会死循环；读入多组数据的 while (cin >> n) 依赖流状态。'
  },
  {
    key: 'do', kind: '语句', auto: true,
    brief: '先执行一次再判断，至少执行一遍。',
    syntax: 'do { ... } while (cond);',
    example: 'int i = 0;\ndo { cout << i; } while (++i < 3); // 012',
    note: '注意 while 后面要加分号。'
  },
  {
    key: 'switch', kind: '语句', auto: true,
    brief: '按整型/枚举值跳转，比一长串 else if 清晰。',
    syntax: 'switch (x) {\n  case 1: ...; break;\n  default: ...;\n}',
    example: 'switch (x / 10) {\n  case 10: case 9: cout << "优"; break;\n  case 8: cout << "良"; break;\n  default: cout << "其他";\n}',
    note: 'switch 只决定入口，之后顺序往下执行，漏 break 会贯穿到下一个 case。'
  },
  {
    key: 'case', kind: '语句', auto: true,
    brief: 'switch 的匹配分支，值必须是常量表达式。',
    syntax: 'case 1: ... break;',
    example: "switch (c) {\n  case 'a': case 'e': case 'i': cout << \"元音\"; break;\n  default: cout << \"辅音\";\n}",
    note: '相邻的空 case 用来“多值共用一段代码”，是合法写法。'
  },
  {
    key: 'default', kind: '语句', auto: true,
    brief: 'switch 里所有 case 都不匹配时走的分支。',
    syntax: 'default: ...; break;',
    example: 'switch (x) {\n  case 1: cout << 1; break;\n  default: cout << 0;\n}',
    note: 'default 放在哪都行，但习惯放最后；它也可以被贯穿进来。'
  },
  {
    key: 'break', kind: '语句', auto: true,
    brief: '跳出最近的一层循环或 switch。',
    syntax: 'break;',
    example: 'for (int i = 2; i * i <= n; i++) if (n % i == 0) { cout << "合数"; break; }',
    note: '只跳一层；嵌套循环要一起跳出得用标志位或 goto。'
  },
  {
    key: 'continue', kind: '语句', auto: true,
    brief: '跳过本次循环剩下的语句，直接进入下一次判断。',
    syntax: 'continue;',
    example: 'for (int i = 1; i <= 10; i++) {\n  if (i % 2) continue; // 奇数跳过\n  cout << i;\n}',
    note: '在 while 里用 continue 要小心：如果自增写在循环体末尾，会被跳过导致死循环。'
  },
  {
    key: 'return', kind: '语句', auto: true,
    brief: '从函数返回，可带返回值。',
    syntax: 'return x;\nreturn;',
    example: 'int f(int x) {\n  if (x < 0) return -1; // 提前返回\n  return x * 2;\n}',
    note: 'main 结尾写 return 0; 表示正常结束；非 0 表示异常退出。'
  },
  {
    key: 'goto', kind: '语句', auto: true,
    brief: '无条件跳到同函数内的标号处，能一次性跳出多层循环。',
    syntax: 'goto end;\n...\nend: ...',
    example: 'for (int i = 0; i < 3; i++)\n  for (int j = 0; j < 3; j++)\n    if (i * j == 2) goto done;\ndone: cout << "跳出";',
    note: '不能跨函数跳，也不能跳过变量初始化；日常用标志位更好读。'
  },
  {
    key: 'try', kind: '语句', auto: true,
    brief: '异常处理：把可能抛异常的代码包起来。',
    syntax: 'try { ... } catch (const std::exception &e) { ... }',
    example: 'try {\n  vector<int> v(3);\n  cout << v.at(10);\n} catch (const out_of_range &e) {\n  cout << "越界：" << e.what();\n}',
    note: '算法题一般不开异常；v[i] 不检查越界，v.at(i) 才抛。'
  },
  {
    key: 'throw', kind: '语句', auto: true,
    brief: '抛出异常对象。',
    syntax: 'throw std::runtime_error("bad");',
    example: 'int div(int a, int b) {\n  if (b == 0) throw runtime_error("除零");\n  return a / b;\n}',
    note: '抛出后若没人 catch，程序直接终止。'
  },
  {
    key: 'catch', kind: '语句', auto: true,
    brief: '捕获 try 块抛出的异常，按类型匹配。',
    syntax: 'catch (const T &e) { ... }',
    example: 'try { throw 42; }\ncatch (int x) { cout << x; }\ncatch (...) { cout << "其它"; }',
    note: 'catch(...) 能兜住所有类型，但要放在最后。'
  },

  /* ---------------- 字面量 ---------------- */
  {
    key: 'true', kind: '字面量', auto: true,
    brief: '布尔真，等价于整数 1。',
    syntax: 'bool ok = true;',
    example: 'if (true) cout << 1;\ncout << (true + 1); // 2',
    note: 'C++ 里 true 是关键字，不能当变量名。'
  },
  {
    key: 'false', kind: '字面量', auto: true,
    brief: '布尔假，等价于整数 0。',
    syntax: 'bool ok = false;',
    example: 'bool vis[10] = {false};\nif (!vis[0]) cout << "未访问";',
    note: '输入 0/1 读进 bool 变量时，cin >> bool 默认按 true/false 解析，读 0 会失败——用 boolalpha 或读 int。'
  },
  {
    key: 'nullptr', kind: '字面量', auto: true,
    brief: '空指针常量（C++11），类型是 nullptr_t，比 NULL 安全。',
    syntax: 'int *p = nullptr;\nif (p == nullptr) ...',
    example: 'void f(int) {}\nvoid f(char*) {}\nf(nullptr); // 一定调指针版本\n// f(NULL) 可能调 int 版本',
    note: 'NULL 本质是 0，重载时会有歧义，一律用 nullptr。'
  },
  {
    key: 'NULL', kind: '字面量', auto: true,
    brief: 'C 风格的空指针宏，通常展开为 0。',
    syntax: 'int *p = NULL;',
    example: 'int *p = NULL;\nif (!p) cout << "空";',
    note: '新代码用 nullptr；NULL 在重载场景可能被当成整数 0。'
  },
  {
    key: 'sizeof', kind: '运算符', auto: true,
    brief: '求类型或对象占的字节数，编译期求值，是运算符不是函数。',
    syntax: 'sizeof(int)\nsizeof a\nsizeof(arr) / sizeof(arr[0])',
    example: 'int a[10];\ncout << sizeof(a) << " " << sizeof(a) / sizeof(a[0]); // 40 10\nchar s[] = "hello";\ncout << sizeof(s); // 6，含 \\0',
    note: '数组当参数传给函数后退化成指针，sizeof 只有 8；求元素个数要在数组还在作用域内时算。'
  },
  {
    key: 'static_cast', kind: '运算符', auto: true,
    brief: 'C++ 的“显式类型转换”，编译期检查，比 C 风格 (int)x 更安全。',
    syntax: 'static_cast<double>(a) / b\nstatic_cast<int>(3.9)   // 3，截断',
    example: 'int a = 7, b = 2;\ncout << a / b;                       // 3，整数除法\ncout << static_cast<double>(a) / b;  // 3.5',
    note: '四种转换各管一段：static_cast 管普通数值与向上转型，dynamic_cast 管多态向下转型（运行期检查），const_cast 只去掉 const，reinterpret_cast 管指针的比特重解释。'
  },

  /* ---------------- 标准库 / 预处理 ---------------- */
  {
    key: 'namespace', kind: '标准库', auto: true,
    brief: '命名空间，用来给名字分组，避免重名。',
    syntax: 'namespace my { int x; }\nusing namespace std;',
    example: 'namespace my { int add(int a, int b) { return a + b; } }\ncout << my::add(1, 2);',
    note: 'std 就是标准库的命名空间；自定义命名空间用 :: 访问。'
  },
  {
    key: 'cout', kind: '标准库', auto: true, link: '#stl-io',
    brief: '标准输出流，用 << 往屏幕上写。',
    syntax: 'cout << a << " " << b << endl;',
    example: 'int a = 1; double b = 2.5;\ncout << a << " " << b << "\\n";\ncout << fixed << setprecision(2) << b; // 2.50',
    note: '大量输出时用 "\\n" 代替 endl（endl 每次都 flush），或关同步后用 scanf/printf。'
  },
  {
    key: 'cin', kind: '标准库', auto: true, link: '#stl-io',
    brief: '标准输入流，用 >> 读入，自动跳过空白。',
    syntax: 'cin >> n >> m;\ngetline(cin, s);',
    example: 'int n; string s;\ncin >> n;\ncin.ignore();          // getline 前要吃掉换行\ngetline(cin, s);',
    note: 'cin 与 getline 混用时记得 ignore；读不到数据时 cin 会变成 false。'
  },
  {
    key: 'endl', kind: '标准库', auto: true, link: '#stl-io',
    brief: '输出换行并立即刷新缓冲区。',
    syntax: 'cout << x << endl;',
    example: 'for (int i = 0; i < 1000000; i++) cout << i << "\\n"; // 比 endl 快得多',
    note: 'flush 是系统调用，循环里用 endl 会明显变慢，绝大多数情况写 "\\n" 就够。'
  },
  {
    key: 'std', kind: '标准库', auto: true,
    brief: '标准库的命名空间，vector、sort、string 都在里面。',
    syntax: 'std::vector<int> v;\nusing namespace std;',
    example: 'std::cout << std::max(1, 2);\n// 或：using namespace std; 之后直接写 cout / max',
    note: '竞赛代码常写 using namespace std;，工程代码建议每次写 std:: 前缀。'
  },
  {
    key: 'string', kind: '标准库', auto: true, link: '#stl-string',
    brief: '变长字符串，用 + 拼接、size() 取长度，比 char[] 省心。',
    syntax: 'string s = "abc";\ns.size()  s.substr(1, 2)  s.find("b")\ncin >> s;  getline(cin, s);',
    example: 'string a = "hello", b = "luogu";\nstring c = a + " " + b;      // hello luogu\ncout << c.size() << " " << c.substr(0, 5); // 11 hello',
    note: 'cin >> s 遇到空白就停，读整行要用 getline；下标越界和 char[] 一样不会检查。'
  },
  {
    key: 'printf', kind: '标准库', auto: true, link: '#stl-io',
    brief: 'C 风格格式化输出，用占位符控制类型和位数。',
    syntax: 'printf("%d\\n", x);\nprintf("%.2f %lld %s\\n", d, ll, s);',
    example: 'int a = 3; double d = 1.23456; long long n = 10000000000LL;\nprintf("%d %.3f %lld\\n", a, d, n); // 3 1.235 10000000000',
    note: 'int 用 %d，long long 用 %lld，double 用 %lf（输出 %f 也行），string 不能直接 %s，要写 s.c_str()。'
  },
  {
    key: 'scanf', kind: '标准库', auto: true, link: '#stl-io',
    brief: 'C 风格格式化输入，比 cin 快，但要自己写对占位符。',
    syntax: 'scanf("%d", &x);\nscanf("%d%d", &n, &m);',
    example: 'int n; double d;\nscanf("%d %lf", &n, &d);\n// 传参时字符数组转换成指向首字符的指针：scanf("%s", s);',
    note: '忘了 & 是最常见的错；读 double 必须 %lf，读 long long 用 %lld。'
  },

  /* ---------------- 运算符 / 符号（只在总表里，不在正文自动标注） ---------------- */
  {
    key: '::', kind: '运算符', auto: false,
    brief: '作用域解析符：访问命名空间、类里的名字。',
    syntax: 'std::cout\nA::f()\n::g()',
    example: 'class A { public: static int x; };\nint A::x = 5;\ncout << A::x << std::max(1, 2);',
    note: '全局作用域写成 ::name，用来突破同名局部变量或 using 的遮蔽。'
  },
  {
    key: '->', kind: '运算符', auto: false,
    brief: '通过指针访问成员，等价于 (*p).member。',
    syntax: 'p->x\np->f()',
    example: 'struct Node { int v; Node *next; };\nNode *p = new Node{1, nullptr};\ncout << p->v;',
    note: '链表、树、迭代器都用 ->；对象本身用点号 .。'
  },
  {
    key: '&', kind: '运算符', auto: false,
    brief: '两个身份：取地址，或声明引用。',
    syntax: 'int *p = &a;\nvoid f(int &x);',
    example: 'int a = 1;\nint *p = &a;      // 取地址\nint &r = a;       // 引用，r 就是 a\nr = 2;            // a 也变成 2',
    note: 'swap 想改实参，参数要么写 int*，要么写 int&。'
  },
  {
    key: '*', kind: '运算符', auto: false,
    brief: '三个身份：乘号、指针声明、解引用。',
    syntax: 'int *p;\n*p = 1;\na * b',
    example: 'int a = 3, b = 4;\nint *p = &a;\ncout << a * b << " " << *p; // 12 3',
    note: '声明里的 * 属于变量名：int *p, q; 只有 p 是指针。'
  },
  {
    key: '#include', kind: '预处理', auto: false,
    brief: '把头文件的内容原样插进来。',
    syntax: '#include <bits/stdc++.h>\n#include "my.h"',
    example: '#include <bits/stdc++.h>\nusing namespace std;\nint main() { cout << "ok"; }',
    note: '尖括号找系统头文件目录，双引号先找当前目录；竞赛常用 bits/stdc++.h 一把梭。'
  },
  {
    key: '#define', kind: '预处理', auto: false,
    brief: '宏替换，在编译前做纯文本替换。',
    syntax: '#define N 100005\n#define sqr(x) ((x)*(x))',
    example: '#define sqr(x) ((x)*(x))\ncout << sqr(1 + 2); // 9，靠外层括号保证',
    note: '宏没有类型检查，参数和整体都要加括号；能用 constexpr / inline 就别用宏。'
  }
];
