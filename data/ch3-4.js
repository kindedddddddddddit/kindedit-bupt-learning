/* 第 3—4 章考点（对应课件：3.控制语句 / 4.数组与自定义数据类型） */
window.CPP_CHAPTERS = (window.CPP_CHAPTERS || []).concat([
  {
    id: 'ch3',
    no: '03',
    title: '控制语句',
    summary: '顺序、选择、循环三种结构，加上 break/continue、嵌套与调试。',
    topics: [
      {
        id: '3-1',
        no: '3.1',
        title: '算法的三种基本控制结构',
        tags: ['基本概念'],
        html: `
<p>程序由三种基本控制结构组合而成：<strong>顺序</strong>、<strong>选择</strong>、<strong>循环</strong>。任何复杂算法都可以只用这三种结构描述，这也是“结构化程序设计”的核心主张。</p>
<p><strong>算法</strong>是解决特定问题的方法和具体步骤。常用的描述方法有两种：</p>
<ul>
  <li><strong>伪代码</strong>：用类似计算机语言的分句格式，以自然语言描述算法；</li>
  <li><strong>流程图</strong>：用起止框（椭圆）、执行框（矩形）、判断框（菱形）、连接线表示流程。</li>
</ul>
<pre class="code" data-lang="text"><code>顺序结构                     选择结构                    循环结构
1. 输入圆的半径               if 半径 &gt; 0                  i = 1
2. 计算圆的面积                   计算并显示面积            while (i &lt;= 30)
3. 输出圆的面积               else                            累加一个成绩
                                 显示"输入数据错误"         i = i + 1</code></pre>
<h4>例：辗转相除法求最大公约数</h4>
<p>这是把算法翻译成代码的标准练习，先写伪代码再落地：</p>
<pre class="code" data-lang="text"><code>1. input m, n
2. r = m % n
3. while (r != 0)
     3.1 m = n
     3.2 n = r
     3.3 r = m % n
4. output n</code></pre>
<pre class="code" data-lang="cpp"><code>#include &lt;iostream&gt;
using namespace std;
int main() {
    int m, n, r;
    cin &gt;&gt; m &gt;&gt; n;
    r = m % n;
    while (r != 0) {
        m = n;
        n = r;
        r = m % n;
    }
    cout &lt;&lt; n &lt;&lt; endl;      // n 就是最大公约数
    return 0;
}</code></pre>
<div class="note"><b>要点</b>循环体里三句的顺序不能乱：先把 <code>n</code> 存进 <code>m</code>，再把 <code>r</code> 存进 <code>n</code>，最后才用新的 <code>m、n</code> 算 <code>r</code>。顺序一换，结果就丢。</div>`
      },
      {
        id: '3-2',
        no: '3.2',
        title: 'if 语句的四种形态与悬空 else',
        tags: ['必考', '选择结构'],
        html: `
<p>if 语句的基本形式是 <code>if (表达式) 语句1 else 语句2</code>，共四种变形：</p>
<ol>
  <li><strong>没有 else</strong>：<code>if (x &gt; y) cout &lt;&lt; x;</code></li>
  <li><strong>双分支</strong>：判断奇偶、正负。</li>
  <li><strong>多分支</strong>：<code>else if</code> 链，成绩分档。</li>
  <li><strong>嵌套</strong>：if 里面还有 if。</li>
</ol>
<pre class="code" data-lang="cpp"><code>// 双分支
if (a % 2 == 0) cout &lt;&lt; "是偶数" &lt;&lt; endl;
else            cout &lt;&lt; "是奇数" &lt;&lt; endl;

// 多分支：注意条件的顺序，从上往下第一个为真的分支被执行
if      (grade &gt;= 90) cout &lt;&lt; "优";
else if (grade &gt;= 80) cout &lt;&lt; "良";
else if (grade &gt;= 70) cout &lt;&lt; "中";
else if (grade &gt;= 60) cout &lt;&lt; "及格";
else                  cout &lt;&lt; "不及格";</code></pre>
<div class="note"><b>三条语法提醒</b>语句是复合语句时要加花括号；一个 <code>if...else</code> 整体只算<strong>一条语句</strong>；条件表达式的结果是“非 0 为真、0 为假”，不要求一定是 bool。</div>
<h4>悬空 else：与最近的 if 配对</h4>
<pre class="code" data-lang="cpp"><code>int x = -1;
if (x &gt; 0)
    if (x &lt; 50)
        cout &lt;&lt; "x is &lt;50" &lt;&lt; endl;
else
    cout &lt;&lt; "x is &lt;=0" &lt;&lt; endl;</code></pre>
<p>缩进看起来 else 属于外层 if，但 C++ 的规则是：<strong>else 总是与离它最近、且尚未配对的 if 匹配</strong>。所以这里 else 属于内层，整个外层 if 没有 else，<code>x = -1</code> 时什么也不输出。</p>
<div class="warn"><b>怎么避免</b>给内层 if 补上花括号，或者干脆写成 <code>if (x &gt; 0) { if (x &lt; 50) ... } else ...</code>。考试里这类题就是考“缩进是骗人的”。</div>
<h4>用条件运算符压缩嵌套</h4>
<pre class="code" data-lang="cpp"><code>// 求三个数中的最大值
int a, b, c; cin &gt;&gt; a &gt;&gt; b &gt;&gt; c;
if (a &gt; b)
    if (a &gt; c) cout &lt;&lt; a;
    else        cout &lt;&lt; c;
else
    if (b &gt; c) cout &lt;&lt; b;
    else        cout &lt;&lt; c;

// 等价写法
cout &lt;&lt; (a &gt; b ? (a &gt; c ? a : c) : (b &gt; c ? b : c));</code></pre>`
      },
      {
        id: '3-3',
        no: '3.3',
        title: 'switch 语句与贯穿',
        tags: ['必考', '选择结构'],
        html: `
<p>当判断依据是“一个整型/字符型表达式等于哪几个常量”时，<code>switch</code> 比一长串 <code>else if</code> 更清晰。</p>
<pre class="code" data-lang="cpp"><code>switch (表达式) {          // 表达式必须是整型、字符型或枚举型
    case 常量表达式1:
        语句1;
        break;
    case 常量表达式2:
        语句2;
        break;
    default:
        语句n + 1;
}</code></pre>
<h4>三条硬规则</h4>
<ul>
  <li><code>case</code> 后面必须是<strong>常量表达式</strong>，不能是变量，也不能重复；</li>
  <li>各 case 的值互不相同，<code>default</code> 可以省略、位置任意；</li>
  <li>没有 <code>break</code> 就会<strong>贯穿</strong>（fall through），继续执行下一个分支的语句。</li>
</ul>
<pre class="code" data-lang="cpp"><code>int x; cin &gt;&gt; x;
switch (x / 10) {          // 用整除把分数折成档位
    case 10:
    case 9:  cout &lt;&lt; "优秀" &lt;&lt; endl; break;   // 90~100 都走这里
    case 8:  cout &lt;&lt; "良好" &lt;&lt; endl; break;
    case 7:
    case 6:  cout &lt;&lt; "合格" &lt;&lt; endl; break;
    default: cout &lt;&lt; "不及格" &lt;&lt; endl;
}</code></pre>
<div class="tip"><b>贯穿也能干活</b>上例 <code>case 10:</code> 后面故意不写语句和 break，让它落到 <code>case 9</code>，这就是“多值共用一段代码”的常用写法。</div>
<div class="warn"><b>经典错题</b>若把上例的 break 全删掉，输入 95 会依次输出“优秀/良好/合格/不及格”四行——因为流程从 case 9 一路往下贯穿。</div>
<h4>switch 与 if 的选择</h4>
<table class="tbl">
  <thead><tr><th>判断条件</th><th>推荐</th></tr></thead>
  <tbody>
    <tr><td>等于若干离散常量（菜单、等级、字符）</td><td><code>switch</code></td></tr>
    <tr><td>区间判断（<code>&gt;=</code>、<code>&lt;</code>）</td><td><code>if / else if</code></td></tr>
    <tr><td>浮点比较</td><td>只能用 <code>if</code>（switch 不接受浮点）</td></tr>
    <tr><td>字符串比较</td><td>只能用 <code>if</code>（switch 不接受 string）</td></tr>
  </tbody>
</table>`
      },
      {
        id: '3-4',
        no: '3.4',
        title: 'while 与 do-while',
        tags: ['循环结构'],
        html: `
<p>循环由三部分组成：<strong>循环控制条件</strong>（是否继续）、<strong>循环体</strong>（重复做什么）、<strong>循环控制变量</strong>（记录次数或控制结束）。</p>
<h4>while：先判断，后执行</h4>
<pre class="code" data-lang="cpp"><code>int i = 1, sum = 0;
while (i &lt;= 10) {     // 条件为真才进循环体
    sum += i;
    i++;              // 必须有让循环趋于结束的语句
}
cout &lt;&lt; sum &lt;&lt; endl;   // 55</code></pre>
<h4>do-while：先执行一次，再判断</h4>
<pre class="code" data-lang="cpp"><code>int k = 1, n, sum = 0, mean;
cin &gt;&gt; n;
do {
    sum = sum + k * k;
    k++;
} while (k &lt;= n);      // 注意末尾的分号</code></pre>
<table class="tbl">
  <thead><tr><th>比较项</th><th><code>while</code></th><th><code>do-while</code></th></tr></thead>
  <tbody>
    <tr><td>判断时机</td><td>先判断后执行</td><td>先执行后判断</td></tr>
    <tr><td>最少执行次数</td><td>0 次</td><td><strong>1 次</strong></td></tr>
    <tr><td>末尾分号</td><td>不需要</td><td><code>} while (...);</code> 必须有</td></tr>
    <tr><td>适用场景</td><td>次数可能为 0</td><td>至少要读一次数据（如读文件、输入校验）</td></tr>
  </tbody>
</table>
<div class="warn"><b>while 的三条注意事项</b>
<ol>
  <li>循环体多于一句必须用复合语句，否则只有第一句被重复执行；</li>
  <li>循环控制变量要在 while 之前赋初值、并在循环体内被修改；</li>
  <li>如果条件一开始就不满足，循环体一次也不执行。</li>
</ol></div>
<h4>两个经典“死循环”判断题</h4>
<pre class="code" data-lang="cpp"><code>int k = 10;
while (k = 10) k = k - 1;     // 赋值表达式的值恒为 10，永远为真 → 死循环

int x = -1;
do { x = x * x; } while (x);  // x: -1 → 1 → 1 → ... 恒非 0 → 死循环</code></pre>
<div class="note"><b>为什么第二个停不下来</b><code>-1 * -1 = 1</code>，之后再平方仍是 1，条件 <code>while(x)</code> 永远为真。想让它停，得让 x 变成 0，而 1 的平方永远不会是 0。</div>`
      },
      {
        id: '3-5',
        no: '3.5',
        title: 'for 语句及其变形',
        tags: ['必考', '循环结构'],
        html: `
<p><code>for</code> 把循环的三要素集中在一行，最适合<strong>循环次数已知</strong>的场合。</p>
<pre class="code" data-lang="cpp"><code>for (表达式1; 表达式2; 表达式3)
    循环体语句;

for (int i = 0; i &lt; 10; i++)
    cout &lt;&lt; i &lt;&lt; endl;
// 表达式1：循环变量初始化，只在进入循环前执行一次
// 表达式2：循环控制条件，每轮开始前判断
// 表达式3：循环变量的变化，每轮循环体执行后执行</code></pre>
<h4>执行顺序</h4>
<ol>
  <li>执行表达式 1（一次）；</li>
  <li>判断表达式 2，为假则结束；</li>
  <li>执行循环体；</li>
  <li>执行表达式 3，回到第 2 步。</li>
</ol>
<h4>三种变形</h4>
<pre class="code" data-lang="cpp"><code>// ① 表达式 1 和 3 用逗号表达式
for (int i = 0, j = 10; i &lt; j; i++, j--) { }

// ② 三个表达式都可省略，但分号不能省
for (; ; ) { }                  // 等价于 while (true)

// ③ 把自增写进条件里
int n = 0;
for (; ++n &lt;= 10; ) {           // 表达式 2 同时完成了表达式 3 的工作
    factorial *= n;
    cout &lt;&lt; n &lt;&lt; "!=" &lt;&lt; factorial &lt;&lt; endl;
}</code></pre>
<div class="warn"><b>分号不能丢</b><code>for (i = 0; i &lt; 10; )</code> 少了第二个分号就是语法错误；<code>for (int i = 0; i &lt; 10; i++);</code> 多一个分号则循环体变成空语句，什么也不做。</div>
<h4>双变量追踪：读程序写结果</h4>
<pre class="code" data-lang="cpp"><code>for (int i = 0, j = 10, k = 0; i &lt; j; i++, j--) {
    k += i * j;
    cout &lt;&lt; i &lt;&lt; j &lt;&lt; k &lt;&lt; endl;
}</code></pre>
<table class="tbl">
  <thead><tr><th>轮次</th><th>i</th><th>j</th><th>k</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>0</td><td>10</td><td>0</td></tr>
    <tr><td>2</td><td>1</td><td>9</td><td>9</td></tr>
    <tr><td>3</td><td>2</td><td>8</td><td>25</td></tr>
    <tr><td>4</td><td>3</td><td>7</td><td>46</td></tr>
    <tr><td>5</td><td>4</td><td>6</td><td>70</td></tr>
    <tr><td>—</td><td>5</td><td>5</td><td>条件 i&lt;j 不成立，跳出</td></tr>
  </tbody>
</table>
<div class="tip"><b>选哪个循环</b>次数确定用 <code>for</code>；次数事先不确定（读到文件尾、输入 -1 结束）用 <code>while</code> 或 <code>do-while</code>。</div>`
      },
      {
        id: '3-6',
        no: '3.6',
        title: 'break 与 continue',
        tags: ['必考', '流程控制'],
        html: `
<p>两者都是流程控制语句，但作用范围完全不同：</p>
<table class="tbl">
  <thead><tr><th>语句</th><th>作用</th><th>可用位置</th></tr></thead>
  <tbody>
    <tr><td><code>break</code></td><td><strong>结束整个</strong>循环 / 跳出 switch</td><td>循环体、switch 的 case 中</td></tr>
    <tr><td><code>continue</code></td><td>结束<strong>本次</strong>循环，进入下一次判断</td><td>循环体中（switch 中无意义）</td></tr>
  </tbody>
</table>
<h4>同一段代码，一个 break 一个 continue</h4>
<pre class="code" data-lang="cpp"><code>int i, sum = 0;
for (i = 1; i &lt;= 100; i++) {
    if (i % 3 == 0) break;    // 遇到第一个 3 的倍数就整体退出
    sum = sum + i;
}
cout &lt;&lt; sum &lt;&lt; endl;          // 1 + 2 = 3</code></pre>
<pre class="code" data-lang="cpp"><code>int i, sum = 0;
for (i = 1; i &lt;= 100; i++) {
    if (i % 3 == 0) continue;  // 跳过 3 的倍数，其余照加
    sum = sum + i;
}
cout &lt;&lt; sum &lt;&lt; endl;          // 5050 - 1683 = 3367</code></pre>
<div class="note"><b>算一遍</b>1 到 100 总和 5050；3 的倍数共 33 个，和是 3×(1+2+…+33)=3×561=1683；扣除后得 3367。</div>
<h4>break 在 switch 里的作用</h4>
<pre class="code" data-lang="cpp"><code>switch (op) {
    case '+': cout &lt;&lt; a + b; break;   // 没有 break 会继续执行下面的 case
    case '-': cout &lt;&lt; a - b; break;
    default:  cout &lt;&lt; "未知运算符";
}</code></pre>
<div class="warn"><b>考点</b>break 只能跳出<strong>一层</strong>循环。嵌套循环里想一次跳出两层，要么用标志变量，要么用 <code>goto</code>（不推荐），要么把内层循环封装成函数用 <code>return</code>。</div>`
      },
      {
        id: '3-7',
        no: '3.7',
        title: '结构嵌套、随机数与程序调试',
        tags: ['编程技能'],
        html: `
<h4>三种嵌套</h4>
<ul>
  <li><strong>选择嵌套</strong>：注意 else 与最近的 if 配对；</li>
  <li><strong>循环嵌套</strong>：外层跑一轮，内层跑一整圈；</li>
  <li><strong>混合嵌套</strong>：循环里套 if（最常见）。</li>
</ul>
<pre class="code" data-lang="cpp"><code>// 打印 8×8 国际象棋棋盘：行列下标和为奇数时画实心块
for (int j = 0; j &lt; 8; j++) {
    for (int i = 0; i &lt; 8; i++) {
        if ((i + j) % 2) cout &lt;&lt; "█";
        else             cout &lt;&lt; "  ";
    }
    cout &lt;&lt; endl;
}</code></pre>
<div class="warn"><b>嵌套循环两条禁忌</b>① 循环不能交叉（内层必须完整地在外层里面）；② 不要在内层随意修改外层循环控制变量，否则循环次数不可预测。</div>
<h4>随机数</h4>
<p><code>rand()</code> 产生 0 到 <code>RAND_MAX</code> 之间的整数，但它是<strong>伪随机数</strong>：不设种子时每次运行序列都一样。</p>
<pre class="code" data-lang="cpp"><code>#include &lt;cstdlib&gt;
#include &lt;ctime&gt;

srand((unsigned)time(NULL));        // 用当前时间做种子，只调一次
for (int i = 0; i &lt; 10; i++)
    cout &lt;&lt; rand() % 50 + 1 &lt;&lt; " ";  // 1~50 之间

// 通用公式：rand() % (max - min + 1) + min</code></pre>
<div class="note"><b>不设种子会怎样</b><code>srand(1)</code> 或干脆不调用 <code>srand</code>，每次运行得到的随机序列完全相同，调试时反而方便复现。</div>
<h4>调试：三种除错手段</h4>
<ol>
  <li>阅读代码分析流程，即<strong>静态代码复查</strong>；</li>
  <li>在可疑位置加输出语句，俗称“cout 大法”，如 <code>cout &lt;&lt; __FILE__ &lt;&lt; ":" &lt;&lt; __LINE__ &lt;&lt; " ";</code>；</li>
  <li>用调试器：设<strong>断点</strong>、<strong>单步执行</strong>、查看变量当前值、查看调用栈。</li>
</ol>
<table class="tbl">
  <thead><tr><th>调试动作</th><th>含义</th></tr></thead>
  <tbody>
    <tr><td>Step Into（逐语句）</td><td>遇到函数调用时进入函数内部</td></tr>
    <tr><td>Step Over（逐过程）</td><td>把整个函数调用当成一步，不进去</td></tr>
    <tr><td>查看栈信息</td><td>看当前调用链，定位是谁调用了这个函数</td></tr>
  </tbody>
</table>
<p>程序错误分两类：<strong>语法错误</strong>编译器会直接报；<strong>逻辑错误</strong>能编译能运行，只是结果不对，只能靠上面三种手段定位。</p>`
      }
    ]
  },
  {
    id: 'ch4',
    no: '04',
    title: '数组与自定义数据类型',
    summary: '一维/字符/多维数组的内存布局，加上枚举、结构、联合三种自定义类型。',
    topics: [
      {
        id: '4-1',
        no: '4.1',
        title: '一维数组：定义、初始化与越界',
        tags: ['必考', '数组'],
        html: `
<p>数组是一组<strong>同类型</strong>变量的有序集合，在内存中占用<strong>连续</strong>的存储单元。</p>
<pre class="code" data-lang="cpp"><code>类型标识符  数组名[常量表达式];

int score[5];        // 5 个 int，连续存放</code></pre>
<h4>四条性质</h4>
<ul>
  <li>定义时系统保留一定数量的连续内存单元；</li>
  <li>内置数组不能整体赋值；在 <code>int *p = a;</code> 这样的表达式中，数组 <code>a</code> 会转换成指向首元素的指针；</li>
  <li>元素用下标标识，<strong>下标从 0 开始</strong>，最大下标 = 元素个数 − 1；</li>
  <li>每个元素可当作同类型变量使用；整个数组占 <code>N * sizeof(元素类型)</code> 字节。</li>
</ul>
<pre class="code" data-lang="cpp"><code>int score[5];       // 合法下标 0~4，score[5] 就是越界
cout &lt;&lt; sizeof(score);        // 20 = 5 * 4
cout &lt;&lt; sizeof(score[0]);     // 4</code></pre>
<h4>初始化</h4>
<pre class="code" data-lang="cpp"><code>int a[5] = {80, 70, 90, 95, 60};   // 全部初始化
int b[5] = {1, 2};                 // 部分初始化：b[0]=1,b[1]=2，其余自动为 0
int c[5] = {};                     // 全 0
int d[]  = {80, 70, 90, 95, 60};   // 省略长度，编译器数出 5
int e[5] = {1, 2, 3, 4, 5, 6};     // 错：初始值不能比元素多
int f[5] = {};                     // 对
int g[5];                          // 普通局部 int 数组未初始化，不能直接读取元素</code></pre>
<div class="warn"><b>把数组清零的最简写法</b><code>int score[100] = {0};</code>。注意 <code>{0}</code> 不是“只把第一个元素设为 0”，而是“其余元素按规则补 0”，所以整数组都为 0。写 <code>int a[100] = {};</code> 也可以。</div>
<h4>访问与遍历</h4>
<pre class="code" data-lang="cpp"><code>int score[10];
for (int i = 0; i &lt; 10; i++) cin &gt;&gt; score[i];

int sum = 0;
for (int i = 0; i &lt; 10; i++) sum += score[i];</code></pre>
<div class="warn"><b>越界可能没有报错</b>长度为 10 的数组只有下标 0 到 9。读写 <code>score[10]</code> 是未定义行为，先检查循环上界。拓展用法中 <code>vector</code> 的下标运算同样不保证检查边界，<code>at()</code> 会检查。</div>`
      },
      {
        id: '4-2',
        no: '4.2',
        title: '字符数组与字符串',
        tags: ['必考', '字符串'],
        html: `
<p><code>char</code> 型数组称为字符数组，通常用来存字符串。它和其他数组最大的不同是：C/C++ 用<strong>空终止字符串</strong>表示文本，即以 <code>'\\0'</code>（ASCII 0）作为结束标志。</p>
<pre class="code" data-lang="cpp"><code>char a[10] = {"hello"};    // 用字符串初始化，可省略大括号
char b[10] = "hello";      // 同上
// 实际占用：h e l l o \\0 _ _ _ _   （系统自动补 '\\0'）

char c[10] = {'h', 'e', 'l', 'l', 'o', '\\0'};   // 逐个字符初始化，要自己写 '\\0'</code></pre>
<div class="warn"><b>数组要留出 '\\0' 的位置</b><code>char s[5] = "hello";</code> 放不下 5 个字符加结束符，标准 C++ 中编译不通过。至少写 <code>char s[6]</code>。</div>
<h4>赋值：不能直接 =</h4>
<pre class="code" data-lang="cpp"><code>char str1[10], str2[] = "hello";

str1 = "hello";        // 错！不能给内置数组整体赋值
str1 = str2;           // 错！同上

strcpy(str1, str2);    // 对，需要 &lt;cstring&gt;
strcpy(str1, "hello"); // 对

// 或者逐字符赋值
for (int i = 0; str2[i] != '\\0'; i++) str1[i] = str2[i];</code></pre>
<h4>输入输出</h4>
<pre class="code" data-lang="cpp"><code>char buffer[80];

cin &gt;&gt; buffer;                    // 遇空格/换行停止，不能读带空格的句子
cin.getline(buffer, 80, '\\n');    // 读一整行，最多 79 个字符 + '\\0'
cout &lt;&lt; buffer;                   // 输出到 '\\0' 为止

for (int k = 0; k &lt; 10; k++) cin &gt;&gt; buffer[k];   // 逐元素输入
buffer[10] = '\\0';                              // 别忘了补结束符</code></pre>
<div class="note"><b>只有字符数组能用数组名直接输出</b><code>cout &lt;&lt; buffer</code> 会输出整个字符串，因为 <code>cout</code> 对 <code>char*</code> 有特殊处理；整型数组传给 <code>cout</code> 时会转换为首元素指针；要输出元素的值，可以用循环逐个输出。</div>
<h4>常用字符串函数（&lt;cstring&gt;）</h4>
<table class="tbl">
  <thead><tr><th>功能</th><th>原型</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>求长度</td><td><code>size_t strlen(const char *s)</code></td><td>不计 <code>'\\0'</code></td></tr>
    <tr><td>复制</td><td><code>char *strcpy(char *s1, const char *s2)</code></td><td>s1 要有足够空间</td></tr>
    <tr><td>按长度复制</td><td><code>char *strncpy(char *s1, const char *s2, int n)</code></td><td>更安全</td></tr>
    <tr><td>比较</td><td><code>int strcmp(const char *s1, const char *s2)</code></td><td>&lt;0、=0、&gt;0 对应小于、相等、大于</td></tr>
    <tr><td>连接</td><td><code>char *strcat(char *s1, const char *s2)</code></td><td>接在 s1 末尾</td></tr>
  </tbody>
</table>
<p>调用这些函数时，<strong>目的字符串必须可写且有足够空间</strong>，否则运行期出错。</p>`
      },
      {
        id: '4-3',
        no: '4.3',
        title: '多维数组与内存映像',
        tags: ['必考', '地址计算'],
        html: `
<pre class="code" data-lang="cpp"><code>类型标识符  数组名[常量表达式1][常量表达式2];

bool  seat[10][6];          // 座位
unsigned char image[256][128];
float matrix[3][3];         // 系数矩阵
char  book[200][32][40];    // 页、行、列</code></pre>
<p>二维数组的下标从左到右称为<strong>行、列</strong>；三维数组称为<strong>页、行、列</strong>。每一维的大小都必须是<strong>常量表达式</strong>，这也是 C/C++ 数组“不够灵活”的地方。</p>
<h4>初始化</h4>
<pre class="code" data-lang="cpp"><code>int a[2][4] = {{4,3,2,1}, {1,2,3,4}};      // 嵌套括号，清晰
int b[2][4] = {4,3,2,1,1,2,3,4};           // 省略内层括号，等价（按行填）
int c[2][4] = {4, 3};                      // 只给前两个，其余全 0
int d[][3]  = {{1,2,3}, {4,5,6}};          // 只可省略第一维，编译器数出 2
int e[512][256] = {0};                     // 多维数组清零最简写法</code></pre>
<div class="warn"><b>只能省第一维</b>因为编译器需要知道“一行多长”才能算出总空间。写 <code>int d[2][]</code> 是错的。</div>
<h4>内存映像：按行优先</h4>
<p>多维数组在内存中是<strong>一维连续</strong>存放的，规则是“最右边的下标变化最快”。</p>
<pre class="code" data-lang="cpp"><code>int d2[2][3];
// 元素 d2[i][j] 的起始地址 = &amp;d2[0][0] + (i * 3 + j) * sizeof(int)

int d3[2][3][2];
// 元素 d3[k][i][j] 的地址 = &amp;d3[0][0][0] + (k * 3 * 2 + i * 2 + j) * sizeof(int)</code></pre>
<table class="tbl">
  <thead><tr><th>偏移计算</th><th>公式</th></tr></thead>
  <tbody>
    <tr><td>一维 <code>d1[i]</code></td><td><code>i</code></td></tr>
    <tr><td>二维 <code>d2[i][j]</code></td><td><code>i × 列数 + j</code></td></tr>
    <tr><td>三维 <code>d3[k][i][j]</code></td><td><code>k × 行数 × 列数 + i × 列数 + j</code></td></tr>
  </tbody>
</table>
<pre class="code" data-lang="cpp"><code>const int M = 8, N = 4;
char matrix[M][N];
for (int i = 0; i &lt; M; i++)
    for (int j = 0; j &lt; N; j++)
        cin &gt;&gt; matrix[i][j];      // 嵌套循环按行按列访问</code></pre>
<div class="tip"><b>为什么行优先很重要</b>按 <code>for i / for j</code> 的顺序访问，地址是连续递增的，CPU 缓存命中率高；反过来写 <code>for j / for i</code> 虽然结果一样，但跳着访问内存，大数组会明显变慢。</div>`
      },
      {
        id: '4-4',
        no: '4.4',
        title: '冒泡排序',
        tags: ['算法', '编程技能'],
        html: `
<p>思想：每一轮把当前范围内最大的元素“冒”到最右边。跑 <code>n-1</code> 轮之后整个数组有序。</p>
<pre class="code" data-lang="cpp"><code>const int arraySize = 10;
int a[arraySize] = {6, 2, 10, 4, 8, 12, 89, 68, 45, 37};
int i, hold;

for (int pass = 1; pass &lt; arraySize; pass++)          // 共 n-1 轮
    for (i = 0; i &lt;= arraySize - 1 - pass; i++)       // 每轮比较范围缩小
        if (a[i] &gt; a[i + 1]) {
            hold = a[i];
            a[i] = a[i + 1];
            a[i + 1] = hold;
        }</code></pre>
<h4>两个循环边界怎么来的</h4>
<ul>
  <li>外层 <code>pass</code> 从 1 到 <code>n-1</code>：n 个元素最多需要 n−1 轮；</li>
  <li>内层上界 <code>n-1-pass</code>：每轮结束后末尾的 <code>pass</code> 个元素已经就位，不用再比。</li>
</ul>
<table class="tbl">
  <thead><tr><th>指标</th><th>值</th></tr></thead>
  <tbody>
    <tr><td>比较次数（最坏）</td><td><code>n(n-1)/2</code>，即 O(n²)</td></tr>
    <tr><td>交换次数（最坏）</td><td><code>n(n-1)/2</code></td></tr>
    <tr><td>空间</td><td>O(1)，只需一个临时变量</td></tr>
    <tr><td>稳定性</td><td>稳定（相等元素不交换）</td></tr>
  </tbody>
</table>
<div class="warn"><b>交换三句不能反</b>必须借助临时变量：<code>hold=a[i]; a[i]=a[i+1]; a[i+1]=hold;</code>。直接写 <code>a[i]=a[i+1]; a[i+1]=a[i];</code> 会让两个元素变成同一个值。</div>
<p>同样的双循环结构可以直接套到结构数组上，只是比较和交换的对象变成整个结构变量：</p>
<pre class="code" data-lang="cpp"><code>Employee temp;
if (allone[j].salary &gt; allone[j+1].salary) {
    temp = allone[j];              // 结构变量整体赋值，合法
    allone[j] = allone[j+1];
    allone[j+1] = temp;
}</code></pre>`
      },
      {
        id: '4-5',
        no: '4.5',
        title: '枚举类型 enum',
        tags: ['自定义类型'],
        html: `
<p>枚举把一组相关的<strong>符号常量</strong>组织成一个类型，适合表示星期、月份、状态这类“取值有限且可数”的量。</p>
<pre class="code" data-lang="cpp"><code>enum weekday { sun, mon, tue, wed, thu, fri, sat };
weekday day = mon;   // day 是可改的变量
day = sat;           // sat 是固定的常量，不能写 sat = 6</code></pre>
<p>第一个枚举项未指定值时从 0 开始，以后每个未指定值的项都比前一项大 1。上面 <code>sun</code> 到 <code>sat</code> 依次为 0 到 6。若另写 <code>enum State { idle, error = 5, retry };</code>，则三项依次为 0、5、6。</p>
<h4>从周六起，再过十天是星期几？</h4>
<p>这里的普通枚举可以参与比较，也能先提升为整数再做算术。每 7 天重复一次，除以 7 的余数就是新的星期编号。</p>
<pre class="code" data-lang="cpp"><code>int n = (day + 10) % 7;                // (6 + 10) % 7 = 2
weekday next = static_cast&lt;weekday&gt;(n);
bool isTuesday = (next == tue);        // true</code></pre>
<p>算出的 2 是 <code>int</code>，不能直接写 <code>day = n;</code>。这里已知结果在 0 到 6 内，用 <code>static_cast&lt;weekday&gt;</code> 显式转回星期。若编号来自输入，先检查是否在约定的范围内。</p>
<div class="note"><b>占几个字节</b>枚举的底层类型是用来表示它的整数类型，两者大小相同。<code>enum Code : unsigned char { ok, busy };</code> 明确指定了底层类型，因此 <code>sizeof(Code)</code> 为 1。上面的 <code>weekday</code> 没指定底层类型，不能仅凭 7 个名称确定字节数。若题设指定底层类型为 4 字节的 int，才据此答 4。</div>`
      },
      {
        id: '4-6',
        no: '4.6',
        title: '结构类型 struct',
        tags: ['必考', '自定义类型'],
        html: `
<p>把现实中意义密切相关、但类型可能不同的一组数据组合成一个整体，就是<strong>结构类型</strong>。例如学生的学号、姓名、性别、年龄、成绩。</p>
<pre class="code" data-lang="cpp"><code>struct student {
    long  num;        // 学号
    char  name[20];   // 姓名
    char  sex;        // 性别
    int   age;        // 年龄
    float score;      // 成绩
    char  addr[30];   // 住址
};                    // 这个分号不能少！</code></pre>
<div class="warn"><b>最常见的语法错误</b>结构定义结尾漏写分号。编译器报的错往往出现在下一个函数上，很容易看错位置。</div>
<h4>定义变量、访问成员、初始化</h4>
<pre class="code" data-lang="cpp"><code>student s1{};               // 各成员先初始化为零
s1.num = 1;                 // 用 . 访问成员
cout &lt;&lt; s1.num &lt;&lt; endl;

student s2 = {20041118, "Li Li", 'F', 18, 90, "Beijing"};   // 定义时初始化
strcpy(s1.name, "Li Li");   // 字符数组成员不能用 = 赋值</code></pre>
<h4>结构变量可以整体赋值</h4>
<pre class="code" data-lang="cpp"><code>s1 = s2;              // 连同姓名数组一起逐成员复制
s1.name[0] = 'X';     // s2.name 仍然是 "Li Li"</code></pre>
<div class="note"><b>赋值的对象是谁？</b>单独写 <code>s1.name = s2.name;</code> 会出错，内置数组不能整体赋值。这里给整个 student 赋值，编译器生成的赋值操作会逐项复制数组成员。分别定义的两种普通结构体即使字段相同，也不会自动获得相互赋值的能力。</div>
<h4>内存大小与对齐</h4>
<p>对齐要求决定一个成员能从哪个位置开始。假设本题中 <code>long</code>、<code>int</code>、<code>float</code> 都占 4 字节并按 4 字节对齐，<code>char</code> 占 1 字节并按 1 字节对齐。成员按声明顺序放在最早满足对齐要求的位置，结构体整体按最严格的成员对齐。</p>
<p>从结构体起点数，第一字节的偏移是 0。写完每一项，先看下一个可用偏移能否被下一项的对齐值整除，不能就向后补到最近的倍数。</p>
<table class="tbl">
  <thead><tr><th>成员或填充</th><th>字节数</th><th>偏移范围</th></tr></thead>
  <tbody>
    <tr><td><code>long num</code></td><td>4</td><td>0–3</td></tr>
    <tr><td><code>char name[20]</code></td><td>20</td><td>4–23</td></tr>
    <tr><td><code>char sex</code></td><td>1</td><td>24</td></tr>
    <tr><td>为 age 填充</td><td>3</td><td>25–27</td></tr>
    <tr><td><code>int age</code></td><td>4</td><td>28–31</td></tr>
    <tr><td><code>float score</code></td><td>4</td><td>32–35</td></tr>
    <tr><td><code>char addr[30]</code></td><td>30</td><td>36–65</td></tr>
    <tr><td>末尾填充</td><td>2</td><td>66–67</td></tr>
  </tbody>
</table>
<p>写完 sex 后偏移是 25，age 要从 28 开始，中间补 3 字节。写完 addr 后偏移是 66，末尾再补 2 字节，数组中下一名学生的 num 就能从 68 开始。因此在这些假设下，<strong>sizeof(student) = 63 + 3 + 2 = 68</strong>。换平台时要重新核对类型大小与对齐要求。</p>`
      },
      {
        id: '4-7',
        no: '4.7',
        title: '联合类型 union',
        tags: ['自定义类型'],
        html: `
<p>有时需要让几个不同类型的变量<strong>共用同一组内存单元</strong>，这时用联合（union）。</p>
<pre class="code" data-lang="cpp"><code>union uarea {
    char  c_data;
    short s_data;
    long  l_data;
};</code></pre>
<h4>先找最大成员，再检查对齐</h4>
<p>成员都从偏移 0 开始，联合体至少要容纳最大的成员。假设这里 <code>char</code>、<code>short</code>、<code>long</code> 的大小分别是 1、2、4 字节，联合体按 4 字节对齐且仅作必要填充，则 <code>sizeof(uarea)</code> 为 4。若再加一个 <code>char text[5]</code>，最大成员变为 5 字节，在相同对齐规则下要补到 8 字节。</p>
<h4>能否初始化、整体赋值和传参？</h4>
<p>下面的成员都是简单整数类型。这种联合体可以按值传入函数、作为返回值，也能整体赋给同类型变量。当前正在保存值的成员叫<strong>活动成员</strong>，同一时刻至多有一个。</p>
<pre class="code" data-lang="cpp"><code>uarea update(uarea x) {
    x.l_data = 20;       // 副本改用 l_data
    return x;
}
// 在 main 中
uarea first{'A'};        // 初始化第一个成员 c_data
uarea second{'B'};
second = update(first);
cout &lt;&lt; first.c_data &lt;&lt; ' ' &lt;&lt; second.l_data;  // A 20</code></pre>
<div class="warn"><b>只读当前有效的成员</b>函数修改的是副本，first 仍保存字符 A。赋值后 second 的活动成员变为 l_data。此时读取 second.c_data 在这个例子中会导致未定义行为，不能推算会打印什么字符。</div>
<h4>无名联合：结构里的“二选一”</h4>
<p>联合常作为结构的内嵌成员，表示“这个字段在不同情况下含义不同”。最常见的是人员信息：学生存班级，教师存职称。</p>
<pre class="code" data-lang="cpp"><code>struct person {
    int  num;
    char name[10];
    char sex;
    char job;                     // 's' 学生 / 't' 教师
    union {                       // 无名联合，成员可直接访问
        int  classes;             // 学生：班级
        char position[10];        // 教师：职称
    };
};
person p{};
p.job = 's';
p.classes = 3;
if (p.job == 's') cout &lt;&lt; p.classes;</code></pre>
<div class="tip"><b>谁记录当前类型？</b>程序自己维护标记 job。它和联合体各有空间，可以同时保存。联合体内部的 classes 和 position 共用空间，切换身份时须同时更新标记和对应字段。</div>`
      },
      {
        id: '4-8',
        no: '4.8',
        title: '四种类型对比表',
        tags: ['总结', '必背'],
        html: `
<p>做题时先看要保存几个值，再看这些值是否需要同时存在。下表按本章示例比较，结构体与联合体只含普通可赋值的数据成员。</p>
<table class="tbl">
  <thead>
    <tr><th>对比项</th><th>数组</th><th>枚举</th><th>结构</th><th>联合</th></tr>
  </thead>
  <tbody>
    <tr><td>保存什么</td><td>同类型的多项值</td><td>一个枚举值</td><td>多个字段同时有效</td><td>多个字段中至多一个有效</td></tr>
    <tr><td>大小</td><td>项数 × 每项大小</td><td>与底层整数类型相同</td><td>成员大小之和加填充</td><td>至少能容纳最大成员，考虑对齐</td></tr>
    <tr><td>访问</td><td><code>a[i]</code></td><td><code>day</code></td><td><code>s.age</code></td><td><code>ux.l_data</code>（活动时）</td></tr>
    <tr><td>赋值</td><td>内置数组逐项写入</td><td>同类型可直接赋值</td><td>同类型整体赋值，逐成员复制</td><td>同类型整体赋值，活动成员随之更新</td></tr>
    <tr><td>地址</td><td>元素连续排列</td><td><code>&amp;day</code> 取变量地址</td><td><code>&amp;s</code> 取对象地址</td><td>各成员起始地址相同</td></tr>
  </tbody>
</table>
<div class="warn"><b>先核对题设</b>枚举看底层类型。结构体按声明顺序安排成员，检查中间和末尾的填充。联合体从同一位置放各成员，最大成员的大小只给出了下限。</div>
<h4>选择建议</h4>
<ul>
  <li>一批同类型数据 → <strong>数组</strong>；</li>
  <li>取值有限的几个符号常量 → <strong>枚举</strong>（比 <code>#define</code> 一组常量更安全）；</li>
  <li>描述一个“对象”的多个属性 → <strong>结构</strong>；</li>
  <li>同一块内存在不同时刻要存不同类型 → <strong>联合</strong>。</li>
</ul>`
      }
    ]
  }
]);
