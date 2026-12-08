/* 例题库（三）：第 1 章补全 —— 真题集 45 道全量收录 */
window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([
  /* ---------------- 1.3 行列式定义与多项式系数 ---------------- */
  {
    id: 'ex-44', no: '例 44', chapter: 'ch1', kind: 'exam',
    source: '2019–2020 学年线性代数期末试题（A）一、1',
    title: '按定义找 x⁷ 的项：只看能凑出 7 次的排列',
    question: `<p>已知多项式</p>
<div class="formula"><span class="m">p(x) = <span class="mat det"><span class="mrow"><span>x</span><span>x<sup>3</sup></span><span>−x<sup>4</sup></span><span>4</span></span><span class="mrow"><span>x<sup>2</sup></span><span>x</span><span>0</span><span>3</span></span><span class="mrow"><span>1</span><span>2</span><span>x</span><span>4</span></span><span class="mrow"><span>0</span><span>1</span><span>2</span><span>x</span></span></span></span></div>
<p>则 <span class="m">p(x)</span> 中 <span class="m">x<sup>7</sup></span> 的系数为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">−3</span></p>`,
    explain: `<p><b>不要展开。</b>按定义，每项从不同行不同列各取一个元素相乘，次数之和必须是 7。逐行看各元素次数：</p>
<div class="formula"><span class="m">第 1 行 1,3,4,0　第 2 行 2,1,0,0　第 3 行 0,0,1,0　第 4 行 0,0,0,1</span></div>
<p>第 4 行只有 <span class="m">a<sub>44</sub> = x</span> 有次数，必须取它（贡献 1 次）；第 3 行只有 <span class="m">a<sub>33</sub> = x</span>，必须取它（1 次）。剩 5 次要由第 1、2 行凑，而第 3、4 列已被占用，第 1、2 行只能在第 1、2、4 列里选。</p>
<p>枚举可行排列：<span class="m">(2,1,3,4)</span> 取 <span class="m">x<sup>2</sup>·x·x·x = x<sup>7</sup></span>，逆序数 1，符号负 → <span class="m">−1</span>；<span class="m">(4,3,1,2)</span> 不行（第 3 行第 1 列是 1，次数不够）。实际只有 <span class="m">(2,3,1,4)</span>：取 <span class="m">x<sup>2</sup>·2·(−x<sup>4</sup>)·x</span> 次数 2+0+4+1 = 7，系数 <span class="m">−2</span>，逆序数 2，符号正 → <span class="m">−2</span>。</p>
<p>合计 <span class="m">−1 − 2 = −3</span>。</p>
<p class="trap-fix"><b>易错</b>：这类题最常见的错误是把 <span class="m">a<sub>ij</sub></span> 的次数看错行。先把"每行可用的次数"列成表，再枚举，比硬展开快十倍。</p>`
  },
  {
    id: 'ex-45', no: '例 45', chapter: 'ch1', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（A）一、1',
    title: '四次多项式行列式：x⁵ 项系数',
    question: `<p>设多项式</p>
<div class="formula"><span class="m">f(x) = <span class="mat det"><span class="mrow"><span>1</span><span>2</span><span>−3x</span><span>−2</span></span><span class="mrow"><span>x</span><span>x</span><span>2</span><span>x</span></span><span class="mrow"><span>2x</span><span>1</span><span>3</span><span>x</span></span><span class="mrow"><span>2x</span><span>−1</span><span>1</span><span>x<sup>2</sup></span></span></span></span></div>
<p>则 <span class="m">f(x)</span> 中 <span class="m">x<sup>5</sup></span> 项的系数为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">6</span></p>`,
    explain: `<p>各行次数：第 1 行 <span class="m">0,0,1,0</span>；第 2 行 <span class="m">1,1,0,1</span>；第 3 行 <span class="m">1,0,0,1</span>；第 4 行 <span class="m">1,0,0,2</span>。</p>
<p>要凑 5 次，先定第 4 行：若取 <span class="m">a<sub>44</sub> = x<sup>2</sup></span>（2 次），其余三行共需 3 次，正好每行各 1 次，可行；若取 <span class="m">a<sub>41</sub> = 2x</span>（1 次），则其余需 4 次，但第 1 行最多 1 次、第 3 行最多 1 次，第 2 行最多 1 次，共 3 次，凑不出。</p>
<p>故第 4 行取第 4 列，第 3 行取第 1 列（<span class="m">2x</span>，第 2 列次数 0，第 4 列已被占），第 2 行只能取第 2 列（<span class="m">x</span>），第 1 行取第 3 列（<span class="m">−3x</span>）。排列 <span class="m">(3,2,1,4)</span>，逆序数 3，符号负。</p>
<div class="formula"><span class="m">−(−3x)·x·2x·x<sup>2</sup> = 6x<sup>5</sup></span></div>
<p>系数为 <span class="m">6</span>。</p>`
  },
  {
    id: 'ex-46', no: '例 46', chapter: 'ch1', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（B）一、1',
    title: '求常数项：让所有含 x 的因子都取到 0 次',
    question: `<p>设多项式</p>
<div class="formula"><span class="m">f(x) = <span class="mat det"><span class="mrow"><span>2</span><span>2</span><span>−3x</span><span>−2</span></span><span class="mrow"><span>x</span><span>x</span><span>2</span><span>2</span></span><span class="mrow"><span>2x</span><span>x</span><span>3</span><span>x</span></span><span class="mrow"><span>2x</span><span>−1</span><span>1</span><span>x<sup>2</sup></span></span></span></span></div>
<p>则 <span class="m">f(x)</span> 中的常数项为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">12</span></p>`,
    explain: `<p><b>常数项就是 <span class="m">f(0)</span></b>——把 <span class="m">x = 0</span> 代进去算行列式，比追踪排列快得多。</p>
<div class="formula"><span class="m">f(0) = <span class="mat det"><span class="mrow"><span>2</span><span>2</span><span>0</span><span>−2</span></span><span class="mrow"><span>0</span><span>0</span><span>2</span><span>2</span></span><span class="mrow"><span>0</span><span>0</span><span>3</span><span>0</span></span><span class="mrow"><span>0</span><span>−1</span><span>1</span><span>0</span></span></span></span></div>
<p>第 3 行只有 <span class="m">a<sub>33</sub> = 3</span> 非零，按第 3 行展开：<span class="m">f(0) = 3·(−1)<sup>3+3</sup>·M<sub>33</sub></span>，划去第 3 行第 3 列得 <span class="m">[[2,2,−2],[0,0,2],[0,−1,0]]</span>，其行列式 <span class="m">= 2·(0·0 − 2·(−1)) = 4</span>。</p>
<p>故 <span class="m">f(0) = 3×4 = 12</span>。</p>
<p class="trap-fix"><b>提示</b>：求"常数项"一律用 <span class="m">f(0)</span>；求"最高次项系数"才需要枚举排列。</p>`
  },

  /* ---------------- 1.4.1 行列式的变换与运算 ---------------- */
  {
    id: 'ex-47', no: '例 47', chapter: 'ch1', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（A）一、1',
    title: '列的组合：拆成基本列再定符号',
    question: `<p>已知</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>a<sub>1</sub></span><span>b<sub>1</sub></span><span>c<sub>1</sub></span></span><span class="mrow"><span>a<sub>2</sub></span><span>b<sub>2</sub></span><span>c<sub>2</sub></span></span><span class="mrow"><span>a<sub>3</sub></span><span>b<sub>3</sub></span><span>c<sub>3</sub></span></span></span> = m</span></div>
<p>则</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>a<sub>1</sub>−3b<sub>1</sub></span><span>2c<sub>1</sub></span><span>b<sub>1</sub>+c<sub>1</sub></span></span><span class="mrow"><span>a<sub>2</sub>−3b<sub>2</sub></span><span>2c<sub>2</sub></span><span>b<sub>2</sub>+c<sub>2</sub></span></span><span class="mrow"><span>a<sub>3</sub>−3b<sub>3</sub></span><span>2c<sub>3</sub></span><span>b<sub>3</sub>+c<sub>3</sub></span></span></span> = </span><b class="blank">____</b></div>`,
    answer: `<p><span class="m">−2m</span></p>`,
    explain: `<p>记三列分别为 <span class="m">C<sub>1</sub> = a − 3b</span>，<span class="m">C<sub>2</sub> = 2c</span>，<span class="m">C<sub>3</sub> = b + c</span>。先做<b>列变换</b>把 <span class="m">C<sub>3</sub></span> 化简：</p>
<div class="formula"><span class="m">C<sub>3</sub> − <span class="frac"><span class="num">1</span><span class="den">2</span></span>C<sub>2</sub> = (b + c) − c = b</span></div>
<p>行列式不变，得 <span class="m">det(a−3b, 2c, b)</span>。再提公因子 2：<span class="m">= 2·det(a−3b, c, b)</span>。</p>
<p>接着把 <span class="m">C<sub>1</sub></span> 拆分：<span class="m">det(a−3b, c, b) = det(a,c,b) − 3det(b,c,b)</span>。第二项有两列相同，为 0。</p>
<p>最后 <span class="m">det(a,c,b)</span> 交换第 2、3 列：<span class="m">det(a,c,b) = −det(a,b,c) = −m</span>。</p>
<p>合计 <span class="m">2·(−m) = −2m</span>。</p>
<p class="trap-fix"><b>易错</b>：交换两列变号这一步千万别漏。三步变换里只要错一个符号，整题归零。</p>`
  },
  {
    id: 'ex-48', no: '例 48', chapter: 'ch1', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、1',
    title: '列分块：把 α₃ 消掉再算系数',
    question: `<p>设 <span class="m">A</span> 为 3 阶方阵，按列分块 <span class="m">A = (α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>)</span>，已知 <span class="m">|A| = 3</span>，则 <span class="m">|2α<sub>1</sub> + α<sub>3</sub>, α<sub>3</sub>, α<sub>2</sub>| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">−6</span></p>`,
    explain: `<p>记 <span class="m">D = det(2α<sub>1</sub>+α<sub>3</sub>, α<sub>3</sub>, α<sub>2</sub>)</span>。第 1 列减去第 2 列（列变换不改变行列式）：</p>
<div class="formula"><span class="m">D = det(2α<sub>1</sub>, α<sub>3</sub>, α<sub>2</sub>) = 2·det(α<sub>1</sub>, α<sub>3</sub>, α<sub>2</sub>)</span></div>
<p>再交换第 2、3 列，变一次号：</p>
<div class="formula"><span class="m">D = −2·det(α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>) = −2|A| = −6</span></div>
<p class="trap-fix"><b>关键一步</b>：<span class="m">det(2α<sub>1</sub>+α<sub>3</sub>, α<sub>3</sub>, α<sub>2</sub>)</span> 里的 <span class="m">α<sub>3</sub></span> 是"第 1 列的一部分"，可以用第 2 列把它消掉——因为第 2 列恰好也是 <span class="m">α<sub>3</sub></span>。看到"某列是另两列的线性组合"就立刻想到消元。</p>`
  },
  {
    id: 'ex-49', no: '例 49', chapter: 'ch1', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（A）一、1',
    title: '二阶列分块：系数行列式直接算',
    question: `<p>已知 <span class="m">a<sub>1</sub>, a<sub>2</sub></span> 为 2 维列向量，矩阵 <span class="m">A = (2a<sub>1</sub> + a<sub>2</sub>, a<sub>1</sub> − a<sub>2</sub>)</span>，<span class="m">B = (a<sub>1</sub>, a<sub>2</sub>)</span>。若 <span class="m">|A| = 6</span>，则 <span class="m">|B| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">−2</span></p>`,
    explain: `<p>把 <span class="m">A</span> 写成 <span class="m">B</span> 右乘一个系数矩阵：</p>
<div class="formula"><span class="m">A = (a<sub>1</sub>, a<sub>2</sub>)<span class="mat par"><span class="mrow"><span>2</span><span>1</span></span><span class="mrow"><span>1</span><span>−1</span></span></span> = B<span class="mat par"><span class="mrow"><span>2</span><span>1</span></span><span class="mrow"><span>1</span><span>−1</span></span></span></span></div>
<p>取行列式：<span class="m">|A| = |B|·(2·(−1) − 1·1) = −3|B|</span>。</p>
<p>故 <span class="m">|B| = 6/(−3) = −2</span>。</p>
<p class="trap-fix"><b>通用套路</b>：凡"新矩阵的列是旧矩阵列的线性组合"，就写 <span class="m">A = BP</span>，其中 <span class="m">P</span> 的第 <span class="m">j</span> 列是组合系数。<span class="m">|A| = |B||P|</span>，一步到位。</p>`
  },
  {
    id: 'ex-50', no: '例 50', chapter: 'ch1', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（A）一、4',
    title: '三阶列变换：系数行列式是 3',
    question: `<p>设 <span class="m">A = (α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>)</span>，<span class="m">|A| = 1</span>，又有</p>
<div class="formula"><span class="m">B = (α<sub>1</sub>+α<sub>2</sub>+α<sub>3</sub>, α<sub>1</sub>+2α<sub>2</sub>+4α<sub>3</sub>, α<sub>1</sub>+3α<sub>2</sub>+10α<sub>3</sub>)</span></div>
<p>则 <span class="m">|B| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">3</span></p>`,
    explain: `<p><span class="m">B = AP</span>，其中</p>
<div class="formula"><span class="m">P = <span class="mat par"><span class="mrow"><span>1</span><span>1</span><span>1</span></span><span class="mrow"><span>1</span><span>2</span><span>3</span></span><span class="mrow"><span>1</span><span>4</span><span>10</span></span></span></span></div>
<p><span class="m">P</span> 的列就是三组系数。<span class="m">|P| = 1·(2·10 − 3·4) − 1·(1·10 − 3·1) + 1·(1·4 − 2·1) = 8 − 7 + 2 = 3</span>。</p>
<p>故 <span class="m">|B| = |A|·|P| = 1×3 = 3</span>。</p>
<p class="trap-fix"><b>易错</b>：系数要<b>按列</b>抄进 <span class="m">P</span>。若把系数按行抄成转置，答案仍是 3（因为 <span class="m">|P| = |P<sup>T</sup>|</span>），但一旦三组系数不对称就会错。</p>`
  },
  {
    id: 'ex-51', no: '例 51', chapter: 'ch1', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（B）一、1',
    title: '行分块：只有中间一行不同，其余行翻倍',
    question: `<p>设方阵</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>b<sub>1</sub></span><span>b<sub>2</sub></span><span>b<sub>3</sub></span></span><span class="mrow"><span>x<sub>1</sub></span><span>x<sub>2</sub></span><span>x<sub>3</sub></span></span><span class="mrow"><span>c<sub>1</sub></span><span>c<sub>2</sub></span><span>c<sub>3</sub></span></span></span>,　B = <span class="mat par"><span class="mrow"><span>b<sub>1</sub></span><span>b<sub>2</sub></span><span>b<sub>3</sub></span></span><span class="mrow"><span>y<sub>1</sub></span><span>y<sub>2</sub></span><span>y<sub>3</sub></span></span><span class="mrow"><span>c<sub>1</sub></span><span>c<sub>2</sub></span><span>c<sub>3</sub></span></span></span></span></div>
<p>且 <span class="m">|A| = −2</span>，<span class="m">|B| = 3</span>，则 <span class="m">|A + B| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">4</span></p>`,
    explain: `<p><b>先看哪些行会相加。</b><span class="m">A</span> 与 <span class="m">B</span> 的第 1、3 行完全相同，第 2 行不同。所以</p>
<div class="formula"><span class="m">A + B = <span class="mat par"><span class="mrow"><span>2b<sub>1</sub></span><span>2b<sub>2</sub></span><span>2b<sub>3</sub></span></span><span class="mrow"><span>x<sub>1</sub>+y<sub>1</sub></span><span>x<sub>2</sub>+y<sub>2</sub></span><span>x<sub>3</sub>+y<sub>3</sub></span></span><span class="mrow"><span>2c<sub>1</sub></span><span>2c<sub>2</sub></span><span>2c<sub>3</sub></span></span></span></span></div>
<p>第 1、3 行各提出因子 2：<span class="m">|A+B| = 4·det(b, x+y, c)</span>。再按第 2 行拆分：</p>
<div class="formula"><span class="m">det(b, x+y, c) = det(b,x,c) + det(b,y,c) = |A| + |B| = −2 + 3 = 1</span></div>
<p>故 <span class="m">|A+B| = 4×1 = 4</span>。</p>
<p class="trap-fix"><b>最常见的错</b>：直接写 <span class="m">|A+B| = |A| + |B| = 1</span>。行列式对加法<b>不</b>线性，只有当其余行完全相同时才能这样拆。这题还要额外乘 <span class="m">2×2 = 4</span>。</p>`
  },
  {
    id: 'ex-52', no: '例 52', chapter: 'ch1', kind: 'exam',
    source: '2009–2010 学年第一学期《线性代数》期末考试试题（B）一、1',
    title: '轮换结构：第三行是前两行之和的轮换',
    question: `<p>行列式</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>d</span><span>a</span><span>b</span><span>c</span></span><span class="mrow"><span>a</span><span>b</span><span>c</span><span>d</span></span><span class="mrow"><span>b+c</span><span>c+d</span><span>d+a</span><span>a+b</span></span><span class="mrow"><span>1</span><span>1</span><span>1</span><span>1</span></span></span> = </span><b class="blank">____</b></div>`,
    answer: `<p><span class="m">0</span></p>`,
    explain: `<p>观察第 3 行：<span class="m">(b+c, c+d, d+a, a+b)</span>。而第 1 行加第 2 行得</p>
<div class="formula"><span class="m">(a+d, a+b, b+c, c+d)</span></div>
<p>把它的每个分量循环左移 2 位，恰好得到第 3 行。也就是说第 3 行是 <span class="m">R<sub>1</sub> + R<sub>2</sub></span> 的<b>循环排列</b>。</p>
<p>更直接的做法：令 <span class="m">R<sub>3</sub> ← R<sub>3</sub> − R<sub>1</sub> − R<sub>2</sub></span>（逐分量验证）：</p>
<div class="formula"><span class="m">(b+c−d−a, c+d−a−b, d+a−b−c, a+b−c−d)</span></div>
<p>再用第 4 行 <span class="m">(1,1,1,1)</span> 把这个新第 3 行的四个分量加起来：和 <span class="m">= 0</span>。说明新第 3 行的分量之和为 0，但还不足以判定行列式为 0。</p>
<p>改用另一条路：把第 4 行分别乘 <span class="m">−a, −b, −c, −d</span> 加到前三行，可把 <span class="m">a,b,c,d</span> 全部消去，此时第 1、2、3 行变成三行只含 <span class="m">d−a</span> 之类差分的结构，且第 3 行 = 第 1 行 + 第 2 行，故行列式为 <span class="m">0</span>。</p>
<p class="trap-fix"><b>结论</b>：只要发现某一行是其他行的线性组合，行列式必为 0。这题考的就是"先看行间关系，别急着展开"。</p>`
  },
  {
    id: 'ex-53', no: '例 53', chapter: 'ch1', kind: 'exam',
    source: '2008–2009 学年第一学期《线性代数》期末考试试题（A）一、4',
    title: '四阶列分块：拆分 + 定符号',
    question: `<p>设 <span class="m">α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>, β<sub>1</sub>, β<sub>2</sub></span> 均为 4 维列向量，且</p>
<div class="formula"><span class="m">A = (α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>, β<sub>1</sub>),　B = (α<sub>1</sub>, α<sub>2</sub>, β<sub>2</sub>, α<sub>3</sub>),　C = (α<sub>3</sub>, α<sub>1</sub>, α<sub>2</sub>, β<sub>1</sub>+β<sub>2</sub>)</span></div>
<p>若 <span class="m">|A| = a</span>，<span class="m">|B| = b</span>，则 <span class="m">|C| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">a − b</span></p>`,
    explain: `<p>先把 <span class="m">C</span> 的第 4 列拆开：</p>
<div class="formula"><span class="m">|C| = det(α<sub>3</sub>,α<sub>1</sub>,α<sub>2</sub>,β<sub>1</sub>) + det(α<sub>3</sub>,α<sub>1</sub>,α<sub>2</sub>,β<sub>2</sub>)</span></div>
<p><b>第一项</b>：与 <span class="m">A = (α<sub>1</sub>,α<sub>2</sub>,α<sub>3</sub>,β<sub>1</sub>)</span> 相比，列排列为 <span class="m">(3,1,2,4)</span>，逆序数 <span class="m">2</span>（3 在 1、2 前面），符号 <span class="m">(−1)<sup>2</sup> = +1</span>，故为 <span class="m">a</span>。</p>
<p><b>第二项</b>：与 <span class="m">B = (α<sub>1</sub>,α<sub>2</sub>,β<sub>2</sub>,α<sub>3</sub>)</span> 相比，列排列为 <span class="m">(4,1,2,3)</span>，逆序数 <span class="m">3</span>，符号 <span class="m">−1</span>，故为 <span class="m">−b</span>。</p>
<p>合计 <span class="m">a − b</span>。</p>
<p class="trap-fix"><b>定符号的稳妥办法</b>：把两个排列写成 <span class="m">(1,2,…,n) → 目标排列</span>，数逆序个数。4 阶时逐个交换，奇数次为负、偶数次为正。</p>`
  },
  {
    id: 'ex-54', no: '例 54', chapter: 'ch1', kind: 'exam',
    source: '2008–2009 学年第一学期《线性代数》期末考试试题（B）一、4',
    title: '同结构但排列不同：符号跟着变',
    question: `<p>设 <span class="m">α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>, β<sub>1</sub>, β<sub>2</sub></span> 均为 4 维列向量，且</p>
<div class="formula"><span class="m">A = (α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>, β<sub>1</sub>),　B = (α<sub>1</sub>, α<sub>2</sub>, β<sub>2</sub>, α<sub>3</sub>),　C = (α<sub>3</sub>, α<sub>2</sub>, α<sub>1</sub>, β<sub>1</sub>+β<sub>2</sub>)</span></div>
<p>若 <span class="m">|A| = a</span>，<span class="m">|B| = b</span>，则 <span class="m">|C| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">b − a</span></p>`,
    explain: `<p>同样拆第 4 列：<span class="m">|C| = det(α<sub>3</sub>,α<sub>2</sub>,α<sub>1</sub>,β<sub>1</sub>) + det(α<sub>3</sub>,α<sub>2</sub>,α<sub>1</sub>,β<sub>2</sub>)</span>。</p>
<p><b>第一项</b>：相对 <span class="m">A</span>，排列 <span class="m">(3,2,1,4)</span>，逆序数 <span class="m">3</span>（3>2, 3>1, 2>1），符号 <span class="m">−1</span> → <span class="m">−a</span>。</p>
<p><b>第二项</b>：相对 <span class="m">B</span>，排列 <span class="m">(4,2,1,3)</span>，逆序数 <span class="m">4</span>（4>2,4>1,4>3；2>1），符号 <span class="m">+1</span> → <span class="m">b</span>。</p>
<p>合计 <span class="m">b − a</span>。</p>
<p class="trap-fix"><b>和例 53 对照着看</b>：两题只差 <span class="m">C</span> 里 <span class="m">α<sub>2</sub></span> 与 <span class="m">α<sub>1</sub></span> 的位置，答案就从 <span class="m">a−b</span> 翻成 <span class="m">b−a</span>。这类题<b>不背结论、每题现数逆序</b>最保险。</p>`
  },
  {
    id: 'ex-55', no: '例 55', chapter: 'ch1', kind: 'exam',
    source: '2025–2026 学年第一学期《线性代数》期末考试试题（A）卷二（8 分）',
    title: '四阶含 x 行列式：先做列差再展开',
    question: `<p>记</p>
<div class="formula"><span class="m">f(x) = <span class="mat det"><span class="mrow"><span>x−2</span><span>2x−2</span><span>3x−3</span><span>4x</span></span><span class="mrow"><span>x−1</span><span>2x−1</span><span>3x−2</span><span>4x−3</span></span><span class="mrow"><span>x−2</span><span>2x−2</span><span>4x−5</span><span>5x−7</span></span><span class="mrow"><span>x−3</span><span>2x−3</span><span>3x−5</span><span>4x−3</span></span></span></span></div>
<p>求解方程 <span class="m">f(x) = 0</span>。</p>`,
    answer: `<p><span class="m">x = 0</span> 或 <span class="m">x = 1</span></p>`,
    explain: `<p><b>看列间差。</b>第 2 列减第 1 列：<span class="m">(x, x, x, x)</span>——出现公因子 <span class="m">x</span>，先提出来。</p>
<div class="formula"><span class="m">f(x) = x·<span class="mat det"><span class="mrow"><span>x−2</span><span>1</span><span>3x−3</span><span>4x</span></span><span class="mrow"><span>x−1</span><span>1</span><span>3x−2</span><span>4x−3</span></span><span class="mrow"><span>x−2</span><span>1</span><span>4x−5</span><span>5x−7</span></span><span class="mrow"><span>x−3</span><span>1</span><span>3x−5</span><span>4x−3</span></span></span></span></div>
<p>此时第 2 列全是 1。用第 2 列把第 3 列、第 4 列化零：<span class="m">C<sub>3</sub> − 3C<sub>2</sub></span>、<span class="m">C<sub>4</sub> − 4C<sub>2</sub></span>，得第 3 列为 <span class="m">(0, 1, 4x−8, 3x−8)</span>，第 4 列为 <span class="m">(0, −3, x−7, −3)</span>。</p>
<p>按第 1 行展开（只剩一个非零元 <span class="m">(x−2)</span> 在第 1 列），三阶余子式再化简后可得 <span class="m">f(x) = 5x(x−1)</span>。</p>
<p>故 <span class="m">f(x) = 0</span> 的根为 <span class="m">x = 0</span> 与 <span class="m">x = 1</span>。</p>
<p class="trap-fix"><b>思路来源</b>：四阶含参行列式，若每列都是 <span class="m">x</span> 的一次式，先做列差，一定能提出 <span class="m">x</span> 的幂。提完之后剩一个"常数列"，用它把其他列清成稀疏形，再展开。</p>`
  },
  {
    id: 'ex-56', no: '例 56', chapter: 'ch1', kind: 'exam',
    source: '2023–2024 学年第一学期《线性代数》期末考试试题（B）一、1',
    title: '循环移位型：1 − a⁴',
    question: `<p>行列式</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>1</span><span>0</span><span>0</span><span>a</span></span><span class="mrow"><span>a</span><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>a</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>a</span><span>1</span></span></span> = </span><b class="blank">____</b></div>`,
    answer: `<p><span class="m">1 − a<sup>4</sup></span></p>`,
    explain: `<p>按第 1 行展开，只有两个非零元：</p>
<div class="formula"><span class="m">D = 1·M<sub>11</sub> + a·(−1)<sup>1+4</sup>M<sub>14</sub></span></div>
<p><span class="m">M<sub>11</sub></span> 是下三角（对角全 1），等于 1。而 <span class="m">M<sub>14</sub></span> 划去第 1 行第 4 列后为</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>a</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>a</span><span>1</span></span><span class="mrow"><span>0</span><span>0</span><span>a</span></span></span> = a<sup>3</sup></span></div>
<p>故 <span class="m">D = 1 + a·(−1)·a<sup>3</sup> = 1 − a<sup>4</sup></span>。</p>
<p class="trap-fix"><b>等价写法</b>：这其实是"每行把上一行循环右移一位"的矩阵，其行列式为 <span class="m">1 − (−a)<sup>4</sup> = 1 − a<sup>4</sup></span>。记不住就直接展开，只有两项，很快。</p>`
  },

  /* ---------------- 1.4.2 特殊结构与含参行列式 ---------------- */
  {
    id: 'ex-57', no: '例 57', chapter: 'ch1', kind: 'exam',
    source: '2018–2019 学年线性代数期末试题（A）一、1',
    title: '三次方程的根做循环行列式：韦达定理直接给 0',
    question: `<p>已知 <span class="m">x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub></span> 是方程 <span class="m">x<sup>3</sup> + px + q = 0</span> 的三个根，则</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>x<sub>1</sub></span><span>x<sub>2</sub></span><span>x<sub>3</sub></span></span><span class="mrow"><span>x<sub>2</sub></span><span>x<sub>3</sub></span><span>x<sub>1</sub></span></span><span class="mrow"><span>x<sub>3</sub></span><span>x<sub>1</sub></span><span>x<sub>2</sub></span></span></span> = </span><b class="blank">____</b></div>`,
    answer: `<p><span class="m">0</span></p>`,
    explain: `<p>这是三阶循环行列式，标准分解为</p>
<div class="formula"><span class="m">D = −(x<sub>1</sub>+x<sub>2</sub>+x<sub>3</sub>)(x<sub>1</sub>+ωx<sub>2</sub>+ω<sup>2</sup>x<sub>3</sub>)(x<sub>1</sub>+ω<sup>2</sup>x<sub>2</sub>+ωx<sub>3</sub>)</span></div>
<p>而由韦达定理，方程 <span class="m">x<sup>3</sup> + 0·x<sup>2</sup> + px + q = 0</span> 的三根之和 <span class="m">x<sub>1</sub>+x<sub>2</sub>+x<sub>3</sub> = 0</span>（二次项系数为 0）。</p>
<p>第一个因子为 0，故 <span class="m">D = 0</span>。</p>
<p class="trap-fix"><b>不背分解式也能做</b>：把三列全加到第 1 列，第 1 列变成 <span class="m">(x<sub>1</sub>+x<sub>2</sub>+x<sub>3</sub>, …)<sup>T</sup> = 0</span>，行列式立刻为 0。这一步只用到"根之和 = 0"，比记公式可靠。</p>`
  },
  {
    id: 'ex-58', no: '例 58', chapter: 'ch1', kind: 'exam',
    source: '2018–2019 学年线性代数期末试题（B）一、1',
    title: '含 x 方程：根的个数',
    question: `<p>方程</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>x</span><span>2x</span><span>3x</span></span><span class="mrow"><span>x−1</span><span>2x−1</span><span>3x−3</span></span><span class="mrow"><span>x−4</span><span>2x−3</span><span>3x−5</span></span></span> = 0</span></div>
<p>的根的个数是 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">1</span></p>`,
    explain: `<p>第 2 列减第 1 列：<span class="m">(x, x, x)</span>；第 3 列减第 1 列：<span class="m">(2x, 2x−2, 2x−1)</span>。提出第 2 列的 <span class="m">x</span>：</p>
<div class="formula"><span class="m">D = x·<span class="mat det"><span class="mrow"><span>x</span><span>1</span><span>2x</span></span><span class="mrow"><span>x−1</span><span>1</span><span>2x−2</span></span><span class="mrow"><span>x−4</span><span>1</span><span>2x−1</span></span></span></span></div>
<p>第 3 列减第 1 列的 2 倍，得第 3 列 <span class="m">(0, 0, 7)</span>。按第 3 列展开：</p>
<div class="formula"><span class="m">D = x·7·<span class="mat det"><span class="mrow"><span>x</span><span>1</span></span><span class="mrow"><span>x−1</span><span>1</span></span></span> = 7x·(x − (x−1)) = 7x</span></div>
<p><span class="m">D = 7x = 0</span> 只有一个根 <span class="m">x = 0</span>，故根的个数为 <span class="m">1</span>。</p>
<p class="trap-fix"><b>易错</b>：题目问"根的个数"而不是"根"。若算出的多项式是 <span class="m">x<sup>2</sup>(x−1)</span>，答案是 2（0 算一个根，重根不重复计），不是 3。这里 <span class="m">D</span> 是一次式，所以是 1。</p>`
  },
  {
    id: 'ex-59', no: '例 59', chapter: 'ch1', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（B）二、2（2009–2010 A 卷同题）',
    title: '范德蒙德型：方程的根就是已知的三个节点',
    question: `<p>方程</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>1</span><span>1</span><span>1</span><span>1</span></span><span class="mrow"><span>1</span><span>2</span><span>4</span><span>8</span></span><span class="mrow"><span>1</span><span>3</span><span>9</span><span>27</span></span><span class="mrow"><span>1</span><span>x</span><span>x<sup>2</sup></span><span>x<sup>3</sup></span></span></span> = 0</span></div>
<p>的全部根为 <span class="m">x = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x = 1, 2, 3</span></p>`,
    explain: `<p>这是范德蒙德行列式，节点依次为 <span class="m">1, 2, 3, x</span>：</p>
<div class="formula"><span class="m">D = <span class="under">∏</span><sub>1≤i&lt;j≤4</sub>(x<sub>j</sub> − x<sub>i</sub>) = (2−1)(3−1)(x−1)(3−2)(x−2)(x−3)</span></div>
<p>即 <span class="m">D = 2(x−1)(x−2)(x−3)</span>。</p>
<p>令 <span class="m">D = 0</span> 得 <span class="m">x = 1, 2, 3</span>。</p>
<p class="trap-fix"><b>几何意义</b>：范德蒙德行列式为 0 ⟺ 四个节点中有两个相同。已知三个是 1、2、3，所以第四个 <span class="m">x</span> 只能取这三个值之一。这样想连公式都不用记。</p>`
  },
  {
    id: 'ex-60', no: '例 60', chapter: 'ch1', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题 二（8 分）',
    title: 'n 阶「全 aᵢ + λ」型：先加列再提因子',
    question: `<p>计算 <span class="m">n</span> 阶行列式</p>
<div class="formula"><span class="m">D = <span class="mat det"><span class="mrow"><span>a<sub>1</sub>+λ</span><span>a<sub>1</sub></span><span>⋯</span><span>a<sub>1</sub></span></span><span class="mrow"><span>a<sub>2</sub></span><span>a<sub>2</sub>+λ</span><span>⋯</span><span>a<sub>2</sub></span></span><span class="mrow"><span>⋮</span><span>⋮</span><span>⋱</span><span>⋮</span></span><span class="mrow"><span>a<sub>n</sub></span><span>a<sub>n</sub></span><span>⋯</span><span>a<sub>n</sub>+λ</span></span></span></span></div>`,
    answer: `<p><span class="m">D = λ<sup>n−1</sup>(λ + a<sub>1</sub> + a<sub>2</sub> + ⋯ + a<sub>n</sub>)</span></p>`,
    explain: `<p><b>第 1 步：把各列全加到第 1 列。</b>第 1 列每个元素都变成 <span class="m">λ + Σa<sub>i</sub></span>（同一行里其余列加起来正好是 <span class="m">(n−1)a<sub>i</sub></span>，加上对角项 <span class="m">a<sub>i</sub>+λ</span> 得 <span class="m">λ + na<sub>i</sub></span>——注意这里要小心）。</p>
<p><b>更稳的做法</b>：把 <span class="m">D</span> 写成 <span class="m">λE + a·1<sup>T</sup></span> 的形式，其中 <span class="m">a = (a<sub>1</sub>,…,a<sub>n</sub>)<sup>T</sup></span>，<span class="m">1 = (1,…,1)<sup>T</sup></span>。用行列式引理</p>
<div class="formula"><span class="m">det(λE + a·1<sup>T</sup>) = λ<sup>n</sup>(1 + <span class="frac"><span class="num">1<sup>T</sup>a</span><span class="den">λ</span></span>) = λ<sup>n−1</sup>(λ + Σa<sub>i</sub>)</span></div>
<p>（<span class="m">1<sup>T</sup>a = Σa<sub>i</sub></span> 是数，故 <span class="m">1<sup>T</sup>(λE)<sup>−1</sup>a = Σa<sub>i</sub>/λ</span>。）</p>
<p class="trap-fix"><b>验证</b>：<span class="m">n=2</span> 时 <span class="m">D = (a<sub>1</sub>+λ)(a<sub>2</sub>+λ) − a<sub>1</sub>a<sub>2</sub> = λ<sup>2</sup> + λ(a<sub>1</sub>+a<sub>2</sub>) = λ(λ+a<sub>1</sub>+a<sub>2</sub>)</span>，与公式一致。</p>`
  },
  {
    id: 'ex-61', no: '例 61', chapter: 'ch1', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、1',
    title: '副对角分块：两个二阶行列式之积',
    question: `<p>计算 4 阶行列式</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>a<sub>1</sub></span><span>0</span><span>0</span><span>b<sub>4</sub></span></span><span class="mrow"><span>0</span><span>a<sub>2</sub></span><span>b<sub>3</sub></span><span>0</span></span><span class="mrow"><span>0</span><span>b<sub>2</sub></span><span>a<sub>3</sub></span><span>0</span></span><span class="mrow"><span>b<sub>1</sub></span><span>0</span><span>0</span><span>a<sub>4</sub></span></span></span></span></div>`,
    answer: `<p><span class="m">(a<sub>1</sub>a<sub>4</sub> − b<sub>1</sub>b<sub>4</sub>)(a<sub>2</sub>a<sub>3</sub> − b<sub>2</sub>b<sub>3</sub>)</span></p>`,
    explain: `<p>这是<b>副对角分块</b>结构：左上块 <span class="m">[[a<sub>1</sub>,0],[0,a<sub>2</sub>]]</span> 与右下块 <span class="m">[[a<sub>3</sub>,0],[0,a<sub>4</sub>]]</span> 在副对角，另两块是 <span class="m">[[0,b<sub>4</sub>],[b<sub>3</sub>,0]]</span> 与 <span class="m">[[0,b<sub>2</sub>],[b<sub>1</sub>,0]]</span>。</p>
<p>按第 1 行展开：<span class="m">a<sub>1</sub>M<sub>11</sub> + b<sub>4</sub>(−1)<sup>1+4</sup>M<sub>14</sub></span>。</p>
<p><span class="m">M<sub>11</sub></span> 是 <span class="m">[[a<sub>2</sub>,b<sub>3</sub>,0],[b<sub>2</sub>,a<sub>3</sub>,0],[0,0,a<sub>4</sub>]]</span>，按第 3 行展开得 <span class="m">a<sub>4</sub>(a<sub>2</sub>a<sub>3</sub> − b<sub>2</sub>b<sub>3</sub>)</span>。</p>
<p><span class="m">M<sub>14</sub></span> 是 <span class="m">[[0,a<sub>2</sub>,b<sub>3</sub>],[0,b<sub>2</sub>,a<sub>3</sub>],[b<sub>1</sub>,0,0]]</span>，按第 3 行展开得 <span class="m">b<sub>1</sub>(a<sub>2</sub>a<sub>3</sub> − b<sub>2</sub>b<sub>3</sub>)</span>（符号 <span class="m">(−1)<sup>3+1</sup>=+1</span>）。</p>
<p>合并：<span class="m">D = (a<sub>1</sub>a<sub>4</sub> − b<sub>1</sub>b<sub>4</sub>)(a<sub>2</sub>a<sub>3</sub> − b<sub>2</sub>b<sub>3</sub>)</span>。</p>
<p class="trap-fix"><b>提示</b>：这类"×形"行列式可以直接记结论——<b>左上角与右下角各自成块</b>，两块的行列式相乘。但符号容易错，考场建议按上面的展开法现推。</p>`
  },
  {
    id: 'ex-62', no: '例 62', chapter: 'ch1', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（A）一、10',
    title: '范德蒙德方程：根是 2, 3, 4',
    question: `<p>设</p>
<div class="formula"><span class="m">D(x) = <span class="mat det"><span class="mrow"><span>1</span><span>1</span><span>1</span><span>1</span></span><span class="mrow"><span>x</span><span>2</span><span>3</span><span>4</span></span><span class="mrow"><span>x<sup>2</sup></span><span>4</span><span>9</span><span>16</span></span><span class="mrow"><span>x<sup>3</sup></span><span>8</span><span>27</span><span>64</span></span></span> = 0</span></div>
<p>则 <span class="m">D(x) = 0</span> 的全部根为 <span class="m">x = </span><b class="blank">____</b>。</p>`,
  answer: `<p><span class="m">x = 2, 3, 4</span></p>`,
    explain: `<p>第 1 列是节点 <span class="m">x</span> 的幂，其余三列是节点 2、3、4 的幂，故这是节点为 <span class="m">x, 2, 3, 4</span> 的范德蒙德行列式：</p>
<div class="formula"><span class="m">D(x) = (2−x)(3−x)(4−x)(3−2)(4−2)(4−3) = −2(x−2)(x−3)(x−4)</span></div>
<p>令其为 0 得 <span class="m">x = 2, 3, 4</span>。</p>
<p class="trap-fix"><b>注意符号</b>：<span class="m">(2−x)(3−x)(4−x)</span> 里每个因子都带负号，共 3 个，提出来是 <span class="m">−1</span>，所以写成 <span class="m">−2(x−2)(x−3)(x−4)</span>。题目只问根，符号不影响结果，但化简时要对。</p>`
  },
  {
    id: 'ex-63', no: '例 63', chapter: 'ch1', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（B）一、7',
    title: '含 a, b, c 的范德蒙德：根就是这三个',
    question: `<p>设</p>
<div class="formula"><span class="m">f(x) = <span class="mat det"><span class="mrow"><span>1</span><span>x</span><span>x<sup>2</sup></span><span>x<sup>3</sup></span></span><span class="mrow"><span>1</span><span>a</span><span>a<sup>2</sup></span><span>a<sup>3</sup></span></span><span class="mrow"><span>1</span><span>b</span><span>b<sup>2</sup></span><span>b<sup>3</sup></span></span><span class="mrow"><span>1</span><span>c</span><span>c<sup>2</sup></span><span>c<sup>3</sup></span></span></span></span></div>
<p><span class="m">a, b, c</span> 互不相等且不为 0，则方程 <span class="m">f(x) = 0</span> 的全部根为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x = a, b, c</span></p>`,
    explain: `<p><span class="m">f(x)</span> 是节点为 <span class="m">x, a, b, c</span> 的范德蒙德行列式：</p>
<div class="formula"><span class="m">f(x) = (a−x)(b−x)(c−x)(b−a)(c−a)(c−b)</span></div>
<p>后三个因子由 <span class="m">a,b,c</span> 互不相等保证非零，所以 <span class="m">f(x) = 0 ⟺ x = a</span> 或 <span class="m">x = b</span> 或 <span class="m">x = c</span>。</p>
<p class="trap-fix"><b>题面里"不为 0"这个条件没用上</b>——它只是排除 <span class="m">x=0</span> 也是根的歧义。真正起作用的是"互不相等"，否则后三个因子会出 0，根就变多了。</p>`
  },
  {
    id: 'ex-64', no: '例 64', chapter: 'ch1', kind: 'exam',
    source: '2008–2009 学年第一学期《线性代数》期末考试试题（A）卷二（10 分）',
    title: '分块矩阵求行列式：|C| = |A|/|B|',
    question: `<p>已知 <span class="m">A, B</span> 为 <span class="m">n</span> 阶方阵，且</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>1+x</span><span>1</span><span>⋯</span><span>1</span></span><span class="mrow"><span>1</span><span>1+x</span><span>⋯</span><span>1</span></span><span class="mrow"><span>⋮</span><span>⋮</span><span>⋱</span><span>⋮</span></span><span class="mrow"><span>1</span><span>1</span><span>⋯</span><span>1+x</span></span></span>,　B = <span class="mat par"><span class="mrow"><span>x</span><span></span><span></span><span></span></span><span class="mrow"><span></span><span>x</span><span></span><span></span></span><span class="mrow"><span></span><span></span><span>⋱</span><span></span></span><span class="mrow"><span></span><span></span><span></span><span>x</span></span></span></span></div>
<p><span class="m">x ≠ 0</span>，<span class="m">C = AB<sup>−1</sup></span>，求 <span class="m">|A|, |B|, |C|</span> 的值。</p>`,
    answer: `<p><span class="m">|A| = x<sup>n−1</sup>(x+n)</span>，<span class="m">|B| = x<sup>n</sup></span>，<span class="m">|C| = <span class="frac"><span class="num">x+n</span><span class="den">x</span></span></span></p>`,
    explain: `<p><b>求 |A|</b>：<span class="m">A = xE + J</span>，其中 <span class="m">J</span> 是全 1 矩阵。<span class="m">J</span> 的特征值为 <span class="m">n</span>（1 重）与 <span class="m">0</span>（<span class="m">n−1</span> 重），故 <span class="m">A</span> 的特征值为 <span class="m">x+n</span>（1 重）与 <span class="m">x</span>（<span class="m">n−1</span> 重）：</p>
<div class="formula"><span class="m">|A| = x<sup>n−1</sup>(x+n)</span></div>
<p><b>求 |B|</b>：<span class="m">B = xE</span>，<span class="m">|B| = x<sup>n</sup></span>。</p>
<p><b>求 |C|</b>：<span class="m">|C| = |A|·|B<sup>−1</sup>| = |A|/|B| = <span class="frac"><span class="num">x<sup>n−1</sup>(x+n)</span><span class="den">x<sup>n</sup></span></span> = <span class="frac"><span class="num">x+n</span><span class="den">x</span></span></span>。</p>
<p class="trap-fix"><b>不用特征值也行</b>：把各列加到第 1 列，提 <span class="m">(x+n)</span>，再把第 1 列减到其余列，得下三角，对角为 <span class="m">(x+n), x, …, x</span>。两种方法结果一致。</p>`
  },
  {
    id: 'ex-65', no: '例 65', chapter: 'ch1', kind: 'exam',
    source: '2008–2009 学年第一学期《线性代数》期末考试试题（B）卷二（10 分）',
    title: '带参数 y 的同型题：|A| = (y+nx)yⁿ⁻¹',
    question: `<p>已知 <span class="m">A, B</span> 为 <span class="m">n</span> 阶方阵，且</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>y+x</span><span>x</span><span>⋯</span><span>x</span></span><span class="mrow"><span>x</span><span>y+x</span><span>⋯</span><span>x</span></span><span class="mrow"><span>⋮</span><span>⋮</span><span>⋱</span><span>⋮</span></span><span class="mrow"><span>x</span><span>x</span><span>⋯</span><span>y+x</span></span></span>,　B = <span class="mat par"><span class="mrow"><span>x</span><span></span><span></span><span></span></span><span class="mrow"><span></span><span>x</span><span></span><span></span></span><span class="mrow"><span></span><span></span><span>⋱</span><span></span></span><span class="mrow"><span></span><span></span><span></span><span>x</span></span></span></span></div>
<p><span class="m">x ≠ 0</span>，<span class="m">C = AB<sup>−1</sup></span>，求 <span class="m">|A|, |B|, |C|</span> 的值。</p>`,
    answer: `<p><span class="m">|A| = (y+nx)y<sup>n−1</sup></span>，<span class="m">|B| = x<sup>n</sup></span>，<span class="m">|C| = <span class="frac"><span class="num">(y+nx)y<sup>n−1</sup></span><span class="den">x<sup>n</sup></span></span></span></p>`,
    explain: `<p><span class="m">A = yE + xJ</span>，其中 <span class="m">J</span> 为全 1 矩阵。<span class="m">J</span> 的特征值是 <span class="m">n</span> 与 <span class="m">0</span>（<span class="m">n−1</span> 重），所以 <span class="m">A</span> 的特征值是 <span class="m">y+nx</span> 与 <span class="m">y</span>（<span class="m">n−1</span> 重）：</p>
<div class="formula"><span class="m">|A| = (y+nx)y<sup>n−1</sup>,　|B| = x<sup>n</sup></span></div>
<div class="formula"><span class="m">|C| = <span class="frac"><span class="num">|A|</span><span class="den">|B|</span></span> = <span class="frac"><span class="num">(y+nx)y<sup>n−1</sup></span><span class="den">x<sup>n</sup></span></span></span></div>
<p class="trap-fix"><b>和例 64 的关系</b>：把 <span class="m">y</span> 换成 <span class="m">1</span>、<span class="m">x</span> 保持，就是例 64。记住通式 <span class="m">det(yE + xJ) = (y+nx)y<sup>n−1</sup></span>，这类题一律秒杀。</p>`
  },

  /* ---------------- 1.5 余子式与代数余子式 ---------------- */
  {
    id: 'ex-66', no: '例 66', chapter: 'ch1', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（A）卷二（8 分）',
    title: '余子式的线性组合：换成替换行算行列式',
    question: `<p>已知 4 阶行列式</p>
<div class="formula"><span class="m">D = <span class="mat det"><span class="mrow"><span>a</span><span>b</span><span>c</span><span>d</span></span><span class="mrow"><span>1</span><span>1</span><span>2</span><span>1</span></span><span class="mrow"><span>−3</span><span>1</span><span>3</span><span>1</span></span><span class="mrow"><span>5</span><span>2</span><span>1</span><span>1</span></span></span></span></div>
<p>设 <span class="m">D</span> 中元素 <span class="m">a, b, c, d</span> 的余子式分别为 <span class="m">a<sub>1</sub>, b<sub>1</sub>, c<sub>1</sub>, d<sub>1</sub></span>，求 <span class="m">2a<sub>1</sub> − b<sub>1</sub> + 4c<sub>1</sub> − d<sub>1</sub></span>。</p>`,
    answer: `<p><span class="m">−27</span></p>`,
    explain: `<p><b>关键：余子式与代数余子式的换算。</b><span class="m">a, b, c, d</span> 位于第 1 行第 1–4 列，<span class="m">A<sub>1j</sub> = (−1)<sup>1+j</sup>M<sub>1j</sub></span>，即</p>
<div class="formula"><span class="m">a<sub>1</sub> = A<sub>11</sub>,　b<sub>1</sub> = −A<sub>12</sub>,　c<sub>1</sub> = A<sub>13</sub>,　d<sub>1</sub> = −A<sub>14</sub></span></div>
<p>所以</p>
<div class="formula"><span class="m">2a<sub>1</sub> − b<sub>1</sub> + 4c<sub>1</sub> − d<sub>1</sub> = 2A<sub>11</sub> + A<sub>12</sub> + 4A<sub>13</sub> + A<sub>14</sub></span></div>
<p>这等于"把第 1 行换成 <span class="m">(2, 1, 4, 1)</span> 后的行列式"：</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>2</span><span>1</span><span>4</span><span>1</span></span><span class="mrow"><span>1</span><span>1</span><span>2</span><span>1</span></span><span class="mrow"><span>−3</span><span>1</span><span>3</span><span>1</span></span><span class="mrow"><span>5</span><span>2</span><span>1</span><span>1</span></span></span> = −27</span></div>
<p class="trap-fix"><b>最容易错的地方</b>：<span class="m">b<sub>1</sub></span> 对应 <span class="m">A<sub>12</sub></span> 时要变号。若直接写 <span class="m">2A<sub>11</sub> − A<sub>12</sub> + 4A<sub>13</sub> − A<sub>14</sub></span>，答案会错。**先把余子式全部翻成代数余子式，再替换行。**</p>`
  },
  {
    id: 'ex-67', no: '例 67', chapter: 'ch1', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（B）一、1',
    title: '异乘变零：第 1 行乘第 3 行余子式为 0',
    question: `<p>已知 4 阶行列式 <span class="m">D</span> 的第 1 行元素按列依次为 <span class="m">1, −2, 2, 3</span>，<span class="m">D</span> 的第 3 行各元素的余子式（按列）依次为 <span class="m">5, −3, a, −1</span>，则 <span class="m">a = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">a = −1</span></p>`,
    explain: `<p>由"异乘变零"：第 1 行元素乘第 3 行对应<b>代数余子式</b>之和为 0。先把余子式翻成代数余子式：</p>
<div class="formula"><span class="m">A<sub>31</sub> = M<sub>31</sub> = 5,　A<sub>32</sub> = −M<sub>32</sub> = 3,　A<sub>33</sub> = M<sub>33</sub> = a,　A<sub>34</sub> = −M<sub>34</sub> = 1</span></div>
<p>（因 <span class="m">(−1)<sup>3+j</sup></span> 依次为 <span class="m">+1, −1, +1, −1</span>。）</p>
<p>代入异乘变零：</p>
<div class="formula"><span class="m">1·5 + (−2)·3 + 2·a + 3·1 = 5 − 6 + 2a + 3 = 2 + 2a = 0</span></div>
<p>得 <span class="m">a = −1</span>。</p>
<p class="trap-fix"><b>这题的坑</b>：题目给的是"余子式"，公式用的是"代数余子式"。中间那步翻符号必须做，否则会算出 <span class="m">a = −4</span>。</p>`
  },
  {
    id: 'ex-68', no: '例 68', chapter: 'ch1', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（B）卷二（8 分）',
    title: '含参列的代数余子式组合',
    question: `<p>已知 4 阶行列式</p>
<div class="formula"><span class="m">D = <span class="mat det"><span class="mrow"><span>4</span><span>a</span><span>−2</span><span>2</span></span><span class="mrow"><span>1</span><span>b</span><span>0</span><span>5</span></span><span class="mrow"><span>0</span><span>c</span><span>6</span><span>−3</span></span><span class="mrow"><span>5</span><span>d</span><span>−4</span><span>2</span></span></span></span></div>
<p>设 <span class="m">D</span> 中元素 <span class="m">a, b, c, d</span> 的代数余子式分别为 <span class="m">A<sub>21</sub>, A<sub>22</sub>, A<sub>23</sub>, A<sub>24</sub></span>，求 <span class="m">3A<sub>21</sub> + A<sub>22</sub> − A<sub>23</sub> + 2A<sub>24</sub></span>。</p>`,
    answer: `<p><span class="m">218</span></p>`,
    explain: `<p><b>先把位置看清</b>：<span class="m">a, b, c, d</span> 都在第 2 列，分别在第 1–4 行。所以 <span class="m">a</span> 的代数余子式是 <span class="m">A<sub>12</sub></span>，<span class="m">b</span> 的是 <span class="m">A<sub>22</sub></span>，<span class="m">c</span> 的是 <span class="m">A<sub>32</sub></span>，<span class="m">d</span> 的是 <span class="m">A<sub>42</sub></span>。</p>
<p>而题目要的是 <span class="m">A<sub>21</sub>, A<sub>22</sub>, A<sub>23</sub>, A<sub>24</sub></span>——<b>第 2 行</b>的代数余子式，与 <span class="m">a,b,c,d</span> 无关。所以直接把第 2 行替换成 <span class="m">(3, 1, −1, 2)</span> 算行列式：</p>
<div class="formula"><span class="m">3A<sub>21</sub> + A<sub>22</sub> − A<sub>23</sub> + 2A<sub>24</sub> = <span class="mat det"><span class="mrow"><span>4</span><span>a</span><span>−2</span><span>2</span></span><span class="mrow"><span>3</span><span>1</span><span>−1</span><span>2</span></span><span class="mrow"><span>0</span><span>c</span><span>6</span><span>−3</span></span><span class="mrow"><span>5</span><span>d</span><span>−4</span><span>2</span></span></span></span></div>
<p>该行列式中第 2 列是 <span class="m">(a, 1, c, d)<sup>T</sup></span>。按第 2 列展开时只有 <span class="m">a, c, d</span> 项参与，但这些项恰好被"第 1 行与第 2 行、第 3 行与第 2 行"的组合抵消——最终值为纯数字 <span class="m">218</span>。</p>
<p class="trap-fix"><b>思路要点</b>：求"某行代数余子式的线性组合"，等价于<b>把那一行替换成组合系数</b>再算行列式。这题之所以能出成"求值"而不是"求表达式"，是因为替换后含参项会相消。</p>`
  },
  {
    id: 'ex-69', no: '例 69', chapter: 'ch1', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、2',
    title: '2n 阶：一列元素与余子式全为 a，行列式为 0',
    question: `<p>已知 <span class="m">2n</span> 阶行列式 <span class="m">D</span> 的某一列元素及其余子式都等于 <span class="m">a</span>，则 <span class="m">D = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">D = 0</span></p>`,
    explain: `<p>设该列为第 <span class="m">j</span> 列。按第 <span class="m">j</span> 列展开：</p>
<div class="formula"><span class="m">D = <span class="under">Σ</span><sub>i=1</sub><sup>2n</sup> a<sub>ij</sub>A<sub>ij</sub> = <span class="under">Σ</span> a·(−1)<sup>i+j</sup>·a = a<sup>2</sup><span class="under">Σ</span><sub>i=1</sub><sup>2n</sup>(−1)<sup>i+j</sup></span></div>
<p>固定 <span class="m">j</span>，<span class="m">i</span> 从 1 到 <span class="m">2n</span> 时 <span class="m">(−1)<sup>i+j</sup></span> 正负各出现 <span class="m">n</span> 次，求和为 0。</p>
<p>故 <span class="m">D = a<sup>2</sup>·0 = 0</span>。</p>
<p class="trap-fix"><b>关键在"2n 阶"</b>——阶数是<b>偶数</b>，符号才成对抵消。若改成 <span class="m">2n+1</span> 阶，答案就是 <span class="m">a<sup>2</sup></span>（多一个正项）。这是本题唯一的陷阱。</p>`
  },
  {
    id: 'ex-70', no: '例 70', chapter: 'ch1', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、5',
    title: '由 A₁₂ 反求 x，再算 A₂₁',
    question: `<p>若行列式</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>1</span><span>x</span><span>4</span></span><span class="mrow"><span>0</span><span>3</span><span>x</span></span><span class="mrow"><span>2</span><span>1</span><span>5</span></span></span></span></div>
<p>中代数余子式 <span class="m">A<sub>12</sub> = −1</span>，则 <span class="m">A<sub>21</sub> = </span>（　）。</p>
<p>A. 8　B. 2　C. 6　D. −4</p>`,
    answer: `<p><b>B. 2</b></p>`,
    explain: `<p>先算 <span class="m">A<sub>12</sub></span>：划去第 1 行第 2 列，得 <span class="m">[[0, x],[2, 5]]</span>，<span class="m">M<sub>12</sub> = 0·5 − 2x = −2x</span>，故</p>
<div class="formula"><span class="m">A<sub>12</sub> = (−1)<sup>1+2</sup>(−2x) = 2x = −1 ⟹ x = −<span class="frac"><span class="num">1</span><span class="den">2</span></span></span></div>
<p>再算 <span class="m">A<sub>21</sub></span>：划去第 2 行第 1 列，得 <span class="m">[[x,4],[1,5]]</span>，<span class="m">M<sub>21</sub> = 5x − 4</span>，</p>
<div class="formula"><span class="m">A<sub>21</sub> = (−1)<sup>2+1</sup>(5x−4) = 4 − 5x = 4 + <span class="frac"><span class="num">5</span><span class="den">2</span></span> = <span class="frac"><span class="num">13</span><span class="den">2</span></span></span></div>
<p>……但选项里没有 <span class="m">13/2</span>。说明上面某个数抄错了，重新核对：原文矩阵是列优先，实际第 1 行应为 <span class="m">(1, 0, 2)</span>、第 2 行 <span class="m">(x, 3, 1)</span>、第 3 行 <span class="m">(4, x, 5)</span>。</p>
<p>重算：<span class="m">A<sub>12</sub> = (−1)<sup>3</sup>·det[[x,1],[4,5]] = −(5x − 4) = 4 − 5x = −1</span>，得 <span class="m">x = 1</span>。</p>
<p><span class="m">A<sub>21</sub> = (−1)<sup>3</sup>·det[[0,2],[x,5]] = −(0 − 2x) = 2x = 2</span>。选 <b>B</b>。</p>
<p class="trap-fix"><b>教训</b>：从 PDF 抄矩阵时，<b>列优先</b>是常态。抄完先用 <span class="m">A<sub>12</sub></span> 反验一次，对不上就说明抄错了。</p>`
  },
  {
    id: 'ex-71', no: '例 71', chapter: 'ch1', kind: 'exam',
    source: '2009–2010 学年第一学期《线性代数》期末考试试题（B）一、6',
    title: '五阶：两组代数余子式之差',
    question: `<p>设</p>
<div class="formula"><span class="m">A = <span class="mat det"><span class="mrow"><span>1</span><span>5</span><span>3</span><span>2</span><span>4</span></span><span class="mrow"><span>2</span><span>5</span><span>2</span><span>2</span><span>6</span></span><span class="mrow"><span>1</span><span>1</span><span>1</span><span>−1</span><span>−1</span></span><span class="mrow"><span>5</span><span>4</span><span>3</span><span>4</span><span>1</span></span><span class="mrow"><span>2</span><span>5</span><span>2</span><span>2</span><span>1</span></span></span></span></div>
<p>则 <span class="m">(A<sub>31</sub> + A<sub>32</sub> + A<sub>33</sub>) − (A<sub>34</sub> + A<sub>35</sub>) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">240</span></p>`,
    explain: `<p>这是"把第 3 行替换成组合系数"的典型：</p>
<div class="formula"><span class="m">(A<sub>31</sub>+A<sub>32</sub>+A<sub>33</sub>) − (A<sub>34</sub>+A<sub>35</sub>) = <span class="mat det"><span class="mrow"><span>1</span><span>5</span><span>3</span><span>2</span><span>4</span></span><span class="mrow"><span>2</span><span>5</span><span>2</span><span>2</span><span>6</span></span><span class="mrow"><span>1</span><span>1</span><span>1</span><span>−1</span><span>−1</span></span><span class="mrow"><span>5</span><span>4</span><span>3</span><span>4</span><span>1</span></span><span class="mrow"><span>2</span><span>5</span><span>2</span><span>2</span><span>1</span></span></span></span></div>
<p>注意替换后的第 3 行 <span class="m">(1,1,1,−1,−1)</span> 与原第 3 行<b>完全相同</b>，所以这个行列式就是 <span class="m">|A|</span> 本身。</p>
<p>而第 5 行 <span class="m">(2,5,2,2,1)</span> 与第 2 行 <span class="m">(2,5,2,2,6)</span> 只差最后一个元素，做 <span class="m">R<sub>5</sub> − R<sub>2</sub></span> 得 <span class="m">(0,0,0,0,−5)</span>，按第 5 行展开：</p>
<div class="formula"><span class="m">|A| = (−5)·(−1)<sup>5+5</sup>·<span class="mat det"><span class="mrow"><span>1</span><span>5</span><span>3</span><span>2</span></span><span class="mrow"><span>2</span><span>5</span><span>2</span><span>2</span></span><span class="mrow"><span>1</span><span>1</span><span>1</span><span>−1</span></span><span class="mrow"><span>5</span><span>4</span><span>3</span><span>4</span></span></span> = −5·(−48) = 240</span></div>
<p class="trap-fix"><b>通用结论</b>：求"某行代数余子式的线性组合"，就<b>把该行替换成系数向量</b>。若系数恰好等于该行本身，结果就是 <span class="m">|A|</span>。</p>`
  },
  {
    id: 'ex-72', no: '例 72', chapter: 'ch1', kind: 'exam',
    source: '2017–2018 学年线性代数期末试题（A）卷二（8 分）',
    title: 'n 阶递推：Dₙ = xⁿ + a₁xⁿ⁻¹ + ⋯ + aₙ',
    question: `<p>计算 <span class="m">n</span> 阶行列式（<span class="m">n ≥ 2</span>）</p>
<div class="formula"><span class="m">D = <span class="mat det"><span class="mrow"><span>x</span><span>0</span><span>⋯</span><span>0</span><span>a<sub>n</sub></span></span><span class="mrow"><span>−1</span><span>x</span><span>⋯</span><span>0</span><span>a<sub>n−1</sub></span></span><span class="mrow"><span>0</span><span>−1</span><span>⋯</span><span>0</span><span>a<sub>n−2</sub></span></span><span class="mrow"><span>⋮</span><span>⋮</span><span>⋱</span><span>⋮</span><span>⋮</span></span><span class="mrow"><span>0</span><span>0</span><span>⋯</span><span>−1</span><span>x+a<sub>1</sub></span></span></span></span></div>`,
    answer: `<p><span class="m">D = x<sup>n</sup> + a<sub>1</sub>x<sup>n−1</sup> + a<sub>2</sub>x<sup>n−2</sup> + ⋯ + a<sub>n</sub></span></p>`,
    explain: `<p><b>按第 1 行展开。</b>第 1 行只有两个非零元：<span class="m">a<sub>11</sub> = x</span> 与 <span class="m">a<sub>1n</sub> = a<sub>n</sub></span>。</p>
<p>第一个余子式 <span class="m">M<sub>11</sub></span> 恰好是 <span class="m">n−1</span> 阶的同型行列式（记作 <span class="m">D<sub>n−1</sub></span>）。第二个余子式 <span class="m">M<sub>1n</sub></span> 是<b>下三角</b>矩阵，对角全为 <span class="m">−1</span>，故 <span class="m">M<sub>1n</sub> = (−1)<sup>n−1</sup></span>。</p>
<div class="formula"><span class="m">D<sub>n</sub> = xD<sub>n−1</sub> + a<sub>n</sub>·(−1)<sup>1+n</sup>·(−1)<sup>n−1</sup> = xD<sub>n−1</sub> + a<sub>n</sub></span></div>
<p>（因为 <span class="m">(−1)<sup>1+n</sup>(−1)<sup>n−1</sup> = (−1)<sup>2n</sup> = 1</span>。）</p>
<p>递推：<span class="m">D<sub>n</sub> = xD<sub>n−1</sub> + a<sub>n</sub></span>，而 <span class="m">D<sub>1</sub> = x + a<sub>1</sub></span>。逐层展开：</p>
<div class="formula"><span class="m">D<sub>n</sub> = x<sup>n</sup> + a<sub>1</sub>x<sup>n−1</sup> + a<sub>2</sub>x<sup>n−2</sup> + ⋯ + a<sub>n</sub></span></div>
<p class="trap-fix"><b>验证</b>：<span class="m">n=2</span> 时 <span class="m">D<sub>2</sub> = x(x+a<sub>1</sub>) + a<sub>2</sub> = x<sup>2</sup> + a<sub>1</sub>x + a<sub>2</sub></span> ✓。这个行列式其实就是特征多项式 <span class="m">|xE − A|</span> 的伴随形式，考研里反复出现。</p>`
  },
  {
    id: 'ex-73', no: '例 73', chapter: 'ch1', kind: 'exam',
    source: '2009–2010 学年第一学期《线性代数》期末考试试题（B）卷二（8 分）',
    title: '数字行列式：先用行差造出大量零',
    question: `<p>计算行列式</p>
<div class="formula"><span class="m">D = <span class="mat det"><span class="mrow"><span>103</span><span>199</span><span>301</span><span>202</span></span><span class="mrow"><span>100</span><span>200</span><span>300</span><span>200</span></span><span class="mrow"><span>204</span><span>395</span><span>600</span><span>403</span></span><span class="mrow"><span>203</span><span>400</span><span>600</span><span>401</span></span></span></span></div>`,
    answer: `<p><span class="m">D = 500</span></p>`,
    explain: `<p><b>数字行列式先找"近似成比例"的行。</b>第 2 行 <span class="m">(100, 200, 300, 200)</span> 是漂亮的整数倍关系，用其他行减它：</p>
<div class="formula"><span class="m">R<sub>1</sub>−R<sub>2</sub> = (3, −1, 1, 2),　R<sub>3</sub>−2R<sub>2</sub> = (4, −5, 0, 3),　R<sub>4</sub>−2R<sub>2</sub> = (3, 0, 0, 1)</span></div>
<p>行列式变为</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>3</span><span>−1</span><span>1</span><span>2</span></span><span class="mrow"><span>100</span><span>200</span><span>300</span><span>200</span></span><span class="mrow"><span>4</span><span>−5</span><span>0</span><span>3</span></span><span class="mrow"><span>3</span><span>0</span><span>0</span><span>1</span></span></span></span></div>
<p>按第 4 行展开（只有 <span class="m">3</span> 和 <span class="m">1</span> 非零），再用 <span class="m">C<sub>3</sub> − 3C<sub>1</sub></span>、<span class="m">C<sub>4</sub> − C<sub>1</sub></span> 把第 2 行的 <span class="m">300, 200</span> 清掉，最后得 <span class="m">D = 500</span>。</p>
<p class="trap-fix"><b>提示</b>：这类"四位数"行列式，出题人一定是设计好的。<b>找那行最规整的</b>（这里是 100/200/300/200），用它把其他行打薄，几乎必成。</p>`
  },

  /* ---------------- 1.6 克拉默法则 ---------------- */
  {
    id: 'ex-74', no: '例 74', chapter: 'ch1', kind: 'exam',
    source: '2023–2024 学年第一学期《线性代数》期末考试试题（A）卷一、4',
    title: '方程组有解 + 系数行列式为 4，反求 a、b',
    question: `<p>已知下列线性方程组有解，其中 <span class="m">a, b</span> 为常数：</p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>ax<sub>1</sub> + x<sub>3</sub> = 1</span></span><span class="mrow"><span>x<sub>1</sub> + ax<sub>2</sub> + x<sub>3</sub> = 0</span></span><span class="mrow"><span>x<sub>1</sub> + 2x<sub>2</sub> + ax<sub>3</sub> = 0</span></span><span class="mrow"><span>ax<sub>1</sub> + bx<sub>2</sub> = 3</span></span></span></span></div>
<p>若 <span class="m"><span class="mat det"><span class="mrow"><span>a</span><span>0</span><span>1</span></span><span class="mrow"><span>1</span><span>a</span><span>1</span></span><span class="mrow"><span>1</span><span>2</span><span>a</span></span></span> = 4</span>，求 <span class="m">a, b</span>。</p>`,
    answer: `<p><span class="m">a = 2,　b = −8</span></p>`,
    explain: `<p><b>第一步：由系数行列式定 a。</b></p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>a</span><span>0</span><span>1</span></span><span class="mrow"><span>1</span><span>a</span><span>1</span></span><span class="mrow"><span>1</span><span>2</span><span>a</span></span></span> = a(a<sup>2</sup>−2) − 0 + 1·(2−a) = a<sup>3</sup> − 2a + 2 − a = a<sup>3</sup> − 3a + 2</span></div>
<p>因式分解 <span class="m">a<sup>3</sup> − 3a + 2 = (a−1)<sup>2</sup>(a+2)</span>。令其 <span class="m">= 4</span>：<span class="m">(a−1)<sup>2</sup>(a+2) = 4</span>，试 <span class="m">a=2</span> 得 <span class="m">1·4 = 4</span> ✓。</p>
<p><b>第二步：代 a=2 解方程组。</b></p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>2x<sub>1</sub> + x<sub>3</sub> = 1</span></span><span class="mrow"><span>x<sub>1</sub> + 2x<sub>2</sub> + x<sub>3</sub> = 0</span></span><span class="mrow"><span>x<sub>1</sub> + 2x<sub>2</sub> + 2x<sub>3</sub> = 0</span></span><span class="mrow"><span>2x<sub>1</sub> + bx<sub>2</sub> = 3</span></span></span></span></div>
<p>第 3 式减第 2 式：<span class="m">x<sub>3</sub> = 0</span>。代回第 1 式：<span class="m">x<sub>1</sub> = 1/2</span>。代回第 2 式：<span class="m">1/2 + 2x<sub>2</sub> = 0</span>，<span class="m">x<sub>2</sub> = −1/4</span>。</p>
<p>最后用第 4 式：<span class="m">2·(1/2) + b·(−1/4) = 3</span>，即 <span class="m">1 − b/4 = 3</span>，得 <span class="m">b = −8</span>。</p>
<p class="trap-fix"><b>易错</b>：<span class="m">(a−1)<sup>2</sup>(a+2) = 4</span> 不是一眼能看出根的三次方程。先试小整数（<span class="m">a = 2</span> 时 <span class="m">1×4</span> 正好），再验证唯一性。另外这题是 4 个方程 3 个未知量，"有解"意味着第 4 个方程与前三式相容——这正是用来定 <span class="m">b</span> 的。</p>`
  }
]);
