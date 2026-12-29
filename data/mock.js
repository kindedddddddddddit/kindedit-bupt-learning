// 原创模拟题。程序按 C++17 编写，运行环境与题目一起显示。
window.CPP_MOCK = [
  {
    "section": "1-2",
    "level": 1,
    "title": "颜色通道的数值",
    "code": "int main() {\n    cout << 0x1A + 016;\n}",
    "answer": "40",
    "explain": "0x1A 的值为 16+10=26。前导 0 表示八进制，016 的值为 8+6=14。cout 默认以十进制显示两者之和。",
    "id": "mock-01"
  },
  {
    "section": "1-3",
    "level": 2,
    "title": "温度探头的负读数",
    "code": "int main() {\n    int raw = 0xF5;\n    int temp = raw < 128 ? raw : raw - 256;\n    cout << temp;\n}",
    "answer": "-11",
    "explain": "先看最高位。0xF5 的十进制值为 245，不小于 128，按 8 位补码解读要减去 256。变量本身仍用 int 保存。",
    "id": "mock-02"
  },
  {
    "section": "2-4",
    "level": 2,
    "title": "门禁少刷了几次卡",
    "code": "int main() {\n    int n = 1;\n    bool a = n > 1 && ++n == 2;\n    bool b = a || ++n == 2;\n    cout << n << ' ' << b;\n}",
    "answer": "2 1",
    "explain": "第一个条件为假，跳过右边的自增。第二个条件也为假，所以要计算右边，计数器先加到 2，再比较，得到 true。默认输出布尔值时 true 显示为 1。",
    "id": "mock-03"
  },
  {
    "section": "2-5",
    "level": 2,
    "title": "合格率少了小数",
    "code": "int main() {\n    int pass = 3, total = 4;\n    cout << pass / total * 100.0 << ' ';\n    cout << pass * 100.0 / total;\n}",
    "answer": "0 75",
    "explain": "左边先做整除 3/4，结果已经是 0。右边先与 100.0 相乘，使后续除法按浮点数计算。把浮点数放在最后无法恢复之前丢掉的小数。",
    "id": "mock-04"
  },
  {
    "section": "2-6",
    "level": 2,
    "title": "读完学号再读姓名",
    "code": "int main() {\n    istringstream in(\"27\\nLi Ming\\n\");\n    int id;\n    string a, b;\n    in >> id;\n    getline(in, a);\n    getline(in, b);\n    cout << a.size() << ' ' << b;\n}",
    "answer": "0 Li Ming",
    "explain": "提取整数后换行符还在流中。第一次 getline 立即遇到换行，读到空串。第二次才读入带空格的完整姓名。",
    "id": "mock-05"
  },
  {
    "section": "2-7",
    "level": 2,
    "title": "给座位号补零",
    "code": "int main() {\n    cout << setfill('0') << setw(3) << 7;\n    cout << '-' << 9;\n}",
    "answer": "007-9",
    "explain": "setfill 改变后续填充字符，setw 只给下一次格式化输出设置宽度。7 被补足三位，9 没有新的宽度设置。",
    "id": "mock-06"
  },
  {
    "section": "2-8",
    "level": 2,
    "title": "截取车票编号",
    "code": "int main() {\n    string code = \"A123B\";\n    string part = code.substr(2, 2);\n    code[2] = 'Z';\n    cout << part << code[2];\n}",
    "answer": "23Z",
    "explain": "substr 的第二个参数是长度。下标 2 起的两个字符为 23。把它们复制到 part 后，再改原串不会改动副本。",
    "id": "mock-07"
  },
  {
    "section": "3-3",
    "level": 2,
    "title": "积分档位的贯穿",
    "code": "int main() {\n    int x = 2;\n    switch (x) {\n    case 2: x += 3; [[fallthrough]];\n    case 3: x += 2; break;\n    default: x = 0;\n    }\n    cout << x;\n}",
    "answer": "7",
    "explain": "初值 2 命中 case 2，先变为 5。没有 break，就继续加 2。即使 x 已改变，也不会重新判断 switch 的入口。",
    "id": "mock-08"
  },
  {
    "section": "3-6",
    "level": 2,
    "title": "跳过异常读数",
    "code": "int main() {\n    int sum = 0;\n    for (int x : {3, -2, 4, 0, 9}) {\n        if (x < 0) continue;\n        if (!x) break;\n        sum += x;\n    }\n    cout << sum;\n}",
    "answer": "7",
    "explain": "负数使循环直接进入下一轮，0 结束整个循环。只有 3 和 4 会累加，9 根本不会被处理。",
    "id": "mock-09"
  },
  {
    "section": "3-7",
    "level": 3,
    "title": "逐排清点空座",
    "code": "int main() {\n    int n = 0;\n    for (int i = 1; i <= 3; ++i) {\n        for (int j = 0; j <= 3; ++j) {\n            if (j == i) break;\n            ++n;\n        }\n    }\n    cout << n;\n}",
    "answer": "6",
    "explain": "break 只退出最内层循环。三排分别在 j 等于 1、2、3 时停止，之前各记录 1、2、3 次。外层循环始终执行完三轮。",
    "id": "mock-10"
  },
  {
    "section": "4-2",
    "level": 2,
    "title": "含空字符的标签",
    "code": "int main() {\n    char tag[] = \"AB\\0D\";\n    cout << sizeof tag << ' ' << strlen(tag);\n    cout << ' ' << tag[3];\n}",
    "answer": "5 2 D",
    "explain": "数组里依次为 A、B、空字符、D、末尾空字符。sizeof 统计整个数组，strlen 在第一个空字符处停止，下标访问仍能读到 D。",
    "id": "mock-11"
  },
  {
    "section": "4-3",
    "level": 2,
    "title": "两排货架的初始化",
    "code": "int main() {\n    int box[2][3] = {{4}, {2,7}};\n    cout << box[0][1] << ' ' << box[1][1];\n}",
    "answer": "0 7",
    "explain": "每对内层花括号独立初始化一行。第一行是 4、0、0，第二行是 2、7、0。不能将两行的显式初值连在一起填。",
    "id": "mock-12"
  },
  {
    "section": "4-4",
    "level": 2,
    "title": "只做一趟冒泡",
    "code": "int main() {\n    int a[] = {5, 2, 4, 1};\n    for (int i = 0; i < 3; ++i)\n        if (a[i] > a[i+1]) swap(a[i], a[i+1]);\n    cout << a[0] << ' ' << a[1]\n         << ' ' << a[2] << ' ' << a[3];\n}",
    "answer": "2 4 1 5",
    "explain": "从左到右比较三次。5 依次和 2、4、1 交换后到了末尾。只保证最大值就位，不能直接写成完全有序的数组。",
    "id": "mock-13"
  },
  {
    "section": "4-6",
    "level": 2,
    "title": "修改值班表副本",
    "code": "int main() {\n    struct Week { int count[2]; };\n    Week a = {{1, 2}}, b = a;\n    Week& r = b;\n    ++r.count[1];\n    cout << a.count[1] << ' ' << b.count[1];\n}",
    "answer": "2 3",
    "explain": "b 是从 a 复制来的独立对象，r 是 b 的引用。通过 r 加 1 改的是 b 的第二个数组元素，a 保持不变。",
    "id": "mock-14"
  },
  {
    "section": "5-2",
    "level": 2,
    "title": "定位第一次缺勤",
    "code": "int main() {\n    vector<int> v = {1, 1, 0, 0};\n    auto p = find(v.begin(), v.end(), 0);\n    cout << p - v.begin();\n}",
    "answer": "2",
    "explain": "find 在左闭右开的范围内找第一个 0，返回指向它的迭代器。减去 begin 得到从 0 起算的偏移量。",
    "id": "mock-15"
  },
  {
    "section": "5-7",
    "level": 3,
    "title": "同一余额传了三次",
    "code": "void pay(int a, int& b, int* p) {\n    b += 2;\n    *p += a;\n}\nint main() {\n    int n = 3;\n    pay(n, n, &n);\n    cout << n;\n}",
    "answer": "8",
    "explain": "a 是快照 3，b 和 p 指向原余额。第一句将原余额改为 5，下一句再加快照 3。三个实参名字相同，形参的作用却不同。",
    "id": "mock-16"
  },
  {
    "section": "5-8",
    "level": 3,
    "title": "递归时打印收据",
    "code": "void ticket(int n) {\n    if (!n) return;\n    cout << n;\n    ticket(n-1);\n    cout << n;\n}\nint main() {\n    ticket(3);\n}",
    "answer": "321123",
    "explain": "先按 3、2、1 进入各层，n 为 0 时直接返回。返回途中每层继续执行第二次输出，顺序是 1、2、3。",
    "id": "mock-17"
  },
  {
    "section": "5-9",
    "level": 2,
    "title": "运费重载与默认值",
    "code": "int fee(int x, int base = 5) { return x + base; }\ndouble fee(double x) { return x * 1.5; }\nint main() {\n    cout << fee(3) << ' ' << fee(3.0);\n}",
    "answer": "8 4.5",
    "explain": "整数 3 精确匹配第一个重载，默认费率为 5。浮点数 3.0 精确匹配第二个重载，乘 1.5 得 4.5。",
    "id": "mock-18"
  },
  {
    "section": "5-10",
    "level": 2,
    "title": "连续取票",
    "code": "int getId() {\n    static int last = 10;\n    return ++last;\n}\nint main() {\n    cout << getId() << ' ';\n    cout << getId();\n}",
    "answer": "11 12",
    "explain": "局部 static 只初始化一次，离开函数后数值仍保留。两个调用分在两条语句中，分别得到 11 和 12。",
    "id": "mock-19"
  },
  {
    "section": "5-13",
    "level": 3,
    "title": "模板里的整数平均数",
    "code": "template<class T>\nT mean(T a, T b) { return (a+b)/2; }\nint main() {\n    cout << mean(3,4) << ' ';\n    cout << mean<double>(3,4);\n}",
    "answer": "3 3.5",
    "explain": "第一次 T 推导成 int，7 除以 2 先得到 3。第二次显式指定 T 为 double，两个实参先转换为浮点数，得到 3.5。",
    "id": "mock-20"
  },
  {
    "section": "6-2",
    "level": 2,
    "title": "先移动指针还是先取值",
    "code": "int main() {\n    int a[] = {4, 7, 9};\n    int* p = a;\n    int x = *p++;\n    int y = (*p)++;\n    cout << x << ' ' << y << ' ' << *p;\n}",
    "answer": "4 7 8",
    "explain": "第一句先取旧指针位置的 4，再让 p 指向 7。第二句给所指元素加 1，表达式返回旧值 7。最后读到新值 8。",
    "id": "mock-21"
  },
  {
    "section": "6-4",
    "level": 3,
    "title": "矩阵里的行指针",
    "code": "int main() {\n    int a[2][3] = {{1,2,3},{7,8,9}};\n    int (*p)[3] = a;\n    int* q = a[0];\n    ++p;\n    cout << p[0][1] << ' ' << q[2];\n}",
    "answer": "8 3",
    "explain": "p 指向含三个 int 的整行，递增后指向第二行，所以 p[0][1] 是 8。q 是元素指针，q[2] 仍在第一行内。",
    "id": "mock-22"
  },
  {
    "section": "6-5",
    "level": 3,
    "title": "给调用方切换目标",
    "code": "void route(int** pp, int* dst) {\n    *pp = dst;\n    **pp += 3;\n}\nint main() {\n    int a = 2, b = 4;\n    int* p = &a;\n    route(&p, &b);\n    cout << a << ' ' << b;\n}",
    "answer": "2 7",
    "explain": "pp 指向调用方的指针 p。先把 p 改为指向 b，再经两次解引用改写 b。原来的 a 没有被访问。",
    "id": "mock-23"
  },
  {
    "section": "6-7",
    "level": 2,
    "title": "选择折扣函数",
    "code": "int twice(int x) { return 2*x; }\nint main() {\n    int (*p)(int) = twice;\n    cout << p(7);\n}",
    "answer": "14",
    "explain": "函数指针 p 保存 twice 的地址。用 p 调用时参数先传入 twice，再把返回值交给 cout。",
    "id": "mock-24"
  },
  {
    "section": "6-11",
    "level": 3,
    "title": "从链表中跳过一个结点",
    "code": "int main() {\n    struct Node { int v; Node* next; };\n    Node c{4, nullptr}, b{2, &c}, a{1, &b};\n    a.next = a.next->next;\n    cout << a.next->v << ' ' << b.v;\n}",
    "answer": "4 2",
    "explain": "第一次取 a.next 得到 b 的地址，再取 next 得到 c 的地址。修改的只有 a 的链接，局部对象 b 仍然存在。",
    "id": "mock-25"
  },
  {
    "section": "7-4",
    "level": 2,
    "title": "两排储物柜",
    "code": "struct Box {\n    Box(int n=1) { cout << n; }\n};\nint main() {\n    Box a[3] = {Box(3)};\n}",
    "answer": "311",
    "explain": "数组初始化顺序是下标从小到大。第一个元素用 3 构造，剩余两个各自使用默认实参 1。",
    "id": "mock-26"
  },
  {
    "section": "7-5",
    "level": 3,
    "title": "制作副本还是覆盖旧卡",
    "code": "struct Card {\n    Card() { cout << 'N'; }\n    Card(const Card&) { cout << 'C'; }\n    Card& operator=(const Card&) {\n        cout << 'A'; return *this;\n    }\n};\nint main() {\n    Card a;\n    Card b = a;\n    Card c;\n    c = b;\n}",
    "answer": "NCNA",
    "explain": "建立 a 时输出 N。b 是新对象，用 a 初始化时输出 C。c 先默认构造输出 N，最后赋值给已存在的 c 输出 A。",
    "id": "mock-27"
  },
  {
    "section": "7-6",
    "level": 3,
    "title": "借用和归还的顺序",
    "code": "struct Key {\n    char end;\n    Key(char start, char last): end(last) { cout << start; }\n    ~Key() { cout << end; }\n};\nint main() {\n    Key a('A','a');\n    { Key b('B','b'); }\n    cout << 'X';\n}",
    "answer": "ABbXa",
    "explain": "a、b 构造时依次打印大写字母。离开内层块，先析构 b，随后才打印 X。main 退出前最后析构 a。",
    "id": "mock-28"
  },
  {
    "section": "7-9",
    "level": 2,
    "title": "两个仓库的同名库存",
    "code": "namespace Store { int count = 6; }\nint main() {\n    int count = 4;\n    cout << count << ' ' << Store::count;\n}",
    "answer": "4 6",
    "explain": "局部 count 是 4，带库名限定的 count 指向命名空间内的 6。显式写出命名空间就能选择被同名变量遮蔽的名字。",
    "id": "mock-29"
  },
  {
    "section": "7-10",
    "level": 3,
    "title": "统计仍在场的访客",
    "code": "struct Guest {\n    inline static int live = 0;\n    Guest() { ++live; }\n    ~Guest() { --live; }\n};\nint main() {\n    Guest a;\n    { Guest b[2]; cout << Guest::live; }\n    cout << ' ' << Guest::live;\n}",
    "answer": "3 1",
    "explain": "a 构造后计数为 1，内部两个对象使计数升到 3。离开内部作用域时两次析构减回 1，静态数据成员由所有对象共享。",
    "id": "mock-30"
  },
  {
    "section": "8-3",
    "level": 2,
    "title": "同名方法与不同入口",
    "code": "struct Base { int tag() const { return 1; } };\nstruct Derived : Base { int tag() const { return 2; } };\nint main() {\n    Derived d;\n    Base& view = d;\n    cout << view.tag() << ' ' << d.tag();\n}",
    "answer": "1 2",
    "explain": "view 的静态类型是 Base 的引用，普通成员函数调用按静态类型选择。直接通过 d 调用则找到 Derived 自己的版本。",
    "id": "mock-31"
  },
  {
    "section": "8-4",
    "level": 3,
    "title": "相机开机和关机",
    "code": "struct B { B(){cout<<'B';} ~B(){cout<<'b';} };\nstruct Lens { Lens(){cout<<'L';} ~Lens(){cout<<'l';} };\nstruct D : B {\n    Lens lens;\n    D(){ cout << 'D'; }\n    ~D(){ cout << 'd'; }\n};\nint main() {\n    D d;\n}",
    "answer": "BLDdlb",
    "explain": "先构造基类 B，再构造成员 L，最后进入派生类构造函数体 D。离开作用域先执行派生类析构函数体 d，再销毁成员 l 和基类 b。",
    "id": "mock-32"
  },
  {
    "section": "8-7",
    "level": 3,
    "title": "构造期间调用虚函数",
    "code": "struct Base {\n    Base(){ show(); }\n    virtual void show(){ cout << 'B'; }\n};\nstruct Child : Base {\n    void show() override { cout << 'D'; }\n};\nint main() {\n    Child c;\n    Base& b = c;\n    b.show();\n}",
    "answer": "BD",
    "explain": "基类构造函数运行期间，虚调用停在当前正在构造的基类。整个对象建好后，基类引用再调用同一虚函数，才会进入派生类版本。",
    "id": "mock-33"
  },
  {
    "section": "8-8",
    "level": 3,
    "title": "默认票价与动态派发",
    "code": "struct Ticket {\n    virtual int cost(int n=3) { return n; }\n};\nstruct Student : Ticket {\n    int cost(int n=5) override { return 2*n; }\n};\nint main() {\n    Student s;\n    Ticket& t = s;\n    cout << t.cost() << ' ' << s.cost();\n}",
    "answer": "6 10",
    "explain": "通过基类引用调用时，默认实参由静态类型确定为 3，函数体按动态类型选 Student，所以得到 6。直接用 s 调用取默认值 5，乘 2 得 10。",
    "id": "mock-34"
  },
  {
    "section": "8-6",
    "level": 3,
    "title": "把对象交给两个窗口",
    "code": "struct B { virtual int id() const { return 1; } };\nstruct D : B { int id() const override { return 7; } };\nint copyId(B b) { return b.id(); }\nint refId(const B& b) { return b.id(); }\nint main() {\n    D d;\n    cout << copyId(d) << ' ' << refId(d);\n}",
    "answer": "1 7",
    "explain": "按值接收时只复制基类子对象，新对象的动态类型就是 B。引用形参绑定原对象，虚调用仍找到 D 的实现。",
    "id": "mock-35"
  },
  {
    "section": "1-4",
    "level": 2,
    "title": "两个文件分别编译成功",
    "stem": "main.cpp 声明并调用 int total(int)，另一个文件只定义了 int total(double)。两文件均编译成功，一起链接时最可能出现什么？",
    "options": [
      "找不到 total(int) 的定义",
      "编译器自动把两个函数视为同一个",
      "程序一定输出 0",
      "编译 main.cpp 时必报语法错误"
    ],
    "answer": 0,
    "explain": "调用处按可见声明选择 int 版本。另一个文件提供的是参数为 double 的不同函数，无法满足链接需求。",
    "id": "mock-36"
  },
  {
    "section": "2-9",
    "level": 2,
    "title": "追加实验记录",
    "stem": "使用 std::ofstream 写日志。已有文件中的旧记录必须保留，每次写入都追加在文件末尾。应选择哪个打开模式？",
    "options": [
      "std::ios::trunc",
      "std::ios::app",
      "std::ios::binary",
      "std::ios::out"
    ],
    "answer": 1,
    "explain": "app 使每次写入发生在文件末尾。trunc 会清空原内容，binary 改变文本转换方式，单独 out 不保证保留旧内容。",
    "id": "mock-37"
  },
  {
    "section": "3-5",
    "level": 2,
    "title": "循环尾部的分号",
    "stem": "执行 int i=0, s=0; for (; i<4; ++i); { s+=i; } 后，s 的值是？",
    "options": [
      "0",
      "3",
      "4",
      "6"
    ],
    "answer": 2,
    "explain": "紧跟 for 的分号是空循环体。循环结束后 i 为 4，后面的块只执行一次，因此 s 加上 4。",
    "id": "mock-38"
  },
  {
    "section": "4-8",
    "level": 2,
    "title": "同一份数据的两种布局",
    "stem": "要同时保留一名学生的编号和成绩，二者类型分别为 int 和 double。以下哪种声明能让两个值作为命名成员独立存在？",
    "options": [
      "union S { int id; double score; };",
      "enum S { id, score };",
      "double S[2];",
      "struct S { int id; double score; };"
    ],
    "answer": 3,
    "explain": "结构体的两个成员各有自己的存储。联合体成员共用存储，枚举给出常量，数组也没有题目要求的两个不同类型的命名成员。",
    "id": "mock-39"
  },
  {
    "section": "5-9",
    "level": 3,
    "title": "重载遇上默认实参",
    "stem": "同时声明 int fare(int); 和 int fare(int, int=1);，随后调用 fare(3)。编译器应如何处理？",
    "options": [
      "只选单参数版本",
      "只选双参数版本",
      "两个候选都精确匹配，调用有二义性",
      "按声明顺序选第一个"
    ],
    "answer": 2,
    "explain": "第二个版本有默认值，一个实参也够。两个候选对唯一实参都是精确匹配，使用默认参数的多少不能用来打破平局。",
    "id": "mock-40"
  },
  {
    "section": "6-10",
    "level": 2,
    "title": "缓冲区扩容后的旧指针",
    "stem": "int* a = new int[4]{}; int* p = a+1; delete[] a; a = nullptr; 执行完毕后，哪项正确？",
    "options": [
      "p 自动变成 nullptr",
      "p 仍指向已释放的存储，不能再读 *p",
      "p 仍可读取初值 0",
      "还必须执行 delete p"
    ],
    "answer": 1,
    "explain": "赋空只修改 a，不能改变其他指针。释放数组后元素已不再存活，p 成为悬空指针，不能再次释放其中一个元素。",
    "id": "mock-41"
  },
  {
    "section": "6-6",
    "level": 2,
    "title": "传感器只读视图",
    "stem": "有 int a=2,b=5; const int* p=&a;。四条语句单独使用时，哪条能编译？",
    "options": [
      "*p=4;",
      "++*p;",
      "int* q=p;",
      "p=&b;"
    ],
    "answer": 3,
    "explain": "const 限制通过 p 改写所指的整数。p 自身仍可改指向，赋给普通 int* 会丢掉只读限定。",
    "id": "mock-42"
  },
  {
    "section": "7-10",
    "level": 2,
    "title": "给只读对象查询余额",
    "stem": "类 Wallet 有私有数据成员 int n;。若要让 const Wallet w{}; 能调用 w.get()，以下哪个公有非静态成员定义符合要求？",
    "options": [
      "int get() const { return n; }",
      "int get() { return n; }",
      "const int get() { return n; }",
      "int get() const { return ++n; }"
    ],
    "answer": 0,
    "explain": "形参表后面的 const 限制成员函数对当前对象的修改。只修饰返回值没有用，普通成员 n 也不能在 const 成员函数里自增。",
    "id": "mock-43"
  },
  {
    "section": "8-2",
    "level": 2,
    "title": "保护继承后的访问",
    "stem": "struct B { public: int id; }; struct D : protected B {}; D d{}; 在类外普通函数里写 d.id = 5; 会怎样？",
    "options": [
      "成功，id 原来是 public",
      "成功，struct 忽略继承权限",
      "失败，id 在 D 中按 protected 访问",
      "失败，D 不含基类子对象"
    ],
    "answer": 2,
    "explain": "保护继承让基类原来的公有成员在派生类中按保护成员访问。普通外部函数没有直接访问权限，但基类子对象仍存在。",
    "id": "mock-44"
  },
  {
    "section": "1-3",
    "level": 3,
    "title": "同一字节的两种扩展",
    "code": "int main() {\n    unsigned long low = 0xF4;\n    unsigned long wide = 0xFF00 | low;\n    cout << low << ' ' << long(wide) - 65536L;\n}",
    "answer": "244 -12",
    "explain": "0xF4 的低八位是 244。直接补零仍是 244。保留符号位扩展后高八位都是 1，按十六位补码解释需减去 65536，最终得到 -12。这里的常量都有显式的无符号或 long 范围。",
    "id": "mock-45"
  },
  {
    "section": "4-3",
    "level": 3,
    "title": "换行后从哪一列取值",
    "code": "int main() {\n    int table[2][3] = {{1,2,3},{4,5,6}};\n    int (*p)[3] = table + 1;\n    cout << p[0][2] << ' ' << p[-1][0];\n}",
    "answer": "6 1",
    "explain": "p 先指向第二行，p[0][2] 是该行的 6。p[-1] 等价于回到第一行，起点就在同一个行数组之内，所以第一个元素为 1。下标为负要结合指针起点判断。",
    "id": "mock-46"
  },
  {
    "section": "4-4",
    "level": 3,
    "title": "冒泡能提前停吗",
    "code": "int main() {\n    int a[] = {1,3,2,4}, checks = 0;\n    for (int end = 3; end > 0; --end) {\n        bool moved = false;\n        for (int i = 0; i < end; ++i) {\n            ++checks;\n            if (a[i] > a[i+1]) {\n                swap(a[i], a[i+1]);\n                moved = true;\n            }\n        }\n        if (!moved) break;\n    }\n    cout << checks;\n}",
    "answer": "5",
    "explain": "第一趟做 3 次比较，交换 3 和 2 后序列已经有序。第二趟的比较范围缩小，做 2 次比较且没有交换，随后退出。题目数的是比较次数。",
    "id": "mock-47"
  },
  {
    "section": "5-11",
    "level": 3,
    "title": "递归返回时的局部值",
    "code": "int traceSum(int n) {\n    if (n == 0) return 0;\n    int local = 2*n;\n    int below = traceSum(n-1);\n    return below + local;\n}\nint main() {\n    cout << traceSum(3);\n}",
    "answer": "12",
    "explain": "n=0 时只返回初值 0。返回到 n=1、2、3 时，各层有自己的 local，分别加 2、4、6。递归没有把外层的局部变量覆盖掉。",
    "id": "mock-48"
  },
  {
    "section": "6-11",
    "level": 1,
    "title": "下一站的编号",
    "code": "int main() {\n    struct Stop { int id; Stop* next; };\n    Stop tail{9, nullptr};\n    Stop head{4, &tail};\n    cout << head.next->id;\n}",
    "answer": "9",
    "explain": "head.next 存着 tail 的地址，箭头读取该地址指向的结点成员，得到 9。head 自己的编号是 4。",
    "id": "mock-49"
  },
  {
    "section": "7-9",
    "level": 1,
    "title": "给内部类加限定",
    "code": "struct Box {\n    struct Tag { int id; };\n};\nint main() {\n    Box::Tag t{7};\n    cout << t.id;\n}",
    "answer": "7",
    "explain": "Tag 声明在 Box 内，类外用 Box::Tag 指明作用域。对象 t 用 7 初始化，输出其成员 id。",
    "id": "mock-50"
  },
  {
    "section": "8-7",
    "level": 2,
    "title": "从日志定位重复构造",
    "code": "struct Base { Base(){ cout << 'B'; } };\nstruct Child : Base {};\nint main() {\n    Child team[2];\n    cout << 'C';\n}",
    "answer": "BBC",
    "explain": "创建两个 Child 就需要两个独立的 Base 子对象，每个都会打印 B。两个对象都建好后，main 中的语句才打印 C。",
    "id": "mock-51"
  },
  {
    "section": "2-9",
    "level": 1,
    "title": "第一次打开名单",
    "stem": "使用 std::ifstream in(\"names.txt\"); 后，准备逐个读入姓名。下面哪种写法能在每次提取成功时才进入循环体？假设 name 是 std::string。",
    "options": [
      "while (!in.eof())",
      "while (in >> name)",
      "while (in.bad())",
      "while (in.is_open())"
    ],
    "answer": 1,
    "explain": "读取动作本身给出这一轮是否成功。只看文件是否打开或上一次是否遇到文件尾，无法保证本次提取成功，容易重复处理上一次的结果。",
    "id": "mock-52"
  },
  {
    "section": "1-1",
    "level": 2,
    "title": "读写头停在哪里",
    "stem": "纸带从左到右为 1、1、0、空白，读写头从第一个 1 开始。规则为遇 1 就改成 0 并右移，遇 0 就改成 1 并立即停机。停机后前三格从左到右是什么？",
    "options": [
      "110",
      "000",
      "011",
      "001"
    ],
    "answer": 3,
    "explain": "第 1 步把第一格改成 0，右移。第 2 步把第二格改成 0，继续右移。第 3 步读到第三格原有的 0，改成 1 后不再移动。",
    "id": "mock-53"
  },
  {
    "id": "mock-54",
    "deep": "计算模型",
    "section": "1-1",
    "level": 2,
    "title": "读写头为什么又回来了",
    "stem": "纸带前三格为 110，读写头从第一格、状态 A 开始。A 读到 1 就写 0、右移、切换到 B。B 读到 1 就保持原值、左移、切换到 A。A 读到 0 就写 1 并停机。停机时前三格是什么？共执行了几条规则？",
    "options": [
      "010，1 条",
      "000，2 条",
      "110，3 条",
      "111，3 条"
    ],
    "answer": 2,
    "explain": "先记位置和状态。第 1 步在第一格写 0，纸带变成 010，进入 B。第 2 步读第二格的 1，保持它，返回第一格并进入 A。第 3 步读到刚写的 0，写回 1 停机。带子恢复原样也可能已经执行了多步。",
    "page": 9,
    "method": "用纸带模拟计算时，读写头一次只看一格。每步记下当前状态、读到的符号和所在位置，按规则改写、移动、切换状态。回到旧位置时要读改写后的值。"
  },
  {
    "id": "mock-55",
    "deep": "内存模型",
    "section": "1-4",
    "level": 1,
    "title": "一条读数占哪些地址",
    "stem": "某机器按字节编址，相邻字节的地址相差 1。采集器在十进制地址 1000 开始连续存放 5 个整数，每个占 4 字节，中间没有空隙。从左到右数，第 3 个整数占用哪些地址？",
    "options": [
      "1002～1005",
      "1008～1011",
      "1008～1012",
      "1012～1015"
    ],
    "answer": 1,
    "explain": "第 3 个数前面只有 2 个数，要先跳过 2×4＝8 个字节，所以起点是 1008。起点也占一个字节，依次为 1008、1009、1010、1011。1012 已经是第 4 个数的起点。",
    "page": 11,
    "method": "地址给字节编号，类型决定一次取几个字节。若一个数从地址 20 开始占 2 字节，它占用 20 和 21，下一项从 22 开始。"
  },
  {
    "id": "mock-56",
    "deep": "操作系统",
    "section": "2-9",
    "level": 1,
    "title": "为什么只能看成绩单",
    "stem": "同一个成绩程序在两个账户下都能启动，也都能读取同一份成绩单。只有学生账户保存修改时收到系统提示“拒绝访问”。已确认文件路径正确、磁盘空间充足，最应先检查哪一项？",
    "options": [
      "链接时是否少了一个目标文件",
      "整数输出是否设置了宽度",
      "源文件是否使用了换行符",
      "操作系统给该账户的文件或目录写权限"
    ],
    "answer": 3,
    "explain": "程序已经启动，先排除生成可执行文件时的错误。保存要向操作系统申请写入文件，有些保存方式还需要在目录中新建或替换文件。能读只说明有读取权限，不能据此推出也能写。",
    "page": 47,
    "method": "操作系统为运行中的程序分配处理器时间和内存，还管理文件与设备。程序打开文件时要由系统检查路径和访问权限。遇到失败，先分清是打开、读取还是写入出错。"
  },
  {
    "id": "mock-57",
    "deep": "数据文件",
    "section": "2-9",
    "level": 2,
    "title": "同一批读数写成两个文件",
    "stem": "把整数 7、42、105 存盘。甲文件仅写入 ASCII 文本“7 42 105”，引号不写入，每个字符占 1 字节，无换行或结束符。乙文件按原始字节连续写入 3 个 int，每个 4 字节。两个文件的数据长度分别是多少？",
    "options": [
      "8 和 12 字节",
      "6 和 12 字节",
      "9 和 12 字节",
      "8 和 8 字节"
    ],
    "answer": 0,
    "explain": "文本的三组数字共 1＋2＋3＝6 个字符，两个分隔空格也占空间，合计 8 字节。乙文件逐个保存整数的内存表示，共 3×4＝12 字节。文本文件不会因为原来用字符串表示就自动多写一个空字符。",
    "page": 50,
    "method": "文本文件把数写成数字字符，空格、换行也要占空间。二进制文件若直接保存整数的内存表示，就按每个整数占用的字节数计算。例如 123 在 ASCII 文本中占 3 字节。"
  },
  {
    "id": "mock-58",
    "deep": "编译和链接",
    "section": "3-7",
    "level": 2,
    "title": "两个源文件都能单独编译",
    "stem": "小组把普通函数的完整定义 int fee(int x) { return x+1; } 放进 fee.h。main.cpp 和 pay.cpp 各包含一次该头文件并调用 fee，各自编译成功。一起链接时报 fee 重复定义。若要保留两个调用，以下哪种改法正确？",
    "options": [
      "给头文件加防重复包含的宏，两份源文件仍各包含一次完整定义",
      "头文件只放声明，在 pay.cpp 中保留唯一一份定义",
      "删掉所有定义，只保留声明",
      "只交换两个目标文件的链接顺序"
    ],
    "answer": 1,
    "explain": "预处理分别展开两个源文件的头文件，每个目标文件都带了一份同名普通函数定义。防重复包含的宏只在各自编译的那一份源文件里起作用。两处都需要声明来检查调用，链接时只需一份可用的定义。",
    "page": 80,
    "method": "声明让编译器知道一个函数怎样调用，定义给出函数体。编译器分别检查源文件，链接器再把调用和定义接起来。能编译却找不到函数实现，先核对定义、参数类型和参与链接的文件。"
  },
  {
    "id": "mock-59",
    "deep": "跟踪程序的执行",
    "section": "3-7",
    "level": 2,
    "title": "最后一条记录被跳过",
    "code": "int main() {\n    int i = 0, sum = 0;\n    do {\n        ++i;\n        if (i % 2 == 0) continue;\n        sum += i;\n    } while (i < 4);\n    cout << i << ' ' << sum;\n}",
    "answer": "4 4",
    "explain": "按轮写出 (i, sum)，依次是 (1,1)、(2,1)、(3,4)、(4,4)。在 do-while 中，continue 跳到末尾的条件判断。第 4 轮虽跳过了累加，仍会判断 4 < 4，结果为假，循环结束。",
    "page": 82,
    "method": "跟踪程序时，每行记录下一条语句、变量值和新产生的输出。进入循环前先写初值，遇到跳转就画到下一条真正执行的语句，最后再检查一次退出条件。"
  },
  {
    "id": "mock-60",
    "deep": "字符数组的输入和输出",
    "section": "4-2",
    "level": 2,
    "title": "从一行里读出带空格的站名",
    "code": "int main() {\n    istringstream in(\"A B,27\");\n    char stop[4] = {};\n    int seats = 0;\n    in.getline(stop, 4, ',');\n    in >> seats;\n    cout << stop << ' ' << seats;\n}",
    "answer": "A B 27",
    "explain": "这里用字符串模拟一行输入。getline 以逗号为分隔符，保留中间的空格，数组前 3 格存 A、空格、B，第 4 格存结束符。下一个字符恰好是分隔符，读取成功并消耗逗号。后面的整数提取从 2 开始，读到 27。",
    "page": 117,
    "method": "字符数组存字符串时，末尾需要一个空字符。读整行要给它留一个位置。流提取一个单词时会在空白处停下，getline 可以保留空格并取走指定分隔符。"
  },
  {
    "id": "mock-61",
    "deep": "多维数组在内存中的存放",
    "section": "4-3",
    "level": 3,
    "title": "在三层货架记录中定位一个格子",
    "stem": "仓库用 int bin[3][2][4] 记录 3 层货架，每层 2 排，每排 4 格。每个 int 占 4 字节。bin[1][1][2] 的起始位置比整个数组的起始位置高多少字节？",
    "options": [
      "14",
      "32",
      "48",
      "56"
    ],
    "answer": 3,
    "explain": "最右侧下标变化最快。先跳过 1 个完整层，共 2×4＝8 格。进入目标层后再跳过 1 排，共 4 格。最后跳过本排的 2 格。偏移量是 (8＋4＋2)×4＝56 字节。14 是跨过的元素个数。",
    "page": 118,
    "method": "二维数组按行连续存放。要定位第 i 行第 j 列，从 0 开始数，先跳过 i 个完整行，再跳过 j 个元素。把元素数乘以每项字节数才得到字节偏移。"
  },
  {
    "id": "mock-62",
    "deep": "枚举类型的内存空间",
    "section": "4-5",
    "level": 2,
    "title": "状态编号会撑大数组吗",
    "code": "enum State : unsigned char {\n    Ready = 1, Busy = 100, Done\n};\nint main() {\n    State jobs[] = {Ready, Busy, Done, Ready};\n    cout << int(jobs[2]) << ' ' << sizeof jobs;\n}",
    "answer": "101 4",
    "explain": "Done 没有单独赋值，接在 Busy 的 100 后面，数值是 101。冒号后的 unsigned char 指定了枚举的底层类型，每个 State 占 1 字节。数组有 4 个元素，共 4 字节。枚举值的大小、枚举名的个数和数组长度要分开看。",
    "page": 119,
    "method": "枚举给一组整数起名字。未写值的下一项通常接着上一项加一。存一个枚举变量占多少空间取决于底层类型，枚举常量的个数不能决定变量大小。"
  },
  {
    "id": "mock-63",
    "deep": "结构类型的内存空间",
    "section": "4-6",
    "level": 3,
    "title": "两条传感器记录之间隔多远",
    "stem": "设 char 占 1 字节、按 1 字节对齐，int 占 4 字节、按 4 字节对齐。成员依次放在满足对齐的最早位置，结构总大小向上补到 4 的倍数。给定 struct Log { char type; int time; char ok; }; Log a[2];，a[1].time 从数组起点偏移多少字节？",
    "options": [
      "10",
      "12",
      "16",
      "20"
    ],
    "answer": 2,
    "explain": "第一条记录中 type 占偏移 0，补 3 字节后 time 占 4～7，ok 占 8。已用 9 字节，尾部再补 3 字节，总长 12。第二条从偏移 12 开始，其中 time 仍在记录内偏移 4 的位置，所以是 12＋4＝16。",
    "page": 120,
    "method": "对齐要求成员从指定倍数的偏移处开始。按声明顺序排好各成员，中间的空位也占空间。最后按结构的对齐要求补齐尾部，才能让数组中下一条记录也对齐。"
  },
  {
    "id": "mock-64",
    "deep": "变量的存储类型和生存期",
    "section": "5-10",
    "level": 2,
    "title": "第一笔订单定下的起点",
    "code": "void record(int start) {\n    static int total = start;\n    int today = start;\n    ++total;\n    ++today;\n    cout << total << ' ' << today;\n}\nint main() {\n    record(3);\n    cout << ' ';\n    record(8);\n}",
    "answer": "4 4 5 9",
    "explain": "第一次调用时两个变量都从 3 开始，各加 1，输出 4 4。函数返回后，普通局部变量 today 的生存期结束，静态局部变量 total 仍保留 4。第二次不会再用 8 初始化 total，只有新建的 today 从 8 开始，所以输出 5 9。",
    "page": 150,
    "method": "作用域决定在哪里能写这个名字，生存期决定对象何时存在。普通局部变量随每次进入和退出重新创建和销毁，局部 static 变量能把上次的值留给下次调用。"
  },
  {
    "id": "mock-65",
    "deep": "函数调用的执行机制",
    "section": "5-11",
    "level": 3,
    "title": "结算日志里谁先打印",
    "code": "int fee(int n) {\n    cout << n << ' ';\n    return n + 1;\n}\nint bill(int n) {\n    int x = fee(n);\n    int y = fee(x + n);\n    cout << x << ' ';\n    return y - x;\n}\nint main() {\n    int due = bill(3);\n    cout << due;\n}",
    "answer": "3 7 4 4",
    "explain": "main 等待 bill(3) 返回。第一次 fee(3) 打印 3，返回 4，bill 把 4 存进 x。第二次 fee(4＋3) 打印 7，返回 8，存进 y。回到 bill，保留的 x 仍为 4，先打印它，再把 8－4＝4 返回给 main。最后 main 打印 4。",
    "page": 153,
    "method": "把一次函数调用看成暂停当前工作，另开一页记录形参、局部变量和返回位置。函数返回时把结果填回原来暂停的地方。输出和返回值分两列记录。"
  },
  {
    "id": "mock-66",
    "deep": "参数的传递机制",
    "section": "5-7",
    "level": 3,
    "title": "删掉首条记录后长度变了吗",
    "code": "void dropFirst(int a[], int n) {\n    --n;\n    for (int i = 0; i < n; ++i)\n        a[i] = a[i + 1];\n}\nint main() {\n    int a[] = {4, 7, 9};\n    int n = 3;\n    dropFirst(a, n);\n    cout << n << ' ' << a[0] << ' '\n         << a[1] << ' ' << a[2];\n}",
    "answer": "3 7 9 9",
    "explain": "形参 n 得到整数副本，减到 2 只影响函数里的循环次数。形参 int a[] 按指针处理，指向调用方的首元素。第 1 次赋值把数组改成 7、7、9，第 2 次改成 7、9、9，末格没有被清除。回到 main，原来的 n 仍为 3。若要同步更新有效长度，可以把 n 改为引用形参。",
    "page": 156,
    "method": "值形参得到一个副本，引用形参给原对象起另一个名字。若传的是地址，地址本身可以是副本，通过它仍能改到原对象。逐行标出被赋值的究竟是哪一块存储。"
  }
];
