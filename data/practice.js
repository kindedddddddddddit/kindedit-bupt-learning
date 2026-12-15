/* 编程训练与真题的考点索引。题目编号沿用例题库的链接。 */
window.CPP_EXAM_TOPICS = {
  'ex-31': ['1-4'],
  'ex-82': ['1-2'],
  'ex-25': ['2-4'],
  'ex-68': ['2-4'],
  'ex-114': ['2-4'],
  'ex-188': ['2-5'],
  'ex-79': ['3-5'],
  'ex-93': ['3-5', '3-6'],
  'ex-160': ['3-4', '3-6'],
  'ex-169': ['3-2'],
  'ex-170': ['3-3'],
  'ex-241': ['2-4', '3-4'],
  'ex-78': ['4-1', '3-5'],
  'ex-94': ['4-2', '2-2'],
  'ex-96': ['4-5'],
  'ex-122': ['4-1', '3-5'],
  'ex-187': ['4-5'],
  'ex-191': ['4-1'],
  'ex-225': ['4-1', '3-5', '6-2'],
  'ex-231': ['2-2', '4-2', '6-2'],
  'ex-232': ['2-7', '5-12'],
  'ex-69': ['5-7', '6-2'],
  'ex-103': ['5-9'],
  'ex-123': ['3-5', '6-9'],
  'ex-159': ['5-7', '6-1'],
  'ex-192': ['5-8'],
  'ex-239': ['5-6', '5-7', '6-8'],
  'ex-248': ['5-1', '5-4', '5-6', '2-5'],
  'ex-51': ['4-3', '6-4'],
  'ex-174': ['6-2', '6-3'],
  'ex-195': ['6-9'],
  'ex-70': ['7-4', '7-6', '7-7'],
  'ex-104': ['7-5'],
  'ex-124': ['7-8', '8-2', '8-4'],
  'ex-245': ['7-4', '7-7', '7-8'],
  'ex-263': ['7-10'],
  'ex-264': ['4-2', '6-9', '7-4', '7-8', '7-10'],
  'ex-265': ['7-10'],
  'ex-266': ['7-10'],
  'ex-280': ['7-10'],
  'ex-285': ['7-4', '7-10'],
  'ex-71': ['7-6', '8-4'],
  'ex-267': ['8-2'],
  'ex-268': ['8-5'],
  'ex-269': ['8-8'],
  'ex-270': ['8-4', '8-8'],
  'ex-271': ['8-3', '8-4', '8-8'],
  'ex-272': ['8-8'],
  'ex-275': ['5-13'],
  'ex-286': ['5-13', '5-7', '7-10'],
  'ex-287': ['5-13', '5-7'],
  'ex-288': ['8-8', '8-4', '7-10']
};

window.CPP_EXAMPLES = (window.CPP_EXAMPLES || []).concat([
  {
    id: 'practice-loop', no: '训练', kind: 'practice', chapter: 'ch3',
    title: '循环里什么被跳过，什么继续执行',
    summary: '追踪循环与 continue，把同一套规则用到过滤、计数和求平均值。',
    topics: ['2-4', '2-5', '3-4', '3-5', '3-6'],
    question: `
<h4>推演 · 写出每轮的 i 和 sum</h4>
<pre class="code" data-lang="cpp"><code>int sum = 0;
for (int i = 1; i &lt;= 6; ++i) {
    if (i % 2 == 0) continue;
    sum += i;
}</code></pre>
<details><summary>核对推演</summary><div class="answer">
<p><code>i</code> 依次取 1、2、3、4、5、6，轮末 <code>sum</code> 分别为 1、1、4、4、9、9。偶数轮跳过累加，仍然会执行 <code>++i</code>。最后 <code>i</code> 增到 7 后条件为假。</p>
</div></details>
<h4>补全 · 用 while 做同样的事</h4>
<p>把上面的循环改写成 <code>while</code>，保留 <code>continue</code>。每项仍只能处理一次，最后的和也应当相同。写完检查遇到 <code>2</code> 时会不会卡住。</p>
<details><summary>核对改写</summary><div class="answer">
<pre class="code" data-lang="cpp"><code>int sum = 0;
int i = 1;
while (i &lt;= 6) {
    int current = i++;
    if (current % 2 == 0) continue;
    sum += current;
}</code></pre>
<p>将当前项保存下来并先推进 <code>i</code>，每条循环路径都会前进。若把 <code>++i</code> 放在 <code>continue</code> 后面，遇到偶数时它就会被跳过。</p>
</div></details>
<h4>独立写 · 求范围内奇数的平均值</h4>
<p>编写 <code>double odd_average(int n)</code>，输入范围为 <code>0 &lt;= n &lt;= 1000</code>。返回 1 到 <code>n</code> 中奇数的平均值，没有奇数就返回 0。先测 <code>n = 0</code>、<code>1</code> 和 <code>6</code>，预期分别为 0、1、3。</p>
<details><summary>核对参考实现</summary><div class="answer">
<pre class="code" data-lang="cpp"><code>double odd_average(int n) {
    int sum = 0, count = 0;
    for (int i = 1; i &lt;= n; ++i) {
        if (i % 2 == 0) continue;
        sum += i;
        ++count;
    }
    return count == 0 ? 0.0 : static_cast&lt;double&gt;(sum) / count;
}</code></pre>
<p>每次累加时一并计数。先判断分母再除，转换写在除法之前。</p>
</div></details>`
  },
  {
    id: 'practice-array-index', no: '训练', kind: 'practice', chapter: 'ch4',
    title: '找出最大值所在的下标',
    summary: '跟踪候选下标，补出循环边界，再独立处理最大值并列的输入。',
    topics: ['3-5', '4-1', '5-7', '6-2'],
    question: `
<h4>推演 · 记录候选下标</h4>
<pre class="code" data-lang="cpp"><code>int a[] = {-4, -2, -2};
int best = 0;
for (int i = 1; i &lt; 3; ++i) {
    if (a[i] &gt; a[best]) best = i;
}</code></pre>
<p>写出初始以及两轮之后的 <code>best</code>。同时写出每一步相应的 <code>a[best]</code>。</p>
<details><summary>核对推演</summary><div class="answer">
<p><code>best</code> 是 0 → 1 → 1，对应的值是 −4 → −2 → −2。第二个 −2 与当前最大值相等，严格大于的条件为假。每轮结束时，<code>best</code> 都是已查看部分中第一次出现最大值的位置。</p>
</div></details>
<h4>补全 · 把写死的长度变成参数</h4>
<pre class="code" data-lang="cpp"><code>// 前提：a 指向至少 n 个可读元素，且 n &gt;= 1。
int first_max_index(const int a[], int n) {
    int best = ____;
    for (int i = ____; ____; ++i) {
        if (____) best = i;
    }
    return best;
}</code></pre>
<details><summary>核对四处空白</summary><div class="answer">
<p>依次填 <code>0</code>、<code>1</code>、<code>i &lt; n</code>、<code>a[i] &gt; a[best]</code>。用第一个元素作为初始候选，全负数也能正确比较。函数形参里的数组写法会调整为指针，所以长度由调用方传入。</p>
</div></details>
<h4>独立写 · 返回最后一次出现的位置</h4>
<p>从空白写出 <code>int last_max_index(const int a[], int n)</code>，沿用同样的输入前提。用 <code>{-7}</code>、<code>{-4, -2, -2}</code>、<code>{9, 1, 9}</code> 自测，预期下标依次为 0、2、2。</p>
<details><summary>核对参考实现</summary><div class="answer">
<pre class="code" data-lang="cpp"><code>int last_max_index(const int a[], int n) {
    int best = 0;
    for (int i = 1; i &lt; n; ++i) {
        if (a[i] &gt;= a[best]) best = i;
    }
    return best;
}</code></pre>
<p>遇到相等也更新，保证每轮结束时记录的是已查看部分中最后一次出现最大值的位置。</p>
</div></details>`
  },
  {
    id: 'practice-parameters', no: '训练', kind: 'practice', chapter: 'ch6',
    title: '函数究竟改了哪个变量',
    summary: '一起追踪副本、引用和指针，再用引用把第二项计算结果传回调用方。',
    topics: ['5-6', '5-7', '6-1', '6-7', '6-8'],
    question: `
<h4>推演 · 先给每个形参画出它能访问的对象</h4>
<pre class="code" data-lang="cpp"><code>void update(int a, int&amp; b, int* p) {
    a += 2;
    b += a;
    ++*p;
    p = &amp;a;
    ++*p;
}
// 以下三行在 main 中
int x = 3, y = 4, z = 5;
update(x, y, &amp;z);
// 写出调用结束后的 x、y、z。</code></pre>
<details><summary>核对推演</summary><div class="answer">
<p><code>a</code> 是副本，先变成 5；<code>b</code> 绑定 <code>y</code>，所以 <code>y</code> 变成 9；第一个 <code>++*p</code> 改 <code>z</code>，使它变成 6。重设 <code>p</code> 之后，第二个 <code>++*p</code> 改的是 <code>a</code>。调用后 <code>x、y、z</code> 是 <code>3、9、6</code>。</p>
</div></details>
<h4>改错 · 让调用方的指针改指向</h4>
<pre class="code" data-lang="cpp"><code>void redirect(int* p, int&amp; target) { p = &amp;target; }
// 以下四行在 main 中
int x = 1, y = 2;
int* p = &amp;x;
redirect(p, y);
*p = 7;</code></pre>
<p>原程序改的是哪个变量？仅改 <code>redirect</code> 的形参声明，让最后一行改到 <code>y</code>。</p>
<details><summary>核对改法</summary><div class="answer">
<p>原来改到 <code>x</code>，因为函数给指针副本赋值。把第一个形参改成 <code>int*&amp; p</code>，函数中给 <code>p</code> 赋值就会修改调用方的指针变量。</p>
</div></details>
<h4>独立写 · 返回和，同时传出较大的数</h4>
<p>写出 <code>int sum_and_max(int a, int b, int&amp; larger)</code>。通过返回值交回答案的和，通过引用传出较大的数。测试 <code>(-4, -2)</code> 和 <code>(5, 5)</code>，预期分别为 <code>(-6, -2)</code> 与 <code>(10, 5)</code>。输入保证和在 <code>int</code> 的表示范围内。</p>
<details><summary>核对参考实现</summary><div class="answer">
<pre class="code" data-lang="cpp"><code>int sum_and_max(int a, int b, int&amp; larger) {
    larger = a &gt; b ? a : b;
    return a + b;
}</code></pre>
<p>要把修改传回调用方的只有 <code>larger</code>。两个数值按值读取，输入相等时任选一个都满足契约。</p>
</div></details>`
  },
  {
    id: 'practice-template', no: '训练', kind: 'practice', chapter: 'ch5',
    title: '同一段数组代码处理不同元素类型',
    summary: '推断模板参数，排查累加类型，再写出带测试的函数模板。',
    topics: ['2-5', '5-7', '5-13'],
    question: `
<h4>推演 · 标出每次调用的 T</h4>
<pre class="code" data-lang="cpp"><code>template&lt;class T&gt;
T twice(T x) {
    return x + x;
}
// 在 main 中依次计算：
twice(3);
twice(1.25);
twice&lt;double&gt;(3);</code></pre>
<details><summary>核对推演</summary><div class="answer">
<p>第一处推断为 <code>int</code>，结果是整数 6；第二处推断为 <code>double</code>，结果是 2.5；第三处显式指定 <code>double</code>，传参时 3 转成 3.0，返回的是 <code>double</code> 类型的 6.0。</p>
</div></details>
<h4>改错 · 小数为什么丢了</h4>
<pre class="code" data-lang="cpp"><code>template&lt;class T&gt;
T sum(const T a[], int n) {
    int total = 0;
    for (int i = 0; i &lt; n; ++i) total += a[i];
    return total;
}</code></pre>
<p>传入 <code>double a[] = {1.5, 2.5};</code>，推演实际结果，只改累加变量的声明修复它。</p>
<details><summary>核对改法</summary><div class="answer">
<p>每次加完都写回 <code>int</code>，因此两轮的累加值分别为 1 和 3，返回时再转换为 3.0。用 <code>T total{};</code>，累加和返回都使用与元素相同的类型，结果为 4.0。</p>
</div></details>
<h4>独立写 · 统计大于给定阈值的元素数</h4>
<p>写出 <code>count_above</code>，数组元素和阈值使用同一种模板类型，计数用 <code>int</code>。调用方保证指针有效且 <code>n &gt;= 0</code>，可以传 <code>n = 0</code> 代表没有元素。</p>
<details><summary>核对参考实现与测试</summary><div class="answer">
<pre class="code" data-lang="cpp"><code>#include &lt;cassert&gt;

template&lt;class T&gt;
int count_above(const T a[], int n, T limit) {
    int count = 0;
    for (int i = 0; i &lt; n; ++i) {
        if (a[i] &gt; limit) ++count;
    }
    return count;
}

int main() {
    int scores[] = {1, 3, 3, 4};
    double times[] = {0.25, 0.5, 0.75};
    assert(count_above(scores, 4, 3) == 1);
    assert(count_above(times, 3, 0.5) == 1);
    assert(count_above(scores, 0, 3) == 0);
}</code></pre>
<p>数组和阈值共同参与类型推断。第二个测试如果把阈值写成整数 <code>0</code>，两处会推断出不同的 <code>T</code>。</p>
</div></details>`
  },
  {
    id: 'practice-objects', no: '训练', kind: 'practice', chapter: 'ch7',
    title: '构造了几个对象，调用属于谁',
    summary: '区分构造、复制和引用，补齐 const 成员函数，再写共享计数。',
    topics: ['7-3', '7-4', '7-5', '7-6', '7-7', '7-8', '7-10'],
    question: `
<h4>推演 · 记录构造和析构事件</h4>
<pre class="code" data-lang="cpp"><code>#include &lt;iostream&gt;

struct Item {
    int id;
    explicit Item(int n) : id(n) { std::cout &lt;&lt; "new " &lt;&lt; id &lt;&lt; ' '; }
    Item(const Item&amp; x) : id(x.id) { std::cout &lt;&lt; "copy " &lt;&lt; id &lt;&lt; ' '; }
    ~Item() { std::cout &lt;&lt; "end " &lt;&lt; id &lt;&lt; ' '; }
};

int main() {
    Item a(1);
    {
        Item b = a;
        Item&amp; r = a;
        r.id = 2;
    }
}</code></pre>
<details><summary>核对事件顺序</summary><div class="answer">
<p>输出 <code>new 1 copy 1 end 1 end 2</code>。<code>b</code> 在初始化时复制了当时的 <code>id</code>；<code>r</code> 绑定到 <code>a</code>，修改的是 <code>a.id</code>。内层块先析构 <code>b</code>，退出 <code>main</code> 时再析构 <code>a</code>。</p>
</div></details>
<h4>改错 · 让只读成员函数支持 const 对象</h4>
<pre class="code" data-lang="cpp"><code>class Reading {
public:
    explicit Reading(int v) : value(v) {}
    int get() { return value; }
private:
    int value;
};
// 在 main 中
const Reading r(12);
int n = r.get();</code></pre>
<details><summary>核对改法</summary><div class="answer">
<p>把声明改成 <code>int get() const { return value; }</code>。尾部的 <code>const</code> 约束调用它的对象，使 <code>get</code> 可以在 <code>const Reading</code> 上调用。</p>
</div></details>
<h4>独立写 · 用静态成员记录创建次数</h4>
<p>写一个 <code>Ticket</code> 类，构造时给每个对象分配递增的编号，第一张编号为 1。<code>id()</code> 能在常对象上调用，<code>created()</code> 返回该类累计创建的票数。这一题只使用直接构造，禁用复制。</p>
<details><summary>核对参考实现与测试</summary><div class="answer">
<pre class="code" data-lang="cpp"><code>#include &lt;cassert&gt;

class Ticket {
    static int total;
    int number;
public:
    Ticket() : number(++total) {}
    Ticket(const Ticket&amp;) = delete;
    Ticket&amp; operator=(const Ticket&amp;) = delete;
    int id() const { return number; }
    static int created() { return total; }
};

int Ticket::total = 0;

int main() {
    const Ticket a;
    { Ticket b; assert(b.id() == 2); }
    assert(a.id() == 1);
    assert(Ticket::created() == 2);
}</code></pre>
<p><code>number</code> 每个对象一份，<code>total</code> 整个类一份。退出内层块后仍有两张票曾被创建，所以计数不减。</p>
</div></details>`
  },
  {
    id: 'practice-dispatch', no: '训练', kind: 'practice', chapter: 'ch8',
    title: '经基类引用调用的是哪个版本',
    summary: '对照普通函数和虚函数，修正覆写，再设计一个抽象接口。',
    topics: ['7-10', '8-2', '8-3', '8-4', '8-6', '8-8'],
    question: `
<h4>推演 · 写出两次调用分别找到哪个函数</h4>
<pre class="code" data-lang="cpp"><code>struct Base {
    int read() const { return 1; }
    virtual int level() const { return 10; }
    virtual ~Base() = default;
};
struct Derived : Base {
    int read() const { return 2; }
    int level() const override { return 20; }
};
// 在 main 中
Derived d;
const Base&amp; b = d;
int x = b.read(), y = b.level();</code></pre>
<details><summary>核对推演</summary><div class="answer">
<p><code>x = 1</code>，普通成员函数根据表达式的静态类型 <code>Base</code> 选择。<code>y = 20</code>，虚函数根据引用所绑定的实际对象 <code>Derived</code> 分派。如果改用 <code>d.read()</code>，表达式的静态类型是 <code>Derived</code>，结果为 2。</p>
</div></details>
<h4>改错 · 为什么派生类仍是抽象类</h4>
<pre class="code" data-lang="cpp"><code>struct Meter {
    virtual double value() const = 0;
    virtual ~Meter() = default;
};
struct Fixed : Meter {
    double value() override { return 2.5; }
};</code></pre>
<details><summary>核对改法</summary><div class="answer">
<p>派生类缺了函数末尾的 <code>const</code>。写成 <code>double value() const override</code> 才能覆写基类的纯虚成员函数。即使删掉 <code>override</code>，签名不匹配仍会使 <code>Fixed</code> 保持抽象。</p>
</div></details>
<h4>独立写 · 通过同一个接口处理两种收费规则</h4>
<p>设计抽象类 <code>Fare</code>，定义 <code>cost(int units) const</code>，返回非负整数费用。<code>FixedFare</code> 固定收 5，<code>UnitFare</code> 每单位收 3。假定 <code>units</code> 为 0 到 100，写一个接收 <code>const Fare&amp;</code> 的函数来调用二者，分别测试 0 和 4 个单位。</p>
<details><summary>核对参考实现与测试</summary><div class="answer">
<pre class="code" data-lang="cpp"><code>#include &lt;cassert&gt;

struct Fare {
    virtual int cost(int units) const = 0;
    virtual ~Fare() = default;
};

struct FixedFare : Fare {
    int cost(int) const override { return 5; }
};

struct UnitFare : Fare {
    int cost(int units) const override { return units * 3; }
};

int quote(const Fare&amp; fare, int units) {
    return fare.cost(units);
}

int main() {
    FixedFare fixed;
    UnitFare unit;
    assert(quote(fixed, 0) == 5);
    assert(quote(unit, 0) == 0);
    assert(quote(fixed, 4) == 5);
    assert(quote(unit, 4) == 12);
}</code></pre>
<p>测试通过同一个基类引用入口，才能检验调用确实随实际对象切换。</p>
</div></details>`
  }
]);
