/* 第 1—2 章考点（对应课件：1.C++程序设计基础 / 2.基本数据类型与表达式 1、2） */
window.CPP_CHAPTERS = (window.CPP_CHAPTERS || []).concat([
  {
    id: 'ch1',
    no: '01',
    title: '绪论：从图灵机到程序',
    summary: '计算机为什么能算、数在机器里怎么表示、一句 C++ 语句最终变成了什么。',
    topics: [
      {
        id: '1-1',
        no: '1.1',
        title: '图灵机：可计算性的数学模型',
        tags: ['基本概念', '计算模型'],
        html: `
<p>课件用三次数学危机（希帕索斯悖论、贝克莱悖论、罗素悖论）引出同一个问题：<strong>数学的严格性从哪来</strong>。到 1931 年哥德尔不完备性定理，人们意识到“所有真理都能被形式证明”这条路走不通，于是问题转向更实际的一面——<strong>什么是可计算的</strong>。</p>
<p>定义：设函数 <code>f</code> 的定义域为 <code>D</code>、值域为 <code>R</code>，如果存在一种算法，对 <code>D</code> 中任意给定的 <code>x</code> 都能算出 <code>f(x)</code>，则称 <code>f</code> 是<strong>可计算的</strong>。研究思路是先造一个计算模型，再证明“这个模型能完成的任务”就是可计算的任务。图灵 1936 年在《论可计算数在判定问题中的应用》中给出的模型，就是图灵机。</p>
<h4>结构：一条带子加一个控制器</h4>
<ul>
  <li><strong>存储带</strong>：双向无限延长，划分成小方格，每格存一个符号，用于记录输入、中间结果和输出。</li>
  <li><strong>控制器</strong>：含读写头，可读、写、改写当前格；可接受设定的程序语句；能存储并变换自身状态；能沿带左移或右移一格。</li>
</ul>
<h4>运行：准备 + 反复执行直到停机</h4>
<ol>
  <li>初始化带上的符号，设置控制器当前状态，读写头置于起始位置，准备好工作程序。</li>
  <li>读写头读出当前格的符号。</li>
  <li>根据<strong>当前状态 + 读到的符号</strong>查程序表，得到一条指令。</li>
  <li>执行指令：在当前格写入新符号 → 变更自身状态 → 读写头左移或右移一格。</li>
  <li>重复 2–4，直到进入停机状态。</li>
</ol>
<div class="note"><b>为什么它重要</b>简单、强大、可实现。它第一次把“计算”变成可精确定义的对象，并引入了存储区、程序、控制器这些概念的原型；今天所有通用计算机在理论上都等价于一台图灵机。</div>
<p>一个直观的结论：如果只用符号 <code>1</code> 表示数值、<code>b</code> 表示边界，那么 1000000 就要写一百万个 <code>1</code>，读写头得移动一百万次，显然不现实；换成十进制又要 11 个符号，程序表急剧膨胀。所以机器最终选了<strong>二进制</strong>：符号最少，且正好对应电子元件的两个稳定状态。</p>`
      },
      {
        id: '1-2',
        no: '1.2',
        title: '数制与进制转换',
        tags: ['进制', '必考计算'],
        html: `
<p>数据在内存中以二进制形式存储。三种常用进制的区别只在<strong>基数</strong>与<strong>计数符号</strong>：</p>
<table class="tbl">
  <thead><tr><th>进制</th><th>计数符号</th><th>基数</th><th>C++ 前缀</th></tr></thead>
  <tbody>
    <tr><td>十进制</td><td>0–9</td><td>10</td><td>无</td></tr>
    <tr><td>二进制</td><td>0、1</td><td>2</td><td><code>0b</code></td></tr>
    <tr><td>八进制</td><td>0–7</td><td>8</td><td><code>0</code></td></tr>
    <tr><td>十六进制</td><td>0–9、A–F</td><td>16</td><td><code>0x</code></td></tr>
  </tbody>
</table>
<h4>十进制 → 二进制：除 2 取余，自下而上</h4>
<p>以 123 为例，反复用商除以 2 并记录余数：</p>
<pre class="code" data-lang="text"><code>123/2 = 61  余 1
 61/2 = 30  余 1
 30/2 = 15  余 0
 15/2 =  7  余 1
  7/2 =  3  余 1
  3/2 =  1  余 1
  1/2 =  0  余 1   ← 商为 0 停止
自下而上读余数：(123)₁₀ = (1111011)₂</code></pre>
<div class="warn"><b>方向别弄反</b>余数是<strong>从低位到高位</strong>产生的，所以要从最后一个余数往上读。写成 1101111 就错了。</div>
<h4>二进制 ↔ 八 / 十六进制：分组最快</h4>
<ul>
  <li>二进制 → 十六进制：从小数点向左（整数部分）每 <strong>4 位</strong>一组，不足补 0，每组换一个十六进制数字。</li>
  <li>二进制 → 八进制：每 <strong>3 位</strong>一组。</li>
  <li>反方向：一位十六进制直接展开成 4 位二进制。</li>
</ul>
<pre class="code" data-lang="text"><code>1011 0111 = B7        （1011→B, 0111→7）
11 101 110 = 356      （011→3, 101→5, 110→6）
0xB7      = 1011 0111</code></pre>
<p>小数部分反过来：<strong>乘 2 取整</strong>，直到小数部分为 0 或达到精度要求，整数部分<strong>自上而下</strong>读。例如 0.625 → 0.625×2=1.25 取 1；0.25×2=0.5 取 0；0.5×2=1.0 取 1，得 0.101。</p>`
      },
      {
        id: '1-3',
        no: '1.3',
        title: '原码、反码与补码',
        tags: ['必考', '机器数'],
        html: `
<p>机器字长为 <code>n</code> 时，<strong>原码</strong>用 n 位二进制表示：最高位是符号位（正 0、负 1），剩下 n−1 位表示绝对值。</p>
<table class="tbl">
  <thead><tr><th>编码</th><th>求法</th><th>0 的表示</th><th>加减运算</th></tr></thead>
  <tbody>
    <tr><td>原码</td><td>符号位 + 绝对值</td><td>不唯一（+0、−0）</td><td>不便于直接加减</td></tr>
    <tr><td>反码</td><td>符号位不变，其余按位取反</td><td>不唯一</td><td>不便于直接加减</td></tr>
    <tr><td>补码</td><td>反码最低位加 1</td><td>唯一</td><td>加减法统一为加法</td></tr>
  </tbody>
</table>
<h4>为什么用补码</h4>
<p>补码把减法变成加法：<code>a - b</code> 直接算 <code>a + (−b) 的补码</code>，最高位的进位丢掉即可。这就是 ALU 只需要一个加法器的原因。顺带解决了 0 的表示唯一性问题。</p>
<pre class="code" data-lang="text"><code>以 8 位为例，求 -5 的三种编码：
  5 的原码：0000 0101
 -5 的原码：1000 0101
 -5 的反码：1111 1010      （符号位不动，其余取反）
 -5 的补码：1111 1011      （反码 + 1）

验证：5 + (-5) = 0000 0101 + 1111 1011 = 1 0000 0000
      丢掉最高位进位 → 0000 0000 = 0  ✓</code></pre>
<div class="note"><b>取值范围</b>n 位补码可表示 <code>-2^(n-1) ~ 2^(n-1)-1</code>。8 位是 −128~127；16 位是 −32768~32767。负数比正数多一个，因为补码里的 <code>1000...0</code> 被规定为最小负数，它没有对应的正数。</div>
<div class="warn"><b>−0 的特殊之处</b>原码中最高位为 1、其余全 0 时（即 −0），这一位既表示负号、又表示整数最高位的 1，位置被“一鱼两吃”，所以原码的 0 有两种写法；补码把 −0 的位置让给了 −2^(n-1)，0 才唯一。</div>
<p>补充：由补码求真值，可以“按位取反再加 1 得到绝对值，然后加负号”；也可以直接按权展开，最高位取负权 <code>-2^(n-1)</code>。</p>`
      },
      {
        id: '1-4',
        no: '1.4',
        title: '程序怎样跑起来：编译、链接与内存分区',
        tags: ['底层', '刨根问底'],
        html: `
<p>最早的编程语言是<strong>机器语言</strong>：0 和 1 的组合，CPU 直接识别执行，与具体 CPU 相关，是所有其他语言的目标语言。汇编语言用 <code>load</code>、<code>mult</code> 这类助记符代替 01 串，可读性差但效率最高。高级语言（C、C++）最接近自然语言、与硬件无关，必须经过翻译才能执行。</p>
<pre class="code" data-lang="text"><code>同一件事：d = a * b

机器语言   00000001 00000000 1000   ；数据装入寄存器 0
           00000001 00010000 1010   ；数据装入寄存器 1
           00000101 00000000 0001   ；寄存器 0 与 1 相乘
           00000010 00010000 1110   ；保存结果

汇编       load 0 a / load 1 b / mult 0 1 / save 0 d

C / C++    d = a * b;</code></pre>
<h4>从源码到可执行文件</h4>
<ol>
  <li><strong>预处理</strong>：展开 <code>#include</code>、替换 <code>#define</code>、处理条件编译。</li>
  <li><strong>编译</strong>：把预处理后的源程序翻译成汇编/目标代码（.obj、.o）。</li>
  <li><strong>链接</strong>：把多个目标文件和库函数拼成一个可执行文件。</li>
  <li><strong>运行</strong>：操作系统把可执行文件装入内存，CPU 从 <code>main</code> 开始取指执行。</li>
</ol>
<div class="note"><b>课件给出的四条结论</b>
<ol>
  <li>程序必须经过编译才转换成 CPU 能接受的指令；</li>
  <li>一句源程序可能被翻译成多条机器指令；</li>
  <li>指令在控制器协调下连续、依次执行；</li>
  <li>程序执行过程在内存中完成，不同区域分别存放代码和数据。</li>
</ol></div>
<h4>内存的四个区</h4>
<table class="tbl">
  <thead><tr><th>区域</th><th>存放内容</th><th>生存期</th></tr></thead>
  <tbody>
    <tr><td>代码区</td><td>程序的机器指令</td><td>整个运行期</td></tr>
    <tr><td>全局区（静态区）</td><td>全局变量、静态变量、字符串常量</td><td>整个运行期</td></tr>
    <tr><td>堆区</td><td><code>new</code> / <code>malloc</code> 申请的内存</td><td>手动释放</td></tr>
    <tr><td>栈区</td><td>函数的局部变量、形参、返回地址</td><td>随函数调用产生和消失</td></tr>
  </tbody>
</table>
<p>这四区是后面理解“全局变量未初始化为什么是 0、普通局部整数为什么要先初始化”“为什么要 delete”“函数调用靠什么返回”的基础。</p>`
      },
      {
        id: '1-5',
        no: '1.5',
        title: '程序设计范式：面向过程与面向对象',
        tags: ['方法论'],
        html: `
<p>C 是<strong>面向过程</strong>的语言，C++ 同时支持面向过程和<strong>面向对象</strong>。课件用“把大象装进冰箱”说明两者的差别：面向过程关注<strong>步骤</strong>（打开冰箱 → 装进去 → 关闭），面向对象关注<strong>谁来做</strong>（冰箱负责开/关，大象负责进去）。</p>
<h4>模块化：面向过程的基本功</h4>
<ul>
  <li>把大系统按子结构之间的疏密程度分解成较小的部分，每部分称为<strong>模块</strong>；</li>
  <li>分解原则：模块之间相对独立；</li>
  <li>对外只暴露抽象数据及其上的抽象操作，<strong>隐藏实现细节</strong>；</li>
  <li>模块一般以函数为单位。</li>
</ul>
<h4>面向对象的三个支柱</h4>
<table class="tbl">
  <thead><tr><th>特性</th><th>含义</th><th>在本课程的位置</th></tr></thead>
  <tbody>
    <tr><td>封装</td><td>数据与操作绑定成类，用 public/protected/private 控制访问</td><td>第 7 章</td></tr>
    <tr><td>继承</td><td>在已有类的基础上扩展，复用并改造</td><td>第 8 章</td></tr>
    <tr><td>多态</td><td>同一接口、不同实现（虚函数）</td><td>第 10 章</td></tr>
  </tbody>
</table>
<p>面向对象程序设计的步骤可以概括为：<strong>发现类 → 规划每个类的职责 → 界定类之间的关系 → 用对象协作完成功能</strong>。课件特别提醒：难点不在于写函数，而在于<strong>如何发现类</strong>。</p>
<div class="tip"><b>语言层级速记</b>机器语言（01，CPU 相关）→ 汇编语言（助记符，面向机器）→ 高级语言（面向过程：BASIC/PASCAL/C；面向对象：C++/Java）。C++ 的历史线索：1960 Algol 60（引入代码块与结构化编程）→ 1970 B 语言 / UNIX → 1972–73 C 语言 → 1979 “C with classes” → 1985 《The C++ Programming Language》→ 1998 ISO/IEC 14882 → 2011 C++11。</div>`
      }
    ]
  },
  {
    id: 'ch2',
    no: '02',
    title: '基本数据类型与表达式',
    summary: '标识符、类型、变量、运算符、类型转换、输入输出与字符串，一切“求值题”的地基。',
    topics: [
      {
        id: '2-1',
        no: '2.1',
        title: '词法记号与标识符命名',
        tags: ['语法基础'],
        html: `
<p>C++ 源程序由<strong>词法记号</strong>（token）构成：关键字、标识符、常量、运算符、分隔符。分隔符包括空白（空格、制表符、空行，仅用于提高可读性）、英文字母、数字字符和特殊字符。</p>
<h4>标识符的四条硬规则</h4>
<ul>
  <li>用来命名函数、变量、类、对象等，<strong>不能是关键字</strong>；</li>
  <li>第一个字符只能是<strong>字母或下划线</strong>；</li>
  <li>其后只能是字母、数字、下划线，<strong>不能含空格和 + - ; 等特殊字符</strong>；</li>
  <li>C++ 区分大小写，<code>sum</code>、<code>Sum</code>、<code>SUM</code> 是三个不同的名字；课件约定长度不超过 31 个字符。</li>
</ul>
<pre class="code" data-lang="cpp"><code>int 2sum;      // 错：数字不能开头
int my age;    // 错：不能含空格
int a+b;       // 错：不能含运算符
int _count;    // 对：下划线开头合法
int int;       // 错：int 是关键字
int 学生数;     // 取决于编译器，教学环境一般不建议</code></pre>
<h4>三种常见命名风格</h4>
<table class="tbl">
  <thead><tr><th>风格</th><th>写法</th><th>常见场景</th></tr></thead>
  <tbody>
    <tr><td>UNIX 下划线法</td><td><code>my_car</code></td><td>C/C++ 标准库、Linux 代码</td></tr>
    <tr><td>驼峰法</td><td><code>myCar</code></td><td>Java、C# 习惯</td></tr>
    <tr><td>匈牙利法</td><td><code>iMyCar</code>（前缀标类型）</td><td>Windows API 传统</td></tr>
  </tbody>
</table>
<p>核心要求是<strong>见名识意</strong>：<code>averageScore</code> 比 <code>a</code> 好，即便多打几个字符。</p>
<h4>注释</h4>
<pre class="code" data-lang="cpp"><code>// 单行注释，到行末为止
/* 多行注释，
   不能嵌套 /* 这样写会出错 */</code></pre>
<div class="warn"><b>易错</b>注释不能嵌套；<code>/* ... */</code> 遇到第一个 <code>*/</code> 就结束，后面的内容会被当成代码。</div>`
      },
      {
        id: '2-2',
        no: '2.2',
        title: '基本数据类型与 sizeof',
        tags: ['必考', '内存'],
        html: `
<p>C++ 的基本数据类型按精度和用途分四组：逻辑型、字符型、整型、浮点型。</p>
<table class="tbl">
  <thead><tr><th>类型</th><th>典型字节</th><th>说明</th><th>典型范围</th></tr></thead>
  <tbody>
    <tr><td><code>bool</code></td><td>1</td><td>true / false，非 0 即真</td><td>0 / 1</td></tr>
    <tr><td><code>char</code></td><td>1</td><td>存 ASCII 码，本质是小整数</td><td>−128~127 或 0~255</td></tr>
    <tr><td><code>short</code></td><td>2</td><td>短整型</td><td>−32768~32767</td></tr>
    <tr><td><code>int</code></td><td>4</td><td>最常用的整型</td><td>约 ±21 亿</td></tr>
    <tr><td><code>long</code> / <code>long long</code></td><td>4 / 8</td><td>长整型</td><td>随平台变化</td></tr>
    <tr><td><code>float</code></td><td>4</td><td>单精度，约 6–7 位有效数字</td><td>±3.4e±38</td></tr>
    <tr><td><code>double</code></td><td>8</td><td>双精度，约 15–16 位有效数字</td><td>±1.7e±308</td></tr>
    <tr><td><code>long double</code></td><td>8/16</td><td>扩展精度</td><td>平台相关</td></tr>
  </tbody>
</table>
<div class="warn"><b>字节数不是标准死的</b>C++ 只规定 <code>sizeof(char)==1</code> 以及相对大小关系，具体字节数由编译器和平台决定。考试若无特别说明，按上表（32/64 位 PC + 常见编译器）作答。</div>
<h4>sizeof：算的是“占多少字节”</h4>
<p><code>sizeof</code> 是<strong>运算符</strong>而非函数，在编译期就能求出结果，所以 <code>sizeof(x)</code> 和 <code>sizeof x</code> 都合法。</p>
<pre class="code" data-lang="cpp"><code>int   a = 10;
float b = 1.0f;
char  c;
cout &lt;&lt; sizeof(a) &lt;&lt; " " &lt;&lt; sizeof(b) &lt;&lt; " " &lt;&lt; sizeof(c);   // 4 4 1
cout &lt;&lt; sizeof("Hello");        // 6：5 个字符 + 结尾 '\\0'
cout &lt;&lt; sizeof(int);            // 4：类型名也能算
cout &lt;&lt; sizeof(a + b);          // 8：a 先提升为 float？见 2.5 类型转换</code></pre>
<p>字符型存的是 <strong>ASCII 码</strong>：<code>'A'</code> 是 65，<code>'a'</code> 是 97，<code>'0'</code> 是 48。因此 <code>'a' - 'A' == 32</code>，大小写转换就是加减 32。</p>
<h4>转义字符</h4>
<table class="tbl">
  <thead><tr><th>写法</th><th>含义</th><th>ASCII</th></tr></thead>
  <tbody>
    <tr><td><code>\\n</code></td><td>换行</td><td>10</td></tr>
    <tr><td><code>\\t</code></td><td>制表符</td><td>9</td></tr>
    <tr><td><code>\\0</code></td><td>空字符，字符串结束标志</td><td>0</td></tr>
    <tr><td><code>\\\\</code></td><td>反斜杠本身</td><td>92</td></tr>
    <tr><td><code>\\'</code> / <code>\\"</code></td><td>单引号 / 双引号</td><td>39 / 34</td></tr>
  </tbody>
</table>`
      },
      {
        id: '2-3',
        no: '2.3',
        title: '常量、变量与初始化',
        tags: ['基础'],
        html: `
<p><strong>常量</strong>是程序运行期间值不能改变的量，分字面常量和符号常量；<strong>变量</strong>是内存中一块有名字的存储单元，值可以改变。</p>
<h4>字面常量的几种写法</h4>
<pre class="code" data-lang="cpp"><code>42          // 十进制整数
052         // 八进制（前导 0），等于 42
0x2A        // 十六进制，等于 42
42L         // long
42U         // unsigned
3.14        // double（默认）
3.14f       // float
'A'         // 字符常量
"Hello"     // 字符串常量，末尾隐含 '\\0'
true        // 布尔常量</code></pre>
<div class="warn"><b>陷阱</b><code>052</code> 不是五十二，是八进制的 42；<code>0x2A</code> 也是 42。数字前多写一个 0 是最常见的“输出不对”的原因之一。</div>
<h4>符号常量：const 优于 #define</h4>
<pre class="code" data-lang="cpp"><code>const double PI = 3.14159;   // 有类型检查，推荐
#define PI 3.14159            // 预处理替换，无类型检查，见 5.12</code></pre>
<p><code>const</code> 常量必须在定义时初始化，之后不能再赋值：</p>
<pre class="code" data-lang="cpp"><code>const int N;        // 错：常量必须初始化
const int M = 10;
M = 20;             // 错：不能给常量赋值</code></pre>
<h4>定义、初始化与赋值</h4>
<ul>
  <li><strong>定义</strong>：让系统分配存储空间，如 <code>int a;</code>。</li>
  <li><strong>初始化</strong>：定义的同时给初值，如 <code>int a = 5;</code>、<code>int a(5);</code>、<code>int a{5};</code>。</li>
  <li><strong>赋值</strong>：定义之后再用 <code>=</code> 改值，如 <code>a = 5;</code>。</li>
</ul>
<div class="note"><b>未初始化的后果</b>普通局部 int 未初始化时值不确定，在 C++17 中直接读取它是<strong>未定义行为</strong>，全局变量和 static 变量不初始化则自动为 <strong>0</strong>。这条规则在第 5 章讲存储类型时会再出现一次。</div>
<pre class="code" data-lang="cpp"><code>int a, b, c;            // 都未初始化
a = b = c = 0;          // 连续赋值，从右往左
int x = 1, y = 2;       // 一行定义多个变量</code></pre>`
      },
      {
        id: '2-4',
        no: '2.4',
        title: '运算符与表达式',
        tags: ['必考', '求值'],
        html: `
<p><strong>表达式</strong>是操作数与运算符组成的序列，表达式的值就是运算结果。<strong>语句</strong>是程序的最小独立单位，由表达式加分号构成；单独一个分号是<strong>空语句</strong>；用 <code>{ }</code> 括起来的语句序列是<strong>复合语句</strong>（语句块）。</p>
<table class="tbl">
  <thead><tr><th>类别</th><th>运算符</th><th>要点</th></tr></thead>
  <tbody>
    <tr><td>算术</td><td><code>+ - * / %</code></td><td>两个整数相除结果取整；<code>%</code> 只能用于整数</td></tr>
    <tr><td>关系</td><td><code>&lt; &gt; &lt;= &gt;= == !=</code></td><td>结果是 bool，真为 1、假为 0</td></tr>
    <tr><td>逻辑</td><td><code>! &amp;&amp; ||</code></td><td><code>&amp;&amp;</code> 和 <code>||</code> 有<strong>短路</strong>特性</td></tr>
    <tr><td>赋值</td><td><code>= += -= *= /= %=</code></td><td>右结合，<code>a=b=c=0</code> 合法</td></tr>
    <tr><td>自增自减</td><td><code>++ --</code></td><td>前缀先变后用，后缀先用后变</td></tr>
    <tr><td>条件</td><td><code>? :</code></td><td>三目，唯一的三元运算符</td></tr>
    <tr><td>逗号</td><td><code>,</code></td><td>从左到右求值，<strong>整个表达式的值是最右边一个</strong></td></tr>
    <tr><td>位运算</td><td><code>&amp; | ^ ~ &lt;&lt; &gt;&gt;</code></td><td>按二进制位操作</td></tr>
    <tr><td>其他</td><td><code>sizeof</code> <code>::</code> <code>.</code> <code>-&gt;</code></td><td>优先级最高的一档</td></tr>
  </tbody>
</table>
<h4>整数除法与取余</h4>
<pre class="code" data-lang="cpp"><code>cout &lt;&lt; 7 / 2;      // 3   两个 int，结果截断
cout &lt;&lt; 7 / 2.0;    // 3.5 有一个 double，结果是 double
cout &lt;&lt; 7 % 2;      // 1
cout &lt;&lt; -7 % 2;     // -1  余数符号与被除数相同
cout &lt;&lt; 7 % -2;      // 1
cout &lt;&lt; 7.0 % 2;    // 错：% 的操作数必须是整数</code></pre>
<h4>前置与后置：先变还是先用</h4>
<pre class="code" data-lang="cpp"><code>int i = 1, j;
j = ++i;    // i 先变 2，再把 2 给 j  → i=2, j=2
j = i++;    // 先把 1 给 j，i 再变 2   → i=2, j=1

int a = 6;
int b = (a = 6, a++, --a, a + 6);   // 逗号表达式，b 取最后一个 a+6
// a: 6 → 6 → 7 → 6，最后 a+6 = 12，所以 b = 12，a = 6</code></pre>
<div class="warn"><b>先检查同一变量的读写有没有定序</b><code>i++ + i++</code> 的两次修改没有定序，属于未定义行为。C++17 中 <code>f(i++, i++)</code> 的两个实参各自完成求值，但哪个先求值未指定。要固定先后顺序，可以把修改拆成独立语句。</div>
<h4>赋值 vs 相等</h4>
<pre class="code" data-lang="cpp"><code>int x = 10, y = 1;
if (x = y)  cout &lt;&lt; "相等";    // 把 y 赋给 x，x 变成 1，非 0 为真 → 输出“相等”
if (x == y) cout &lt;&lt; "相等";    // 真正的比较

cout &lt;&lt; (x = y);   // 1，赋值表达式的值是赋进去的那个值
cout &lt;&lt; (x == y);  // 1 或 0</code></pre>
<div class="note"><b>防御性写法</b>把常量写在左边：<code>if (0 == x)</code>。万一漏写一个等号，<code>0 = x</code> 会直接编译报错，而不是悄悄改变 x 的值。</div>
<h4>短路求值</h4>
<pre class="code" data-lang="cpp"><code>int a = 14, b = 15; char c = 'A';
int x = (a &amp;&amp; b) &amp;&amp; (c &lt; 'B');   // a、b 都非 0 为真；'A'(65) &lt; 'B'(66) 为真 → x = 1

int i = 0;
if (i != 0 &amp;&amp; 10 / i &gt; 1) { }     // 左边为假，右边不会执行，避免除 0</code></pre>
<h4>位运算的四个恒等式</h4>
<pre class="code" data-lang="cpp"><code>n = n &amp; ~n;   // 0    自己与自己取反相与
n = n &amp; 0;    // 0
n = n ^ n;    // 0    自己异或自己
n = n | n;    // n    自己或自己不变
cout &lt;&lt; ('9' - '3');   // 6，字符按 ASCII 相减</code></pre>
<h4>优先级速记</h4>
<p>大致顺序（高 → 低）：<code>::</code> → <code>() [] . -&gt; ++ --</code> → <code>!</code> <code>~</code> <code>+ -</code>（单目） → <code>* / %</code> → <code>+ -</code> → <code>&lt;&lt; &gt;&gt;</code> → 关系 → <code>== !=</code> → <code>&amp;</code> → <code>^</code> → <code>|</code> → <code>&amp;&amp;</code> → <code>||</code> → <code>?:</code> → 赋值 → <code>,</code>。</p>
<div class="warn"><b>两个高频坑</b>① <code>&amp;</code>、<code>|</code> 的优先级低于 <code>==</code>，写 <code>if (n &amp; 1 == 0)</code> 实际是 <code>n &amp; (1==0)</code>，务必加括号；② <code>while (a &lt; b &lt; c)</code> 先算 <code>a &lt; b</code> 得到 0/1 再与 c 比较，几乎永远为真，应写 <code>a &lt; b &amp;&amp; b &lt; c</code>。</div>`
      },
      {
        id: '2-5',
        no: '2.5',
        title: '类型转换与表达式求值类型',
        tags: ['必考', '选择题'],
        html: `
<p>不同类型混在一个表达式里时，编译器按“<strong>向精度更高、表示范围更大的类型看齐</strong>”的规则做隐式转换（类型提升）。</p>
<ol>
  <li><code>char</code>、<code>short</code>、<code>bool</code> 参与算术运算时先提升为 <code>int</code>；</li>
  <li><code>float</code> 运算时通常提升为 <code>double</code>；</li>
  <li>整型与浮点型混合 → 结果为浮点型；</li>
  <li>有符号与无符号混合 → 结果常为无符号（容易出负数变巨大的坑）。</li>
</ol>
<pre class="code" data-lang="cpp"><code>int    x = 2;
char   w = 'a';
float  y = 23.45f;
double z = 45.6712;

w * x + y - z
// w*x  → int（char 提升为 int）→ 97*2 = 194
// 194 + y → float
// float - double → double
// 整个表达式的类型是 double  → 选 D</code></pre>
<h4>除法陷阱：整数除法先发生</h4>
<pre class="code" data-lang="cpp"><code>double x, y;
x = 2;
y = x + 5 / 2 + 1 % 3;
// 5/2 = 2（先做整数除法），1%3 = 1
// y = 2 + 2 + 1 = 5.0

double z = 5 / 2;          // 2.0，不是 2.5
double w = 5 / 2.0;        // 2.5
double v = (double)5 / 2;  // 2.5</code></pre>
<h4>强制类型转换</h4>
<pre class="code" data-lang="cpp"><code>(double)a          // C 风格
double(a)          // 函数风格
static_cast&lt;double&gt;(a)   // C++ 风格，推荐

int i = 3.99;      // 3，直接截断小数，不四舍五入
int j = (int)-3.99; // -3</code></pre>
<div class="warn"><b>浮点数不能用 == 比较</b>0.01 在二进制里是无限循环小数，累加 10 次不会精确等于 0.1。判断应写成 <code>fabs(sum - 0.1) &lt; 1e-6</code>。</div>
<pre class="code" data-lang="cpp"><code>float sum = 0.0f;
for (int i = 0; i &lt;= 10; i++) sum += 0.01f;
if (sum == 0.1f) cout &lt;&lt; "相等";   // 这里写的是 =，而且结果也不会相等
else             cout &lt;&lt; "不相等";</code></pre>
<div class="tip"><b>答题套路</b>遇到“表达式结果类型”题，从最内层开始逐层标注类型，最后取最“宽”的那个；遇到“结果值”题，先判断有没有整数除法、有没有赋值号写错。</div>`
      },
      {
        id: '2-6',
        no: '2.6',
        title: '输入输出：cin/cout 与 printf/scanf',
        tags: ['编程技能'],
        html: `
<p>C++ 用流对象 <code>cin</code> / <code>cout</code>，需要 <code>#include &lt;iostream&gt;</code> 和 <code>using namespace std;</code>；C 风格用 <code>scanf</code> / <code>printf</code>，需要 <code>#include &lt;stdio.h&gt;</code>（或 <code>&lt;cstdio&gt;</code>）。</p>
<pre class="code" data-lang="cpp"><code>#include &lt;iostream&gt;
using namespace std;
int main() {
    int a = 0, b = 0;
    cout &lt;&lt; "请输入两个数：";
    cin &gt;&gt; a &gt;&gt; b;
    cout &lt;&lt; "result is: " &lt;&lt; 3 * a + b &lt;&lt; endl;
    return 0;
}</code></pre>
<h4>格式符对照</h4>
<table class="tbl">
  <thead><tr><th>格式符</th><th>含义</th><th>示例</th></tr></thead>
  <tbody>
    <tr><td><code>%d</code></td><td>十进制整数</td><td><code>printf("%d", 42)</code></td></tr>
    <tr><td><code>%ld</code> / <code>%hd</code> / <code>%u</code></td><td>long / short / unsigned</td><td><code>%u</code> 输出无符号</td></tr>
    <tr><td><code>%o</code> / <code>%x</code> / <code>%X</code></td><td>八进制 / 十六进制小写 / 大写</td><td><code>%x</code> → b7</td></tr>
    <tr><td><code>%f</code> / <code>%e</code> / <code>%g</code></td><td>定点 / 科学计数 / 自动选择</td><td><code>%.2f</code> 保留 2 位</td></tr>
    <tr><td><code>%c</code> / <code>%s</code></td><td>字符 / 字符串</td><td><code>%s</code> 遇 <code>\\0</code> 停</td></tr>
    <tr><td><code>%p</code></td><td>指针（地址）</td><td>常用来打印地址</td></tr>
  </tbody>
</table>
<h4>scanf 必须取地址</h4>
<pre class="code" data-lang="cpp"><code>int age; float weight;
scanf("%d %f", &amp;age, &amp;weight);   // 少了 &amp; 会崩溃
char str[50];
scanf("%s", str);                  // str 转换成指向首字符的指针</code></pre>
<div class="note"><b>思考题：为什么数组名不用 &amp;</b>传给 <code>scanf</code> 时，字符数组 <code>str</code> 转换成指向首字符的指针。整型变量 <code>age</code> 则要用 <code>&amp;age</code> 取得地址，<code>scanf</code> 才知道往哪里写入。</div>
<h4>输入缓冲区的坑</h4>
<pre class="code" data-lang="cpp"><code>int num; char c;
scanf("%d", &amp;num);      // 用户输入 123abc 回车
c = getchar();           // 读到 'a'，因为 'a' 还留在缓冲区里
// 若输入 123 回车，getchar 读到的是回车符 '\\n'</code></pre>
<p><code>cin &gt;&gt;</code> 以空白（空格、制表符、换行）为分隔，读字符串时遇到空格就停；要读整行用 <code>cin.getline(buffer, n)</code> 或 <code>getline(cin, s)</code>。</p>
<div class="warn"><b>混用 cin 和 getline</b><code>cin &gt;&gt; n;</code> 之后缓冲区里还留着换行符，紧接着的 <code>getline</code> 会读到一个空行。解决办法是先 <code>cin.ignore()</code> 吃掉这个换行。</div>`
      },
      {
        id: '2-7',
        no: '2.7',
        title: '输出格式控制',
        tags: ['编程技能', 'iomanip'],
        html: `
<p>C++ 的格式控制靠<strong>流操纵符</strong>（manipulator），需要 <code>#include &lt;iomanip&gt;</code>。</p>
<table class="tbl">
  <thead><tr><th>操纵符</th><th>作用</th><th>是否持久</th></tr></thead>
  <tbody>
    <tr><td><code>setw(n)</code></td><td>设置下一次输出的宽度为 n</td><td><strong>只对下一个输出有效</strong></td></tr>
    <tr><td><code>setfill(c)</code></td><td>用字符 c 填充空位（默认空格）</td><td>持久</td></tr>
    <tr><td><code>setprecision(n)</code></td><td>设置有效数字位数</td><td>持久</td></tr>
    <tr><td><code>fixed</code></td><td>定点格式，配合 setprecision 表示小数位数</td><td>持久</td></tr>
    <tr><td><code>scientific</code></td><td>科学计数法</td><td>持久</td></tr>
    <tr><td><code>hex</code> / <code>dec</code> / <code>oct</code></td><td>十六 / 十 / 八进制输出</td><td>持久</td></tr>
    <tr><td><code>setiosflags(ios::left)</code></td><td>左对齐</td><td>持久</td></tr>
  </tbody>
</table>
<pre class="code" data-lang="cpp"><code>cout &lt;&lt; setw(8) &lt;&lt; 'a' &lt;&lt; setw(8) &lt;&lt; 'b' &lt;&lt; endl;
//         a        b        （各占 8 列，右对齐补空格）

cout &lt;&lt; setw(8) &lt;&lt; 'a' &lt;&lt; 'b' &lt;&lt; endl;
//         ab                 （setw 只作用于紧跟的那一个）

cout &lt;&lt; setiosflags(ios::left) &lt;&lt; setfill('*') &lt;&lt; setw(8) &lt;&lt; 'a';
// a*******</code></pre>
<h4>数字格式的综合例子</h4>
<pre class="code" data-lang="cpp"><code>int n = 141;
cout &lt;&lt; hex &lt;&lt; n &lt;&lt; " " &lt;&lt; dec &lt;&lt; n &lt;&lt; " " &lt;&lt; oct &lt;&lt; n &lt;&lt; endl;
// 8d 141 215

double x = 1234567.89, y = 12.34567;
cout &lt;&lt; setprecision(5) &lt;&lt; x &lt;&lt; " " &lt;&lt; y &lt;&lt; endl;   // 5 位有效数字
cout &lt;&lt; fixed &lt;&lt; setprecision(5) &lt;&lt; x &lt;&lt; " " &lt;&lt; y;    // 5 位小数
cout &lt;&lt; scientific &lt;&lt; setprecision(5) &lt;&lt; x &lt;&lt; endl;   // 科学计数，5 位小数
cout &lt;&lt; fixed &lt;&lt; setw(12) &lt;&lt; setfill('*') &lt;&lt; 12.1 &lt;&lt; endl;</code></pre>
<div class="warn"><b>两个最常错</b>① 以为 <code>setw</code> 会一直有效——它只影响紧接的一次输出；② <code>setprecision(5)</code> 在默认格式下是<strong>有效数字</strong>位数，加了 <code>fixed</code> 才是<strong>小数位数</strong>。</div>
<h4>printf 里的宽度与对齐</h4>
<pre class="code" data-lang="cpp"><code>printf("%7c%c%c\\n", 'o', 'o', 'o');   // 第 1 个字符占 7 列，其余紧跟
printf("%-7d|", 42);                  // 左对齐
printf("%07d", 42);                   // 0000042，补 0
printf("%.3f", 3.14159);              // 3.142</code></pre>`
      },
      {
        id: '2-8',
        no: '2.8',
        title: '用 string 类型处理字符串',
        tags: ['标准库'],
        html: `
<p>C++ 标准库的 <code>string</code> 比字符数组安全得多：自动管理长度、支持赋值与拼接、不必操心 <code>'\\0'</code>。需要 <code>#include &lt;string&gt;</code>。</p>
<pre class="code" data-lang="cpp"><code>string s1;                  // 空串
string s2 = "Hello";        // 拷贝初始化
string s3("world");         // 直接初始化
string s4 = s2;             // 用一个 string 初始化另一个
string s5(5, 'x');          // "xxxxx"

cout &lt;&lt; s1.length() &lt;&lt; endl;   // 0
cout &lt;&lt; s2.size() &lt;&lt; endl;     // 5，length 和 size 等价

string s6 = s2 + " " + s3 + '!';   // "Hello world!"
cout &lt;&lt; s6 &lt;&lt; endl;</code></pre>
<h4>拼接的硬规则</h4>
<div class="warn"><b>+ 的两边至少要有一个 string</b><code>"Hello" + "World"</code> 是两个字符数组字面量相加，编译器会当成地址相加，直接报错。<code>s5 = "Hello" + s3;</code> 合法，因为右边有 string。</div>
<pre class="code" data-lang="cpp"><code>string a = "Hello";
string b = a + "World";        // 对
string c = "Hello" + a;        // 对
string d = "Hello" + "World";  // 错</code></pre>
<h4>比较与遍历</h4>
<pre class="code" data-lang="cpp"><code>if (s5 == s4) cout &lt;&lt; "相等";     // 按字典序逐字符比较
if (s5 != s4) cout &lt;&lt; "不等";

for (char ch : s5) cout &lt;&lt; ch;     // 范围 for
for (int i = 0; i &lt; (int)s5.size(); i++) cout &lt;&lt; s5[i];</code></pre>
<p>读入一整行：<code>getline(cin, s)</code>。它会把空格也读进来，只在遇到换行时停止，这是 <code>cin &gt;&gt; s</code> 做不到的。</p>
<div class="tip"><b>和字符数组的分工</b>课件第 4 章仍以 <code>char[]</code> 讲字符串的存储与 <code>strcpy</code>，因为考试要考数组转指针、数组不能整体赋值和 <code>'\\0'</code>；实际写程序优先用 <code>string</code>。</div>`
      },
      {
        id: '2-9',
        no: '2.9',
        title: '磁盘文件读写',
        tags: ['编程技能', 'fstream'],
        html: `
<p><strong>磁盘文件</strong>是按特定目的收集在一起的相关数据的集合。程序从文件读数据叫输入文件，把结果写入文件叫输出文件；键盘和显示器在流的角度上也是“文件”。</p>
<table class="tbl">
  <thead><tr><th>类型</th><th>存储方式</th><th>能否用记事本看</th><th>读写时</th></tr></thead>
  <tbody>
    <tr><td>文本文件</td><td>以 ASCII 字符形式存储</td><td>能</td><td>需要编码转换</td></tr>
    <tr><td>二进制文件</td><td>直接按内存编码存储</td><td>不能</td><td>直接输入输出，无转换</td></tr>
  </tbody>
</table>
<h4>四步走</h4>
<ol>
  <li>定义文件流对象：<code>ifstream</code> 读、<code>ofstream</code> 写（头文件 <code>&lt;fstream&gt;</code>）。</li>
  <li>建立与磁盘文件的关联：构造时给文件名，或调用 <code>open()</code>。</li>
  <li>用 <code>&gt;&gt;</code> / <code>&lt;&lt;</code> 读写。</li>
  <li><code>close()</code> 关闭，同时解除关联。</li>
</ol>
<pre class="code" data-lang="cpp"><code>#include &lt;iostream&gt;
#include &lt;fstream&gt;
using namespace std;

int main() {
    // 写
    ofstream ofile("D:\\\\data.txt");     // 定义并关联
    int i = 10, j = 20;
    ofile &lt;&lt; i &lt;&lt; " " &lt;&lt; j &lt;&lt; endl;
    ofile.close();

    // 读
    ifstream ifile("D:\\\\data.txt");
    int value1, value2, sum;
    ifile &gt;&gt; value1 &gt;&gt; value2;
    sum = value1 + value2;
    cout &lt;&lt; "data: " &lt;&lt; value1 &lt;&lt; ", " &lt;&lt; value2 &lt;&lt; endl;
    cout &lt;&lt; "sum is: " &lt;&lt; sum &lt;&lt; endl;
    ifile.close();
    return 0;
}</code></pre>
<div class="warn"><b>路径里的反斜杠要写两个</b><code>"D:\\data.txt"</code> 中 <code>\\d</code> 是未定义转义，必须写 <code>"D:\\\\data.txt"</code>，或者直接用正斜杠 <code>"D:/data.txt"</code>。</div>
<h4>循环读到文件末尾</h4>
<pre class="code" data-lang="cpp"><code>int score;
while (ifile &gt;&gt; score) {      // 读到失败（EOF）自动结束
    cout &lt;&lt; score &lt;&lt; " ";
}

char ch;
while (ifile.get(ch)) {         // 逐字符读，连空格换行都读
    cout &lt;&lt; ch;
}</code></pre>
<div class="note"><b>为什么用 while (ifile &gt;&gt; x)</b><code>&gt;&gt;</code> 返回的是流对象本身，读取失败时它在布尔上下文中为 false。所以不要把 <code>while (!ifile.eof())</code> 和 <code>ifile &gt;&gt; x</code> 混着用，那会多读一次。</div>`
      }
    ]
  }
]);
