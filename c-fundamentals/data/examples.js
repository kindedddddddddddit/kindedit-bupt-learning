/* 例题库 */
window.CPP_EXAMPLES = (window.CPP_EXAMPLES || []).concat([
  {
    id: 'ex-1', no: '例 1', chapter: 'ch1',
    title: '把十进制 123 转成二进制，并写成八进制、十六进制',
    question: `<p>不查表，用竖式把 <code>(123)₁₀</code> 转成二进制，再转成八进制与十六进制。</p>`,
    answer: `
      <p><strong>除 2 取余，自下而上读。</strong></p>
      <pre class="code" data-lang="text"><code>123/2 = 61  余 1   ← 最低位
 61/2 = 30  余 1
 30/2 = 15  余 0
 15/2 =  7  余 1
  7/2 =  3  余 1
  3/2 =  1  余 1
  1/2 =  0  余 1   ← 最高位
(123)₁₀ = (1111011)₂</code></pre>
      <p><strong>转八进制</strong>：从右往左三位一组 <code>1 111 011</code> → 补成 <code>001 111 011</code> → <code>(173)₈</code>。</p>
      <p><strong>转十六进制</strong>：四位一组 <code>111 1011</code> → <code>0111 1011</code> → <code>(7B)₁₆</code>。</p>
      <p><strong>验算</strong>：<code>7×16 + 11 = 123</code> ✓，<code>1×64 + 7×8 + 3 = 123</code> ✓。</p>
      <div class="warn"><b>错因提醒</b>余数是从低位到高位产生的，直接按产生顺序写成 1101111 就完全错了。检查方法：最高位一定是最后一次除法（商为 0 前）的余数，那一定是 1。</div>`,
    explain: `考点是「除基取余、余数逆序」。十进制转二进制要除 2 取余自下而上读；转八进制按 3 位一组、转十六进制按 4 位一组，分组一律从右往左，最左边不足时高位补 0，而不是低位补。`,
  },
  {
    id: 'ex-2', no: '例 2', chapter: 'ch1',
    title: '求 −5 的 8 位原码、反码、补码，并验证减法',
    question: `<p>机器字长 8 位，写出 <code>-5</code> 的原码、反码、补码，并用补码验证 <code>5 + (-5) = 0</code>。</p>`,
    answer: `
      <pre class="code" data-lang="text"><code>+5 原码：0000 0101
-5 原码：1000 0101    符号位变 1
-5 反码：1111 1010    符号位不动，其余按位取反
-5 补码：1111 1011    反码最低位 + 1</code></pre>
      <p><strong>验证</strong>：</p>
      <pre class="code" data-lang="text"><code>  0000 0101
+ 1111 1011
———————————
1 0000 0000    最高位进位丢弃 → 0000 0000 = 0 ✓</code></pre>
      <p>所以补码把减法变成了加法，CPU 只需要一个加法器。</p>
      <div class="note"><b>范围</b>8 位补码是 −128 ~ 127。其中 <code>1000 0000</code> 表示 −128，它没有对应的正数——这正是原码里“−0”腾出来的那个位置。</div>`,
    explain: `考点是三种码的换算关系：原码＝符号位＋绝对值，反码＝符号位不动、其余取反，补码＝反码末位加 1。补码能把减法变成加法，所以 CPU 只需要加法器；8 位补码比原码多表示一个 −128。`,
  },
  {
    id: 'ex-3', no: '例 3', chapter: 'ch2',
    title: '表达式 w*x+y-z 的结果类型是什么',
    question: `<p>已知 <code>int x=2; char w='a'; float y=23.45f; double z=45.6712;</code>，表达式 <code>w*x+y-z</code> 的结果类型是（ ）。</p>
      <p>A. float　B. char　C. int　D. double</p>`,
    answer: `
      <p><strong>答案：D。逐层标注类型即可。</strong></p>
      <ol>
        <li><code>w * x</code>：char 参与算术运算先提升为 int，结果是 <code>int</code>（97×2=194）；</li>
        <li><code>194 + y</code>：int 与 float 混合，结果是 <code>float</code>；</li>
        <li><code>float − z</code>：float 与 double 混合，结果是 <code>double</code>。</li>
      </ol>
      <p>整个表达式取最“宽”的类型，所以是 <code>double</code>。若用 <code>sizeof</code> 验证，结果是 8。</p>
      <div class="tip"><b>通用做法</b>这类题不需要算具体值，只需要从最内层括号/最高优先级开始，一边合并一边记类型，最后取最宽的那个。有 unsigned 参与时要特别注意“有符号转无符号”的坑。</div>`,
    explain: `考点是隐式类型转换的「就宽」原则：char/short 先整型提升为 int，再按 int→unsigned→long→float→double 逐级向上取最宽的类型。判断结果类型时只看操作数，不必算出具体值。`,
  },
  {
    id: 'ex-4', no: '例 4', chapter: 'ch2',
    title: 'x=2, y=x+5/2+1%3 的值是多少',
    question: `<p>若定义了 <code>double x, y;</code>，则执行 <code>x = 2, y = x + 5/2 + 1%3;</code> 之后 y 的值是多少？</p>`,
    answer: `
      <p><strong>先算除法与取余，都是整数运算。</strong></p>
      <pre class="code" data-lang="text"><code>5 / 2 = 2     两个 int，结果截断，不是 2.5
1 % 3 = 1     1 除以 3 商 0 余 1

y = 2 + 2 + 1 = 5.0</code></pre>
      <p>注意整个右边都是整数运算，最后才把 <code>5</code> 赋给 double 的 y，所以 y 是 <code>5.0</code>。如果想让除法得到 2.5，必须写成 <code>5/2.0</code> 或 <code>(double)5/2</code>。</p>
      <div class="warn"><b>另一个坑</b>这里的逗号是<strong>逗号表达式</strong>，整个语句的值取最后一个，但因为用了分号结束，实际执行的是两条赋值：<code>x = 2</code> 和 <code>y = ...</code>。如果写成 <code>y = (x = 2, x + 5/2 + 1%3);</code>，才是“逗号表达式的值赋给 y”。</div>`,
    explain: `考点是整数除法的截断：两个 int 相除只保留商的整数部分，5/2 得 2 而不是 2.5。只要有一个操作数是浮点，才会做实数除法。`,
  },
  {
    id: 'ex-5', no: '例 5', chapter: 'ch2',
    title: '逗号表达式 b=(a=6, a++, --a, a+6) 求 a、b',
    question: `<p>执行下面两行后，a 和 b 分别是多少？</p>
      <pre class="code" data-lang="cpp"><code>int a, b;
b = (a = 6, a++, --a, a + 6);</code></pre>`,
    answer: `
      <p><strong>逗号表达式从左到右依次求值，整个表达式的值取最后一个子表达式。</strong></p>
      <table class="tbl">
        <thead><tr><th>子表达式</th><th>执行后 a</th><th>该子表达式的值</th></tr></thead>
        <tbody>
          <tr><td><code>a = 6</code></td><td>6</td><td>6</td></tr>
          <tr><td><code>a++</code></td><td>7</td><td>6（先用后加）</td></tr>
          <tr><td><code>--a</code></td><td>6</td><td>6（先减后用）</td></tr>
          <tr><td><code>a + 6</code></td><td>6</td><td>12</td></tr>
        </tbody>
      </table>
      <p>最后 <code>b = 12</code>，而 <code>a = 6</code>。</p>
      <div class="warn"><b>别被 ++ 和 -- 骗了</b>这里 <code>a++</code> 把 a 变成 7 之后，<code>--a</code> 又把它变回 6，所以最后 <code>a+6</code> 用的是 6，不是 7。这类题一定要逐步写状态表。</div>`,
    explain: `考点是逗号表达式的求值顺序与结果取值：自左向右逐个求值、整个表达式的值取最右边那一个，但每个子表达式的副作用都会生效，所以要一格一格地记状态。`,
  },
  {
    id: 'ex-6', no: '例 6', chapter: 'ch2',
    title: 'sizeof 与字符相减的输出',
    question: `<p>写出下面程序的输出：</p>
      <pre class="code" data-lang="cpp"><code>int a = 10; float b = 1.0f; char c;
int len_a = sizeof(a);
int len_d = sizeof("Hello");
printf("len_a=%d,len_d=%d\\n", len_a, len_d);
cout &lt;&lt; ('9' - '3') &lt;&lt; endl;</code></pre>`,
    answer: `
      <p>输出：</p>
      <pre class="code" data-lang="text"><code>len_a=4,len_d=6
6</code></pre>
      <p><strong>sizeof 的要点</strong>：<code>sizeof(a)</code> 是 int 的字节数 4；<code>sizeof("Hello")</code> 是字符数组的大小，包含结尾的 <code>'\\0'</code>，所以是 <strong>6 而不是 5</strong>。</p>
      <p><strong>字符相减</strong>：<code>'9'</code> 的 ASCII 是 57，<code>'3'</code> 是 51，相减得 6。字符的本质就是小整数，所以能参与算术运算。</p>
      <div class="note"><b>延伸</b><code>sizeof</code> 是运算符不是函数，括号可以省：<code>sizeof a</code> 合法。它在编译期求值，所以 <code>sizeof(a++)</code> 不会让 a 自增。</div>`,
    explain: `考点是 sizeof 的两层含义：对类型/变量取字节数，对字符串字面量取「数组大小」，因而含结尾的 '\0'。另外 sizeof 是编译期运算符，括号可省，sizeof(a++) 不会让 a 自增。`,
  },
  {
    id: 'ex-7', no: '例 7', chapter: 'ch2',
    title: 'setw 与 setfill 的输出效果',
    question: `<p>写出下面三条语句的输出（用 ␣ 表示空格）：</p>
      <pre class="code" data-lang="cpp"><code>cout &lt;&lt; setw(8) &lt;&lt; 'a' &lt;&lt; setw(8) &lt;&lt; 'b' &lt;&lt; endl;
cout &lt;&lt; setw(8) &lt;&lt; 'a' &lt;&lt; 'b' &lt;&lt; endl;
cout &lt;&lt; setfill('*') &lt;&lt; setw(8) &lt;&lt; 'a' &lt;&lt; setw(8) &lt;&lt; 'b' &lt;&lt; endl;</code></pre>`,
    answer: `
      <pre class="code" data-lang="text"><code>␣␣␣␣␣␣␣a␣␣␣␣␣␣␣b
␣␣␣␣␣␣␣ab
*******a*******b</code></pre>
      <p><strong>关键点</strong>：</p>
      <ul>
        <li><code>setw(n)</code> 设置的是“下一次输出”的宽度，默认右对齐，空位补空格；</li>
        <li>它只对紧跟其后的<strong>一个</strong>输出项有效，所以第二行里 b 没有占 8 列；</li>
        <li><code>setfill('*')</code> 是<strong>持久</strong>的，设置之后所有填充都用 <code>*</code>。</li>
      </ul>
      <div class="warn"><b>如果加了 left 对齐</b><code>cout &lt;&lt; setiosflags(ios::left) &lt;&lt; setfill('*') &lt;&lt; setw(8) &lt;&lt; 'a';</code> 输出是 <code>a*******</code>，星号跑到右边。</div>`,
    explain: `考点是格式控制符的作用范围：setw(n) 只对紧随其后的一个输出项有效且不持久，setfill 和 left/right 对齐则是持久的，设置后一直生效。`,
  },
  {
    id: 'ex-8', no: '例 8', chapter: 'ch2',
    title: 'string 的拼接哪一句是错的',
    question: `<p>下面四句哪些能通过编译？</p>
      <pre class="code" data-lang="cpp"><code>string s2 = "Hello", s3("world");
string a = s2 + s3 + '!';
string b = "Hello" + s3;
string c = "Hello" + "World";
string d = s2 + "World";</code></pre>`,
    answer: `
      <p><strong>只有 c 是错的。</strong></p>
      <ul>
        <li><code>a</code>：string + string + char，合法，结果是 <code>Helloworld!</code>；</li>
        <li><code>b</code>：左边是字符串字面量、右边是 string，两个操作数中<strong>至少有一个是 string</strong>，合法；</li>
        <li><code>c</code>：两个都是 <code>const char[]</code>，编译器会试图把两个地址相加，直接报错；</li>
        <li><code>d</code>：string + 字面量，合法。</li>
      </ul>
      <div class="note"><b>规则原话</b>当 string 对象和字符串字面值混合连接时，<code>+</code> 的左右操作数必须至少有一个是 string 类型。原因：<code>+</code> 的重载版本至少需要一个 string 参数才能被选中。</div>`,
    explain: `考点是 string 的 operator+ 重载要求：两个操作数中至少有一个是 string 类型，才能匹配到重载版本。两个字符串字面量相加相当于把两个地址相加，编译期就报错。`,
  },
  {
    id: 'ex-9', no: '例 9', chapter: 'ch3',
    title: '悬空 else：这段代码输出什么',
    question: `<p>写出输出结果：</p>
      <pre class="code" data-lang="cpp"><code>int x = -1;
if (x &gt; 0)
    if (x &lt; 50)
        cout &lt;&lt; "x is &lt;50" &lt;&lt; endl;
else
    cout &lt;&lt; "x is &lt;=0" &lt;&lt; endl;</code></pre>`,
    answer: `
      <p><strong>什么都不输出。</strong></p>
      <p>缩进骗人：C++ 规定 <code>else</code> 总是与<strong>离它最近、且尚未配对</strong>的 if 匹配。所以这里的 else 属于内层 <code>if (x &lt; 50)</code>，外层 if 没有 else。</p>
      <p>执行过程：<code>x &gt; 0</code> 为假（x = −1）→ 整个外层 if 的语句（就是那个内层 if-else）被跳过 → 程序结束，无输出。</p>
      <div class="tip"><b>改法</b>加花括号明确层次：<code>if (x &gt; 0) { if (x &lt; 50) ... } else { ... }</code>，此时会输出 <code>x is &lt;=0</code>。</div>`,
    explain: `考点是「悬空 else」：else 永远与离它最近、尚未配对的 if 结合，与缩进无关。所以外层 if 没有 else，条件为假时整条语句被跳过。写嵌套 if 一定加花括号。`,
  },
  {
    id: 'ex-10', no: '例 10', chapter: 'ch3',
    title: 'switch 少了 break 会怎样',
    question: `<p>输入 <code>95</code>，下面程序输出什么？如果把所有 break 删掉，又输出什么？</p>
      <pre class="code" data-lang="cpp"><code>int x; cin &gt;&gt; x;
switch (x / 10) {
    case 10:
    case 9:  cout &lt;&lt; "优秀" &lt;&lt; endl; break;
    case 8:  cout &lt;&lt; "良好" &lt;&lt; endl; break;
    case 7:
    case 6:  cout &lt;&lt; "合格" &lt;&lt; endl; break;
    default: cout &lt;&lt; "不及格" &lt;&lt; endl;
}</code></pre>`,
    answer: `
      <p><code>x / 10 = 9</code>，进入 <code>case 9</code>，输出 <strong>优秀</strong>，遇到 break 跳出。</p>
      <p><strong>删掉所有 break 后</strong>：从 case 9 一路往下贯穿，依次输出：</p>
      <pre class="code" data-lang="text"><code>优秀
良好
合格
不及格</code></pre>
      <p>因为 switch 只负责“跳到匹配的入口”，之后的执行是顺序向下的，只有 break（或 switch 结束）才停。</p>
      <div class="note"><b>利用贯穿</b><code>case 10:</code> 后面故意留空，让 100 分也落到 case 9 的代码上，这是合法的“多值共用”写法。判断是否出错，看的是有没有<strong>意外</strong>贯穿。</div>`,
    explain: `考点是 switch 的执行模型：switch 只负责跳到匹配入口，之后是顺序往下执行，只有 break、return 或 switch 结束才停。相邻 case 共用一个入口是合法的「多值共用」写法，意外贯穿才是 bug。`,
  },
  {
    id: 'ex-11', no: '例 11', chapter: 'ch3',
    title: 'while (a&lt;b&lt;c) 与 while (a&lt;b &amp;&amp; b&lt;c) 的区别',
    question: `<p>三段程序都以 <code>int a=1,b=2,c=2,t;</code> 开头，循环体是 <code>t=a; a=b; b=t; c--;</code>。判断各自的循环次数。</p>
      <pre class="code" data-lang="cpp"><code>while (a &lt; b &lt; c)     { ... }
while (a &lt; b &amp;&amp; b &lt; c) { ... }
while (a &lt; b &amp;&amp; b &lt;= c){ ... }</code></pre>`,
    answer: `
      <p><strong>第一个：2 次（纯属巧合）。</strong><code>a &lt; b</code> 先算，得到一个 0/1 的布尔值，再拿它和 c 比较：</p>
      <ul>
        <li>第 1 轮：<code>1&lt;2</code> → 1，<code>1&lt;2</code> → 真，进循环；交换后 a=2, b=1, c=1；</li>
        <li>第 2 轮：<code>2&lt;1</code> → 0，<code>0&lt;1</code> → 真，又进循环；交换后 a=1, b=2, c=0；</li>
        <li>第 3 轮：<code>1&lt;2</code> → 1，<code>1&lt;0</code> → 假，退出。</li>
      </ul>
      <p>看起来跑了 2 次，但逻辑上完全不对：<code>(a&lt;b)&lt;c</code> 的含义是“把布尔值当整数 0/1 和 c 比”，跟“a 小于 b 且 b 小于 c”毫无关系。换一组初值结果就全变了。</p>
      <p><strong>第二个：0 次。</strong>初值 <code>1&lt;2</code> 为真，但 <code>2&lt;2</code> 为假，条件是假，循环体一次也不执行。</p>
      <p><strong>第三个：2 次。</strong>1&lt;2 且 2&lt;=2 → 真，执行后 a=2,b=1,c=1；再判断 2&lt;1 为假，退出。</p>
      <div class="warn"><b>结论</b><code>a &lt; b &lt; c</code> 永远不要写。它先算出一个 0/1 再和 c 比，逻辑上毫无意义。想表达“链式比较”必须写 <code>a &lt; b &amp;&amp; b &lt; c</code>。</div>`,
    explain: `考点是关系运算符的左结合性：(a<b) 先算出一个 bool（0 或 1），再拿它和 c 比较，语义完全变了。这类错在初值合适时可能「碰巧」得到看似正确的结果，必须按类型推导。`,
  },
  {
    id: 'ex-12', no: '例 12', chapter: 'ch3',
    title: 'break 与 continue 的输出差异',
    question: `<p>两段程序只有一个词不同，输出分别是多少？</p>
      <pre class="code" data-lang="cpp"><code>// A
for (i = 1; i &lt;= 100; i++) { if (i % 3 == 0) break;    sum += i; }
// B
for (i = 1; i &lt;= 100; i++) { if (i % 3 == 0) continue; sum += i; }</code></pre>`,
    answer: `
      <p><strong>A 输出 3，B 输出 3367。</strong></p>
      <p>A：i = 1、2 累加得 3；i = 3 时 <code>3 % 3 == 0</code> 成立，break 直接结束整个循环，sum = 3。</p>
      <p>B：i 是 3 的倍数时跳过本次循环，其余全加。1 到 100 总和 5050；3 的倍数共 33 个，和是 <code>3×(1+2+…+33) = 3×561 = 1683</code>；<code>5050 − 1683 = 3367</code>。</p>
      <div class="note"><b>一句话区分</b>break 是“不干了”，continue 是“这轮不算，下一轮继续”。在嵌套循环里，break 只跳出<strong>一层</strong>。</div>`,
    explain: `考点是 break 与 continue 的分工：break 结束整个本层循环，continue 只结束本次迭代。两者在嵌套循环里都只作用于最内层。`,
  },
  {
    id: 'ex-13', no: '例 13', chapter: 'ch4',
    title: '数组初始化后各元素的值',
    question: `<p>写出下面各数组元素的值，并说明 <code>sizeof</code> 的结果：</p>
      <pre class="code" data-lang="cpp"><code>int a[5] = {80, 70};
int b[]  = {1, 2, 3};
int c[4] = {0};
double d[10] = {1.0, 2.0};</code></pre>`,
    answer: `
      <ul>
        <li><code>a</code>：<code>{80, 70, 0, 0, 0}</code>，后面没给初值的元素<strong>自动补 0</strong>；</li>
        <li><code>b</code>：长度由编译器数出为 3，<code>{1, 2, 3}</code>；</li>
        <li><code>c</code>：<code>{0, 0, 0, 0}</code>；</li>
        <li><code>d</code>：<code>{1.0, 2.0, 0, 0, ..., 0}</code>，共 10 个元素，占 <code>10×8 = 80</code> 字节。</li>
      </ul>
      <p><code>sizeof(a) = 20</code>，<code>sizeof(b) = 12</code>，<code>sizeof(c) = 16</code>。</p>
      <div class="warn"><b>区分类别</b>“部分初始化补 0”只适用于<strong>有初始化列表</strong>的情况。<code>int a[5];</code> 这种只定义不初始化的局部数组，元素是<strong>随机值</strong>，不是 0。</div>`,
    explain: `考点是「有初始化列表则其余补 0，无初始化列表则不确定」：只有写了 {} 的数组其余元素才补 0；int a[5]; 这样的局部数组元素是随机值。`,
  },
  {
    id: 'ex-14', no: '例 14', chapter: 'ch4',
    title: '二维数组元素的地址偏移',
    question: `<p>已知 <code>int d2[2][3];</code>，且 <code>&amp;d2[0][0]</code> 为 1000（int 占 4 字节）。求 <code>&amp;d2[1][2]</code> 的值，并写出通用公式。</p>`,
    answer: `
      <p>二维数组按<strong>行优先</strong>连续存放，元素 <code>d2[i][j]</code> 相对首地址偏移 <code>i × 列数 + j</code> 个元素。</p>
      <pre class="code" data-lang="text"><code>偏移元素数 = 1 × 3 + 2 = 5
偏移字节数 = 5 × 4 = 20
&amp;d2[1][2] = 1000 + 20 = 1020</code></pre>
      <p>通用公式：</p>
      <pre class="code" data-lang="cpp"><code>&amp;d2[i][j] == &amp;d2[0][0] + (i * 3 + j)
// 三维：&amp;d3[k][i][j] == &amp;d3[0][0][0] + (k*3*2 + i*2 + j)</code></pre>
      <div class="note"><b>规律</b>偏移量里，越靠右的下标权重越小、变化越快。三维时是 <code>页号×行数×列数 + 行号×列数 + 列号</code>，正好和“最右下标变化最快”对应。</div>`,
    explain: `考点是二维数组的行优先连续存储：元素下标 (i,j) 的偏移量是 i×列数＋j 个元素，字节偏移再乘 sizeof(元素类型)。下标越靠右变化越快。`,
  },
  {
    id: 'ex-15', no: '例 15', chapter: 'ch4',
    title: '结构体占多少字节',
    question: `<p><code>struct student { long num; char name[20]; char sex; int age; float score; char addr[30]; };</code>，求 <code>sizeof(student)</code>。</p>`,
    answer: `
      <p><strong>68 字节</strong>，不是 63。</p>
      <table class="tbl">
        <thead><tr><th>成员</th><th>原大小</th><th>对齐后</th></tr></thead>
        <tbody>
          <tr><td>long num</td><td>4</td><td>4</td></tr>
          <tr><td>char name[20]</td><td>20</td><td>20</td></tr>
          <tr><td>char sex</td><td>1</td><td>4</td></tr>
          <tr><td>int age</td><td>4</td><td>4</td></tr>
          <tr><td>float score</td><td>4</td><td>4</td></tr>
          <tr><td>char addr[30]</td><td>30</td><td>32</td></tr>
          <tr><td><strong>合计</strong></td><td>63</td><td><strong>68</strong></td></tr>
        </tbody>
      </table>
      <p>系统会把占空间不是 4 的倍数的成员调整到 4 的倍数：<code>sex</code> 补 3 字节变 4，<code>addr</code> 补 2 字节变 32。这样每个成员都落在 4 的倍数地址上，CPU 取数更快。</p>
      <div class="warn"><b>注意</b>对齐规则依赖编译器和平台（有的按 8 对齐）。考试若无说明，按课件这种“4 字节对齐”算。</div>`,
    explain: `考点是结构体的内存对齐：每个成员按自身对齐边界补齐，结构体总大小再补成最大对齐数的整数倍，所以 sizeof 往往大于各成员大小之和。`,
  },
  {
    id: 'ex-16', no: '例 16', chapter: 'ch5',
    title: '三种 swap 为什么只有两种有效',
    question: `<p>分别用值传递、指针、引用写 swap，调用后 x、y 是否交换？</p>
      <pre class="code" data-lang="cpp"><code>void Swap1(int a, int b)   { int t=a; a=b; b=t; }
void Swap2(int *p, int *q) { int t=*p; *p=*q; *q=t; }
void Swap3(int &amp;A, int &amp;B) { int t=A; A=B; B=t; }

int x=10, y=5;
Swap1(x, y);      // ?
Swap2(&amp;x, &amp;y);    // ?
Swap3(x, y);      // ?</code></pre>`,
    answer: `
      <p><strong>Swap1 无效，Swap2、Swap3 有效。</strong></p>
      <ul>
        <li><code>Swap1</code>：形参 a、b 是实参的副本，各占独立空间。交换的只是副本，函数一结束副本就销毁，x、y 不变（仍是 10、5）。</li>
        <li><code>Swap2</code>：形参是指针，指向 x、y 的位置。<code>*p</code>、<code>*q</code> 就是 x、y 本身，交换的是它们的值。</li>
        <li><code>Swap3</code>：形参是引用，A、B 就是 x、y 的别名，改 A 就是改 x。</li>
      </ul>
      <pre class="code" data-lang="text"><code>Swap1 后：x=10, y=5
Swap2 后：x=5,  y=10
Swap3 后：x=10, y=5   （此时已被 Swap2 换过，再换一次又回去）</code></pre>
      <div class="warn"><b>还有一种“假 swap”</b><code>void f(int *a, int *b) { int *t=a; a=b; b=t; }</code> 交换的是形参指针本身，实参一点没动。要交换的是 <code>*a</code> 和 <code>*b</code>。</div>`,
    explain: `考点是「值传递改副本，地址/引用才改实参」。最容易错的是只交换了指针变量本身（int *t=a; a=b; b=t;），那交换的仍是副本，实参毫无变化。`,
  },
  {
    id: 'ex-17', no: '例 17', chapter: 'ch5',
    title: '同名变量与作用域的输出',
    question: `<p>写出输出：</p>
      <pre class="code" data-lang="cpp"><code>void fun();
int main() {
    int num = 10;
    cout &lt;&lt; "the first : num=" &lt;&lt; num &lt;&lt; endl;
    fun();
    { int num = 30; cout &lt;&lt; "the third: num=" &lt;&lt; num &lt;&lt; endl; }
    cout &lt;&lt; "the forth: num=" &lt;&lt; num &lt;&lt; endl;
}
void fun() { int num = 20; cout &lt;&lt; "the second: num=" &lt;&lt; num &lt;&lt; endl; }</code></pre>`,
    answer: `
      <pre class="code" data-lang="text"><code>the first : num=10
the second: num=20
the third: num=30
the forth: num=10</code></pre>
      <p>三个 <code>num</code> 是三个不同的变量：main 的局部变量（10）、fun 的局部变量（20）、块作用域里新定义的（30）。内层的遮蔽外层，出了块就恢复。</p>
      <div class="note"><b>块作用域的边界</b><code>{ }</code> 结束，块内定义的变量就销毁，所以 “the forth” 打印的还是 main 里那个 10。这也是第 5 章“作用域 ≠ 生存期”的具体体现。</div>`,
    explain: `考点是作用域与遮蔽：内层同名变量遮蔽外层，块结束即销毁，名字重新指回外层变量。作用域是「名字可见的范围」，生存期是「对象存在的时段」，两者不是一回事。`,
  },
  {
    id: 'ex-18', no: '例 18', chapter: 'ch5',
    title: '静态局部变量被调用三次的值',
    question: `<p>调用 <code>function()</code> 三次，输出什么？</p>
      <pre class="code" data-lang="cpp"><code>void function() {
    static int staticVar = 10;
    cout &lt;&lt; staticVar &lt;&lt; endl;
    staticVar++;
}</code></pre>`,
    answer: `
      <pre class="code" data-lang="text"><code>10
11
12</code></pre>
      <p><code>static</code> 局部变量存放在<strong>全局区</strong>，只在第一次进入函数时初始化一次，之后一直保留上次的结果。所以每次调用打印的都是上次加 1 之后的值。</p>
      <div class="warn"><b>对比普通局部变量</b>去掉 <code>static</code> 后，每次调用都重新初始化为 10，三次都输出 10（而且如果连初始值都不写，会是随机值）。</div>
      <div class="tip"><b>典型用途</b>统计函数被调用的次数、累加跨调用的中间结果，比如“计算输入数据平方和的均值”那个例子里的 <code>static int sum, counter</code>。</div>`,
    explain: `考点是 static 局部变量的生存期：只初始化一次、存放在静态存储区，函数返回后值仍保留，下次进入函数接着用。普通局部变量则每次重新初始化。`,
  },
  {
    id: 'ex-19', no: '例 19', chapter: 'ch6',
    title: '二级指针的五个输出',
    question: `<p>已知 <code>int value = 5; int *ptr = &amp;value; int **ptrptr = &amp;ptr;</code>，分别说明下面五个表达式输出什么。</p>
      <pre class="code" data-lang="cpp"><code>cout &lt;&lt; *ptr;
cout &lt;&lt; ptr;
cout &lt;&lt; ptrptr;
cout &lt;&lt; *ptrptr;
cout &lt;&lt; **ptrptr;</code></pre>`,
    answer: `
      <table class="tbl">
        <thead><tr><th>表达式</th><th>输出</th><th>含义</th></tr></thead>
        <tbody>
          <tr><td><code>*ptr</code></td><td>5</td><td>value 的值</td></tr>
          <tr><td><code>ptr</code></td><td>一个地址</td><td>value 的地址</td></tr>
          <tr><td><code>ptrptr</code></td><td>另一个地址</td><td>ptr 自己的地址</td></tr>
          <tr><td><code>*ptrptr</code></td><td>与 ptr 相同</td><td>ptr 的值，也就是 value 的地址</td></tr>
          <tr><td><code>**ptrptr</code></td><td>5</td><td>连续解引用两次，回到 value</td></tr>
        </tbody>
      </table>
      <p>画图最清楚：<code>ptrptr → ptr → value(5)</code>。每加一个 <code>*</code> 就沿箭头走一步。</p>
      <div class="note"><b>为什么要二级指针</b>当函数需要修改“指针本身”的值时（例如给指针重新分配内存），必须传指针的地址，也就是 <code>int **</code>。</div>`,
    explain: `考点是「* 的个数等于沿指针链走的步数」：ptrptr→ptr→value，每多一个 * 就多解引用一层。要让函数修改「指针本身」的值，必须传二级指针。`,
  },
  {
    id: 'ex-20', no: '例 20', chapter: 'ch6',
    title: 'const 与指针：哪几句能编译',
    question: `<p>已知 <code>int gorp = 16, chips = 12;</code>，判断下列语句是否合法。</p>
      <pre class="code" data-lang="cpp"><code>const int *p1 = &amp;gorp;  *p1 = 20;  p1 = &amp;chips;
int * const p2 = &amp;gorp; *p2 = 20;  p2 = &amp;chips;
const int * const p3 = &amp;gorp; *p3 = 20; p3 = &amp;chips;</code></pre>`,
    answer: `
      <table class="tbl">
        <thead><tr><th>语句</th><th>是否合法</th><th>原因</th></tr></thead>
        <tbody>
          <tr><td><code>*p1 = 20</code></td><td>✗</td><td>指向的是 const int，值不能改</td></tr>
          <tr><td><code>p1 = &amp;chips</code></td><td>✓</td><td>指针本身不是 const，可以改指向</td></tr>
          <tr><td><code>*p2 = 20</code></td><td>✓</td><td>指向的不是 const，值可以改</td></tr>
          <tr><td><code>p2 = &amp;chips</code></td><td>✗</td><td>p2 是 const 指针，指向不能改</td></tr>
          <tr><td><code>*p3 = 20</code></td><td>✗</td><td>值和指向都锁死</td></tr>
          <tr><td><code>p3 = &amp;chips</code></td><td>✗</td><td>同上</td></tr>
        </tbody>
      </table>
      <p><strong>口诀</strong>：<code>const</code> 紧挨着类型 → 锁值；紧挨着指针名 → 锁指向。</p>
      <div class="warn"><b>常引用</b><code>int a = 2; const int &amp;ra = a;</code> 之后 <code>ra = 1;</code> 是错的（不能通过常引用改），但 <code>a = 1;</code> 是对的（原变量自己不受限制）。</div>`,
    explain: `考点是 const 在声明中的位置：const 在 * 左边锁「指向的值」，在 * 右边锁「指针自身的指向」，两边都有则两者都锁。判题时先找 * 的位置再看 const 在哪一侧。`,
  },
  {
    id: 'ex-21', no: '例 21', chapter: 'ch7',
    title: '构造函数与析构函数的调用顺序',
    question: `<p>写出下面程序的完整输出：</p>
      <pre class="code" data-lang="cpp"><code>class A {
public:
    A()  { cout &lt;&lt; "A ctor" &lt;&lt; endl; }
    ~A() { cout &lt;&lt; "A dtor" &lt;&lt; endl; }
};
class B : public A {
public:
    B()  { cout &lt;&lt; "B ctor" &lt;&lt; endl; }
    ~B() { cout &lt;&lt; "B dtor" &lt;&lt; endl; }
};
int main() { B b; return 0; }</code></pre>`,
    answer: `
      <pre class="code" data-lang="text"><code>A ctor
B ctor
B dtor
A dtor</code></pre>
      <p><strong>构造</strong>：先构造基类成分（A），再构造派生类自身（B）。<strong>析构</strong>：顺序完全相反，先销毁派生类（B），再销毁基类（A）。</p>
      <p>可以理解为盖楼与拆楼：地基（基类）先打，拆的时候最后拆。</p>
      <div class="note"><b>三层也一样</b>若 C 继承 B、B 继承 A，构造顺序是 A→B→C，析构顺序是 C→B→A。考试常把这个顺序和“对象数组成员”混在一起考，记住口诀：<strong>基类 → 成员对象 → 自身</strong>（构造），反过来就是析构。</div>`,
    explain: `考点是构造/析构的固定次序：构造为「基类 → 成员对象 → 自身」，析构严格相反，为「自身 → 成员对象 → 基类」。多层继承同理，一路套用。`,
  },
  {
    id: 'ex-22', no: '例 22', chapter: 'ch7',
    title: '复制构造函数被调用了几次',
    question: `<p>下面程序会打印几次 "Copy Constructor called"？</p>
      <pre class="code" data-lang="cpp"><code>class A {
public:
    A() { cout &lt;&lt; "ctor" &lt;&lt; endl; }
    A(const A &amp;a) { cout &lt;&lt; "Copy Constructor called" &lt;&lt; endl; }
};
void f(A x) { }
A g() { A t; return t; }

int main() {
    A a;          // ①
    A b = a;      // ②
    f(a);         // ③
    A c = g();    // ④
    return 0;
}</code></pre>`,
    answer: `
      <p>按标准语义，复制构造函数被调用 <strong>3 次</strong>（②③④ 各一次）。</p>
      <ul>
        <li>① <code>A a;</code> 调默认构造，打印 ctor；</li>
        <li>② <code>A b = a;</code> 用已有对象<strong>初始化</strong>新对象 → 复制构造；</li>
        <li>③ <code>f(a)</code> 形参是对象，按值传递 → 复制构造；</li>
        <li>④ <code>g()</code> 里 <code>A t;</code> 调默认构造，<code>return t;</code> 返回时复制构造一个临时对象 → 再一次。</li>
      </ul>
      <div class="warn"><b>实际编译器的优化</b>开启优化后，④ 的返回值和临时对象可能被<strong>复制省略</strong>（RVO），实际输出可能少于 3 次。做题时按标准语义算 3 次；如果题目明确说“不考虑优化”，那就是 3 次。</div>
      <div class="tip"><b>赋值不是复制构造</b><code>A d; d = a;</code> 中 d 已经存在，调用的是赋值运算符，不是复制构造函数。</div>`,
    explain: `考点是复制构造函数的触发条件：只有「用已存在的对象去初始化一个新对象」才调用它（含按值传参、按值返回）。已存在的对象之间是赋值运算，不是复制构造；返回值在开启优化后还可能被复制省略。`,
  },
  {
    id: 'ex-23', no: '例 23', chapter: 'ch8',
    title: '同名覆盖：d.f() 调用的是哪个版本',
    question: `<p>写出输出：</p>
      <pre class="code" data-lang="cpp"><code>class base {
public:
    void f() { cout &lt;&lt; "base" &lt;&lt; endl; }
};
class deriver : public base {
public:
    void f() { cout &lt;&lt; "deriver" &lt;&lt; endl; }
};
int main() {
    deriver d;
    d.f();
    d.base::f();
    base *p = &amp;d;
    p-&gt;f();
}</code></pre>`,
    answer: `
      <pre class="code" data-lang="text"><code>deriver
base
base</code></pre>
      <ul>
        <li><code>d.f()</code>：派生类里有一个同名同参数的函数，<strong>覆盖</strong>了基类版本，所以调派生类的；</li>
        <li><code>d.base::f()</code>：用类名限定，显式调用基类版本；</li>
        <li><code>p-&gt;f()</code>：p 虽然是基类指针指向派生类对象，但 <code>f()</code> 不是虚函数，走<strong>静态绑定</strong>，编译时按 p 的静态类型（base）决定，调基类版本。</li>
      </ul>
      <div class="note"><b>第三行是多态的分水岭</b>如果基类写成 <code>virtual void f()</code>，那么 <code>p-&gt;f()</code> 会调派生类版本——因为虚函数是<strong>动态绑定</strong>，运行时看对象的真实类型。这正是第 10 章的内容。</div>`,
    explain: `考点是静态绑定与动态绑定的分界：非虚函数在编译期按指针的静态类型决定调用哪个版本，只有 virtual 才在运行期按对象的真实类型分派。`,
  },
  {
    id: 'ex-24', no: '例 24', chapter: 'ch8',
    title: '继承方式决定访问权限',
    question: `<p>基类 <code>base</code> 有 public 成员 <code>a</code>、protected 成员 <code>b</code>、private 成员 <code>c</code>。分别用 public、protected、private 三种方式派生，派生类内部和派生类对象分别能访问哪些？</p>`,
    answer: `
      <table class="tbl">
        <thead><tr><th>继承方式</th><th>派生类内部可访问</th><th>派生类对象可访问</th></tr></thead>
        <tbody>
          <tr><td><code>public</code></td><td>a（public）、b（protected）</td><td>a</td></tr>
          <tr><td><code>protected</code></td><td>a（变 protected）、b（protected）</td><td>无</td></tr>
          <tr><td><code>private</code></td><td>a、b（都变 private）</td><td>无</td></tr>
        </tbody>
      </table>
      <p><code>c</code> 是基类私有成员，三种方式下派生类<strong>都访问不到</strong>——它被继承了（占空间），但不可见。</p>
      <pre class="code" data-lang="cpp"><code>class D : public base {
public:
    void test() {
        a = 1;      // 对
        b = 2;      // 对（protected 在派生类内可见）
        // c = 3;   // 错，私有成员
    }
};
D d;
d.a = 1;            // 对（public 继承保持 public）
// d.b = 2;         // 错，protected 类外不可访问</code></pre>
      <div class="warn"><b>默认值陷阱</b><code>class D : base</code> 是私有继承（class 默认 private），<code>struct D : base</code> 是公有继承。写继承一定显式写出 <code>public</code>。</div>`,
    explain: `考点是继承方式只收紧不放宽：public/protected/private 继承把基类的 public、protected 成员依次降为同级或更低，基类的 private 成员则永远只在基类内部可见。`,
  }
]);
