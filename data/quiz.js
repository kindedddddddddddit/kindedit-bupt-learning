/* 随堂测验题库 */
window.CPP_QUIZ = (window.CPP_QUIZ || []).concat([
  /* ---------------- 第 1 章 ---------------- */
  {
    id: 'q101', chapter: 'ch1',
    q: '关于图灵机，下列说法<strong>错误</strong>的是：',
    options: [
      '存储带双向无限延长，每格可存一个符号',
      '控制器能读、写当前格，并能左移或右移',
      '图灵机必须采用二进制才能进行计算',
      '停机前反复执行“读符号 → 查表 → 写符号/改状态/移格”'
    ],
    answer: 2,
    explain: '<p>图灵机本身并不限定字母表。课件讨论二进制，是因为符号太多会导致程序表急剧膨胀、符号太少又会让读写头移动次数暴涨，工程上选二进制最划算。</p>'
  },
  {
    id: 'q102', chapter: 'ch1',
    q: '十进制数 <code>123</code> 的二进制表示是：',
    options: ['1101111', '1111011', '1111101', '1011111'],
    answer: 1,
    explain: '<p>除 2 取余、<strong>自下而上</strong>读：123→61(1)→30(1)→15(0)→7(1)→3(1)→1(1)→0(1)，逆序得 1111011。</p>'
  },
  {
    id: 'q103', chapter: 'ch1',
    q: '机器字长 8 位，<code>-5</code> 的补码是：',
    options: ['1000 0101', '1111 1010', '1111 1011', '1000 0110'],
    answer: 2,
    explain: '<p>+5 是 0000 0101 → 原码 1000 0101 → 反码 1111 1010（符号位不动，其余取反）→ 补码 1111 1011（末位加 1）。</p>'
  },
  {
    id: 'q104', chapter: 'ch1',
    q: '与 8 位补码相比，原码的主要缺点是：',
    options: [
      '不能表示负数',
      '0 的表示不唯一，且加减运算不统一',
      '占用空间比补码多一倍',
      '不能进行符号位扩展'
    ],
    answer: 1,
    explain: '<p>原码的 +0（0000 0000）和 −0（1000 0000）是两种写法，而且做减法要先判断符号再决定加减，不能把加减统一成加法。补码两个问题都解决了。</p>'
  },
  {
    id: 'q105', chapter: 'ch1',
    q: '8 位补码能表示的整数范围是：',
    options: ['−127 ~ 127', '−128 ~ 127', '−128 ~ 128', '0 ~ 255'],
    answer: 1,
    explain: '<p>n 位补码范围是 <code>−2^(n−1) ~ 2^(n−1)−1</code>，8 位即 −128 ~ 127。负数比正数多一个，因为 1000 0000 被规定为 −128。</p>'
  },
  {
    id: 'q106', chapter: 'ch1',
    q: '关于“一句 C++ 源程序”编译后的结果，正确的是：',
    options: [
      '一定对应一条机器指令',
      '一定对应零条机器指令',
      '可能对应多条机器指令',
      '与机器指令没有对应关系'
    ],
    answer: 2,
    explain: '<p>课件明确给出结论：一句程序有可能被转换为多句指令，例如 <code>d = a * b;</code> 就需要装入、相乘、保存等多条指令。</p>'
  },
  {
    id: 'q107', chapter: 'ch1',
    q: '程序运行期间，函数的局部变量通常分配在：',
    options: ['代码区', '全局区', '堆区', '栈区'],
    answer: 3,
    explain: '<p>局部变量和形参在栈区，随函数调用产生、调用结束释放；全局变量和静态变量在全局区；new 出来的内存在堆区；机器指令在代码区。</p>'
  },
  {
    id: 'q108', chapter: 'ch1',
    q: '下列语言中，同时支持面向过程和面向对象两种范式的课程用语言是：',
    options: ['C', 'C++', 'Java', 'PASCAL'],
    answer: 1,
    explain: '<p>C 是纯面向过程的，Java 是面向对象的，PASCAL 也是面向过程。C++ 兼容 C，又加入了类、继承、多态，两种范式都支持。</p>'
  },

  /* ---------------- 第 2 章 ---------------- */
  {
    id: 'q201', chapter: 'ch2',
    q: '下列标识符中<strong>合法</strong>的是：',
    options: ['2sum', 'my age', 'a+b', '_count'],
    answer: 3,
    explain: '<p>标识符首字符只能是字母或下划线，其后只能含字母、数字、下划线，不能有空格和运算符。所以只有 <code>_count</code> 合法。</p>'
  },
  {
    id: 'q202', chapter: 'ch2',
    q: '<code>sizeof("Hello")</code> 的值是：',
    options: ['4', '5', '6', '不确定'],
    answer: 2,
    explain: '<p>字符串常量末尾隐含一个 <code>\\0</code>，所以是 5 个字符 + 1 = 6 字节。注意 <code>strlen("Hello")</code> 才是 5。</p>'
  },
  {
    id: 'q203', chapter: 'ch2',
    q: '表达式 <code>\'9\' - \'3\'</code> 的值是：',
    options: ['字符 "6"', '整数 6', '字符串 "93"', '编译错误'],
    answer: 1,
    explain: '<p>字符常量本质是 ASCII 码值，<code>\'9\'</code> 是 57、<code>\'3\'</code> 是 51，相减得整数 6。</p>'
  },
  {
    id: 'q204', chapter: 'ch2',
    q: '已知 <code>int x=2; char w=\'a\'; float y=23.45f; double z=45.6712;</code>，<code>w*x+y-z</code> 的结果类型是：',
    options: ['float', 'char', 'int', 'double'],
    answer: 3,
    explain: '<p>char 提升为 int → int 与 float 混合得 float → 再与 double 混合得 double。整个表达式取最宽的类型。</p>'
  },
  {
    id: 'q205', chapter: 'ch2',
    q: '已知 <code>double y;</code>，执行 <code>y = 5 / 2;</code> 后 y 的值是：',
    options: ['2.0', '2.5', '3.0', '2'],
    answer: 0,
    explain: '<p><code>5/2</code> 是两个 int 相除，先做整数除法得 2，再转换成 double 赋给 y，所以是 2.0。要得到 2.5 必须写 <code>5/2.0</code>。</p>'
  },
  {
    id: 'q206', chapter: 'ch2',
    q: '执行 <code>int a, b; b = (a = 6, a++, --a, a + 6);</code> 后：',
    options: ['a=6, b=12', 'a=7, b=13', 'a=6, b=6', 'a=7, b=12'],
    answer: 0,
    explain: '<p>逗号表达式从左到右：a=6 → a++ 使 a=7 → --a 使 a=6 → a+6=12。整个表达式的值取最后一个，b=12，而 a 保持 6。</p>'
  },
  {
    id: 'q207', chapter: 'ch2',
    q: '已知 <code>int x = 10, y = 1;</code>，执行 <code>if (x = y) cout &lt;&lt; "相等"; else cout &lt;&lt; "不等";</code> 的输出是：',
    options: ['相等', '不等', '编译错误', '不确定'],
    answer: 0,
    explain: '<p><code>x = y</code> 是赋值，x 被改成 1，赋值表达式的值为 1（非 0 为真），所以走 if 分支输出“相等”。这是把 <code>==</code> 写成 <code>=</code> 的典型后果。</p>'
  },
  {
    id: 'q208', chapter: 'ch2',
    q: '关于 <code>setw(n)</code>，正确的是：',
    options: [
      '设置之后所有输出都按 n 列宽度',
      '只对紧接着的一次输出有效',
      '只对整数输出有效',
      '必须与 setfill 一起使用'
    ],
    answer: 1,
    explain: '<p><code>setw</code> 是一次性的，只作用于下一个输出项；<code>setfill</code>、<code>setprecision</code>、<code>fixed</code> 才是持久的。</p>'
  },
  {
    id: 'q209', chapter: 'ch2',
    q: '下列语句中<strong>不能</strong>通过编译的是：',
    options: [
      '<code>string a = "Hello" + string("World");</code>',
      '<code>string b = string("Hello") + "World";</code>',
      '<code>string c = "Hello" + "World";</code>',
      '<code>string d = "Hello"; d += "World";</code>'
    ],
    answer: 2,
    explain: '<p>两个字符串字面量相加，<code>+</code> 找不到接受两个 <code>const char*</code> 的重载，编译器会试图把两个地址相加而报错。规则：<code>+</code> 的两边至少有一个是 string。</p>'
  },
  {
    id: 'q210', chapter: 'ch2',
    q: '已知 <code>int n = 15;</code>，<code>cout &lt;&lt; (n = n &amp; ~n);</code> 输出：',
    options: ['15', '0', '−1', '1'],
    answer: 1,
    explain: '<p><code>~n</code> 按位取反，<code>n &amp; ~n</code> 每一位都是 0（一个位不可能同时是 1 和 0），结果为 0。同理 <code>n^n</code> 也是 0，<code>n|n</code> 是 n，<code>n&amp;0</code> 是 0。</p>'
  },
  {
    id: 'q211', chapter: 'ch2',
    q: '<code>-7 % 2</code> 的结果是：',
    options: ['1', '−1', '3', '−3'],
    answer: 1,
    explain: '<p>C++ 中取余结果的符号与被除数相同：<code>-7 % 2 = -1</code>，而 <code>7 % -2 = 1</code>。</p>'
  },
  {
    id: 'q212', chapter: 'ch2',
    q: '用 <code>scanf("%s", str)</code> 读字符串时，<code>str</code> 前不需要加 <code>&amp;</code>，原因是：',
    options: [
      'scanf 对字符串有特殊处理，自动取地址',
      '传参时，字符数组转换成指向首字符的指针',
      '字符串是常量，不能取地址',
      '加了 &amp; 会改变字符串内容'
    ],
    answer: 1,
    explain: '<p>数组表达式 <code>str</code> 在这里转换成 <code>char*</code>，指向首字符。整型变量 <code>age</code> 要用 <code>&amp;age</code> 取得供 <code>scanf</code> 写入的地址。</p>'
  },

  /* ---------------- 第 3 章 ---------------- */
  {
    id: 'q301', chapter: 'ch3',
    q: 'C++ 中 <code>else</code> 与哪个 <code>if</code> 配对？',
    options: [
      '同一缩进层次的 if',
      '第一个 if',
      '离它最近、且尚未配对的 if',
      '最外层的 if'
    ],
    answer: 2,
    explain: '<p>语法规定：else 与离它最近且尚未配对的 if 匹配。缩进不参与语法判断，所以嵌套 if 一定要加花括号。</p>'
  },
  {
    id: 'q302', chapter: 'ch3',
    q: '<code>switch</code> 后面的表达式<strong>不能</strong>是下列哪种类型？',
    options: ['int', 'char', '枚举类型', 'double'],
    answer: 3,
    explain: '<p>switch 要求表达式是整型、字符型或枚举型，浮点型和字符串都不行，因为 case 标签必须是整型常量表达式。</p>'
  },
  {
    id: 'q303', chapter: 'ch3',
    q: '若 switch 的某个 case 分支末尾漏写 <code>break</code>，会发生：',
    options: [
      '编译错误',
      '只执行该分支，正常结束',
      '继续执行后面所有 case 的语句（贯穿）',
      '跳到 default 分支'
    ],
    answer: 2,
    explain: '<p>switch 只决定“从哪个入口进入”，进入后顺序向下执行，直到遇到 break 或 switch 结束。漏写 break 就会一路贯穿下去。</p>'
  },
  {
    id: 'q304', chapter: 'ch3',
    q: '关于 <code>do-while</code>，正确的是：',
    options: [
      '条件为假时循环体一次也不执行',
      '循环体至少执行一次',
      '末尾不需要分号',
      '不能与 break 一起使用'
    ],
    answer: 1,
    explain: '<p>do-while 先执行后判断，所以至少执行一次；<code>} while(...);</code> 末尾的分号不能省。</p>'
  },
  {
    id: 'q305', chapter: 'ch3',
    q: '<code>for (; ; )</code> 的含义是：',
    options: [
      '语法错误，三个表达式不能都省略',
      '循环体一次也不执行',
      '等价于 <code>while (true)</code>，无限循环',
      '只执行一次循环体'
    ],
    answer: 2,
    explain: '<p>三个表达式都可以省略，但两个分号不能省。条件为空视为恒真，所以是无限循环，需要靠 break 或 return 退出。</p>'
  },
  {
    id: 'q306', chapter: 'ch3',
    q: '已知 <code>int x = -1;</code>，<code>do { x = x * x; } while (x);</code> 的循环次数是：',
    options: ['0 次', '1 次', '2 次', '无限次'],
    answer: 3,
    explain: '<p>−1 平方得 1，1 平方仍是 1，条件 <code>while(x)</code> 永远为真（非 0），所以是死循环。</p>'
  },
  {
    id: 'q307', chapter: 'ch3',
    q: '<code>for (i=1; i&lt;=100; i++) { if (i%3==0) break; sum+=i; }</code> 执行后 sum 的值是：',
    options: ['3', '6', '3367', '5050'],
    answer: 0,
    explain: '<p>i=1、2 累加得 3；i=3 时 <code>3%3==0</code> 成立，break 结束整个循环，所以 sum=3。若把 break 换成 continue，结果才是 3367。</p>'
  },
  {
    id: 'q308', chapter: 'ch3',
    q: '想产生 1~50 之间的随机整数，正确写法是：',
    options: [
      '<code>rand() % 50</code>',
      '<code>rand() % 50 + 1</code>',
      '<code>rand() % 51</code>',
      '<code>rand() / 50 + 1</code>'
    ],
    answer: 1,
    explain: '<p>通用公式 <code>rand() % (max-min+1) + min</code>，即 <code>rand() % 50 + 1</code>，取模得 0~49，加 1 得 1~50。<code>rand()%50</code> 得到的是 0~49。</p>'
  },
  {
    id: 'q309', chapter: 'ch3',
    q: '<code>while (a &lt; b &lt; c)</code> 这种写法的问题是：',
    options: [
      '语法错误',
      '先算 a&lt;b 得到 0/1，再与 c 比较，逻辑与预期不符',
      '只能用于整型，字符型会报错',
      '会跳过循环体一次'
    ],
    answer: 1,
    explain: '<p><code>&lt;</code> 左结合，<code>a&lt;b</code> 先算出一个 0/1 的布尔值，再拿它和 c 比。要表达“链式比较”必须写 <code>a &lt; b &amp;&amp; b &lt; c</code>。</p>'
  },
  {
    id: 'q310', chapter: 'ch3',
    q: '关于 <code>srand((unsigned)time(NULL))</code> 的作用，正确的是：',
    options: [
      '产生一个随机数',
      '为 rand() 设置随机数种子，使每次运行的序列不同',
      '把 rand() 的返回值限制在 0~1',
      '必须每产生一个随机数就调用一次'
    ],
    answer: 1,
    explain: '<p>rand() 是伪随机数，不设种子时每次运行序列相同。srand 用当前时间做种子，让序列每次不同；整个程序只需调用一次。</p>'
  },

  /* ---------------- 第 4 章 ---------------- */
  {
    id: 'q401', chapter: 'ch4',
    q: '关于数组名，正确的是：',
    options: [
      '数组名是变量，可以被重新赋值',
      '内置数组不能整体赋值，也不能自增',
      '数组名等价于数组第一个元素的值',
      'sizeof(a) 直接返回数组 a 的元素个数'
    ],
    answer: 1,
    explain: '<p>当 <code>a</code> 是内置数组时，<code>a = ...</code> 和 <code>a++</code> 都非法。<code>sizeof(a)</code> 得到整个数组的字节数，要再除以 <code>sizeof(a[0])</code> 才得到元素个数。</p>'
  },
  {
    id: 'q402', chapter: 'ch4',
    q: '<code>int a[5] = {1, 2};</code> 之后，<code>a[4]</code> 的值是：',
    options: ['未定义的随机值', '0', '2', '编译错误'],
    answer: 1,
    explain: '<p>使用初始化列表时，没有给出初值的元素<strong>自动补 0</strong>。如果是 <code>int a[5];</code> 这种只定义未初始化的局部数组，元素才是随机值。</p>'
  },
  {
    id: 'q403', chapter: 'ch4',
    q: '<code>char s[5] = "hello";</code> 的问题在于：',
    options: [
      '字符串不能用双引号初始化字符数组',
      '没有空间存放结尾的 <code>\\0</code>',
      '必须写成 <code>char s[5] = {\'h\',\'e\',\'l\',\'l\',\'o\'}</code>',
      '字符串太长，编译一定通过但运行出错'
    ],
    answer: 1,
    explain: '<p>“hello” 占 5 个字符加 1 个结束符，共 6 字节。s 只有 5 个位置，放不下 <code>\\0</code>，应写成 <code>char s[6]</code>。</p>'
  },
  {
    id: 'q404', chapter: 'ch4',
    q: '已知 <code>int d2[2][3];</code> 且 <code>&amp;d2[0][0]</code> 为 1000（int 占 4 字节），则 <code>&amp;d2[1][2]</code> 是：',
    options: ['1008', '1012', '1020', '1024'],
    answer: 2,
    explain: '<p>行优先存储，偏移元素数为 <code>i×列数+j = 1×3+2 = 5</code>，字节偏移 <code>5×4 = 20</code>，所以是 1020。</p>'
  },
  {
    id: 'q405', chapter: 'ch4',
    q: '本题中 <code>sizeof(int) == 4</code>。已知 <code>enum weekday : int {sun, mon, tue, wed, thu, fri, sat};</code>，定义 <code>weekday day = mon;</code> 后，<code>sizeof(day)</code> 为多少字节？',
    options: ['1', '2', '4', '7'],
    answer: 2,
    explain: '<p><code>: int</code> 指定底层类型为 int，因此本题中 <code>sizeof(day) == sizeof(int) == 4</code>。变量只保存一个枚举值。若未指定底层类型，也未给定平台规则，单凭枚举项数无法确定字节数。</p>'
  },
  {
    id: 'q406', chapter: 'ch4',
    q: '已知 <code>enum weekday {sun, mon, tue, wed, thu, fri, sat}; weekday day = sun;</code>。各选项独立判断，哪条语句<strong>不能通过编译</strong>？',
    options: [
      '<code>sat = 6;</code>',
      '<code>day = sat;</code>',
      '<code>day = static_cast&lt;weekday&gt;(3);</code>',
      '<code>int n = day + 1;</code>'
    ],
    answer: 0,
    explain: '<p><code>sat</code> 是常量，不能给它赋值。<code>day</code> 是变量，可以接收 sat，也可以接收显式转换得到的 wed。D 中普通枚举值先提升为 int，算出 0 + 1 = 1。反过来直接写 <code>day = 1;</code> 则不合法。</p>'
  },
  {
    id: 'q407', chapter: 'ch4',
    q: '已知 <code>union u {char c; short s; long l;};</code>。设三个成员依次占 1、2、4 字节，联合体按 4 字节对齐且仅作必要填充。<code>sizeof(u)</code> 为多少字节？',
    options: ['1', '2', '4', '7'],
    answer: 2,
    explain: '<p>三个成员都从偏移 0 开始，最大的 long 需要 4 字节。4 已是对齐要求的整数倍，无需再补。选 7 是把共用的空间重复相加了。</p>'
  },
  {
    id: 'q408', chapter: 'ch4',
    q: '已知 <code>struct S { int n; char name[8]; }; S a{}, b{};</code>。关于这类结构变量，下列说法正确的是哪一项？',
    options: [
      '可以执行 <code>a = b;</code>，包括复制 name 的各个元素',
      '结构变量名是地址常量，不能赋值',
      '不同结构类型的变量只要成员相同就能互相赋值',
      '结构体定义末尾不需要分号'
    ],
    answer: 0,
    explain: '<p>这里 a 是对象，<code>&amp;a</code> 才是它的地址。<code>a = b;</code> 逐成员复制，数组成员逐项复制。单独写 <code>a.name = b.name;</code> 则不合法。字段相同的两种结构体不能仅靠字段一致就互相赋值。单独定义结构体时末尾要写分号。</p>'
  },
  {
    id: 'q409', chapter: 'ch4',
    q: '<code>int a[2][4] = {4, 3};</code> 之后，<code>a[1][3]</code> 的值是：',
    options: ['3', '4', '0', '随机值'],
    answer: 2,
    explain: '<p>只有 a[0][0]=4、a[0][1]=3，其余元素按规则全部补 0。多维数组也可以用 <code>= {0}</code> 一次性清零。</p>'
  },
  {
    id: 'q410', chapter: 'ch4',
    q: '把字符数组 <code>str1</code> 的内容复制为 “hello”，正确写法是：',
    options: [
      '<code>str1 = "hello";</code>',
      '<code>str1[] = "hello";</code>',
      '<code>strcpy(str1, "hello");</code>',
      '<code>str1 += "hello";</code>'
    ],
    answer: 2,
    explain: '<p>内置数组不能整体赋值。<code>strcpy</code> 会逐个复制字符和结尾的空字符，<code>str1</code> 至少要有 6 个位置。</p>'
  },

  /* ---------------- 第 5 章 ---------------- */
  {
    id: 'q501', chapter: 'ch5',
    q: '<code>void swap(int a, int b)</code> 无法交换实参，原因是：',
    options: [
      '形参必须是引用才能传值',
      '形参是实参的副本，各占独立内存，修改不影响实参',
      '函数没有返回值',
      'int 类型不能交换'
    ],
    answer: 1,
    explain: '<p>值传递时系统为形参另分配空间并复制实参的值，函数内改的只是副本。要交换实参必须传地址（指针或引用）。</p>'
  },
  {
    id: 'q502', chapter: 'ch5',
    q: '在函数 <code>void f(int arr[])</code> 内部，<code>sizeof(arr)</code> 得到的是：',
    options: [
      '数组的总字节数',
      '数组元素个数',
      '指针的大小（4 或 8 字节）',
      '编译错误'
    ],
    answer: 2,
    explain: '<p>形参 <code>int arr[]</code> 实际上退化成了 <code>int*</code>，长度信息丢失，sizeof 得到的是指针大小。所以数组长度要作为额外参数传进来。</p>'
  },
  {
    id: 'q503', chapter: 'ch5',
    q: '关于静态局部变量 <code>static int s = 10;</code>（在函数内），正确的是：',
    options: [
      '每次调用函数都重新初始化为 10',
      '只在第一次调用时初始化，之后保留上次的值',
      '其他函数也可以直接访问它',
      '未指定初值时是随机值'
    ],
    answer: 1,
    explain: '<p>静态局部变量存于全局区，只初始化一次，函数返回后值仍保留；作用域仍限于本函数；未指定初值时系统自动置 0。</p>'
  },
  {
    id: 'q504', chapter: 'ch5',
    q: '全局变量若未显式初始化，其值是：',
    options: ['随机值', '0', '1', '编译错误'],
    answer: 1,
    explain: '<p>全局变量和静态变量具有静态生存期，未初始化时系统自动置 0；局部 auto 变量未初始化则是随机值。</p>'
  },
  {
    id: 'q505', chapter: 'ch5',
    q: '下列函数声明中<strong>错误</strong>的是：',
    options: [
      '<code>int f(int a=1, int b=2, int c=3);</code>',
      '<code>int f(int a, int b=2, int c=3);</code>',
      '<code>int f(int a, int b, int c=3);</code>',
      '<code>int f(int a=1, int b, int c=3);</code>'
    ],
    answer: 3,
    explain: '<p>有默认值的参数必须集中在形参表最右边，右边不能再出现没有默认值的参数。第四项里 b 没有默认值却在 a 的右边，非法。</p>'
  },
  {
    id: 'q506', chapter: 'ch5',
    q: '下列哪一组函数<strong>构成</strong>重载？',
    options: [
      '<code>int max(int a, int b)</code> 与 <code>int max(int x, int y)</code>',
      '<code>int max(int a, int b)</code> 与 <code>int max(int a, int b, int c)</code>',
      '<code>int max(int a, int b)</code> 与 <code>float max(int a, int b)</code>',
      '<code>int max(int a, int b)</code> 与 <code>int min(int a, int b)</code>'
    ],
    answer: 1,
    explain: '<p>重载要求同名且参数<strong>个数、类型或顺序</strong>不同，参数名不同不算。只改返回值类型不构成重载（会报重定义），函数名不同更不是重载。</p>'
  },
  {
    id: 'q507', chapter: 'ch5',
    q: '关于内联函数，错误的是：',
    options: [
      '它在编译时把函数体插入调用处',
      '适合短小且频繁调用的函数',
      '函数体可以包含循环和 switch',
      '必须先定义后调用'
    ],
    answer: 2,
    explain: '<p>内联函数的函数体不能包含循环语句、switch 语句和异常接口声明；否则编译器会把它当普通函数处理。</p>'
  },
  {
    id: 'q508', chapter: 'ch5',
    q: '写递归函数时如果漏掉终止条件，会：',
    options: [
      '编译错误',
      '只执行一次',
      '无限递归，最终栈溢出',
      '自动返回 0'
    ],
    answer: 2,
    explain: '<p>每层递归都要在栈上压一条工作记录，没有终止条件就会一直压下去，直到栈空间耗尽而崩溃。</p>'
  },
  {
    id: 'q509', chapter: 'ch5',
    q: '局部变量与全局变量同名时，想在函数内访问<strong>全局</strong>那个，应写：',
    options: ['<code>global::pi</code>', '<code>::pi</code>', '<code>this-&gt;pi</code>', '无法访问'],
    answer: 1,
    explain: '<p>内层同名变量会屏蔽外层，用作用域运算符 <code>::pi</code> 表示“到全局作用域找这个名字”。</p>'
  },
  {
    id: 'q510', chapter: 'ch5',
    q: '关于 <code>#define MUL(A,B) A*B</code>，<code>MUL(1+2, 3)</code> 展开后是：',
    options: ['9', '1+2*3 = 7', '(1+2)*3 = 9', '编译错误'],
    answer: 1,
    explain: '<p>宏只是文本替换，展开为 <code>1+2*3</code>，按优先级算得 7，而不是期望的 9。正确写法是每个参数和整体都加括号：<code>((A)*(B))</code>。</p>'
  },

  /* ---------------- 第 6 章 ---------------- */
  {
    id: 'q601', chapter: 'ch6',
    q: '若有 <code>int a[5]; int *p = a;</code>，则 <code>a[2]</code> 等价于：',
    options: ['<code>*a + 2</code>', '<code>*(a + 2)</code>', '<code>&amp;a + 2</code>', '<code>*p + 2</code>'],
    answer: 1,
    explain: '<p><code>a[i]</code> 等价于 <code>*(a+i)</code>，也等价于 <code>p[i]</code>、<code>*(p+i)</code>。<code>*a+2</code> 是“a[0] 的值加 2”，不是同一个东西。</p>'
  },
  {
    id: 'q602', chapter: 'ch6',
    q: '<code>int *a[5];</code> 与 <code>int (*a)[5];</code> 分别是：',
    options: [
      '数组指针、指针数组',
      '指针数组、数组指针（行指针）',
      '都是指针数组',
      '都是二级指针'
    ],
    answer: 1,
    explain: '<p><code>[]</code> 优先级高于 <code>*</code>，所以 <code>int *a[5]</code> 先结合成数组，元素是 int*，叫指针数组；加括号后 <code>*</code> 先结合，a 是指针，指向含 5 个 int 的数组，叫数组指针或行指针。</p>'
  },
  {
    id: 'q603', chapter: 'ch6',
    q: '已知 <code>int gorp = 16, chips = 12; const int *p = &amp;gorp;</code>，下列合法的是：',
    options: ['<code>*p = 20;</code>', '<code>p = &amp;chips;</code>', '<code>p++;</code> 并修改所指的值', '都不合法'],
    answer: 1,
    explain: '<p><code>const int *p</code> 是“指向常量的指针”：值不能改（<code>*p=20</code> 错），但指向可以改（<code>p=&amp;chips</code> 对）。</p>'
  },
  {
    id: 'q604', chapter: 'ch6',
    q: '<code>int * const p = &amp;gorp;</code> 的特点是：',
    options: [
      '指向不能改，所指的值可以改',
      '指向可以改，所指的值不能改',
      '两者都不能改',
      '两者都能改'
    ],
    answer: 0,
    explain: '<p><code>const</code> 紧挨着指针名，锁的是“指向”：p 不能再指向别处，但 <code>*p = 20</code> 合法。数组名就相当于这种指针常量。</p>'
  },
  {
    id: 'q605', chapter: 'ch6',
    q: '关于引用，错误的是：',
    options: [
      '定义时必须初始化',
      '一旦绑定就不能改绑到别的变量',
      '引用是变量的别名，操作引用就是操作原变量',
      '引用占用的空间和指针一样大，所以可以改绑'
    ],
    answer: 3,
    explain: '<p>引用必须在定义时初始化且不能改绑。<code>r = b;</code> 是把 b 的值赋给 r 所引用的对象，不是让 r 改指 b。实现上它通常就是指针常量。</p>'
  },
  {
    id: 'q606', chapter: 'ch6',
    q: '用 <code>new int[10]</code> 申请的数组，正确释放方式是：',
    options: ['<code>delete p;</code>', '<code>delete[] p;</code>', '<code>free(p);</code>', '不需要释放'],
    answer: 1,
    explain: '<p><code>new[]</code> 必须配 <code>delete[]</code>。用 <code>delete p</code> 只处理第一个元素，属未定义行为，可能泄漏或崩溃；<code>free</code> 不能与 new 混用。</p>'
  },
  {
    id: 'q607', chapter: 'ch6',
    q: '下列会造成“悬空指针”的是：',
    options: [
      '<code>int *p = nullptr;</code>',
      '<code>delete p;</code> 之后继续使用 p',
      '<code>int *p = new int(5);</code>',
      '<code>int *p = &amp;a;</code>'
    ],
    answer: 1,
    explain: '<p>delete 之后内存已归还，p 仍指向那块地址，这就是悬空指针，再访问属未定义行为。好习惯是 delete 后立刻置 nullptr。</p>'
  },
  {
    id: 'q608', chapter: 'ch6',
    q: '<code>int *f(int);</code> 与 <code>int (*f)(int);</code> 的区别是：',
    options: [
      '前者是函数指针，后者是指针函数',
      '前者是指针函数（返回指针），后者是函数指针',
      '两者完全相同',
      '前者非法，后者合法'
    ],
    answer: 1,
    explain: '<p><code>int *f(int)</code>：f 是函数，返回 int*，叫指针函数；<code>int (*f)(int)</code>：f 是指针，指向返回 int 的函数，叫函数指针。</p>'
  },
  {
    id: 'q609', chapter: 'ch6',
    q: '关于 <code>void *p</code>，正确的是：',
    options: [
      '可以直接解引用 <code>*p</code>',
      '可以进行 <code>p++</code> 运算',
      '可以存放任意类型的地址，但解引用前必须转换为具体类型',
      '只能指向 void 类型的变量'
    ],
    answer: 2,
    explain: '<p>void* 是“无类型指针”，能存任何地址，但不知道所指类型的大小，所以不能解引用、不能做指针算术。用之前要 <code>*(int*)p</code> 这样转换。</p>'
  },
  {
    id: 'q610', chapter: 'ch6',
    q: '已知 <code>int v = 5; int *p = &amp;v; int **pp = &amp;p;</code>，<code>**pp</code> 的值是：',
    options: ['v 的地址', 'p 的地址', '5', '不确定'],
    answer: 2,
    explain: '<p><code>pp → p → v</code>，每加一个 <code>*</code> 沿箭头走一步：<code>*pp</code> 是 p（即 v 的地址），<code>**pp</code> 是 v 的值 5。</p>'
  },
  {
    id: 'q611', chapter: 'ch6',
    q: '执行 <code>int a[5]; a++;</code> 的结果是：',
    options: [
      'a 指向 a[1]',
      '编译错误，数组不能自增',
      '运行期错误',
      'a 的值加 1 字节'
    ],
    answer: 1,
    explain: '<p><code>a</code> 是数组对象。用 <code>int *p = a;</code> 创建一个指向首元素的指针变量，随后 <code>p++;</code> 会让 <code>p</code> 指向 <code>a[1]</code>。</p>'
  },
  {
    id: 'q612', chapter: 'ch6',
    q: '下列代码的主要问题是：<br><code>int *p = new int(5); delete p; *p = 10;</code>',
    options: [
      '内存泄漏',
      '悬空指针，访问已释放的内存',
      '重复释放',
      'new 的语法错误'
    ],
    answer: 1,
    explain: '<p>delete 后 p 仍保存原地址，再写 <code>*p = 10</code> 就是访问已归还的内存，属未定义行为，可能破坏别的数据。</p>'
  },

  /* ---------------- 第 7 章 ---------------- */
  {
    id: 'q701', chapter: 'ch7',
    q: '用 <code>class</code> 定义类时，成员的默认访问属性是：',
    options: ['public', 'protected', 'private', '由编译器决定'],
    answer: 2,
    explain: '<p><code>class</code> 默认 private，<code>struct</code> 默认 public，这是两者唯一的区别。</p>'
  },
  {
    id: 'q702', chapter: 'ch7',
    q: '关于构造函数，错误的是：',
    options: [
      '函数名与类名相同',
      '没有返回类型，也不能返回值',
      '可以重载，也可以带默认参数',
      '必须显式调用才能执行'
    ],
    answer: 3,
    explain: '<p>假设 Box 有可访问的默认构造函数，写 <code>Box b;</code> 就会自动调用它。构造函数可重载、可带默认参数，也可以声明为 protected 或 private，此时只有具备相应访问权限的代码才能使用它。</p>'
  },
  {
    id: 'q703', chapter: 'ch7',
    q: '若类中只定义了 <code>Date(int y, int m, int d)</code> 一个构造函数，则 <code>Date today;</code> 会：',
    options: [
      '调用默认构造函数，正常编译',
      '编译错误，因为没有可用的默认构造函数',
      '运行时出错',
      '自动用 0 初始化三个成员'
    ],
    answer: 1,
    explain: '<p>用户定义了构造函数后，编译器<strong>不再</strong>自动生成默认构造函数。此时无参定义对象会报错，需要补一个 <code>Date() {}</code>。</p>'
  },
  {
    id: 'q704', chapter: 'ch7',
    q: '复制构造函数的形参必须是：',
    options: [
      '本类对象的值',
      '本类对象的引用',
      '本类对象的指针',
      '任意类型'
    ],
    answer: 1,
    explain: '<p>如果形参是本类对象的值，传参本身又需要调用复制构造函数，会无限递归。所以必须是引用，通常写 <code>const 类名 &amp;</code>。</p>'
  },
  {
    id: 'q705', chapter: 'ch7',
    q: '关于析构函数，正确的是：',
    options: [
      '可以重载多个版本',
      '有返回值，类型为 void',
      '无参数、无返回值，不能重载',
      '需要程序员手工调用'
    ],
    answer: 2,
    explain: '<p>析构函数名是 <code>~类名</code>，无参数、无返回值、不能重载，由系统在对象消亡时自动调用。</p>'
  },
  {
    id: 'q706', chapter: 'ch7',
    q: '类 B 公有继承类 A，定义 <code>B b;</code> 时构造与析构的顺序是：',
    options: [
      '构造 A→B，析构 A→B',
      '构造 A→B，析构 B→A',
      '构造 B→A，析构 A→B',
      '构造 B→A，析构 B→A'
    ],
    answer: 1,
    explain: '<p>构造先基类后派生类，析构顺序完全相反：先派生类后基类。三层继承时就是 A→B→C 构造，C→B→A 析构。</p>'
  },
  {
    id: 'q707', chapter: 'ch7',
    q: '定义对象数组 <code>student stu[5];</code> 要求该类：',
    options: [
      '必须有带参构造函数',
      '必须有可访问的默认构造函数',
      '必须定义析构函数',
      '必须定义复制构造函数'
    ],
    answer: 1,
    explain: '<p>定义对象数组时系统要对每个元素调用<strong>默认构造函数</strong>。若类里只写了带参构造，就必须补一个无参的，否则编译失败。</p>'
  },
  {
    id: 'q708', chapter: 'ch7',
    q: '成员函数中的 <code>this</code> 指针：',
    options: [
      '是显式声明的形参',
      '指向调用该成员函数的对象，是隐含参数',
      '指向类的静态成员',
      '可以重新赋值指向其他对象'
    ],
    answer: 1,
    explain: '<p>this 是编译器隐含传入的参数，保存调用该函数的对象地址，类型为 <code>类名 * const</code>，不能给它赋值。成员函数里写的 <code>Hour</code> 其实就是 <code>this-&gt;Hour</code>。</p>'
  },
  {
    id: 'q709', chapter: 'ch7',
    q: '类中有 <code>char *name</code> 并在构造函数里 <code>new</code> 了内存，若使用编译器默认的复制构造函数，会出现：',
    options: [
      '深拷贝，完全正常',
      '浅拷贝，两个对象指向同一块内存，析构时重复释放',
      '编译错误',
      '内存泄漏但不影响运行'
    ],
    answer: 1,
    explain: '<p>默认复制构造只复制指针的值，两个对象指向同一块堆内存。析构时各自 delete 一次，造成重复释放而崩溃。必须自己写深拷贝版本。</p>'
  },
  {
    id: 'q710', chapter: 'ch7',
    q: '在类外定义成员函数时，必须使用：',
    options: [
      '<code>对象名.函数名</code>',
      '<code>类名::函数名</code>',
      '<code>this-&gt;函数名</code>',
      '直接写函数名即可'
    ],
    answer: 1,
    explain: '<p>格式是 <code>返回值类型 类名::函数名(参数表) { }</code>。<code>::</code> 是作用域运算符，表示这个函数属于哪个类。</p>'
  },

  /* ---------------- 第 8 章 ---------------- */
  {
    id: 'q801', chapter: 'ch8',
    q: '公有继承（public）时，基类的 public 成员在派生类中的访问属性是：',
    options: ['public', 'protected', 'private', '不可访问'],
    answer: 0,
    explain: '<p>公有继承保持原样：public→public，protected→protected，private 成员仍不可直接访问。</p>'
  },
  {
    id: 'q802', chapter: 'ch8',
    q: '基类的 private 成员在派生类中：',
    options: [
      '变成 protected，可以直接访问',
      '变成 public，可以直接访问',
      '被继承但不可直接访问',
      '完全不被继承'
    ],
    answer: 2,
    explain: '<p>私有成员会被继承（占据对象空间），但任何继承方式下派生类都<strong>不能直接访问</strong>，只能通过基类提供的公有接口间接使用。</p>'
  },
  {
    id: 'q803', chapter: 'ch8',
    q: '下列哪一项<strong>不会</strong>被派生类继承？',
    options: ['公有的成员函数', '保护的数据成员', '构造函数和析构函数', '私有的数据成员'],
    answer: 2,
    explain: '<p>派生类继承基类所有成员，但不包括构造函数、析构函数和默认赋值运算符，这三样需要派生类自己定义或由编译器生成。</p>'
  },
  {
    id: 'q804', chapter: 'ch8',
    q: '若基类只提供带参构造函数 <code>base(int)</code>，派生类构造函数应写成：',
    options: [
      '<code>deriver(int d) { }</code>',
      '<code>deriver(int d) : base(d) { }</code>',
      '<code>deriver(int d) { base(d); }</code>',
      '<code>deriver(int d) : d(d) { }</code>'
    ],
    answer: 1,
    explain: '<p>基类成分只能在<strong>初始化列表</strong>里通过调用基类构造函数来初始化。写在函数体里 <code>base(d);</code> 会被当成声明或临时对象，不是初始化基类。</p>'
  },
  {
    id: 'q805', chapter: 'ch8',
    q: '基类声明了 <code>virtual int get() const</code>，下列哪个派生类声明能覆写它？',
    options: [
      '<code>int get() override;</code>',
      '<code>int get() const override;</code>',
      '<code>int get(int i) const override;</code>',
      '<code>double get() const override;</code>'
    ],
    answer: 1,
    explain: '<p>必须匹配基类虚函数的参数列表和尾部 const。这里返回值是 int，也必须一致。override 让编译器在签名不匹配时报告错误。</p>'
  },
  {
    id: 'q806', chapter: 'ch8',
    q: '多继承中，若两个直接基类都继承自同一个基类，会产生什么问题？',
    options: [
      '编译错误，C++ 不支持这种结构',
      '基类成员有两份拷贝，访问时出现二义性',
      '内存自动共享，没有任何问题',
      '派生类无法定义构造函数'
    ],
    answer: 1,
    explain: '<p>这就是菱形继承：共同基类的成员被复制两份，既浪费空间，又让 <code>obj.setdata(7)</code> 这样的语句无法确定调哪一份而报二义性错误。</p>'
  },
  {
    id: 'q807', chapter: 'ch8',
    q: '解决多继承二义性的办法是：',
    options: [
      '把基类成员都改成 public',
      '把共同基类声明为虚基类（virtual 继承）',
      '在派生类中重写所有成员',
      '改用私有继承'
    ],
    answer: 1,
    explain: '<p>用 <code>virtual public base</code> 声明虚基类后，最终派生类对象里只有一份共同基类成员，且其构造函数只被调用一次。virtual 要在<strong>第一级派生类</strong>就写上。</p>'
  },
  {
    id: 'q808', chapter: 'ch8',
    q: '执行 <code>TShape s; TCircle c(1,2,3); s = c;</code> 之后：',
    options: [
      's 拥有 c 的全部成员',
      's 只得到 c 中基类那部分，派生类新增成员被切掉',
      '编译错误',
      's 和 c 指向同一块内存'
    ],
    answer: 1,
    explain: '<p>这叫对象切片（slicing）：派生类对象赋给基类对象时只复制基类部分，派生类新增的成员（如半径 r）被丢弃。而且 s 调用的仍是基类版本的成员函数。</p>'
  },
  {
    id: 'q809', chapter: 'ch8',
    q: '关于基类与派生类的转换，正确的是：',
    options: [
      '基类对象可以隐式转换为派生类对象',
      '基类指针可以隐式指向派生类对象',
      '派生类指针可以隐式指向基类对象',
      '两者可以任意互相转换'
    ],
    answer: 1,
    explain: '<p>“派生类 → 基类”是安全的（派生类对象包含完整的基类部分），所以基类指针/引用可以指向派生类对象；反过来不行，因为基类对象里没有派生类新增的成员。</p>'
  },
  {
    id: 'q810', chapter: 'ch8',
    q: '<code>class D : B { };</code> 这种写法中，默认的继承方式是：',
    options: ['public', 'protected', 'private', '编译错误，必须写继承方式'],
    answer: 2,
    explain: '<p><code>class</code> 的默认继承方式是 private，<code>struct</code> 才是 public。所以继承时一定要显式写出 <code>public</code>，否则成员全被降为私有。</p>'
  }
]);

/* 分章补充练习，按课程知识点另编。 */
window.CPP_QUIZ.push(
  {"id": "cpp-extra-1", "chapter": "ch1", "q": "用 8 位补码表示 −18，结果是（　）", "options": ["10010010", "11101101", "11101110", "00010010"], "answer": 2, "explain": "18 是 00010010，逐位取反得到 11101101，再加 1 得 11101110。"},
  {"id": "cpp-extra-2", "chapter": "ch1", "q": "十六进制 0x2D 对应的十进制数是（　）", "options": ["45", "42", "47", "29"], "answer": 0, "explain": "D 表示 13，高位 2 的权为 16，故为 2×16+13=45。"},
  {"id": "cpp-extra-3", "chapter": "ch1", "q": "采用 8 位补码的有符号整数，最小值是（　）", "options": ["−255", "−128", "−127", "0"], "answer": 1, "explain": "最高位权为 −128，其余位全为零时取到最小值。"},
  {"id": "cpp-extra-4", "chapter": "ch1", "q": "两个源文件分别编译都成功，其中一个调用了只声明却未提供定义的普通外部函数。通常在哪个阶段发现缺少定义？", "options": ["预处理", "词法分析", "编译为目标文件", "链接"], "answer": 3, "explain": "编译时有声明便能检查调用是否合法，链接时才要把外部符号解析到实际定义。"},
  {"id": "cpp-extra-5", "chapter": "ch2", "q": "执行 double x = 7 / 2 + 0.5; 后，x 等于多少？", "options": ["4.0", "3.5", "3.0", "4.5"], "answer": 1, "explain": "7 和 2 都是 int，先做整数除法得 3，再与 0.5 相加。接收变量的类型不改变前面除法的类型。"},
  {"id": "cpp-extra-6", "chapter": "ch2", "q": "int i=2; int a=i++; int b=++i; 执行后 a、b、i 依次为（　）", "options": ["2,4,4", "3,4,4", "2,3,4", "3,3,4"], "answer": 0, "explain": "第一条自增表达式先给出旧值 2，i 变为 3。第二条先加到 4，再赋给 b。"},
  {"id": "cpp-extra-7", "chapter": "ch2", "q": "int x=0; bool b = x &amp;&amp; ++x; 执行后 x 的值是多少？", "options": ["1", "2", "未定义", "0"], "answer": 3, "explain": "内置逻辑与的左侧为假，右侧短路，++x 不执行。"},
  {"id": "cpp-extra-8", "chapter": "ch2", "q": "int x=5; x *= 1+2; 执行后 x 为（　）", "options": ["7", "11", "15", "30"], "answer": 2, "explain": "复合赋值的右操作数是整个 1+2，故计算 5×3。"},
  {"id": "cpp-extra-9", "chapter": "ch3", "q": "int s=0; for(int i=0;i&lt;5;i+=2) s+=i; 执行后 s 为（　）", "options": ["4", "6", "9", "10"], "answer": 1, "explain": "进入循环体时 i 依次是 0、2、4，下一次为 6，条件不成立。"},
  {"id": "cpp-extra-10", "chapter": "ch3", "q": "int i=5; do { --i; } while(i&lt;0); 执行后 i 为（　）", "options": ["4", "5", "0", "−1"], "answer": 0, "explain": "do 循环先执行一次再判断。第一次自减后是 4，条件为假即退出。"},
  {"id": "cpp-extra-11", "chapter": "ch3", "q": "int x=1; switch(x){ case 1:x+=2; case 3:x+=4; break; default:x=0; } 最终 x 为（　）", "options": ["0", "3", "5", "7"], "answer": 3, "explain": "从 case 1 进入后没有 break，继续执行 case 3 后面的语句，直到 break。"},
  {"id": "cpp-extra-12", "chapter": "ch3", "q": "int s=0; for(int i=1;i&lt;=4;++i){ if(i==2) continue; s+=i; } 结果为（　）", "options": ["6", "7", "8", "10"], "answer": 2, "explain": "continue 只跳过 i 为 2 的这一次累加，仍会执行 ++i，故总和为 1+3+4。"},
  {"id": "cpp-extra-13", "chapter": "ch4", "q": "char s[]=&quot;ab\\0cd&quot;; 则 sizeof(s) 与 strlen(s) 依次为（　）", "options": ["5,2", "6,2", "6,5", "2,2"], "answer": 1, "explain": "数组有 a、b、内嵌零、c、d、末尾零共六个字符。strlen 在第一个零处停止。"},
  {"id": "cpp-extra-14", "chapter": "ch4", "q": "int a[2][3]={{1},{2,3}}; a[0][2]+a[1][1] 的值为（　）", "options": ["1", "2", "3", "4"], "answer": 2, "explain": "第一行剩余元素补零，第二行是 2、3、0，所以相加得 0+3。"},
  {"id": "cpp-extra-15", "chapter": "ch4", "q": "若 int a[2][3]; 在表达式 a+1 中，结果的类型是（　）", "options": ["int (*)[3]", "int **", "int (*)[2]", "int *"], "answer": 0, "explain": "数组名在这里转换为指向第一行的指针。每行是含 3 个 int 的数组，加 1 移到第二行。"},
  {"id": "cpp-extra-16", "chapter": "ch4", "q": "struct P { int x,y; }; P a{2,3}, b=a; b.x=7; 那么 a.x 是（　）", "options": ["7", "3", "0", "2"], "answer": 3, "explain": "这两个成员都是 int。复制产生独立对象，修改 b.x 不会改变 a.x。"},
  {"id": "cpp-extra-17", "chapter": "ch5", "q": "void f(int a, int&amp; b){ a+=2; b+=a; } int x=3; f(x,x); 调用后 x 是（　）", "options": ["5", "8", "6", "10"], "answer": 1, "explain": "a 是副本，先变为 5。b 引用 x，执行 b+=5 后 x 从 3 变为 8。"},
  {"id": "cpp-extra-18", "chapter": "ch5", "q": "已有 int f(int); 下列哪项不能只凭给出的差异构成新重载？", "options": ["int f(double)", "int f(int,int)", "double f(int)", "int f(int*)"], "answer": 2, "explain": "第一、二、四项的参数列表不同，第三项只改了返回类型，无法用调用参数区分。"},
  {"id": "cpp-extra-19", "chapter": "ch5", "q": "int f(int n){return n&lt;=1 ? 1 : n+f(n-2);} 则 f(5) 是（　）", "options": ["9", "8", "6", "15"], "answer": 0, "explain": "按递归式展开，f(5)=5+f(3)=5+3+f(1)=9。"},
  {"id": "cpp-extra-20", "chapter": "ch5", "q": "void f(int a[10]); 中形参 a 调整后的类型为（　）", "options": ["int[10]", "int (*)[10]", "int&amp;", "int*"], "answer": 3, "explain": "函数形参中的一维数组写法调整为元素指针，10 不会自动传入函数。"},
  {"id": "cpp-extra-21", "chapter": "ch6", "q": "int a[]={2,4,6}; int* p=a; int x=*p++; 执行后 x 和 *p 分别为（　）", "options": ["4,4", "2,2", "2,4", "3,4"], "answer": 2, "explain": "后置 ++ 优先于解引用，表达式为 *(p++)。用旧地址取值后，p 指向 a[1]。"},
  {"id": "cpp-extra-22", "chapter": "ch6", "q": "对于 const int* p，以下哪一项正确？", "options": ["p 不能改变指向", "不能通过 p 改写所指整数", "所指对象必为常量", "p 必为空指针"], "answer": 1, "explain": "const 约束通过该指针访问的 int。指针本身可重新赋值，目标对象也可能是普通变量。"},
  {"id": "cpp-extra-23", "chapter": "ch6", "q": "int a=2,b=5; int&amp; r=a; r=b; ++r; 此后 a、b 分别为（　）", "options": ["6,5", "2,6", "5,6", "3,5"], "answer": 0, "explain": "引用初始化后不能改绑。r=b 等价于 a=b，随后 ++r 修改 a。"},
  {"id": "cpp-extra-24", "chapter": "ch6", "q": "int a[5]={}; 指针 (a+4)−(a+1) 的值是多少？", "options": ["取决于 sizeof(int)", "12", "4", "3"], "answer": 3, "explain": "同一数组内指针相减以元素为单位，下标差为 4−1=3。"},
  {"id": "cpp-extra-25", "chapter": "ch7", "q": "类中先声明 int x; 再声明 int y; 构造函数初始化列表写为 y(4), x(2)。初始化次序为（　）", "options": ["y 后 x", "x 后 y", "由编译器任意选择", "按初值从小到大"], "answer": 1, "explain": "非静态数据成员按声明次序初始化。交换列表顺序不会改变 x 在 y 前这一事实。"},
  {"id": "cpp-extra-26", "chapter": "ch7", "q": "class X { int value; }; 中 value 的访问权限是（　）", "options": ["public", "protected", "private", "由构造函数决定"], "answer": 2, "explain": "class 的默认成员访问权限为 private，struct 的默认权限为 public。"},
  {"id": "cpp-extra-27", "chapter": "ch7", "q": "类中同时定义前置和后置 ++ 成员运算符，后置版本用什么区分？", "options": ["多一个占位 int 形参", "只改变返回值", "多一个 bool 形参", "多一个对象形参"], "answer": 0, "explain": "前置签名为 operator++()，后置签名为 operator++(int)。后置表达式会传入占位的 0。"},
  {"id": "cpp-extra-28", "chapter": "ch7", "q": "void f(){ static int n=0; std::cout&lt;&lt;++n; } 在同一程序中连续调用 f() 两次输出（　）", "options": ["00", "01", "11", "12"], "answer": 3, "explain": "局部静态变量只初始化一次。第一次调用后保留 1，第二次再加 1 输出 2。"},
  {"id": "cpp-extra-29", "chapter": "ch8", "q": "基类声明 virtual int f(int x=1){return x;}，派生类覆盖为 int f(int x=2) override {return x+10;}。基类指针 p 指向派生对象，p-&gt;f() 的值为（　）", "options": ["1", "2", "11", "12"], "answer": 2, "explain": "默认实参按调用点的静态类型取 1，虚函数体按动态类型选择派生版本，结果为 1+10。"},
  {"id": "cpp-extra-30", "chapter": "ch8", "q": "单继承中派生类有一个类类型成员。构造派生对象时先后次序为（　）", "options": ["基类、成员、派生构造函数体", "成员、基类、派生构造函数体", "派生构造函数体、基类、成员", "基类、派生构造函数体、成员"], "answer": 0, "explain": "先构造基类子对象，再初始化成员，最后进入派生类构造函数体。"},
  {"id": "cpp-extra-31", "chapter": "ch8", "q": "基类有 protected 成员 x。采用 public 继承后，x 在派生类中的访问权限为（　）", "options": ["public", "protected", "private", "不再存在"], "answer": 1, "explain": "公有继承保持基类公有与保护成员原有的访问级别，类外仍不能通过对象直接访问 x。"},
  {"id": "cpp-extra-32", "chapter": "ch8", "q": "基类有纯虚函数，派生类仍未提供该函数的最终非纯实现。派生类（　）", "options": ["必须是 final", "可以直接创建对象", "不能再被继承", "仍是抽象类"], "answer": 3, "explain": "只要还存在最终覆盖函数为纯虚函数的情况，类就保持抽象，可以继续派生但不能直接实例化。"}
);
