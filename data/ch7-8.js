/* 第 7—8 章考点（对应课件：7.类与对象 / 8.继承） */
window.CPP_CHAPTERS = (window.CPP_CHAPTERS || []).concat([
  {
    id: 'ch7',
    no: '07',
    title: '类与对象',
    summary: '封装、访问控制、构造与析构、复制构造、this 指针、常成员函数、静态成员与友元。',
    topics: [
      {
        id: '7-1',
        no: '7.1',
        title: '类的定义与三种访问控制',
        tags: ['必考', '类'],
        html: `
<p>类是把<strong>数据</strong>和<strong>操作数据的函数</strong>捆绑在一起的自定义类型。对象是类的实例。</p>
<pre class="code" data-lang="cpp"><code>class Clock {
public:                          // 公有成员
    void SetTime(int newH, int newM, int newS);
    void ShowTime();
protected:                       // 保护成员
    int reserved;
private:                         // 私有成员
    int Hour;
    int Minute;
    int Second;
};                               // 分号不能少</code></pre>
<table class="tbl">
  <thead><tr><th>访问属性</th><th>本类成员函数</th><th>派生类</th><th>类外（对象）</th></tr></thead>
  <tbody>
    <tr><td><code>private</code>（默认）</td><td>✓</td><td>✗</td><td>✗</td></tr>
    <tr><td><code>protected</code></td><td>✓</td><td>✓</td><td>✗</td></tr>
    <tr><td><code>public</code></td><td>✓</td><td>✓</td><td>✓</td></tr>
  </tbody>
</table>
<div class="warn"><b>class 与 struct 的唯一区别</b><code>class</code> 的成员默认是 <code>private</code>，<code>struct</code> 的成员默认是 <code>public</code>。其他方面（都能有成员函数、构造析构、继承）完全一样。</div>
<h4>为什么要私有</h4>
<p>私有成员只能被本类的成员函数访问，外部要通过公有的 <code>SetTime()</code> 这类接口间接操作。这样类可以在接口里做校验（比如拒绝 25 点），而调用者无法绕过——这就是<strong>封装</strong>。</p>
<pre class="code" data-lang="cpp"><code>Clock c;
c.Hour = 12;          // 错：Hour 是私有成员
c.SetTime(12, 5, 0);  // 对：通过公有接口
c.ShowTime();</code></pre>
<div class="note"><b>类的声明与实现分离</b>通常把类声明放头文件 <code>Clock.h</code>，成员函数的实现放 <code>Clock.cpp</code>，主程序 <code>#include "Clock.h"</code>。这是第 5 章多文件结构的延续。</div>`
      },
      {
        id: '7-2',
        no: '7.2',
        title: '成员函数的定义与类作用域',
        tags: ['类'],
        html: `
<p>成员函数的<strong>原型声明</strong>写在类体内，<strong>具体实现</strong>一般写在类外，用作用域运算符 <code>::</code> 标明它属于哪个类。</p>
<pre class="code" data-lang="cpp"><code>返回值类型  类名::成员函数名(参数表) {
    函数体
}

void Clock::SetTime(int newH, int newM, int newS) {
    Hour = newH;
    Minute = newM;
    Second = newS;
}
void Clock::ShowTime() {
    cout &lt;&lt; Hour &lt;&lt; ":" &lt;&lt; Minute &lt;&lt; ":" &lt;&lt; Second &lt;&lt; endl;
}</code></pre>
<h4>类作用域</h4>
<p>类定义和成员函数定义的范围构成<strong>类作用域</strong>。在类作用域内：</p>
<ul>
  <li>成员函数可以直接访问本类的<strong>所有</strong>成员（包括 private），不需要对象名前缀；</li>
  <li>成员之间不会重名冲突，因为 C++ 认为一个类的全部成员是一个整体；</li>
  <li>类外访问必须通过对象（<code>obj.member</code>）或作用域（<code>Clock::member</code>）。</li>
</ul>
<pre class="code" data-lang="cpp"><code>class Sample {
private:
    int a;
    void fa();
protected:
    float b;
    void fb();
public:
    char c;
    void set();
    void display();
};

void Sample::fa() { cout &lt;&lt; a &lt;&lt; b &lt;&lt; c; }   // 可以直接用三个成员
void Sample::set() { a = 10; b = 5.5; c = 'K'; }
void Sample::display() { fa(); }               // 同类内部可以直接调私有函数</code></pre>
<div class="note"><b>内联的成员函数</b>直接在类体内写函数体的成员函数，默认是内联的（相当于加了 <code>inline</code>），适合短小的 get/set。</div>
<h4>类名与变量名可以相同</h4>
<p>类名实际上是个类型名，允许和变量、函数同名。但一旦在某个作用域里定义了同名变量，之后再用这个名字就是指变量，想用类名必须写 <code>class Clock</code>：</p>
<pre class="code" data-lang="cpp"><code>int main() {
    Clock a;              // 此时 Clock 还是类名
    int Clock = 10;       // 定义了同名变量
    Clock++;              // 这里的 Clock 是变量
    class Clock b;        // 必须加 class 才能继续用类名
}</code></pre>`
      },
      {
        id: '7-3',
        no: '7.3',
        title: '对象的定义与成员访问',
        tags: ['类'],
        html: `
<p>定义对象的语法就是“类名 + 对象名”，和定义普通变量一样。</p>
<pre class="code" data-lang="cpp"><code>Clock myclock;              // 定义一个 Clock 对象
myclock.SetTime(12, 5, 0);  // 用 . 访问公有成员函数
myclock.ShowTime();</code></pre>
<h4>三种成员访问形式</h4>
<table class="tbl">
  <thead><tr><th>场景</th><th>写法</th><th>例子</th></tr></thead>
  <tbody>
    <tr><td>普通对象</td><td><code>对象.成员</code></td><td><code>myclock.ShowTime()</code></td></tr>
    <tr><td>对象指针</td><td><code>指针-&gt;成员</code></td><td><code>p-&gt;ShowTime()</code></td></tr>
    <tr><td>对象引用</td><td><code>引用.成员</code></td><td><code>r.ShowTime()</code></td></tr>
    <tr><td>类外访问静态成员</td><td><code>类名::成员</code></td><td><code>Clock::count</code></td></tr>
  </tbody>
</table>
<pre class="code" data-lang="cpp"><code>Clock c;
Clock *p = &amp;c;
Clock &amp;r = c;

c.ShowTime();      // 对象
p-&gt;ShowTime();     // 指针，等价于 (*p).ShowTime()
r.ShowTime();      // 引用</code></pre>
<div class="warn"><b>定义对象时就会分配空间并调用构造函数</b>即使你什么也没写，<code>Clock c;</code> 也会调用默认构造函数。这一点在对象数组和堆对象里尤其重要。</div>
<h4>对象的存储</h4>
<p><code>Clock c;</code> 在<strong>栈</strong>上分配；<code>new Clock</code> 在<strong>堆</strong>上分配。对象的大小只算数据成员（可能含对齐填充），成员函数不占每个对象的空间。</p>`
      },
      {
        id: '7-4',
        no: '7.4',
        title: '构造函数',
        tags: ['必考', '构造'],
        html: `
<p>定义对象时要分配空间，也常常要同时给数据成员赋初值，这个工作由<strong>构造函数</strong>完成。每个类都要定义自己的构造函数，因为不同类型的对象初始化方式不同。</p>
<h4>五个特点</h4>
<ul>
  <li>函数名<strong>与类名相同</strong>；</li>
  <li><strong>没有返回类型</strong>，也不能 return 值；</li>
  <li>若要让类外普通代码直接构造对象，相应的构造函数通常要设为 <strong>public</strong>。也可以限制访问，只让有权限的代码构造对象；</li>
  <li>可以带默认参数，也<strong>可以重载</strong>；</li>
  <li>创建对象时由系统<strong>自动调用</strong>，不能手工调用。</li>
</ul>
<pre class="code" data-lang="cpp"><code>class DateClass {
public:
    int m_year, m_month, m_day;

    DateClass() { m_year = 2026; m_month = 1; m_day = 1; }          // 无参构造
    DateClass(int Y, int M, int D) {                                // 带参构造
        m_year = Y; m_month = M; m_day = D;
    }
    void print() { cout &lt;&lt; m_year &lt;&lt; "/" &lt;&lt; m_month &lt;&lt; "/" &lt;&lt; m_day; }
};

DateClass a;                 // 调无参构造
DateClass b(2026, 11, 29);   // 调带参构造
DateClass c = DateClass(2026, 11, 29);   // 显式调用</code></pre>
<h4>默认构造函数</h4>
<div class="note"><b>默认构造</b>没有用户声明的构造函数或构造函数模板时，编译器会隐式声明默认构造函数，它也可能被定义为删除。若自行声明了构造函数，需检查是否仍有可无参调用的版本，包括各参数都有默认值的情况。普通局部对象的内置类型成员要显式初始化。</div>
<pre class="code" data-lang="cpp"><code>class Clock {
public:
    Clock() {}                  // 手动补一个默认构造
    Clock(int h, int m, int s);
};</code></pre>
<h4>初始化列表</h4>
<pre class="code" data-lang="cpp"><code>class Point {
    int x, y;
public:
    Point(int a, int b) : x(a), y(b) {}   // 初始化列表
    Point(int a) : x(a), y(0) {}
};</code></pre>
<p>初始化列表在<strong>进入函数体之前</strong>执行，若没有类内初值，引用成员、const int 成员和不能默认构造的成员对象要在这里完成初始化，不能等到函数体内再赋值。</p>
<div class="warn"><b>构造函数陷阱：形参名遮蔽成员名</b><code>void input(int a, int y) { int y = y; }</code> 这种写法里形参 y 遮住了成员 y，等于自己给自己赋值，成员永远是垃圾值。规范写法：成员加 <code>m_</code> 前缀，或用初始化列表，或用 <code>this-&gt;y = y;</code>。</div>`
      },
      {
        id: '7-5',
        no: '7.5',
        title: '复制构造函数与深浅拷贝',
        tags: ['必考', '深拷贝'],
        html: `
<p>复制构造函数用一个<strong>已存在的同类型对象</strong>来初始化新对象。形参必须是本类对象的<strong>引用</strong>（否则会无限递归地调用自己）。</p>
<pre class="code" data-lang="cpp"><code>class Complex {
public:
    double real, imag;
    Complex(double r, double i) { real = r; imag = i; }         // 普通构造
    Complex(const Complex &amp;c) {                                 // 复制构造
        real = c.real; imag = c.imag;
        cout &lt;&lt; "Copy Constructor called" &lt;&lt; endl;
    }
};</code></pre>
<h4>哪些地方会发生复制？</h4>
<ol>
  <li>用一个对象初始化另一个对象：<code>Complex c2 = c1;</code> 或 <code>Complex c2(c1);</code></li>
  <li>对象作为函数参数<strong>按值传递</strong>：调用 <code>f(c1)</code> 时，形参由 c1 复制构造；</li>
  <li>函数<strong>按值返回</strong>要看返回表达式。在 C++17 中，返回同类型的纯右值（如 <code>return Complex(1, 1);</code>）直接构造结果。返回同类型的具名局部变量时也允许省去复制。未省略时优先考虑可用的移动构造，再看复制构造。</li>
</ol>
<pre class="code" data-lang="cpp"><code>Complex c1(1, 2);
Complex c2 = c1;        // ① 初始化 → 调复制构造
Complex c3(c1);         // ① 同上

void f(Complex c);      // ② 形参是对象 → 值传递时调复制构造
f(c1);

Complex g() { Complex t(1,1); return t; }   // ③ 允许直接在结果位置构造 t</code></pre>
<div class="note"><b>赋值不等于复制构造</b><code>c1 = c3;</code> 是<strong>赋值运算</strong>，c1 已经存在，不会调用复制构造函数，而是逐成员赋值（默认赋值运算符）。只有“用对象<strong>初始化</strong>新对象”才调复制构造。</div>
<h4>浅拷贝的问题</h4>
<pre class="code" data-lang="cpp"><code>class student {
    char *name;
public:
    student(char *c) {                       // 构造：申请堆内存
        name = new char[strlen(c) + 1];
        strcpy(name, c);
    }
    // 没有写复制构造 → 编译器生成默认的，只复制指针值
    ~student() { delete[] name; }
};

student a("Li Li");
student b = a;      // 浅拷贝：a.name 和 b.name 指向同一块内存
// 析构时 a 释放一次，b 又释放一次 → 重复释放，崩溃</code></pre>
<p>解决办法：自己写<strong>深拷贝</strong>的复制构造函数，为新对象单独申请一块内存。</p>
<pre class="code" data-lang="cpp"><code>student(const student &amp;s) {
    name = new char[strlen(s.name) + 1];   // 自己申请
    strcpy(name, s.name);                  // 再复制内容
}</code></pre>
<div class="tip"><b>三法则</b>只要类里管理了动态资源（指针 + new），就应该同时定义：<strong>析构函数、复制构造函数、赋值运算符</strong>。缺一个就容易出现重复释放或泄漏。</div>`
      },
      {
        id: '7-6',
        no: '7.6',
        title: '析构函数',
        tags: ['必考', '析构'],
        html: `
<p>对象生存期结束时，需要释放它占用的资源，这个工作由<strong>析构函数</strong>完成。</p>
<h4>四个特点</h4>
<ul>
  <li>函数名是<strong>类名前加 ~</strong>：<code>~Clock();</code></li>
  <li><strong>无参数、无返回值</strong>；</li>
  <li><strong>不能重载</strong>（没有参数就没有重载的余地）；</li>
  <li>由系统在对象消亡时<strong>自动调用</strong>；未自行声明时通常由编译器隐式声明，销毁时也会处理成员和基类。</li>
</ul>
<pre class="code" data-lang="cpp"><code>class student {
    char *name;
public:
    student(char *c) {
        name = new char[strlen(c) + 1];
        strcpy(name, c);
        cout &lt;&lt; "Constructing..." &lt;&lt; endl;
    }
    ~student() {
        delete[] name;                  // 释放构造函数申请的内存
        cout &lt;&lt; "Destructing..." &lt;&lt; endl;
    }
};</code></pre>
<h4>什么时候被调用</h4>
<table class="tbl">
  <thead><tr><th>对象种类</th><th>析构时机</th></tr></thead>
  <tbody>
    <tr><td>局部对象（栈）</td><td>离开作用域时</td></tr>
    <tr><td>全局对象</td><td>程序结束时</td></tr>
    <tr><td>堆对象（new）</td><td><code>delete</code> 时</td></tr>
    <tr><td>对象数组</td><td>数组生命周期结束时，<strong>逆序</strong>逐个析构</td></tr>
  </tbody>
</table>
<div class="warn"><b>new 出来的对象不会自动析构</b><code>Clock *p = new Clock;</code> 之后不 <code>delete p</code>，对象一直存在，析构函数永远不被调用，构造函数里申请的资源也就泄漏了。</div>
<h4>构造与析构的顺序</h4>
<pre class="code" data-lang="cpp"><code>class CBug {
public:
    CBug()  { cout &lt;&lt; "CBug Constructor" &lt;&lt; endl; }
    ~CBug() { cout &lt;&lt; "CBug Destructor" &lt;&lt; endl; }
};
class CFlyingBug : public CBug {
public:
    CFlyingBug()  { cout &lt;&lt; "CFlyingBug Constructor" &lt;&lt; endl; }
    ~CFlyingBug() { cout &lt;&lt; "CFlyingBug Destructor" &lt;&lt; endl; }
};

CFlyingBug fb;
// 输出：CBug Constructor → CFlyingBug Constructor
// 消亡：CFlyingBug Destructor → CBug Destructor</code></pre>
<div class="tip"><b>一句话记忆</b>构造像盖楼（先地基后楼层），析构像拆楼（先楼层后地基）。派生类对象里“基类成分”是最先构造、最后析构的。</div>`
      },
      {
        id: '7-7',
        no: '7.7',
        title: '对象数组与对象作参数/返回值',
        tags: ['编程技能'],
        html: `
<h4>对象数组</h4>
<p>数组元素可以是自定义类型。定义对象数组时，系统会<strong>自动对每个元素调用构造函数</strong>；数组销毁时逆序调用析构函数。</p>
<pre class="code" data-lang="cpp"><code>class student {
    string name;
public:
    student() {}                       // 下方未逐一指定初值的数组需要默认构造
    student(string n) { name = n; }
    void set(string n) { name = n; }
    void printstu() { cout &lt;&lt; name &lt;&lt; endl; }
    ~student() { cout &lt;&lt; "Destructing" &lt;&lt; endl; }
};

student stu[5];                        // 5 个对象，各自调默认构造
stu[0].set("wang");
stu[1].set("Li");
for (int i = 0; i &lt; 5; i++) stu[i].printstu();</code></pre>
<div class="warn"><b>未指定初值的元素须能默认构造</b><code>student stu[5];</code> 要求每个元素都能被无参构造。如果类里只写了带参构造，必须补一个默认构造，或者用初始化列表逐个指定：<code>student stu[2] = {student("a"), student("b")};</code></div>
<h4>对象作函数参数</h4>
<pre class="code" data-lang="cpp"><code>void someFunc(Tdate someday) {     // 值传递：调复制构造
    someday.Print();
}

int main() {
    Tdate s(2003, 15, 2);
    someFunc(s);                   // 复制一份进去
}</code></pre>
<table class="tbl">
  <thead><tr><th>传递方式</th><th>形参写法</th><th>是否复制</th><th>能否改原对象</th></tr></thead>
  <tbody>
    <tr><td>值传递</td><td><code>Tdate t</code></td><td>调复制构造</td><td>不能</td></tr>
    <tr><td>指针</td><td><code>Tdate *t</code></td><td>不复制</td><td>能</td></tr>
    <tr><td>引用</td><td><code>Tdate &amp;t</code></td><td>不复制</td><td>能</td></tr>
    <tr><td>常引用</td><td><code>const Tdate &amp;t</code></td><td>不复制</td><td>不能</td></tr>
  </tbody>
</table>
<div class="tip"><b>实际写代码优先常引用</b>大对象值传递要整体复制，开销大。<code>const Tdate &amp;t</code> 既不复制又保证安全，是最常用的形参写法。</div>
<h4>对象作返回值</h4>
<pre class="code" data-lang="cpp"><code>Tdate someFunc(Tdate someday) {
    return someday;                // 返回时复制构造一个临时对象
}
Tdate t = someFunc(s);</code></pre>`
      },
      {
        id: '7-8',
        no: '7.8',
        title: '对象指针、堆对象与 this 指针',
        tags: ['必考', 'this'],
        html: `
<h4>对象指针与堆对象</h4>
<pre class="code" data-lang="cpp"><code>Clock c;                  // 栈上分配
Clock *pc1 = &amp;c;          // 指向栈对象
Clock *pc2 = new Clock;   // 堆上分配，调默认构造
Clock &amp;rc = *pc2;         // 创建对象的引用

pc2-&gt;SetTime(12, 5, 0);   // 用 -&gt; 访问成员
delete pc2;               // 堆对象必须手动释放</code></pre>
<pre class="code" data-lang="cpp"><code>Clock *pmyclock = new Clock;
pmyclock-&gt;SetTime(8, 30, 0);
pmyclock-&gt;ShowTime();
delete pmyclock;          // 触发析构函数</code></pre>
<div class="note"><b>new 一个对象发生了什么</b>① 在堆上分配空间；② 自动调用构造函数；③ 返回对象地址。而 <code>delete</code> 会先调用析构函数，再归还内存。这是 <code>new</code> 比 <code>malloc</code> 更适合类对象的原因。</div>
<h4>this 指针</h4>
<p>同一个类的多个对象共用一份成员函数代码，那成员函数怎么知道操作的是哪个对象？靠一个隐含参数——<strong>this 指针</strong>。</p>
<pre class="code" data-lang="cpp"><code>s.SetTime(12, 5, 0);
// 实际上成员函数收到了 4 个参数：对象 s 的地址 + 3 个实参
// 原型相当于：void SetTime(Clock *this, int H, int M, int S)</code></pre>
<pre class="code" data-lang="cpp"><code>void Clock::SetTime(int H, int M, int S) {
    this-&gt;Hour = H;        // 等价于 Hour = H;
    this-&gt;Minute = M;
    this-&gt;Second = S;
}</code></pre>
<ul>
  <li><code>this</code> 保存了调用该成员函数的<strong>对象地址</strong>；</li>
  <li>类型是 <code>类名 * const</code>，不能给它赋值；</li>
  <li>成员函数里写 <code>Hour</code> 其实就是 <code>this-&gt;Hour</code>。</li>
</ul>
<div class="tip"><b>this 的三个用途</b>① 区分同名的形参与成员；② <code>return *this;</code> 支持链式调用；③ 在成员函数里把对象自身传给别的函数。</div>
<pre class="code" data-lang="cpp"><code>class Counter {
    int n;
public:
    Counter&amp; add(int k) { n += k; return *this; }   // 返回自身引用
};
Counter c; c.add(1).add(2).add(3);                  // 链式调用</code></pre>`
      },
      {
        id: '7-9',
        no: '7.9',
        title: '内部类与命名空间',
        tags: ['作用域'],
        html: `
<h4>内部类</h4>
<p>类可以定义在另一个类里面，称为<strong>嵌套类</strong>或内部类。它同样受访问控制约束。</p>
<pre class="code" data-lang="cpp"><code>class Outer {
public:
    class Inner {              // 内部类
    public:
        char name[16];
        void Test() { }
    };
    Inner i;                   // 内部类的对象作为成员
    void run() { i.Test(); }
};

int main() {
    Outer o;
    o.i.Test();
    Outer::Inner x;            // 类外访问要带外层类名
    return 0;
}</code></pre>
<div class="note"><b>内部类的用处</b>当一个类只服务于某个类时，把它嵌进去可以避免污染全局名字空间，也表明“它属于我”。内部类<strong>不能</strong>直接访问外层类的非静态成员（它没有隐含的外层对象）。</div>
<h4>命名空间</h4>
<p>把很多名字（类名、函数名、全局变量名）放进一个命名空间，用 <code>ID::</code> 作前缀区分。ID 要在整个项目里唯一。</p>
<pre class="code" data-lang="cpp"><code>namespace XXX {
    class Object { public: int id; };
    void Test() { cout &lt;&lt; "hello world11" &lt;&lt; endl; }
}
namespace YYY {
    void Test() { cout &lt;&lt; "hello world22" &lt;&lt; endl; }
}
void Test() { cout &lt;&lt; "hello world33" &lt;&lt; endl; }

int main() {
    XXX::Test();      // hello world11
    YYY::Test();      // hello world22
    Test();           // hello world33（全局的那个）
    return 0;
}</code></pre>
<div class="warn"><b>using namespace std 到底做了什么</b>它把 <code>std</code> 里的所有名字“倒”进当前作用域，所以可以直接写 <code>cout</code> 而不用 <code>std::cout</code>。在头文件里写这句会污染所有包含它的文件，所以头文件里应该写 <code>std::</code> 前缀。</div>
<h4>三种使用方式</h4>
<pre class="code" data-lang="cpp"><code>std::cout &lt;&lt; 1;            // 完全限定，最安全
using std::cout;          // 只引入一个名字
using namespace std;      // 引入全部，最方便也最容易冲突</code></pre>`
      },
      {
        id: '7-10',
        no: '7.10',
        title: 'const 成员函数、静态成员与友元',
        tags: ['必考', '类'],
        html: `
<p>这类题先问两个问题：调用时有没有隐含的对象？如果有，能不能通过它修改对象成员？</p>
<table class="tbl">
  <thead><tr><th>写法</th><th>调用示例</th><th>判断规则</th></tr></thead>
  <tbody>
    <tr><td>普通成员函数 <code>void set(int n)</code></td><td><code>x.set(5)</code></td><td>有 <code>this</code>，可修改当前对象的成员</td></tr>
    <tr><td>常成员函数 <code>int get() const</code></td><td><code>x.get()</code></td><td>可以在常对象上调用，不能通过 <code>this</code> 修改普通数据成员</td></tr>
    <tr><td>静态成员函数 <code>static int count()</code></td><td><code>Score::count()</code></td><td>没有 <code>this</code>，直接访问的是类的静态成员；访问非静态成员需要一个明确的对象</td></tr>
    <tr><td>非成员友元 <code>friend bool less(...)</code></td><td><code>less(a, b)</code></td><td>通过参数取得对象，类授予它访问私有成员的权限</td></tr>
  </tbody>
</table>
<pre class="code" data-lang="cpp"><code>class Score {
    int value;
    static int created;
public:
    explicit Score(int v) : value(v) { ++created; }
    int get() const { return value; }
    static int count() { return created; }
    friend bool less(const Score&amp; a, const Score&amp; b) {
        return a.value &lt; b.value;
    }
};
int Score::created = 0;

// 在 main 中
const Score a(3), b(8);
int v = b.get();         // 8
int n = Score::count();  // 2
bool lt = less(a, b);    // true</code></pre>
<p>每个对象各有一个 <code>value</code>，整个类共享一个 <code>created</code>。若把 <code>get</code> 的尾部 <code>const</code> 去掉，<code>b.get()</code> 就无法在常对象上调用。类外定义成员函数时，声明和定义都要保留同样的尾部 <code>const</code>。</p>`
      }
    ]
  },
  {
    id: 'ch8',
    no: '08',
    title: '继承',
    summary: '派生类的定义、三种继承方式、同名覆盖、构造析构顺序、多继承与虚基类、类型转换和运行时多态。',
    topics: [
      {
        id: '8-1',
        no: '8.1',
        title: '继承的概念：is-a 关系',
        tags: ['基本概念'],
        html: `
<p><strong>继承</strong>是使用现有类的全部功能，并在不重写原类的情况下扩展它。被继承的类叫<strong>基类</strong>（父类、超类），新类叫<strong>派生类</strong>（子类）。</p>
<pre class="code" data-lang="text"><code>        Bicycle           ← 基类：Wheel、Run()
       /   |   \\
  Mountain Racing Tandem ← 派生类：各自增加 Seat、档位等</code></pre>
<p>山地车<strong>是</strong>自行车（is-a），所以它能继承自行车的全部特征（有轮子、能骑），再补充自己的特性（避震、变速）。这种“is-a”关系是判断该不该用继承的标准。</p>
<h4>三个术语</h4>
<ul>
  <li>“类 D 继承了类 B” = “类 B 派生出类 D”；</li>
  <li>一个直接基类 → <strong>单继承</strong>；多个直接基类 → <strong>多继承</strong>；</li>
  <li>若 B 派生出 D1、D2，则 B 是 D1、D2 的<strong>泛化</strong>。</li>
</ul>
<h4>为什么用继承</h4>
<ol>
  <li><strong>复用</strong>：基类的代码不用重写；</li>
  <li><strong>扩展</strong>：派生类可以加新成员、改旧行为；</li>
  <li><strong>统一</strong>：可以把一组派生类当成基类来用（配合第 10 章的多态）。</li>
</ol>
<div class="note"><b>实现复用的另一条路：组合</b>继承是“is-a”，组合是“has-a”（类里放另一个类的对象）。比如“汽车有发动机”应该用组合，“卡车是车”才用继承。选错了会导致继承层次混乱。</div>
<div class="warn"><b>课件提醒</b>面向对象设计的难点不是写函数，而是<strong>发现类</strong>、规划职责、界定关系。如果两个类的实现有显著共同点，就把共性抽成一个基类。</div>`
      },
      {
        id: '8-2',
        no: '8.2',
        title: '派生类的定义与三种继承方式',
        tags: ['必考', '访问权限'],
        html: `
<pre class="code" data-lang="cpp"><code>class 派生类名 : 继承方式 基类名 {
    派生类成员声明;
};

class TEllipse : public TShape {     // 公有继承
public:
    void Draw();
};</code></pre>
<h4>派生类继承了什么</h4>
<p>派生对象包含基类子对象。基类私有成员依然存在，派生类一般不能直接访问。派生类有自己的特殊成员函数，是否能自动生成要看基类和成员的条件。从 C++11 起，还能在派生类中用 <code>using Base::Base;</code> 引入基类构造函数。析构函数不能这样继承。</p>
<h4>三种继承方式对访问权限的影响</h4>
<table class="tbl">
  <thead>
    <tr><th>基类中的访问属性</th><th>public 继承</th><th>protected 继承</th><th>private 继承</th></tr>
  </thead>
  <tbody>
    <tr><td><code>public</code></td><td>public</td><td>protected</td><td>private</td></tr>
    <tr><td><code>protected</code></td><td>protected</td><td>protected</td><td>private</td></tr>
    <tr><td><code>private</code></td><td>不可直接访问</td><td>不可直接访问</td><td>不可直接访问</td></tr>
  </tbody>
</table>
<div class="note"><b>三句话记住</b>公有继承——保持原样；保护继承——公有的降为保护；私有继承——公有的、保护的都降为私有。基类的私有成员<strong>任何方式都访问不到</strong>。</div>
<h4>继承方式影响两件事</h4>
<ol>
  <li><strong>派生类的成员函数</strong>能否访问从基类继承来的成员；</li>
  <li><strong>派生类的对象</strong>（类外代码）能否访问这些成员。</li>
</ol>
<pre class="code" data-lang="cpp"><code>class base {
private:
    int m_data;                  // 派生类访问不到
public:
    void setData(int d) { m_data = d; }
    int  getData() { return m_data; }
};

class deriver : public base {
private:
    int m_member;
public:
    void setMember(int m) { m_member = m; }
    int  getMember() { return m_member; }
};

deriver obj;
obj.setData(10);      // 对：公有继承，setData 仍是 public
obj.m_data = 5;       // 错：私有成员，类外不可访问</code></pre>
<div class="warn"><b>默认继承方式</b><code>class D : B</code> 默认是 <code>private</code> 继承；<code>struct D : B</code> 默认是 <code>public</code>。写继承时<strong>永远显式写出继承方式</strong>，别依赖默认值。</div>`
      },
      {
        id: '8-3',
        no: '8.3',
        title: '同名覆盖与重载',
        tags: ['必考', '易混'],
        html: `
<p>先看函数所在的作用域和基类声明。名字查找、重载决议和虚函数分派是不同的步骤。</p>
<table class="tbl">
  <thead><tr><th>现象</th><th>判断条件</th><th>怎么用</th></tr></thead>
  <tbody>
    <tr><td>名字隐藏</td><td>派生类出现同名成员，查找派生类作用域时会遮住基类的同名成员</td><td>用 <code>using Base::f;</code> 将基类重载引入，或用 <code>d.Base::f()</code> 指定基类版本</td></tr>
    <tr><td>重载</td><td>同一作用域内可根据参数列表等区分的同名函数</td><td>根据实参匹配选择合适的候选函数</td></tr>
    <tr><td>虚函数覆写</td><td>基类函数是虚函数，派生类提供匹配的声明</td><td>使用 <code>override</code> 让编译器检查匹配，按实际对象决定虚调用版本</td></tr>
  </tbody>
</table>
<pre class="code" data-lang="cpp"><code>struct Base {
    int f() const { return 1; }
    virtual int g() const { return 2; }
};
struct Derived : Base {
    int f(int n) const { return n; }
    int g() const override { return 3; }
};

// 在 main 中
Derived d;
const Base&amp; b = d;
int x = b.f();         // 1
int y = b.g();         // 3
int z = d.f(4);        // 4
int w = d.Base::f();   // 1
// d.f();              // 名字查找在 Derived 找到 f(int)，此调用没有合适候选</code></pre>
<p>在 <code>Derived</code> 中加上 <code>using Base::f;</code>，基类的无参版本就会加入重载集合。题干中的“同名覆盖”有时泛指隐藏，判断实际调用时以声明和表达式为准。<a href="#t-8-8">继续练习基类引用和虚函数。</a></p>`
      },
      {
        id: '8-4',
        no: '8.4',
        title: '派生类的构造与析构顺序',
        tags: ['必考', '构造析构'],
        html: `
<p>基类的构造函数和析构函数<strong>不被继承</strong>，派生类要自己定义。但派生类对象的构造必须先把“基类成分”构造好。</p>
<h4>构造函数要做三件事</h4>
<ol>
  <li>初始化本类新增的数据成员；</li>
  <li>调用基类构造函数，初始化基类成分（通过<strong>初始化列表</strong>传参）；</li>
  <li>如果成员是对象，调用成员对象的构造函数。</li>
</ol>
<pre class="code" data-lang="cpp"><code>派生类名::派生类名(总形参表) : 基类名(基类实参表) {
    本类新增成员的初始化;
}

Student1(int n, string nam, char s, int a, string ad)
    : Student(n, nam, s), age(a), addr(ad) { }</code></pre>
<div class="warn"><b>基类成员只能在初始化列表里初始化</b>不能在函数体里用赋值语句“初始化”基类成分，也不能在初始化列表里用赋值——必须写成<strong>调用基类构造函数</strong>的形式。</div>
<h4>顺序：先基类，后派生类</h4>
<pre class="code" data-lang="cpp"><code>class A {
public:
    A()  { cout &lt;&lt; "A constructed" &lt;&lt; endl; }
    ~A() { cout &lt;&lt; "A destructed" &lt;&lt; endl; }
};
class B : public A {
public:
    B()  { cout &lt;&lt; "B constructed" &lt;&lt; endl; }
    ~B() { cout &lt;&lt; "B destructed" &lt;&lt; endl; }
};
class C : public B {
public:
    C()  { cout &lt;&lt; "C constructed" &lt;&lt; endl; }
    ~C() { cout &lt;&lt; "C destructed" &lt;&lt; endl; }
};

int main() { C Obj; }
// 构造：A → B → C
// 析构：C → B → A</code></pre>
<table class="tbl">
  <thead><tr><th>阶段</th><th>顺序</th></tr></thead>
  <tbody>
    <tr><td>构造</td><td>最顶层基类 → 逐层向下 → 派生类自身</td></tr>
    <tr><td>析构</td><td>派生类自身 → 逐层向上 → 最顶层基类</td></tr>
  </tbody>
</table>
<div class="tip"><b>记忆</b>构造从“祖宗”到“自己”，析构从“自己”到“祖宗”。和盖楼拆楼一样。</div>
<h4>基类没有默认构造时</h4>
<pre class="code" data-lang="cpp"><code>class base {
public:
    base(int m) { m_data = m; }     // 只有带参构造，没有无参构造
};

class deriver : public base {
public:
    deriver(int d) : base(d) { }    // 必须显式调用基类构造
};

// 如果写成 deriver(int d) { }，编译报错：
// 因为找不到 base 的无参构造函数</code></pre>
<div class="note"><b>两种情况</b>基类<strong>有无参构造</strong>、派生类又没定义构造 → 系统自动调用基类无参构造；基类<strong>没有无参构造</strong>、派生类也不显式调用 → 编译错误。</div>`
      },
      {
        id: '8-5',
        no: '8.5',
        title: '多继承、二义性与虚基类',
        tags: ['必考', '虚基类'],
        html: `
<h4>多继承</h4>
<pre class="code" data-lang="cpp"><code>class Sderiver : public Fderiver1, public Fderiver2 {
private:
    int m_attrib;
public:
    Sderiver(int attrib, int number, int value, int data)
        : Fderiver1(value, data), Fderiver2(number, data) {
        m_attrib = attrib;
    }
};</code></pre>
<p>多继承的构造顺序按<strong>基类在派生类声明中出现的顺序</strong>（不是初始化列表里的顺序）依次调用。</p>
<h4>菱形继承与二义性</h4>
<pre class="code" data-lang="text"><code>        base
       /    \\
  Fderiver1  Fderiver2
       \\    /
      Sderiver</code></pre>
<p>base 的成员被继承到两个中间类，再各自继承到 Sderiver，结果 Sderiver 对象里<strong>有两份 base 的成员拷贝</strong>。这会带来两个问题：</p>
<ul>
  <li><strong>数据冗余</strong>：同一份数据存两遍，浪费空间；</li>
  <li><strong>访问二义性</strong>：<code>object.setdata(7)</code> 编译器不知道调哪一份，直接报错。</li>
</ul>
<pre class="code" data-lang="cpp"><code>class base { public: int m_data; };
class Fderiver1 : public base { };
class Fderiver2 : public base { };
class Sderiver : public Fderiver1, public Fderiver2 { };

Sderiver obj;
obj.m_data = 1;              // 错：二义性，不知道是哪一个 base
obj.Fderiver1::m_data = 1;   // 对：显式指定，但两份数据仍然存在</code></pre>
<h4>虚基类</h4>
<p>把共同基类声明为<strong>虚基类</strong>，就能保证它在最终派生类对象里<strong>只有一份</strong>拷贝，且其构造函数只被调用一次。</p>
<pre class="code" data-lang="cpp"><code>class Fderiver1 : virtual public base { };   // 在直接派生时就加 virtual
class Fderiver2 : virtual public base { };
class Sderiver : public Fderiver1, public Fderiver2 { };

Sderiver obj;
obj.m_data = 1;              // 对，现在只有一份，没有二义性</code></pre>
<ul>
  <li><code>virtual</code> 只对紧随其后的那个基类起作用；</li>
  <li>必须在<strong>第一级派生类</strong>就用 virtual 修饰继承关系，等到第三层再写没用；</li>
  <li>虚基类的构造函数由<strong>最终派生类</strong>负责调用。</li>
</ul>
<div class="note"><b>虚基类的代价</b>对象里要额外存信息来定位虚基类子对象，访问稍慢、对象稍大。所以只在真的出现菱形结构时才用。</div>`
      },
      {
        id: '8-6',
        no: '8.6',
        title: '派生类与基类的转换',
        tags: ['必考', '对象切片'],
        html: `
<p>每个派生类对象都包含一个完整的基类部分，所以“把派生类当基类用”是合法的。反过来不行。</p>
<h4>三种合法的转换</h4>
<ol>
  <li>用派生类对象给基类对象<strong>赋值</strong>；</li>
  <li>基类<strong>指针</strong>指向派生类对象；</li>
  <li>用派生类对象初始化基类的<strong>引用</strong>。</li>
</ol>
<pre class="code" data-lang="cpp"><code>class TShape {
protected:
    int x, y;
public:
    TShape(int mx = 0, int my = 0) { x = mx; y = my; }
    void Show() { cout &lt;&lt; "x=" &lt;&lt; x &lt;&lt; " y=" &lt;&lt; y; }
};
class TCircle : public TShape {
protected:
    int r;
public:
    TCircle(int mx = 0, int my = 0, int mr = 1) : TShape(mx, my) { r = mr; }
    void Show() { TShape::Show(); cout &lt;&lt; " r=" &lt;&lt; r; }
};

TShape s;
TCircle c(1, 2, 3);

s = c;                  // ① 派生类对象赋给基类对象（只复制基类部分）
TShape *ps = &amp;c;        // ② 基类指针指向派生类对象
TShape &amp;rs = c;         // ③ 基类引用绑定派生类对象</code></pre>
<div class="warn"><b>对象切片（slicing）</b><code>s = c;</code> 之后 s 只是 TShape，<strong>r 这个成员被切掉了</strong>。s.Show() 输出的只有 x、y，没有 r；而且这里调用的是基类的 Show（静态绑定），不是 TCircle 的版本。</div>
<h4>反向转换不成立</h4>
<pre class="code" data-lang="cpp"><code>TShape s;
TCircle c  = s;      // 错：不能把基类转成派生类
TCircle *pc = &amp;s;    // 错
TCircle &amp;rc = s;     // 错</code></pre>
<p>原因很直接：基类对象里根本没有派生类新增的成员（比如 r），转过去那些成员没有值。C++ 编译器<strong>不会</strong>自动做这种“向下转型”，必须显式用 <code>dynamic_cast</code>，而且运行时要检查真实类型。</p>
<h4>通过基类指针能访问什么</h4>
<pre class="code" data-lang="cpp"><code>TShape *ps = &amp;c;
ps-&gt;Show();          // 调用的是 TShape::Show，看不到 r
// ps-&gt;r = 5;        错：TShape 里没有 r</code></pre>
<div class="tip"><b>这就是多态的起点</b>基类指针指向派生类对象，却调用了基类的函数——因为默认是<strong>静态绑定</strong>。把基类函数声明为 <code>virtual</code> 之后，才会根据实际对象类型调用派生类版本，这就是<a href="#t-8-8">运行时多态</a>。</div>`
      },
      {
        id: '8-7',
        no: '8.7',
        title: '调试点：在构造函数里加输出',
        tags: ['编程技能', '调试'],
        html: `
<p>继承层次里“到底调了哪个构造函数、谁先谁后”光看代码容易乱，最实用的办法是<strong>在构造函数里加输出</strong>。</p>
<pre class="code" data-lang="cpp"><code>class TShape {
public:
    TShape(uint x, uint y) {
        cout &lt;&lt; "This is TShape(uint,uint)" &lt;&lt; endl;
        _x = x; _y = y;
    }
};</code></pre>
<p>运行后按输出顺序就能确认：基类构造被调了几次、在哪一步被调用、派生类构造有没有正确传参。这招俗称“<strong>cout 大法</strong>”。</p>
<h4>三种除错技术</h4>
<table class="tbl">
  <thead><tr><th>方法</th><th>做法</th><th>特点</th></tr></thead>
  <tbody>
    <tr><td>静态代码复查</td><td>读代码分析流程</td><td>不用运行，靠经验</td></tr>
    <tr><td>加输出语句</td><td>在关键位置 cout</td><td>简单直接，动态除错</td></tr>
    <tr><td>调试器</td><td>断点 + 单步 + 查看变量</td><td>最强大，必须掌握</td></tr>
  </tbody>
</table>
<h4>定位到行：__FILE__ 与 __LINE__</h4>
<pre class="code" data-lang="cpp"><code>cout &lt;&lt; __FILE__ &lt;&lt; ":" &lt;&lt; __LINE__ &lt;&lt; " ";</code></pre>
<p>这两个是编译器提供的宏，分别展开成<strong>当前文件名</strong>和<strong>当前行号</strong>。写在一堆输出语句里，一眼就能看出是哪一行打印的，不用数 cout。</p>
<div class="warn"><b>别忘了删</b>调试输出上线前要清掉，否则既影响性能又暴露内部信息。可以用条件编译包起来：<code>#ifdef DEBUG ... #endif</code>。</div>`
      },
      {
        id: '8-8',
        no: '8.8',
        title: '虚函数、运行时多态与抽象类',
        tags: ['必考', '编程技能'],
        html: `
<p>读调用表达式时，先根据左侧表达式的<strong>静态类型</strong>查找成员，再检查找到的函数是否为虚函数。虚调用通常根据<strong>实际对象类型</strong>选中最终覆写版本；普通调用直接使用已经找到的成员函数。</p>
<pre class="code" data-lang="cpp"><code>class Shape {
public:
    int dim() const { return 2; }
    virtual double area() const = 0;
    virtual ~Shape() = default;
};

class Square : public Shape {
    double side;
public:
    explicit Square(double s) : side(s) {}
    int dim() const { return 4; }
    double area() const override { return side * side; }
};

// 在 main 中
Square s(3);
const Shape&amp; ref = s;
int d = ref.dim();          // 2，静态类型是 Shape
double a = ref.area();      // 9，实际对象是 Square</code></pre>
<h4>写一个可通过基类使用的类</h4>
<ol>
  <li>在基类中写出公共接口。<code>virtual double area() const = 0;</code> 声明纯虚函数，使 <code>Shape</code> 成为抽象类；可以声明它的指针和引用。</li>
  <li>在派生类中用相同的参数和尾部限定实现接口，并写 <code>override</code>。如果漏掉尾部 <code>const</code>，编译器会指出覆写失败。</li>
  <li>用基类指针或引用调用各个派生类。若要通过基类指针删除派生类对象，基类应提供公开的虚析构函数。</li>
</ol>
<p><strong>改一处再判断。</strong> 若基类的 <code>dim</code> 也声明为 <code>virtual</code>，<code>ref.dim()</code> 会调用 <code>Square::dim</code>，结果变为 4。只在派生类里给 <code>dim</code> 加 <code>virtual</code>，<code>Shape</code> 中的函数仍是普通成员。</p>`
      }
    ]
  }
]);
