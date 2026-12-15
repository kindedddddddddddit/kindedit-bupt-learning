/* 第 5—6 章考点（对应课件：5.函数 / 6.指针和引用 1、2） */
window.CPP_CHAPTERS = (window.CPP_CHAPTERS || []).concat([
  {
    id: 'ch5',
    no: '05',
    title: '函数',
    summary: '函数的定义与调用、作用域与生存期、三种传参机制，以及递归、重载、模板与多文件。',
    topics: [
      {
        id: '5-1',
        no: '5.1',
        title: '函数的定义、原型与返回值',
        tags: ['必考', '函数'],
        html: `
<p>函数由两部分组成：<strong>接口</strong>（函数名、返回值类型、形参表）和<strong>函数体</strong>（实现算法的代码）。</p>
<pre class="code" data-lang="cpp"><code>返回值类型  函数名(形式参数表) {
    函数体（变量声明 + 执行语句）
}

int maximum(int x, int y) {
    int maxv;
    maxv = x &gt;= y ? x : y;
    return maxv;
}</code></pre>
<h4>形参表规定了三件事</h4>
<ul>
  <li>传给被调函数的待处理数据；</li>
  <li>控制被调函数执行操作的信息；</li>
  <li>被调函数执行的结果（通过引用/指针回传）。</li>
</ul>
<p>形参的<strong>类型、个数、顺序</strong>共同确定了主调与被调之间的信息交换形式。没有信息要交换时写 <code>void</code> 或留空。</p>
<h4>函数原型声明</h4>
<pre class="code" data-lang="cpp"><code>int cube(int);          // 原型声明，参数名可省略
int main() {
    cout &lt;&lt; cube(3);
    return 0;
}
int cube(int y) {       // 定义在后，调用在先 → 必须先声明
    return y * y * y;
}</code></pre>
<div class="note"><b>什么时候必须声明</b>调用在先、定义在后 → 必须有原型声明；定义在先、调用在后 → 不必声明，编译器已经从定义里知道了函数信息。库函数的声明在头文件里，所以要 <code>#include</code> 对应头文件。</div>
<h4>return 与返回值类型</h4>
<ul>
  <li><code>return</code> 返回的值的类型必须与函数返回值类型一致（或可隐式转换）；</li>
  <li>不需要返回值时函数类型写 <code>void</code>，末尾的 <code>return</code> 可省略；</li>
  <li>一个函数只能定义一次，但可以被调用无数次。</li>
</ul>
<pre class="code" data-lang="cpp"><code>void display() { cout &lt;&lt; "no return" &lt;&lt; endl; }   // 无返回值</code></pre>
<div class="warn"><b>常见错误</b>声明写 <code>int f(int)</code>，定义写成 <code>float f(int)</code>，编译器会报“函数重定义/类型不匹配”。原型与定义的返回值类型、参数类型必须完全一致。</div>`
      },
      {
        id: '5-2',
        no: '5.2',
        title: '库函数、头文件与 STL',
        tags: ['标准库'],
        html: `
<p>C++ 标准库（STL）提供大量现成函数：数学计算、字符串操作、字符处理、输入输出、错误检查等。它是建立在<strong>模板函数</strong>和<strong>模板类</strong>之上的库：模板函数实现通用算法（排序、查找、统计），模板类实现容器（链表、队列）。</p>
<h4>数学函数（&lt;cmath&gt;）</h4>
<table class="tbl">
  <thead><tr><th>函数</th><th>作用</th><th>示例</th></tr></thead>
  <tbody>
    <tr><td><code>ceil(x)</code></td><td>不小于 x 的最小整数</td><td><code>ceil(9.2)=10</code>，<code>ceil(-9.8)=-9</code></td></tr>
    <tr><td><code>floor(x)</code></td><td>不大于 x 的最大整数</td><td><code>floor(9.2)=9</code>，<code>floor(-9.8)=-10</code></td></tr>
    <tr><td><code>fabs(x)</code></td><td>绝对值</td><td><code>fabs(-5)=5</code></td></tr>
    <tr><td><code>sqrt(x)</code></td><td>平方根</td><td><code>sqrt(900)=30</code></td></tr>
    <tr><td><code>pow(x,y)</code></td><td>x 的 y 次方</td><td><code>pow(2,7)=128</code></td></tr>
    <tr><td><code>fmod(x,y)</code></td><td>浮点余数</td><td><code>fmod(13.657,2.333)=1.992</code></td></tr>
    <tr><td><code>exp</code> / <code>log</code> / <code>log10</code></td><td>指数、自然对数、常用对数</td><td><code>log(2.718282)=1</code></td></tr>
    <tr><td><code>sin</code> / <code>cos</code> / <code>tan</code></td><td>三角函数，<strong>参数是弧度</strong></td><td><code>sin(0)=0</code></td></tr>
  </tbody>
</table>
<div class="warn"><b>ceil 和 floor 对负数的行为</b><code>ceil(-9.8) = -9</code>（向 0 的方向），<code>floor(-9.8) = -10</code>（向更负的方向）。别按“四舍五入”去理解。</div>
<h4>包含头文件</h4>
<pre class="code" data-lang="cpp"><code>#include &lt;iostream&gt;    // cin / cout
#include &lt;cmath&gt;       // sqrt / pow / fabs
#include &lt;cstring&gt;     // strlen / strcpy
#include &lt;iomanip&gt;     // setw / setprecision
#include &lt;fstream&gt;     // ifstream / ofstream
#include &lt;string&gt;      // string 类
#include &lt;cstdlib&gt;     // rand / srand
#include &lt;ctime&gt;       // time</code></pre>
<div class="tip"><b>C 头文件与 C++ 头文件</b><code>&lt;math.h&gt;</code> 和 <code>&lt;cmath&gt;</code> 内容基本相同，但 <code>&lt;cmath&gt;</code> 会把名字放进 <code>std</code> 命名空间，是 C++ 的推荐写法。<code>&lt;stdio.h&gt;</code> ↔ <code>&lt;cstdio&gt;</code>、<code>&lt;string.h&gt;</code> ↔ <code>&lt;cstring&gt;</code> 同理。</div>`
      },
      {
        id: '5-3',
        no: '5.3',
        title: '函数调用的三种形式',
        tags: ['函数'],
        html: `
<table class="tbl">
  <thead><tr><th>形式</th><th>写法</th><th>例子</th></tr></thead>
  <tbody>
    <tr><td>函数语句</td><td><code>函数名(实参表);</code></td><td><code>DispColor(color);</code></td></tr>
    <tr><td>函数表达式</td><td>调用出现在表达式中</td><td><code>x = max(a,b);</code></td></tr>
    <tr><td>函数参数</td><td>调用写在另一次调用的实参位置</td><td><code>m = max(a, b, max(c,d,e));</code></td></tr>
  </tbody>
</table>
<pre class="code" data-lang="cpp"><code>float max(float a, float b) { return a &gt;= b ? a : b; }

int main() {
    float x = 1, y = 2, z = 3;
    max(x, y);                          // 语句形式，返回值被丢弃
    float m = max(x, y);                // 表达式形式
    float n = max(max(x, y), z);        // 参数形式，先算内层
    return 0;
}</code></pre>
<h4>实参与形参必须严格对应</h4>
<p>实参表的<strong>类型、个数、顺序</strong>必须与被调函数声明的形参表一致。系统会做必要的类型转换，但转换可能丢精度：</p>
<pre class="code" data-lang="cpp"><code>void f(int x);
f(3.7);        // 双精度被截断成 3，可能不是你想要的结果</code></pre>
<div class="note"><b>主调与被调</b>调用其他函数的叫<strong>主调函数</strong>，被调用的叫<strong>被调函数</strong>。一个函数可以既主调又被调（<code>main</code> 除外，它只当主调）。<code>main</code> 是程序执行的起点。</div>`
      },
      {
        id: '5-4',
        no: '5.4',
        title: '局部变量、全局变量与作用域',
        tags: ['必考', '作用域'],
        html: `
<p>按定义位置分：函数内部定义的变量和形参是<strong>局部变量</strong>；函数外部定义的是<strong>全局变量</strong>。标识符起作用的范围叫<strong>作用域</strong>。</p>
<table class="tbl">
  <thead><tr><th>对比</th><th>局部变量</th><th>全局变量</th></tr></thead>
  <tbody>
    <tr><td>定义位置</td><td>函数体内 / 形参表</td><td>所有函数之外</td></tr>
    <tr><td>作用范围</td><td>本函数（或本块）内</td><td>从定义处到本源文件结束</td></tr>
    <tr><td>内存位置</td><td>栈区</td><td>全局数据区</td></tr>
    <tr><td>生存期</td><td>随函数调用产生、结束消失</td><td>整个程序运行期</td></tr>
    <tr><td>未初始化时</td><td><strong>随机值</strong></td><td>自动为 <strong>0</strong></td></tr>
    <tr><td>优缺点</td><td>省内存、数据安全</td><td>方便共享，但容易被误改</td></tr>
  </tbody>
</table>
<h4>四种作用域</h4>
<ul>
  <li><strong>块作用域</strong>：在 <code>{ }</code> 内定义，从定义处到本块结束；</li>
  <li><strong>函数作用域</strong>：整个函数（如 <code>goto</code> 标号）；</li>
  <li><strong>类作用域</strong>：类体内声明的成员；</li>
  <li><strong>文件作用域</strong>（全局作用域）：源文件内所有函数之外声明或定义的标识符。</li>
</ul>
<pre class="code" data-lang="cpp"><code>#include &lt;iostream&gt;
using namespace std;
void fun();
int main() {
    int num = 10;
    cout &lt;&lt; num &lt;&lt; endl;    // 10
    fun();
    {
        int num = 30;         // 块作用域，屏蔽外层同名变量
        cout &lt;&lt; num &lt;&lt; endl;  // 30
    }
    cout &lt;&lt; num &lt;&lt; endl;    // 10，块外的 num 未受影响
    return 0;
}
void fun() { int num = 20; cout &lt;&lt; num &lt;&lt; endl; }   // 20</code></pre>
<div class="warn"><b>作用域≠生存期</b>作用域说的是“名字在哪儿能用”，生存期说的是“内存什么时候存在”。静态局部变量就是典型：作用域仅限函数内，生存期却是整个程序。</div>`
      },
      {
        id: '5-5',
        no: '5.5',
        title: '可见性与作用域运算符 ::',
        tags: ['易错', '作用域'],
        html: `
<p><strong>可见性</strong>研究的是“在作用域内能不能访问到”。标识符在其作用域内能被访问到的位置叫可见，否则叫不可见。</p>
<p>核心规则：<strong>内层标识符与外层同名时，内层可见，外层被屏蔽</strong>。对变量来说，就是“内层变量遮住外层同名变量”。</p>
<pre class="code" data-lang="cpp"><code>double pi = 3.1415926;                 // 全局

double BallVolume(double r) {
    return pi * r * r * r * 4 / 3;     // 用的是全局 pi
}

float CircleArea(float r) {
    float pi = 3.14f;                  // 局部 pi，屏蔽全局
    float area = pi * r * r;           // 用的是局部 pi（3.14）
    return area;
}</code></pre>
<h4>一定要用被屏蔽的全局变量：::</h4>
<pre class="code" data-lang="cpp"><code>float CircleArea(float r) {
    float pi = 3.14f;
    float area = pi * r * r;           // 局部
    area = ::pi * r * r;               // 全局，作用域运算符
    return area;
}</code></pre>
<div class="note"><b>冒号两个与一个</b>一个冒号 <code>:</code> 用在继承和初始化列表；两个冒号 <code>::</code> 是作用域运算符，表示“到全局/某个类里去找这个名字”。</div>
<div class="warn"><b>两条限制</b>在同一作用域中不能声明同名标识符；局部变量屏蔽全局变量后，不加 <code>::</code> 就没办法访问到全局的那个。</div>`
      },
      {
        id: '5-6',
        no: '5.6',
        title: '参数传递（一）：值传递',
        tags: ['必考', '传参'],
        html: `
<p>先预测：调用 <code>swap_copy(x, y)</code> 之后，为什么屏幕上还是 <code>5 10</code>？</p>
<pre class="code" data-lang="cpp"><code>#include &lt;iostream&gt;

void swap_copy(int a, int b) {
    int t = a;
    a = b;
    b = t;
}

int main() {
    int x = 5, y = 10;
    swap_copy(x, y);
    std::cout &lt;&lt; x &lt;&lt; ' ' &lt;&lt; y &lt;&lt; '\\n';
}</code></pre>
<p>调用时，<code>x</code> 的值初始化形参 <code>a</code>，<code>y</code> 的值初始化 <code>b</code>。沿着每条赋值语句，检查等号左边是哪一个变量。</p>
<table class="tbl">
  <thead><tr><th>执行到哪一步</th><th>a</th><th>b</th><th>t</th><th>x</th><th>y</th></tr></thead>
  <tbody>
    <tr><td>进入函数</td><td>5</td><td>10</td><td>尚未定义</td><td>5</td><td>10</td></tr>
    <tr><td><code>int t = a;</code></td><td>5</td><td>10</td><td>5</td><td>5</td><td>10</td></tr>
    <tr><td><code>a = b;</code></td><td>10</td><td>10</td><td>5</td><td>5</td><td>10</td></tr>
    <tr><td><code>b = t;</code></td><td>10</td><td>5</td><td>5</td><td>5</td><td>10</td></tr>
  </tbody>
</table>
<p><code>a</code> 和 <code>b</code> 是各自独立的形参。函数返回后，<code>main</code> 打印的是仍为 <code>5</code> 和 <code>10</code> 的 <code>x</code>、<code>y</code>。</p>
<p><strong>改一处再判断。</strong> 把形参改成 <code>int &amp;a, int &amp;b</code>，调用不变。此时 <code>a</code> 绑定到 <code>x</code>，<code>b</code> 绑定到 <code>y</code>，两次赋值直接改变原来的变量，输出变成 <code>10 5</code>。<a href="#t-5-7">下一节继续看指针和引用的写法。</a></p>
<h4>什么时候选值传递？</h4>
<p>像 <code>int</code>、<code>double</code> 这样的简单类型，如果函数只需要用到数值，可以直接按值传入。要区分复制的是什么：复制一个指针会得到另一个指针变量，它们仍指向同一个对象。</p>`
      },
      {
        id: '5-7',
        no: '5.7',
        title: '参数传递（二）：地址传递',
        tags: ['必考', '传参'],
        html: `
<p>需要修改调用方的对象时，可以用引用形参给原对象起一个别名，也可以按值传入指针，再用指针访问原对象。传入数组时，常见写法是传入首元素指针和元素个数。</p>
<table class="tbl">
  <thead><tr><th>需求</th><th>形参写法</th><th>调用写法</th><th>函数中修改</th></tr></thead>
  <tbody>
    <tr><td>通过引用修改变量</td><td><code>void f(int &amp;r)</code></td><td><code>f(x)</code></td><td><code>++r</code></td></tr>
    <tr><td>通过指针修改变量</td><td><code>void f(int *p)</code></td><td><code>f(&amp;x)</code></td><td><code>++(*p)</code></td></tr>
    <tr><td>逐个修改数组元素</td><td><code>void f(int a[], std::size_t n)</code></td><td><code>f(arr, n)</code></td><td><code>++a[i]</code></td></tr>
  </tbody>
</table>
<h4>为什么函数能改原数组，却需要单独传长度？</h4>
<p>给定 <code>{10, 20, 30}</code>，写一个函数把每个元素加一。先猜输出，再跟踪两处 <code>a</code> 的类型。</p>
<pre class="code" data-lang="cpp"><code>#include &lt;cstddef&gt;
#include &lt;iostream&gt;

void add_one(int a[], std::size_t n) {
    for (std::size_t i = 0; i &lt; n; ++i) {
        ++a[i];
    }
}

int main() {
    int a[] = {10, 20, 30};
    std::size_t n = sizeof(a) / sizeof(a[0]);

    add_one(a, n);
    std::cout &lt;&lt; n &lt;&lt; ' ' &lt;&lt; a[0] &lt;&lt; '\\n';
}</code></pre>
<ol>
  <li>在 <code>main</code> 中，<code>a</code> 是 <code>int[3]</code>。<code>sizeof(a)</code> 取整个数组的字节数，除以一个元素的字节数就得到 <code>3</code>。</li>
  <li>调用 <code>add_one(a, n)</code> 时，数组表达式 <code>a</code> 转成指向首元素的指针。形参声明里的 <code>int a[]</code> 会被调整为 <code>int* a</code>。函数收到这个指针值和单独传入的 <code>n</code>。</li>
  <li>循环中，<code>a[i]</code> 通过这个指针访问 <code>main</code> 里的元素。第一次迭代把 <code>10</code> 改成 <code>11</code>，后两次分别把 <code>20</code>、<code>30</code> 加一。程序输出 <code>3 11</code>。</li>
</ol>
<div class="tip"><b>自己写时怎么选</b>在数组仍具有数组类型的位置算出元素个数，再将首元素指针和个数一起传入。调用方要保证从指针所指的位置起有足够的元素供函数访问。</div>
<div class="note"><b>改一处再判断</b>如果把形参改成 <code>int a[3]</code>，函数里的 <code>sizeof(a)</code> 能算出数组的大小吗？形参依然会调整为 <code>int*</code>，所以它得到的是指针的字节数。<a href="#t-6-2">继续看数组表达式什么时候会转换成指针。</a></div>
<p><strong>用同样的规则看指针变量。</strong> 如果形参是 <code>int *p</code>，写 <code>p = nullptr;</code> 只改变函数自己的指针副本。写 <code>*p = 7;</code>（前提是 <code>p</code> 指向有效的 <code>int</code>）则通过指针改变它指向的对象。</p>`
      },
      {
        id: '5-8',
        no: '5.8',
        title: '递归函数',
        tags: ['算法', '编程技能'],
        html: `
<p>递归函数在函数体内调用自己（或通过其他函数间接调用自己）。它适合描述数学上本身递归的问题，如阶乘、斐波那契、汉诺塔。</p>
<p>递归必须包含两部分：</p>
<ol>
  <li><strong>递归调用</strong>：用更简单的参数调用自己（递推）；</li>
  <li><strong>终止条件</strong>：不再递归的边界（回归）。</li>
</ol>
<pre class="code" data-lang="cpp"><code>long factorial(int n) {
    if (n == 0) return 1;          // 终止条件
    return n * factorial(n - 1);   // 递推公式
}

int main() {
    int n; cin &gt;&gt; n;
    cout &lt;&lt; factorial(n) &lt;&lt; endl;
    return 0;
}</code></pre>
<h4>两个阶段</h4>
<ul>
  <li><strong>递推</strong>：把问题化简成更小规模，一层层压栈；</li>
  <li><strong>回归</strong>：到达终止条件得到基本结果，再一层层往回代。</li>
</ul>
<pre class="code" data-lang="text"><code>factorial(4)
= 4 * factorial(3)
= 4 * 3 * factorial(2)
= 4 * 3 * 2 * factorial(1)
= 4 * 3 * 2 * 1 * factorial(0)
= 4 * 3 * 2 * 1 * 1          ← 到达 n==0，开始回归
= 24</code></pre>
<h4>经典题：第 5 个人多少岁</h4>
<p>第 5 个人比第 4 个大 2 岁，第 4 个比第 3 个大 2 岁……第 1 个 10 岁。写成递归：</p>
<pre class="code" data-lang="cpp"><code>int age(int n) {
    if (n == 1) return 10;         // 终止条件
    return age(n - 1) + 2;         // 递推
}
// age(5) = 18</code></pre>
<div class="warn"><b>三个常见错误</b>① 忘了终止条件 → 无限递归、栈溢出；② 终止条件永远到不了，如 <code>f(n) = f(n-1) + 1</code> 却没判断 n==0；③ 递归层数太深，即使逻辑正确也会栈溢出。</div>
<div class="tip"><b>递归 vs 循环</b>递归代码短、贴近数学定义，但有函数调用开销、吃栈；循环效率高但代码可能啰嗦。能用循环轻松写出来的（如累加、阶乘）优先用循环。</div>`
      },
      {
        id: '5-9',
        no: '5.9',
        title: '内联函数、重载与默认参数',
        tags: ['必考', 'C++ 特性'],
        html: `
<h4>内联函数 inline</h4>
<p>函数调用要先保存现场、转交控制权，有额外的时间和空间开销。内联函数在<strong>编译时</strong>把函数体代码直接插入调用处，省掉这层开销。</p>
<pre class="code" data-lang="cpp"><code>inline int max(int x, int y, int z) {
    return (x &gt;= y ? (x &gt;= z ? x : z) : (y &gt;= z ? y : z));
}</code></pre>
<ul>
  <li>适合<strong>短小、频繁调用</strong>的函数；</li>
  <li>函数体不能包含循环、switch、异常接口声明；</li>
  <li>必须<strong>先定义后调用</strong>，因为编译器要用函数体替换调用；</li>
  <li>不符合要求时，编译器把它当普通函数处理；</li>
  <li>代价是主调函数代码变长（空间换时间）。</li>
</ul>
<h4>重载函数 overload</h4>
<p>同一作用域内，几个<strong>功能类似、名字相同</strong>但<strong>形参不同</strong>的函数构成重载。形参不同指个数、类型或顺序不同，<strong>不包括参数名不同</strong>。</p>
<pre class="code" data-lang="cpp"><code>int    max(int x, int y)       { return x &gt; y ? x : y; }
float  max(float x, float y)   { return x &gt; y ? x : y; }
int    max(int x, int y, int z){ return max(max(x,y), z); }

cout &lt;&lt; max(3, 5);          // 调用第一个
cout &lt;&lt; max(3.5f, 5.5f);    // 调用第二个
cout &lt;&lt; max(1, 2, 3);       // 调用第三个</code></pre>
<div class="warn"><b>只改参数名不构成重载</b><code>int max(int a,int b)</code> 和 <code>int max(int x,int y)</code> 是同一个函数，写在同一个文件里会报“函数重定义”。</div>
<h4>默认参数值</h4>
<pre class="code" data-lang="cpp"><code>double CircleArea(double radius = 1.0) {
    const double PI = 3.14;
    return PI * radius * radius;
}
CircleArea(10.0);   // 用实参 10.0
CircleArea();       // 用默认值 1.0</code></pre>
<p>多个参数时，<strong>有默认值的参数必须集中在形参表最右边</strong>；一旦某个参数有默认值，它右边不能再出现没有默认值的参数。</p>
<table class="tbl">
  <thead><tr><th>声明</th><th>是否正确</th></tr></thead>
  <tbody>
    <tr><td><code>int f(int a=1, int b=1, int c=1)</code></td><td>✓</td></tr>
    <tr><td><code>int f(int a, int b=1, int c=1)</code></td><td>✓</td></tr>
    <tr><td><code>int f(int a, int b, int c=1)</code></td><td>✓</td></tr>
    <tr><td><code>int f(int a=1, int b, int c=1)</code></td><td>✗ b 没有默认值却在 a 右边</td></tr>
  </tbody>
</table>
<div class="note"><b>默认值写在哪</b>先声明后定义 → 默认值写在<strong>声明</strong>里；定义在先（无需声明）→ 写在<strong>定义</strong>里。绝不能两处都写，否则编译报“默认参数重定义”。</div>`
      },
      {
        id: '5-10',
        no: '5.10',
        title: '存储类型与生存期',
        tags: ['必考', '内存'],
        html: `
<p>变量在内存中存在的时间叫<strong>生存期</strong>，由<strong>存储类型</strong>决定。C++ 有四种存储类型：<code>auto</code>、<code>register</code>、<code>extern</code>、<code>static</code>。</p>
<table class="tbl">
  <thead><tr><th>类型</th><th>写法</th><th>存放位置</th><th>生存期</th></tr></thead>
  <tbody>
    <tr><td>auto（自动）</td><td><code>auto int a;</code> 或省略</td><td>栈区</td><td>函数调用期间</td></tr>
    <tr><td>register（寄存器）</td><td><code>register int i;</code></td><td>CPU 寄存器（尽量）</td><td>函数调用期间</td></tr>
    <tr><td>extern（外部）</td><td><code>extern int x;</code></td><td>全局区（别处的定义）</td><td>整个程序</td></tr>
    <tr><td>static（静态）</td><td><code>static int s;</code></td><td>全局区</td><td>整个程序</td></tr>
  </tbody>
</table>
<h4>静态局部变量：作用域不变，生存期变长</h4>
<pre class="code" data-lang="cpp"><code>void function() {
    static int staticVar = 10;   // 只在第一次调用时初始化
    cout &lt;&lt; staticVar &lt;&lt; endl;
    staticVar++;
}
int main() {
    function();   // 10
    function();   // 11
    function();   // 12
}</code></pre>
<div class="note"><b>三个要点</b>① 静态局部变量只在<strong>第一次</strong>进入函数时初始化一次；② 未指定初值时系统自动初始化为 <strong>0</strong>；③ 作用域仍限于本函数，别的函数访问不到。</div>
<h4>静态全局变量</h4>
<p><code>static</code> 加在全局变量定义前，变量就只能在<strong>本文件</strong>使用，多文件程序的其他文件无法访问（相当于“文件私有”）。</p>
<h4>两种生存期</h4>
<table class="tbl">
  <thead><tr><th>生存期</th><th>包含</th><th>未初始化时</th></tr></thead>
  <tbody>
    <tr><td>静态生存期</td><td>全局变量、静态变量</td><td>自动为 0</td></tr>
    <tr><td>动态生存期</td><td>auto 变量、register 变量</td><td>随机值</td></tr>
  </tbody>
</table>
<div class="warn"><b>register 的现实</b>CPU 寄存器数量有限，定义太多 register 变量时编译器会把它们当普通局部变量放回栈区，所以 <code>register</code> 只是“建议”，不是强制。现代编译器基本会忽略这个关键字。</div>`
      },
      {
        id: '5-11',
        no: '5.11',
        title: '函数调用的执行机制：栈',
        tags: ['刨根问底', '内存'],
        html: `
<p>函数调用能正确执行的物理基础，是操作系统在内存中开辟的一块叫<strong>栈</strong>的空间。</p>
<p>栈的管理原则是<strong>后进先出</strong>（LIFO）：像往弹匣里压子弹，最后压进去的最先打出去。</p>
<h4>调用时压入什么：工作记录</h4>
<ul>
  <li><strong>断点地址</strong>：函数返回后继续执行哪条指令；</li>
  <li><strong>被调函数的形式参数</strong>；</li>
  <li><strong>自动局部变量</strong>。</li>
</ul>
<pre class="code" data-lang="text"><code>调用前            调用 CalDistance 时
┌────────────┐   ┌────────────────────┐
│ main 的局部变量 │   │ main 的局部变量      │
├────────────┤   ├────────────────────┤
│            │   │ 断点地址（返回到 main）│
│            │   ├────────────────────┤  ← 新的工作记录
│            │   │ CalDistance 的形参   │
│            │   ├────────────────────┤
│            │   │ CalDistance 的局部变量│
└────────────┘   └────────────────────┘</code></pre>
<p>当前正在使用的那条工作记录叫<strong>活动工作记录</strong>。函数返回时它被弹出，空间自动回收——这就是局部变量“函数结束就消失”的原因。</p>
<div class="tip"><b>串起三个知识点</b>① 局部变量未初始化是随机值 → 因为栈上残留着上一次调用的数据；② 递归太深会栈溢出 → 每层都压一条工作记录；③ 不能返回局部变量的地址 → 函数一返回，那块栈空间就被回收了。</div>`
      },
      {
        id: '5-12',
        no: '5.12',
        title: '多文件结构与编译预处理',
        tags: ['工程', '宏'],
        html: `
<h4>多文件结构</h4>
<p>一个稍大的程序通常拆成三类文件：头文件放<strong>函数原型声明</strong>，各 .cpp 放<strong>函数实现</strong>，主程序 .cpp 负责调用。</p>
<pre class="code" data-lang="cpp"><code>// month.h —— 只放声明
void printMonth(int year, int month);
bool isLeapYear(int year);

// month.cpp —— 放实现
#include "month.h"
void printMonth(int year, int month) { /* ... */ }

// mainprog.cpp —— 主程序
#include "month.h"
int main() { printMonth(2026, 11); }</code></pre>
<div class="note"><b>引号与尖括号</b><code>#include "month.h"</code> 先在当前目录找，再找系统目录，用于自己写的头文件；<code>#include &lt;iostream&gt;</code> 直接找系统目录，用于标准库。</div>
<h4>编译预处理指令</h4>
<table class="tbl">
  <thead><tr><th>指令</th><th>格式</th><th>作用</th></tr></thead>
  <tbody>
    <tr><td><code>#include</code></td><td><code>#include &lt;头文件&gt;</code> / <code>"头文件"</code></td><td>把文件内容嵌入当前文件</td></tr>
    <tr><td><code>#define</code></td><td><code>#define 标识符 字符串</code></td><td>宏定义，编译时做文本替换</td></tr>
    <tr><td><code>#undef</code></td><td><code>#undef 标识符</code></td><td>撤销前面的宏定义</td></tr>
    <tr><td><code>#ifdef</code></td><td><code>#ifdef X ... #endif</code></td><td>如果定义了 X 才编译这一段</td></tr>
    <tr><td><code>#ifndef</code></td><td><code>#ifndef X ... #endif</code></td><td>如果没定义 X 才编译这一段</td></tr>
  </tbody>
</table>
<p>预处理指令<strong>不是 C++ 语句</strong>，行末不加分号。</p>
<h4>宏的边界效应</h4>
<pre class="code" data-lang="cpp"><code>#define MUL(A, B) A * B

int a = 1, b = 2, c = 3, d = 0;
d = MUL(a + b, c);      // 展开成 a + b * c = 1 + 2*3 = 7，不是 9！

// 正确写法：每个参数都加括号，整体再加括号
#define MUL(A, B) ((A) * (B))</code></pre>
<div class="warn"><b>宏的三个问题</b>① 没有类型检查；② 参数不加括号会出边界效应；③ 带副作用的参数会被求值多次，如 <code>MUL(i++, 2)</code> 会让 i 加两次。所以 C++ 更推荐用 <code>const</code> 常量和 <code>inline</code> 函数代替宏。</div>
<h4>头文件保护</h4>
<pre class="code" data-lang="cpp"><code>#ifndef MONTH_H
#define MONTH_H
void printMonth(int year, int month);
#endif</code></pre>
<p>防止同一个头文件被重复包含导致的“重复定义”。现代写法是 <code>#pragma once</code>。</p>`
      },
      {
        id: '5-13',
        no: '5.13',
        title: '函数模板、类模板与类型推断',
        tags: ['编程技能', '模板'],
        html: `
<p>当整数数组和浮点数组的处理步骤相同，可以用一个类型参数 <code>T</code> 写出共同算法。先确定哪些地方随元素类型改变，再写具体操作。</p>
<h4>从实参推断函数模板的类型</h4>
<pre class="code" data-lang="cpp"><code>template&lt;class T&gt;
T sum(const T a[], int n) {
    T total{};
    for (int i = 0; i &lt; n; ++i) total += a[i];
    return total;
}</code></pre>
<p>传入 <code>int</code> 数组时，<code>T</code> 是 <code>int</code>；传入 <code>double</code> 数组时，<code>T</code> 是 <code>double</code>。返回值和累加变量都跟随元素类型，元素个数仍用 <code>int</code>。在这里 <code>T{}</code> 给两种数值类型都提供了零初值。</p>
<p>如果接口写作 <code>template&lt;class T&gt; T pick(T a, T b)</code>，调用 <code>pick(3.5, 5)</code> 会从两处推断出不同的 <code>T</code>。可以把调用写成 <code>pick&lt;double&gt;(3.5, 5)</code>，也可以设计两个独立的类型参数，并另外确定返回类型。</p>
<h4>读类模板时先替换类型</h4>
<pre class="code" data-lang="cpp"><code>template&lt;class T&gt;
class View {
    const T* data;
    int count;
public:
    View(const T* a, int n) : data(a), count(n) {}
    int size() const { return count; }
    T front() const { return data[0]; } // 要求 count &gt; 0
};</code></pre>
<p>如果 <code>int scores[] = {3, 8};</code>，那么 <code>View&lt;int&gt; v(scores, 2);</code> 的 <code>data</code> 类型是 <code>const int*</code>，<code>v.front()</code> 得到整数 <code>3</code>。构造函数保存指针和个数，原数组需要在视图使用期间保持有效。</p>
<h4>答题时按这三步检查</h4>
<ol>
  <li>写出每次调用推断或显式指定的模板参数。</li>
  <li>把类型代入形参、成员、局部变量和返回值，逐行推演。数组的个数仍需由接口提供。</li>
  <li>如果题目要求写代码，至少用两种元素类型测试，再加一个边界样例。</li>
</ol>`
      }
    ]
  },
  {
    id: 'ch6',
    no: '06',
    title: '指针与引用',
    summary: '地址、间接访问、指针运算、const 三态、new/delete 与链表，全课程最容易丢分的一章。',
    topics: [
      {
        id: '6-1',
        no: '6.1',
        title: '指针的概念与基本操作',
        tags: ['必考', '指针'],
        html: `
<p>内存中每个字节都有编号，这个编号就是<strong>地址</strong>。<strong>指针变量</strong>专门用来存放地址，它的值就是另一个变量的地址。</p>
<pre class="code" data-lang="cpp"><code>int a = 15;
int *p = &amp;a;      // p 存放 a 的地址

cout &lt;&lt; &amp;a;      // a 的地址
cout &lt;&lt; p;       // 同样是 a 的地址
cout &lt;&lt; *p;      // 15，间接引用（解引用）
*p = 99;         // 通过指针改 a 的值
cout &lt;&lt; a;       // 99</code></pre>
<h4>两个运算符</h4>
<table class="tbl">
  <thead><tr><th>运算符</th><th>名称</th><th>作用</th></tr></thead>
  <tbody>
    <tr><td><code>&amp;</code></td><td>取地址</td><td>取出变量的地址</td></tr>
    <tr><td><code>*</code></td><td>间接引用 / 解引用</td><td>取出指针所指地址上的值，也可修改</td></tr>
  </tbody>
</table>
<p>定义时的 <code>*</code> 表示“这是指针类型”，使用时的 <code>*</code> 表示“取所指的值”，两者含义不同但写法一样：</p>
<pre class="code" data-lang="cpp"><code>int *p;      // 声明：p 是 int 型指针
*p = 10;     // 使用：把 10 写到 p 所指的位置</code></pre>
<h4>指针的类型必须匹配</h4>
<pre class="code" data-lang="cpp"><code>float a = 99.5; char c = 'A';
float *pf = &amp;a;    // 对
char  *pc = &amp;c;    // 对
int   *pi = &amp;a;    // 错：类型不兼容，取出的字节数不对</code></pre>
<div class="warn"><b>先初始化，后使用</b>未初始化的指针叫<strong>野指针</strong>，它指向一个随机地址，解引用可能直接崩溃。不确定指向时置空：<code>int *p = nullptr;</code>（老写法 <code>NULL</code> 或 <code>0</code>）。</div>
<h4>指针变量也可以参与表达式</h4>
<pre class="code" data-lang="cpp"><code>int x = 1, y = 2;
int *px = &amp;x;
y = *px + 5;      // 1 + 5 = 6
y = ++*px;        // 先 ++(*px) 再赋值，x 变 2，y 得 2
y = *px++;        // 取 *px 给 y，然后 px 自增（指向下一个 int）</code></pre>
<div class="tip"><b>读懂复杂声明的窍门</b>从变量名往外读：<code>int *p</code> → p 是指针，指向 int；<code>int (*p)[4]</code> → p 是指针，指向含 4 个 int 的数组（行指针）；<code>int *p[4]</code> → p 是数组，元素是 int 指针。</div>`
      },
      {
        id: '6-2',
        no: '6.2',
        title: '指针与数组',
        tags: ['必考', '指针运算'],
        html: `
<p>给定 <code>int a[5]</code>，<code>a</code> 的类型是 <code>int[5]</code>。数组的元素连续存放。在 <code>int *p = a;</code> 这样的表达式中，<code>a</code> 会转换成指向首元素的指针，得到的指针值就是 <code>&amp;a[0]</code>。</p>
<pre class="code" data-lang="cpp"><code>int a[5] = {1, 2, 3, 4, 5};
int *p = a;  // p 初始指向 a[0]

int first = *p;       // 读取 a[0]，得到 1
int third = *(p + 2); // 跳过两个元素，读取 a[2]，得到 3
++p;                 // 修改指针 p，使它指向 a[1]
int second = *p;     // 读取 a[1]，得到 2</code></pre>
<h4>怎么根据类型判断一个表达式？</h4>
<table class="tbl">
  <thead><tr><th>表达式</th><th>规则</th><th>结果</th></tr></thead>
  <tbody>
    <tr><td><code>sizeof(a)</code></td><td>数组在 <code>sizeof</code> 中保留数组类型</td><td><code>5 * sizeof(int)</code></td></tr>
    <tr><td><code>sizeof(p)</code></td><td><code>p</code> 的类型是 <code>int*</code></td><td><code>sizeof(int*)</code></td></tr>
    <tr><td><code>&amp;a</code></td><td>对整个数组取地址</td><td>类型是 <code>int (*)[5]</code></td></tr>
    <tr><td><code>++a</code></td><td>自增要求能更新一个算术对象或指针对象</td><td>数组对象不能自增，编译报错</td></tr>
  </tbody>
</table>
<p><strong>改一处再判断。</strong> 在上面的 <code>++p</code> 之后，<code>p[1]</code> 等于几？下标从 <code>p</code> 当前指向的 <code>a[1]</code> 算起，再前进一步到 <code>a[2]</code>，所以结果是 <code>3</code>。</p>
<h4>指针算术：加 1 加的是一个元素</h4>
<pre class="code" data-lang="cpp"><code>int a[5] = {1,2,3,4,5};
int *p = a;
cout &lt;&lt; *p;        // 1
p++;               // 前进一个 int 元素
cout &lt;&lt; *p;        // 2
p += 2;            // 一次跳两个 int
cout &lt;&lt; *p;        // 4</code></pre>
<div class="note"><b>为什么不是加 1 字节</b>指针加 1 前进一个元素，跨过的字节数等于<strong>所指类型的大小</strong>。例如 <code>int*</code> 跨过 <code>sizeof(int)</code> 个字节。指针可以移到同一数组的尾后一位用于比较，访问元素时则需要指向数组内有效的位置。</div>
<h4>用指针遍历数组</h4>
<pre class="code" data-lang="cpp"><code>int k[10], i;
int *p = k;
for (i = 0; i &lt; 10; i++) *(p + i) = i * i;
for (i = 0; i &lt; 10; i++) cout &lt;&lt; p[i] &lt;&lt; " ";

// 或者
for (int *q = k; q &lt; k + 10; q++) cout &lt;&lt; *q &lt;&lt; " ";</code></pre>
<div class="warn"><b>两个指针相减</b>对于上面的五元素数组，<code>(a + 5) - a</code> 得到 <code>5</code>。两个指针指向同一数组内的位置（包括尾后一位）时，差值按元素个数计算。</div>`
      },
      {
        id: '6-3',
        no: '6.3',
        title: '指针与字符串',
        tags: ['字符串', '指针'],
        html: `
<p>字符串常量本身就放在全局区，用字符指针指向它就可以逐字符访问。</p>
<pre class="code" data-lang="cpp"><code>char *p = "Hello C++";       // p 指向字符串常量的首字符
cout &lt;&lt; p;                    // 输出整个字符串 Hello C++
cout &lt;&lt; *p;                   // 只输出 H
cout &lt;&lt; p + 6;                // 从第 7 个字符开始：C++</code></pre>
<div class="warn"><b>cout 对 char* 有特殊处理</b>输出字符指针时，<code>cout</code> 会一直输出到 <code>'\\0'</code> 为止，而不是打印地址。想打印地址要转成 <code>void*</code>：<code>cout &lt;&lt; (void*)p;</code></div>
<h4>用指针遍历字符串</h4>
<pre class="code" data-lang="cpp"><code>char buffer[1024] = {0};
cin.getline(buffer, 80);

// 写法一：数组下标
for (int i = 0; buffer[i] != '\\0'; i++) cout &lt;&lt; buffer[i];

// 写法二：指针
char *temp = buffer;
while (*temp != '\\0') {
    cout &lt;&lt; *temp;
    temp++;
}

// 写法三：while (*temp) cout &lt;&lt; *temp++;
</code></pre>
<div class="note"><b>为什么不能写 buffer++</b><code>buffer</code> 是数组，自增会报错。先用 <code>char *p = buffer;</code> 取得首元素指针，再移动 <code>p</code>。循环可以用 <code>*p != 0</code> 判断是否到达字符串末尾。</div>
<h4>字符指针 vs 字符数组</h4>
<table class="tbl">
  <thead><tr><th></th><th><code>char s[] = "hello"</code></th><th><code>char *p = "hello"</code></th></tr></thead>
  <tbody>
    <tr><td>存储位置</td><td>栈（局部）或全局区，内容可改</td><td>指向只读的字符串常量</td></tr>
    <tr><td>能否修改内容</td><td>能：<code>s[0]='H'</code></td><td><strong>不能</strong>，属未定义行为</td></tr>
    <tr><td>能否重新指向</td><td>不能，s 是常量</td><td>能：<code>p = "world"</code></td></tr>
  </tbody>
</table>
<h4>手写 atoi：字符串转整数</h4>
<pre class="code" data-lang="cpp"><code>int atoi_fun(char *s) {
    int num = 0, flag = 1;
    if (*s == '-') { flag = -1; s++; }     // 处理符号
    else if (*s == '+') { s++; }
    while (*s &gt;= '0' &amp;&amp; *s &lt;= '9') {
        num = num * 10 + (*s - '0');
        s++;
    }
    return flag * num;
}</code></pre>`
      },
      {
        id: '6-4',
        no: '6.4',
        title: '指针数组与数组指针',
        tags: ['必考', '易混'],
        html: `
<p>两个名字只差一个字，含义完全不同。判断方法：看 <code>*</code> 先和谁结合。</p>
<h4>指针数组：<code>int *a[5]</code></h4>
<p><code>[]</code> 优先级高于 <code>*</code>，所以先结合成数组，元素类型是 <code>int*</code>——<strong>数组的每个元素都是指针</strong>。</p>
<pre class="code" data-lang="cpp"><code>int *a[5];              // 整型指针数组，5 个 int*
char *b[5];             // 字符型指针数组
const char *names[] = {"Merry", "John", "Hill"};

names[0]        // 指向 "Merry" 首字符的 const char*
*names[0]       // 'M'
                // names 是数组，转换后得到 const char**
*(names + 1)    // "John"
*(*(names + 1)) // 'J'</code></pre>
<div class="note"><b>指针数组的常见用途</b>存一组长度不一的字符串。用二维 <code>char[3][10]</code> 要按最长的那条浪费空间，用指针数组只存地址，灵活且省内存。</div>
<h4>数组指针：<code>int (*p)[4]</code></h4>
<p>括号让 <code>*</code> 先与 <code>p</code> 结合，所以 p 是<strong>指针</strong>，指向“含 4 个 int 的数组”。它专门用来指向二维数组的一行，因此也叫<strong>行指针</strong>。</p>
<pre class="code" data-lang="cpp"><code>int B[3][4];
int (*p)[4] = B;     // p 指向 B[0]，即一整行

p++;                 // p 前进一行，指向 B[1]
*(*(p + i) + j)      // 从当前行 B[1] 起，访问 B[1 + i][j]
p[i][j]              // 同一个元素，前提是行列下标有效</code></pre>
<table class="tbl">
  <thead><tr><th>写法</th><th>名称</th><th>本质</th><th>典型用途</th></tr></thead>
  <tbody>
    <tr><td><code>int *a[5]</code></td><td>指针数组</td><td>数组，元素是 int*</td><td>存多个字符串 / 多行数据</td></tr>
    <tr><td><code>int (*p)[4]</code></td><td>数组指针（行指针）</td><td>指针，指向一维数组</td><td>遍历二维数组</td></tr>
    <tr><td><code>int **p</code></td><td>二级指针</td><td>指针，指向指针</td><td>动态二维数组、修改指针本身</td></tr>
    <tr><td><code>int (*f)(int)</code></td><td>函数指针</td><td>指针，指向函数</td><td>回调、策略切换</td></tr>
  </tbody>
</table>
<div class="warn"><b>二维数组名不是二级指针</b><code>int B[3][4]</code> 的 <code>B</code> 的类型是 <code>int[3][4]</code>，转换后指向首行，得到 <code>int (*)[4]</code>。<code>int **p = B;</code> 编译不过，这是新手最常见的错误之一。</div>`
      },
      {
        id: '6-5',
        no: '6.5',
        title: '二级指针与 void* 指针',
        tags: ['指针', '进阶'],
        html: `
<h4>二级指针</h4>
<p>指针本身也是变量，也有地址，存放“指针的地址”的变量就是<strong>二级指针</strong>。</p>
<pre class="code" data-lang="cpp"><code>int value = 5;
int *ptr = &amp;value;         // 一级：指向 int
int **ptrptr = &amp;ptr;       // 二级：指向 int*

cout &lt;&lt; *ptr;      // 5
cout &lt;&lt; ptr;       // value 的地址
cout &lt;&lt; ptrptr;    // ptr 的地址
cout &lt;&lt; *ptrptr;   // value 的地址（等于 ptr）
cout &lt;&lt; **ptrptr;  // 5</code></pre>
<table class="tbl">
  <thead><tr><th>表达式</th><th>含义</th></tr></thead>
  <tbody>
    <tr><td><code>ptr</code></td><td>value 的地址</td></tr>
    <tr><td><code>*ptr</code></td><td>value 的值</td></tr>
    <tr><td><code>ptrptr</code></td><td>ptr 的地址</td></tr>
    <tr><td><code>*ptrptr</code></td><td>ptr 的值，即 value 的地址</td></tr>
    <tr><td><code>**ptrptr</code></td><td>value 的值</td></tr>
  </tbody>
</table>
<div class="tip"><b>什么时候真的需要二级指针</b>① 要在函数里修改“指针本身”的值（如 <code>void alloc(int **p)</code>）；② 动态创建二维数组；③ 指针数组作为参数（<code>char **argv</code>）。</div>
<h4>void* 指针</h4>
<p><code>void*</code> 是“无类型指针”，可以存放<strong>任何类型</strong>的地址，但不能直接解引用，也不能做指针算术（它不知道自己指向多大的类型）。</p>
<pre class="code" data-lang="cpp"><code>void *memcpy(void *dest, const void *src, size_t count);

char src[10] = "012345678";
char dest[10];
memcpy(dest, src, 10);       // 按字节复制，与类型无关

int s1[3] = {1, 2, 3}, d1[3];
memcpy(d1, s1, sizeof(s1));  // 同样适用于 int 数组</code></pre>
<div class="note"><b>为什么 memcpy 用 void*</b>它只关心“从哪复制多少字节到哪”，不关心数据类型。用 <code>void*</code> 就能一份代码处理所有类型，这是 C 语言实现泛型的方式。</div>
<pre class="code" data-lang="cpp"><code>int a = 10;
void *v = &amp;a;
cout &lt;&lt; *v;               // 错：void* 不能解引用
cout &lt;&lt; *(int *)v;        // 对：先转成具体类型
v++;                      // 错：void* 不支持算术运算</code></pre>`
      },
      {
        id: '6-6',
        no: '6.6',
        title: 'const 与指针的三种组合',
        tags: ['必考', '易错'],
        html: `
<p><code>const</code> 放在 <code>*</code> 的左边还是右边，含义完全不同。判断口诀：<strong>看 const 紧挨着谁</strong>——挨着类型就锁值，挨着指针名就锁指向。</p>
<table class="tbl">
  <thead><tr><th>写法</th><th>名称</th><th>能否改指向</th><th>能否改值</th></tr></thead>
  <tbody>
    <tr><td><code>const int *p</code></td><td>常指针（指向常量的指针）</td><td>✓ 能</td><td>✗ 不能</td></tr>
    <tr><td><code>int * const p</code></td><td>指针常量</td><td>✗ 不能</td><td>✓ 能</td></tr>
    <tr><td><code>const int * const p</code></td><td>两者都锁</td><td>✗ 不能</td><td>✗ 不能</td></tr>
  </tbody>
</table>
<pre class="code" data-lang="cpp"><code>int gorp = 16, chips = 12;

// ① 常指针：值只读，指向可换
const int *p1 = &amp;gorp;
*p1 = 20;        // 错
p1 = &amp;chips;     // 对

// ② 指针常量：指向锁定，值可改
int * const p2 = &amp;gorp;
*p2 = 20;        // 对
p2 = &amp;chips;     // 错

// ③ 双锁
const int * const p3 = &amp;gorp;
*p3 = 20;        // 错
p3 = &amp;chips;     // 错</code></pre>
<div class="note"><b>数组与常量指针</b><code>int a[10]</code> 声明了数组，<code>int * const p = a;</code> 声明了保存首元素地址的常量指针。<code>sizeof(a)</code> 取整个数组的大小，<code>sizeof(p)</code> 取指针的大小。</div>
<h4>const 形参：保护实参</h4>
<pre class="code" data-lang="cpp"><code>// 只读，不复制，也不许改
void printArray(const int *plist, const int size) {
    for (int i = 0; i &lt; size; i++)
        cout &lt;&lt; plist[i] &lt;&lt; " ";
}

// 标准库里的例子
char *strcpy(char *dest, const char *src);</code></pre>
<p><code>const</code> 形参有两个好处：一是防止函数内部误改实参；二是让调用者放心把只读数据传进来。而且它不影响重载决议之外的任何东西。</p>
<h4>常引用</h4>
<pre class="code" data-lang="cpp"><code>int a = 2;
const int &amp;ra = a;
ra = 1;      // 错：不能通过常引用改变原变量
a = 1;       // 对：原变量自己可以改</code></pre>
<p>常引用等价于 <code>const int * const</code>：既不能换绑定的对象，也不能通过它改值。它做形参时既有引用的效率（不复制），又有值传递的安全性（不能改）。</p>
<div class="warn"><b>四个词别混</b>常指针（<code>const int*</code>）、指针常量（<code>int* const</code>）、指针函数（返回指针的<strong>函数</strong>）、函数指针（指向<strong>函数</strong>的指针）。考试最爱在这里设选项。</div>`
      },
      {
        id: '6-7',
        no: '6.7',
        title: '指针与函数：指针函数与函数指针',
        tags: ['必考', '函数指针'],
        html: `
<h4>指针作参数：真正交换两个数</h4>
<pre class="code" data-lang="cpp"><code>void Swap2(int *p, int *q) {
    int t = *p;
    *p = *q;
    *q = t;
}
int main() {
    int x = 10, y = 5;
    Swap2(&amp;x, &amp;y);        // 传地址
    cout &lt;&lt; x &lt;&lt; " " &lt;&lt; y;  // 5 10
}</code></pre>
<div class="warn"><b>只交换指针本身是无效的</b>如果函数写成 <code>void Swap(int *a, int *b) { int *t = a; a = b; b = t; }</code>，交换的只是两个形参指针的指向，实参 x、y 一点没变。要交换的是 <code>*a</code> 和 <code>*b</code>。</div>
<h4>指针函数：返回指针的函数</h4>
<pre class="code" data-lang="cpp"><code>int *reverse(const int *list, const int size) {
    int *result = new int[size];        // 堆上的数组
    for (int i = 0, j = size - 1; i &lt; size; i++, j--)
        result[j] = list[i];
    return result;                      // 返回堆地址，安全
}

int *pList = reverse(list, 6);
printArray(pList, 6);
delete[] pList;                         // 别忘了释放</code></pre>
<div class="warn"><b>绝不能返回局部变量的地址</b>函数返回时栈上的局部变量已被销毁，返回它的地址得到的是<strong>悬空指针</strong>。要么返回堆上的内存（new），要么返回静态变量，要么让调用者传缓冲区进来。</div>
<h4>函数指针：指向函数的指针</h4>
<pre class="code" data-lang="cpp"><code>int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }

int (*pf)(int, int);      // 声明函数指针
pf = add;                 // 函数名就是地址，不用 &
cout &lt;&lt; pf(3, 4);         // 7
pf = sub;
cout &lt;&lt; pf(3, 4);         // -1</code></pre>
<table class="tbl">
  <thead><tr><th>写法</th><th>是什么</th><th>返回值 / 指向</th></tr></thead>
  <tbody>
    <tr><td><code>int *f(int)</code></td><td>指针函数</td><td>函数，返回 <code>int*</code></td></tr>
    <tr><td><code>int (*f)(int)</code></td><td>函数指针</td><td>指针，指向返回 int 的函数</td></tr>
  </tbody>
</table>
<p>函数指针的意义：提供调用的灵活性和封装性，便于分层设计，让<strong>接口与实现分离</strong>。典型用法是把“比较规则”作为参数传给排序函数。</p>
<pre class="code" data-lang="cpp"><code>void sort(int *a, int n, bool (*cmp)(int, int)) {
    for (int i = 0; i &lt; n; i++)
        for (int j = 0; j &lt; n - 1 - i; j++)
            if (!cmp(a[j], a[j + 1])) { int t = a[j]; a[j] = a[j+1]; a[j+1] = t; }
}</code></pre>`
      },
      {
        id: '6-8',
        no: '6.8',
        title: '引用：变量的别名',
        tags: ['必考', '引用'],
        html: `
<p>引用是给已有变量起的<strong>别名</strong>，对它的一切操作都等价于对原变量操作。定义时必须初始化，且<strong>一旦绑定就不能改绑</strong>。</p>
<pre class="code" data-lang="cpp"><code>int a = 10;
int &amp;ra = a;      // ra 是 a 的别名
ra = 20;          // a 也变成 20
cout &lt;&lt; a;        // 20</code></pre>
<h4>三条规则</h4>
<ul>
  <li>定义时必须初始化：<code>int &amp;r;</code> 是错的；</li>
  <li>不能改绑：<code>int b = 5; r = b;</code> 是把 b 的<strong>值</strong>赋给 a，不是让 r 改指 b；</li>
  <li>不占独立空间（实现上通常是指针常量），<code>sizeof(r)</code> 得到的是原变量的大小。</li>
</ul>
<div class="note"><b>本质</b>引用在底层就是<strong>指针常量</strong>，<code>int &amp;ra = a;</code> 相当于 <code>int * const ra = &amp;a;</code>。但语法上更安全、更自然，不用写 <code>*</code> 和 <code>&amp;</code>。</div>
<h4>引用作形参：交换函数的最简写法</h4>
<pre class="code" data-lang="cpp"><code>void Swap3(int &amp;A, int &amp;B) {
    int t = A;
    A = B;
    B = t;
}
int main() {
    int x = 10, y = 5;
    Swap3(x, y);          // 调用时不用取地址
    cout &lt;&lt; x &lt;&lt; " " &lt;&lt; y;  // 5 10
}</code></pre>
<div class="tip"><b>三种 swap 对照</b><code>Swap1(int,int)</code> 换不了；<code>Swap2(int*,int*)</code> 调用写 <code>Swap2(&amp;x,&amp;y)</code>；<code>Swap3(int&amp;,int&amp;)</code> 调用写 <code>Swap3(x,y)</code>。引用版语法最干净。</div>
<h4>常引用作形参</h4>
<pre class="code" data-lang="cpp"><code>void fun(const double &amp;d) {
    // 不能修改 d 所引用的对象
    cout &lt;&lt; "d = " &lt;&lt; d &lt;&lt; endl;
}</code></pre>
<p>大对象（结构、类）作参数时，<strong>常引用是最优选择</strong>：既不复制（省时省空间），又保证不被修改（安全）。</p>
<div class="warn"><b>引用不能返回局部变量</b>和指针一样，函数结束局部变量就没了，返回它的引用是悬空引用。返回引用通常要求返回静态变量、全局变量，或者<strong>返回引用形参本身</strong>。</div>`
      },
      {
        id: '6-9',
        no: '6.9',
        title: '动态内存：new 与 delete',
        tags: ['必考', '堆'],
        html: `
<p>数组长度必须在编译时确定，这是 C/C++ 数组的一大缺陷。需要“运行时才知道多大”时，用<strong>堆内存</strong>：程序运行中向系统申请，用完手动归还。</p>
<pre class="code" data-lang="cpp"><code>int *p = new int;             // 申请一个 int
*p = 10;
delete p;                     // 释放

int *arr = new int[n];        // 申请 n 个 int（n 可以是变量）
delete[] arr;                 // 释放数组必须用 delete[]

int *q = new int(5);          // 申请并初始化为 5
delete q;</code></pre>
<div class="warn"><b>new[] 必须配 delete[]</b>用 <code>new[]</code> 分配的数组，必须用 <code>delete[]</code> 释放。写成 <code>delete p</code> 只释放第一个元素，属于未定义行为，可能内存泄漏或崩溃。</div>
<h4>new 与 malloc 的区别</h4>
<table class="tbl">
  <thead><tr><th></th><th><code>new</code></th><th><code>malloc</code></th></tr></thead>
  <tbody>
    <tr><td>本质</td><td>C++ 的<strong>运算符</strong></td><td>C 库<strong>函数</strong></td></tr>
    <tr><td>分配单位</td><td>以<strong>类型</strong>为单位：<code>new int</code></td><td>以<strong>字节</strong>为单位：<code>malloc(4)</code></td></tr>
    <tr><td>初始化</td><td>可初始化：<code>new int(5)</code></td><td>不初始化，内容是随机值</td></tr>
    <tr><td>失败时</td><td>抛 <code>bad_alloc</code> 异常</td><td>返回 <code>NULL</code></td></tr>
    <tr><td>释放</td><td><code>delete</code> / <code>delete[]</code></td><td><code>free</code></td></tr>
    <tr><td>构造/析构</td><td>会调用构造和析构函数</td><td>不会</td></tr>
  </tbody>
</table>
<div class="note"><b>为什么 C++ 用 new</b>对于类对象，<code>new</code> 会调用构造函数、<code>delete</code> 会调用析构函数；<code>malloc</code> 只给一块裸内存，对象根本没被构造出来。这是第 7 章“堆对象”的基础。</div>
<h4>动态二维数组</h4>
<pre class="code" data-lang="cpp"><code>int rows = 3, cols = 4;
int **m = new int*[rows];          // 先申请行指针数组
for (int i = 0; i &lt; rows; i++)
    m[i] = new int[cols];          // 每行再申请

// 使用 m[i][j] ...

for (int i = 0; i &lt; rows; i++)
    delete[] m[i];                 // 先释放每行
delete[] m;                        // 再释放行指针数组</code></pre>
<p>释放顺序与申请顺序<strong>相反</strong>，先里后外，漏掉任何一层都会泄漏。</p>`
      },
      {
        id: '6-10',
        no: '6.10',
        title: '内存泄漏与悬空指针',
        tags: ['必考', '易错'],
        html: `
<h4>内存泄漏：申请了不还</h4>
<p>用 <code>new</code> 申请了动态内存，却没有用 <code>delete</code> 释放，这块内存就再也要不回来了。泄漏累积到内存不够时，程序崩溃。</p>
<pre class="code" data-lang="cpp"><code>void leak() {
    int *p = new int[1000];
    // 忘了 delete[] p;
}   // 函数结束，指针 p 消失，但那 4000 字节还占着</code></pre>
<h4>悬空指针：指向已释放的内存</h4>
<pre class="code" data-lang="cpp"><code>int *p = new int(5);
delete p;        // 内存已归还
*p = 10;         // 危险！p 是悬空指针，这块内存可能已被别人使用
p = nullptr;     // 好习惯：释放后立即置空</code></pre>
<h4>两个指针指向同一块内存</h4>
<pre class="code" data-lang="cpp"><code>char *pch1, *pch2;
pch1 = new char;
pch2 = pch1;         // 两个指针指向同一块
*pch2 = 'B';
delete pch1;         // 释放了
// 此时 pch2 悬空
delete pch2;         // 错！重复释放同一块内存，运行期崩溃</code></pre>
<pre class="code" data-lang="cpp"><code>char *pch1 = new char('A');
char *pch2 = new char;
pch1 = pch2;         // pch1 改指 pch2 的内存
// 原来那块存 'A' 的内存再也无人指向 → 泄漏</code></pre>
<table class="tbl">
  <thead><tr><th>问题</th><th>成因</th><th>后果</th></tr></thead>
  <tbody>
    <tr><td>内存泄漏</td><td>new 了没 delete，或指针改指导致原内存失联</td><td>内存越用越少，最终崩溃</td></tr>
    <tr><td>悬空指针</td><td>delete 之后继续使用指针</td><td>读到垃圾数据或崩溃</td></tr>
    <tr><td>重复释放</td><td>两个指针指向同一块，各自 delete</td><td>运行期崩溃</td></tr>
  </tbody>
</table>
<div class="tip"><b>三条纪律</b>① 谁申请谁释放，成对出现；② <code>new[]</code> 配 <code>delete[]</code>；③ delete 之后立刻把指针置 <code>nullptr</code>。</div>`
      },
      {
        id: '6-11',
        no: '6.11',
        title: '指针与结构体：链表',
        tags: ['数据结构', '指针'],
        html: `
<p>结构体里的成员可以是指向自身类型的指针，把一个个结点串起来，就是<strong>链表</strong>——一种非常重要的动态数据结构。</p>
<h4>结点与链接</h4>
<pre class="code" data-lang="cpp"><code>struct student {
    long  num;
    char  name[20];
    float score;
    student *next;        // 指向下一个结点，类型是自身
};</code></pre>
<ul>
  <li>结点数据：存储当前数据（num、name、score）；</li>
  <li>结点链接：指向下一个结点，表尾结点的链接指针值为 <code>0</code>（<code>NULL</code> / <code>nullptr</code>）；</li>
  <li>每个结点在需要时用 <code>new</code> 建立，是动态的；</li>
  <li>结点在逻辑上连续，在内存中<strong>不一定连续</strong>。</li>
</ul>
<h4>单向链表的建立与遍历</h4>
<pre class="code" data-lang="cpp"><code>student *head = nullptr, *temp = nullptr;
head = new student;            // 头结点
temp = head;
for (int i = 1; i &lt;= 3; i++) {
    temp-&gt;num = i;
    cin &gt;&gt; temp-&gt;name &gt;&gt; temp-&gt;score;
    if (i &lt; 3) {
        temp-&gt;next = new student;   // 申请下一个结点
        temp = temp-&gt;next;          // 指针后移
    } else {
        temp-&gt;next = nullptr;       // 尾结点置空
    }
}

// 遍历
temp = head;
while (temp != nullptr) {
    cout &lt;&lt; temp-&gt;num &lt;&lt; " " &lt;&lt; temp-&gt;name &lt;&lt; " " &lt;&lt; temp-&gt;score &lt;&lt; endl;
    temp = temp-&gt;next;
}</code></pre>
<div class="note"><b>两个运算符</b>通过指针访问成员必须用 <code>-&gt;</code>，它等价于 <code>(*p).成员</code>。<code>p.num</code> 是错的，因为 p 是指针不是结构变量。</div>
<h4>链表的代价</h4>
<table class="tbl">
  <thead><tr><th></th><th>数组</th><th>链表</th></tr></thead>
  <tbody>
    <tr><td>内存布局</td><td>连续</td><td>离散，靠指针串起来</td></tr>
    <tr><td>随机访问</td><td>O(1)，下标直达</td><td>O(n)，必须从头走</td></tr>
    <tr><td>插入删除</td><td>O(n)，要搬元素</td><td>O(1)，改指针即可</td></tr>
    <tr><td>长度</td><td>固定（或用 vector）</td><td>动态，随用随申请</td></tr>
  </tbody>
</table>
<div class="warn"><b>链表节点的释放</b>必须从头结点开始逐个 <code>delete</code>，而且要先保存 <code>next</code> 再删除当前结点，否则删完就找不到下一个了。</div>
<pre class="code" data-lang="cpp"><code>temp = head;
while (temp != nullptr) {
    student *nxt = temp-&gt;next;
    delete temp;
    temp = nxt;
}</code></pre>`
      }
    ]
  }
]);
