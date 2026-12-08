/* 例题库（四）：第 2 章补全（上）—— 幂、逆、伴随 */
window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([
  {
    id: 'ex-75', no: '例 75', chapter: 'ch2', kind: 'exam',
    source: '2009–2010 学年第一学期《线性代数》期末考试试题（B）一、1',
    title: 'αᵀβ 是数：A = βαᵀ 的幂只剩系数',
    question: `<p>已知 <span class="m">α = (1, 5, 3)</span>，<span class="m">β = (1, <span class="frac"><span class="num">1</span><span class="den">5</span></span>, <span class="frac"><span class="num">1</span><span class="den">3</span></span>)</span>，设 <span class="m">A = β<sup>T</sup>α</span>，其中 <span class="m">β<sup>T</sup></span> 为 <span class="m">β</span> 的转置，则 <span class="m">A<sup>n</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">A<sup>n</sup> = 3<sup>n−1</sup>A</span></p>`,
    explain: `<p><b>关键：看清谁乘谁。</b><span class="m">β<sup>T</sup></span> 是 3×1，<span class="m">α</span> 是 1×3，所以 <span class="m">A = β<sup>T</sup>α</span> 是 3×3 矩阵；而 <span class="m">αβ<sup>T</sup></span> 才是 1×1 的数。</p>
<div class="formula"><span class="m">αβ<sup>T</sup> = 1·1 + 5·<span class="frac"><span class="num">1</span><span class="den">5</span></span> + 3·<span class="frac"><span class="num">1</span><span class="den">3</span></span> = 1 + 1 + 1 = 3</span></div>
<p>于是 <span class="m">A<sup>2</sup> = (β<sup>T</sup>α)(β<sup>T</sup>α) = β<sup>T</sup>(αβ<sup>T</sup>)α = 3β<sup>T</sup>α = 3A</span>（中间把数 3 提出来）。</p>
<p>归纳得 <span class="m">A<sup>n</sup> = 3<sup>n−1</sup>A</span>。</p>
<p class="trap-fix"><b>易错</b>：把 <span class="m">A = α<sup>T</sup>β</span> 当成数。要判断是数还是矩阵，<b>看两边的维数</b>：(1×3)(3×1) 是数，(3×1)(1×3) 是矩阵。</p>`
  },
  {
    id: 'ex-76', no: '例 76', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、3',
    title: 'A⁶ = E：把指数对 6 取模',
    question: `<p>已知 <span class="m">A = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="mat par"><span class="mrow"><span>1</span><span>√3</span></span><span class="mrow"><span>−√3</span><span>1</span></span></span></span> 满足 <span class="m">A<sup>6</sup> = E</span>，则 <span class="m">A<sup>11</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">A<sup>11</sup> = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="mat par"><span class="mrow"><span>1</span><span>−√3</span></span><span class="mrow"><span>√3</span><span>1</span></span></span></span></p>`,
    explain: `<p><span class="m">A<sup>6</sup> = E</span>，把指数对 6 取模：<span class="m">11 = 6 + 5</span>，故</p>
<div class="formula"><span class="m">A<sup>11</sup> = A<sup>6</sup>·A<sup>5</sup> = A<sup>5</sup></span></div>
<p>而 <span class="m">A<sup>5</sup> = A<sup>6</sup>A<sup>−1</sup> = A<sup>−1</sup></span>。<span class="m">A</span> 是旋转矩阵（转角 <span class="m">−60°</span>），<span class="m">A<sup>−1</sup></span> 就是转角 <span class="m">+60°</span>：</p>
<div class="formula"><span class="m">A<sup>−1</sup> = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="mat par"><span class="mrow"><span>1</span><span>−√3</span></span><span class="mrow"><span>√3</span><span>1</span></span></span></span></div>
<p class="trap-fix"><b>更快的看法</b>：<span class="m">A</span> 是正交阵，<span class="m">A<sup>−1</sup> = A<sup>T</sup></span>，直接把 <span class="m">A</span> 转置即可。</p>`
  },
  {
    id: 'ex-77', no: '例 77', chapter: 'ch2', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（B）一、3',
    title: '先因式分解再约：答案就是 A + 2E',
    question: `<p>设 <span class="m">A = <span class="mat par"><span class="mrow"><span>−3</span><span>10</span><span>7</span></span><span class="mrow"><span>0</span><span>−1</span><span>5</span></span><span class="mrow"><span>0</span><span>0</span><span>3</span></span></span></span>，则 <span class="m">(A − 2E)<sup>−1</sup>(A<sup>2</sup> − 4E) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">A + 2E = <span class="mat par"><span class="mrow"><span>−1</span><span>10</span><span>7</span></span><span class="mrow"><span>0</span><span>1</span><span>5</span></span><span class="mrow"><span>0</span><span>0</span><span>5</span></span></span></span></p>`,
    explain: `<p><b>别急着算逆矩阵。</b><span class="m">A<sup>2</sup> − 4E = (A−2E)(A+2E)</span>，而矩阵多项式因式分解后可以"约分"——因为 <span class="m">A−2E</span> 与 <span class="m">A+2E</span> 可交换：</p>
<div class="formula"><span class="m">(A−2E)<sup>−1</sup>(A−2E)(A+2E) = A + 2E</span></div>
<p>直接写答案 <span class="m">A + 2E</span>，无需算 <span class="m">A</span> 的逆。</p>
<p class="trap-fix"><b>注意前提</b>：<span class="m">A−2E</span> 必须可逆。本题 <span class="m">A</span> 的特征值是 <span class="m">−3, −1, 3</span>，都不等于 2，所以可逆。若特征值含 2，这步就不能做。</p>`
  },
  {
    id: 'ex-78', no: '例 78', chapter: 'ch2', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（A）一、2',
    title: '置换矩阵的幂：奇次方是本身，偶次方是单位阵',
    question: `<p>计算</p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>0</span><span>1</span><span>0</span></span><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span><sup>2011</sup><span class="mat par"><span class="mrow"><span>1</span><span>4</span><span>7</span></span><span class="mrow"><span>2</span><span>5</span><span>8</span></span><span class="mrow"><span>3</span><span>6</span><span>9</span></span></span><span class="mat par"><span class="mrow"><span>0</span><span>0</span><span>1</span></span><span class="mrow"><span>0</span><span>1</span><span>0</span></span><span class="mrow"><span>1</span><span>0</span><span>0</span></span></span><sup>2010</sup></span></div>`,
    answer: `<p><span class="m"><span class="mat par"><span class="mrow"><span>2</span><span>5</span><span>8</span></span><span class="mrow"><span>1</span><span>4</span><span>7</span></span><span class="mrow"><span>3</span><span>6</span><span>9</span></span></span></p>`,
    explain: `<p>记 <span class="m">P = <span class="mat par"><span class="mrow"><span>0</span><span>1</span><span>0</span></span><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span></span>（交换第 1、2 行），<span class="m">Q = <span class="mat par"><span class="mrow"><span>0</span><span>0</span><span>1</span></span><span class="mrow"><span>0</span><span>1</span><span>0</span></span><span class="mrow"><span>1</span><span>0</span><span>0</span></span></span></span>（交换第 1、3 行）。</p>
<p>两者都是"交换一次"，故 <span class="m">P<sup>2</sup> = E</span>，<span class="m">Q<sup>2</sup> = E</span>。于是</p>
<div class="formula"><span class="m">P<sup>2011</sup> = P,　Q<sup>2010</sup> = (Q<sup>2</sup>)<sup>1005</sup> = E</span></div>
<p>原式 <span class="m">= P·B·E = PB</span>，而 <span class="m">P</span> 左乘的作用是交换第 1、2 行：</p>
<div class="formula"><span class="m">PB = <span class="mat par"><span class="mrow"><span>2</span><span>5</span><span>8</span></span><span class="mrow"><span>1</span><span>4</span><span>7</span></span><span class="mrow"><span>3</span><span>6</span><span>9</span></span></span></span></div>
<p class="trap-fix"><b>易错</b>：<span class="m">P</span> 是交换第 1、2 <b>行</b>还是第 1、2 <b>列</b>？左乘 <span class="m">P</span> 换行，右乘换列。这题左边是 <span class="m">P<sup>2011</sup></span>，所以换行。</p>`
  },
  {
    id: 'ex-79', no: '例 79', chapter: 'ch2', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（B）一、2',
    title: '多项式直接代入：结果恰是零矩阵',
    question: `<p>设 <span class="m">f(A) = A<sup>2</sup> − 5A + 3E</span>，<span class="m">A = <span class="mat par"><span class="mrow"><span>2</span><span>−3</span></span><span class="mrow"><span>−1</span><span>3</span></span></span></span>，则 <span class="m">f(A) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">f(A) = O</span>（零矩阵）</p>`,
    explain: `<p>算 <span class="m">A<sup>2</sup></span>：<span class="m">tr A = 5</span>，<span class="m">|A| = 6 − 3 = 3</span>，由凯莱–哈密顿定理 <span class="m">A<sup>2</sup> − (tr A)A + |A|E = O</span>，即 <span class="m">A<sup>2</sup> − 5A + 3E = O</span>。</p>
<p>所以 <span class="m">f(A)</span> 就是 <span class="m">A</span> 的特征多项式，结果恒为 <span class="m">O</span>。</p>
<p class="trap-fix"><b>二阶秒杀技巧</b>：对任意 2 阶矩阵，<span class="m">A<sup>2</sup> − (trA)A + |A|E = O</span> 恒成立。看到"<span class="m">A<sup>2</sup> − 5A + 3E</span>"先算 <span class="m">trA</span> 与 <span class="m">|A|</span>，若正好对上就不用算了。</p>`
  },
  {
    id: 'ex-80', no: '例 80', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、5',
    title: '伴随的伴随：指数是 (n−1)²',
    question: `<p>已知 <span class="m">n</span> 阶矩阵 <span class="m">A</span> 的行列式 <span class="m">|A| = 3</span>，<span class="m">A<sup>*</sup></span> 为 <span class="m">A</span> 的伴随矩阵，则 <span class="m">|(A<sup>*</sup>)<sup>*</sup>| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">3<sup>(n−1)<sup>2</sup></sup></span></p>`,
    explain: `<p>两次使用 <span class="m">|A<sup>*</sup>| = |A|<sup>n−1</sup></span>：</p>
<div class="formula"><span class="m">|A<sup>*</sup>| = |A|<sup>n−1</sup> = 3<sup>n−1</sup></span></div>
<div class="formula"><span class="m">|(A<sup>*</sup>)<sup>*</sup>| = |A<sup>*</sup>|<sup>n−1</sup> = (3<sup>n−1</sup>)<sup>n−1</sup> = 3<sup>(n−1)<sup>2</sup></sup></span></div>
<p class="trap-fix"><b>易错</b>：第二次取伴随时，"阶数"仍是 <span class="m">n</span>，指数仍是 <span class="m">n−1</span>，不要写成 <span class="m">(n−1)−1</span>。伴随矩阵的阶数与 <span class="m">A</span> 相同。</p>`
  },
  {
    id: 'ex-81', no: '例 81', chapter: 'ch2', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（B）一、2',
    title: 'E − ββᵀ 与 E + kββᵀ 互逆：解一个二次方程',
    question: `<p>已知 <span class="m">n</span> 维非零向量 <span class="m">β = (a, 0, ⋯, 0, a)<sup>T</sup></span>，<span class="m">B = E − ββ<sup>T</sup></span>，<span class="m">D = E + <span class="frac"><span class="num">1</span><span class="den">a</span></span>ββ<sup>T</sup></span>，其中 <span class="m">E</span> 为单位矩阵。若 <span class="m">B</span> 与 <span class="m">D</span> 互为逆矩阵，求 <span class="m">a</span>。</p>`,
    answer: `<p><span class="m">a = <span class="frac"><span class="num">1</span><span class="den">2</span></span></span> 或 <span class="m">a = −1</span></p>`,
    explain: `<p>先算 <span class="m">β<sup>T</sup>β = a<sup>2</sup> + a<sup>2</sup> = 2a<sup>2</sup></span>。展开 <span class="m">BD</span>：</p>
<div class="formula"><span class="m">BD = E + <span class="frac"><span class="num">1</span><span class="den">a</span></span>ββ<sup>T</sup> − ββ<sup>T</sup> − <span class="frac"><span class="num">1</span><span class="den">a</span></span>β(β<sup>T</sup>β)β<sup>T</sup> = E + (<span class="frac"><span class="num">1</span><span class="den">a</span></span> − 1 − 2a)ββ<sup>T</sup></span></div>
<p>要 <span class="m">BD = E</span>，因 <span class="m">ββ<sup>T</sup> ≠ O</span>，必须</p>
<div class="formula"><span class="m"><span class="frac"><span class="num">1</span><span class="den">a</span></span> − 1 − 2a = 0 ⟹ 1 − a − 2a<sup>2</sup> = 0 ⟹ (2a − 1)(a + 1) = 0</span></div>
<p>得 <span class="m">a = 1/2</span> 或 <span class="m">a = −1</span>。</p>
<p class="trap-fix"><b>为什么两个都行</b>：<span class="m">B = E − ββ<sup>T</sup></span> 的特征值是 <span class="m">1 − 2a<sup>2</sup></span> 与 <span class="m">1</span>（<span class="m">n−1</span> 重）。<span class="m">a = 1/2</span> 时 <span class="m">1 − 1/2 = 1/2 ≠ 0</span>；<span class="m">a = −1</span> 时 <span class="m">1 − 2 = −1 ≠ 0</span>。都可逆。</p>`
  },
  {
    id: 'ex-82', no: '例 82', chapter: 'ch2', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（A）一、7',
    title: 'ABC = E 推出 BCA = E：循环置换',
    question: `<p>设 <span class="m">n</span> 阶矩阵 <span class="m">A, B, C</span> 满足关系式 <span class="m">ABC = E</span>，其中 <span class="m">E</span> 是单位矩阵，则 <span class="m">BCA = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">BCA = E</span></p>`,
    explain: `<p><span class="m">ABC = E</span> 说明 <span class="m">A</span> 可逆且 <span class="m">A<sup>−1</sup> = BC</span>，同理 <span class="m">B<sup>−1</sup> = CA</span>，<span class="m">C<sup>−1</sup> = AB</span>。</p>
<p>于是</p>
<div class="formula"><span class="m">BCA = (BC)A = A<sup>−1</sup>A = E</span></div>
<p class="trap-fix"><b>一般结论</b>：若 <span class="m">A<sub>1</sub>A<sub>2</sub>…A<sub>k</sub> = E</span>，则任意<b>循环</b>置换都等于 <span class="m">E</span>，但<b>非循环</b>置换不一定。例如 <span class="m">ACB</span> 一般不等于 <span class="m">E</span>。</p>`
  },
  {
    id: 'ex-83', no: '例 83', chapter: 'ch2', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（A）一、4',
    title: '交换一行后乘伴随：两个因子都要算',
    question: `<p>设 <span class="m">A</span> 为三阶矩阵，<span class="m">|A| = 3</span>，<span class="m">A<sup>*</sup></span> 为 <span class="m">A</span> 的伴随矩阵，若交换 <span class="m">A</span> 的第一行与第二行得到矩阵 <span class="m">B</span>，则 <span class="m">|BA<sup>*</sup>| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">−27</span></p>`,
    explain: `<p>两步走：</p>
<p><b>①</b> 交换两行，行列式变号：<span class="m">|B| = −|A| = −3</span>。</p>
<p><b>②</b> 三阶时 <span class="m">|A<sup>*</sup>| = |A|<sup>n−1</sup> = 3<sup>2</sup> = 9</span>。</p>
<div class="formula"><span class="m">|BA<sup>*</sup>| = |B|·|A<sup>*</sup>| = (−3)×9 = −27</span></div>
<p class="trap-fix"><b>易错</b>：<span class="m">|A<sup>*</sup>|</span> 的指数是 <span class="m">n−1</span> 不是 <span class="m">n</span>。三阶时 <span class="m">|A<sup>*</sup>| = |A|<sup>2</sup></span>，这是最高频的丢分点之一。</p>`
  },
  {
    id: 'ex-84', no: '例 84', chapter: 'ch2', kind: 'exam',
    source: '2009–2010 学年第一学期《线性代数》期末考试试题（B）一、6',
    title: 'A² − A − 5E = O：待定系数凑出 (A+E) 的逆',
    question: `<p>设 <span class="m">A</span> 为 <span class="m">n</span> 阶方阵，且 <span class="m">A<sup>2</sup> − A − 5E = O</span>，则 <span class="m">(A + E)<sup>−1</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m"><span class="frac"><span class="num">1</span><span class="den">3</span></span>(A − 2E)</span></p>`,
    explain: `<p>设 <span class="m">(A+E)(aA + bE) = E</span>，展开：</p>
<div class="formula"><span class="m">aA<sup>2</sup> + (a+b)A + bE = a(A + 5E) + (a+b)A + bE = (2a+b)A + (5a+b)E</span></div>
<p>令 <span class="m">2a + b = 0</span>，<span class="m">5a + b = 1</span>，解得 <span class="m">a = 1/3</span>，<span class="m">b = −2/3</span>。</p>
<p>故 <span class="m">(A+E)<sup>−1</sup> = <span class="frac"><span class="num">1</span><span class="den">3</span></span>A − <span class="frac"><span class="num">2</span><span class="den">3</span></span>E = <span class="frac"><span class="num">1</span><span class="den">3</span></span>(A − 2E)</span>。</p>
<p class="trap-fix"><b>通用套路</b>：求 <span class="m">(A+kE)<sup>−1</sup></span>，就设 <span class="m">(A+kE)(aA+bE) = E</span>，用已知关系把 <span class="m">A<sup>2</sup></span> 降次，比较系数解 <span class="m">a,b</span>。</p>`
  },
  {
    id: 'ex-85', no: '例 85', chapter: 'ch2', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（B）一、2',
    title: '|(3A)⁻¹ − 2A*|：先把两项都化成 A* 的倍数',
    question: `<p>已知 <span class="m">A</span> 是 3 阶矩阵，<span class="m">A<sup>*</sup></span> 是 <span class="m">A</span> 的伴随矩阵，<span class="m">|A| = <span class="frac"><span class="num">1</span><span class="den">2</span></span></span>，则 <span class="m">|(3A)<sup>−1</sup> − 2A<sup>*</sup>| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">−<span class="frac"><span class="num">16</span><span class="den">27</span></span></span></p>`,
    explain: `<p><b>核心：把两项都写成 <span class="m">A<sup>*</sup></span> 的倍数。</b>由 <span class="m">A<sup>*</sup> = |A|A<sup>−1</sup></span> 得 <span class="m">A<sup>−1</sup> = A<sup>*</sup>/|A| = 2A<sup>*</sup></span>。</p>
<p>又 <span class="m">(3A)<sup>−1</sup> = <span class="frac"><span class="num">1</span><span class="den">3</span></span>A<sup>−1</sup> = <span class="frac"><span class="num">2</span><span class="den">3</span></span>A<sup>*</sup></span>，所以</p>
<div class="formula"><span class="m">(3A)<sup>−1</sup> − 2A<sup>*</sup> = (<span class="frac"><span class="num">2</span><span class="den">3</span></span> − 2)A<sup>*</sup> = −<span class="frac"><span class="num">4</span><span class="den">3</span></span>A<sup>*</sup></span></div>
<p>取行列式：<span class="m">|−<span class="frac"><span class="num">4</span><span class="den">3</span></span>A<sup>*</sup>| = (−<span class="frac"><span class="num">4</span><span class="den">3</span></span>)<sup>3</sup>|A<sup>*</sup>| = −<span class="frac"><span class="num">64</span><span class="den">27</span></span>·<span class="frac"><span class="num">1</span><span class="den">4</span></span> = −<span class="frac"><span class="num">16</span><span class="den">27</span></span></span>（用了 <span class="m">|A<sup>*</sup>| = |A|<sup>2</sup> = <span class="frac"><span class="num">1</span><span class="den">4</span></span></span>）。</p>
<p class="trap-fix"><b>两个易错点</b>：① 数乘矩阵提行列式要取 <span class="m">n</span> 次方；② <span class="m">|A<sup>*</sup>| = |A|<sup>n−1</sup></span>。</p>`
  },
  {
    id: 'ex-86', no: '例 86', chapter: 'ch2', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（B）一、3',
    title: 'A + xyᵀ 的逆：Sherman–Morrison 公式',
    question: `<p>设 <span class="m">A</span> 是 <span class="m">n</span> 阶可逆矩阵，<span class="m">x, y</span> 为 <span class="m">n</span> 维列向量，且 <span class="m">y<sup>T</sup>A<sup>−1</sup>x ≠ −1</span>，则</p>
<div class="formula"><span class="m">(A + xy<sup>T</sup>)<span class="mat par"><span class="mrow"><span>A<sup>−1</sup> − <span class="frac"><span class="num">A<sup>−1</sup>xy<sup>T</sup>A<sup>−1</sup></span><span class="den">1 + y<sup>T</sup>A<sup>−1</sup>x</span></span></span></span> = </span><b class="blank">____</b></div>`,
    answer: `<p><span class="m">E</span></p>`,
    explain: `<p>记 <span class="m">s = y<sup>T</sup>A<sup>−1</sup>x</span>（一个数）。展开：</p>
<div class="formula"><span class="m">(A + xy<sup>T</sup>)A<sup>−1</sup> = E + xy<sup>T</sup>A<sup>−1</sup></span></div>
<p>再乘第二项：</p>
<div class="formula"><span class="m">(E + xy<sup>T</sup>A<sup>−1</sup>)<span class="mat par"><span class="mrow"><span>E − <span class="frac"><span class="num">xy<sup>T</sup>A<sup>−1</sup></span><span class="den">1+s</span></span></span></span> = E + xy<sup>T</sup>A<sup>−1</sup> − <span class="frac"><span class="num">xy<sup>T</sup>A<sup>−1</sup></span><span class="den">1+s</span></span> − <span class="frac"><span class="num">xy<sup>T</sup>A<sup>−1</sup>xy<sup>T</sup>A<sup>−1</sup></span><span class="den">1+s</span></span></span></div>
<p>注意 <span class="m">y<sup>T</sup>A<sup>−1</sup>x = s</span> 是数，可移到前面，所以最后一项 <span class="m">= <span class="frac"><span class="num">s·xy<sup>T</sup>A<sup>−1</sup></span><span class="den">1+s</span></span></span>。合并：</p>
<div class="formula"><span class="m">E + xy<sup>T</sup>A<sup>−1</sup><span class="mat par"><span class="mrow"><span>1 − <span class="frac"><span class="num">1</span><span class="den">1+s</span></span> − <span class="frac"><span class="num">s</span><span class="den">1+s</span></span></span></span> = E + 0 = E</span></div>
<p class="trap-fix"><b>要点</b>：全程把 <span class="m">y<sup>T</sup>A<sup>−1</sup>x</span> 当成<b>数</b>（1×1），可以自由移到任何位置。把它当成矩阵就会卡住。</p>`
  },
  {
    id: 'ex-87', no: '例 87', chapter: 'ch2', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（A）一、5',
    title: 'A² − 2A + 3E = O：A⁻¹ = (2E − A)/3',
    question: `<p>设 <span class="m">n</span> 阶矩阵 <span class="m">A</span> 满足 <span class="m">A<sup>2</sup> − 2A + 3E = O</span>，则 <span class="m">A<sup>−1</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m"><span class="frac"><span class="num">1</span><span class="den">3</span></span>(2E − A)</span></p>`,
    explain: `<p>由 <span class="m">A<sup>2</sup> − 2A + 3E = O</span> 得 <span class="m">A<sup>2</sup> − 2A = −3E</span>，即</p>
<div class="formula"><span class="m">A(A − 2E) = −3E ⟹ A·<span class="mat par"><span class="mrow"><span>−<span class="frac"><span class="num">1</span><span class="den">3</span></span>(A−2E)</span></span></span> = E</span></div>
<p>故 <span class="m">A<sup>−1</sup> = −<span class="frac"><span class="num">1</span><span class="den">3</span></span>(A−2E) = <span class="frac"><span class="num">1</span><span class="den">3</span></span>(2E − A)</span>。</p>
<p class="trap-fix"><b>顺手能得的结论</b>：常数项是 3，说明 <span class="m">|A| ≠ 0</span>（若 <span class="m">|A| = 0</span> 代入得 <span class="m">3E = O</span>，矛盾）。凡是"<span class="m">A<sup>2</sup> + pA + qE = O</span> 且 <span class="m">q ≠ 0</span>"，<span class="m">A</span> 一定可逆。</p>`
  },
  {
    id: 'ex-88', no: '例 88', chapter: 'ch2', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（B）一、6',
    title: '分块对角求逆：各块分别求逆',
    question: `<p>设矩阵</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>2</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>3</span><span>1</span></span><span class="mrow"><span>0</span><span>0</span><span>0</span><span>4</span></span></span></span></div>
<p>则 <span class="m">A<sup>−1</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">A<sup>−1</sup> = <span class="mat par"><span class="mrow"><span>1</span><span>−<span class="frac"><span class="num">1</span><span class="den">2</span></span></span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span><span class="frac"><span class="num">1</span><span class="den">2</span></span></span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span><span class="frac"><span class="num">1</span><span class="den">3</span></span></span><span>−<span class="frac"><span class="num">1</span><span class="den">12</span></span></span></span><span class="mrow"><span>0</span><span>0</span><span>0</span><span><span class="frac"><span class="num">1</span><span class="den">4</span></span></span></span></span></span></p>`,
    explain: `<p><span class="m">A</span> 是<b>分块下三角</b>（实际是两个 2×2 上三角块拼成）：</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>A<sub>1</sub></span><span>O</span></span><span class="mrow"><span>O</span><span>A<sub>2</sub></span></span></span>,　A<sub>1</sub> = <span class="mat par"><span class="mrow"><span>1</span><span>1</span></span><span class="mrow"><span>0</span><span>2</span></span></span>,　A<sub>2</sub> = <span class="mat par"><span class="mrow"><span>3</span><span>1</span></span><span class="mrow"><span>0</span><span>4</span></span></span></span></div>
<p>分块对角阵求逆：各块分别求逆，位置不变。</p>
<div class="formula"><span class="m">A<sub>1</sub><sup>−1</sup> = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="mat par"><span class="mrow"><span>2</span><span>−1</span></span><span class="mrow"><span>0</span><span>1</span></span></span>,　A<sub>2</sub><sup>−1</sup> = <span class="frac"><span class="num">1</span><span class="den">12</span></span><span class="mat par"><span class="mrow"><span>4</span><span>−1</span></span><span class="mrow"><span>0</span><span>3</span></span></span></span></div>
<p>拼回即得答案。</p>
<p class="trap-fix"><b>二阶求逆口诀</b>：<span class="m">[[a,b],[c,d]]<sup>−1</sup> = <span class="frac"><span class="num">1</span><span class="den">ad−bc</span></span>[[d,−b],[−c,a]]</span>——对角互换、副对角变号、除以行列式。</p>`
  },
  {
    id: 'ex-89', no: '例 89', chapter: 'ch2', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（A）一、3',
    title: '(A*)⁻¹ = A/|A|：由 A⁻¹ 反推',
    question: `<p>已知 <span class="m">A<sup>−1</sup> = <span class="mat par"><span class="mrow"><span>1</span><span>1</span><span>1</span></span><span class="mrow"><span>1</span><span>2</span><span>1</span></span><span class="mrow"><span>1</span><span>1</span><span>3</span></span></span></span>，则 <span class="m">(A<sup>*</sup>)<sup>−1</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">(A<sup>*</sup>)<sup>−1</sup> = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="mat par"><span class="mrow"><span>2</span><span>−1</span><span>−1</span></span><span class="mrow"><span>−1</span><span>2</span><span>−1</span></span><span class="mrow"><span>−1</span><span>−1</span><span>3</span></span></span></span></p>`,
    explain: `<p>由 <span class="m">A<sup>*</sup> = |A|A<sup>−1</sup></span> 得 <span class="m">(A<sup>*</sup>)<sup>−1</sup> = <span class="frac"><span class="num">1</span><span class="den">|A|</span></span>A</span>。</p>
<p>而 <span class="m">A = (A<sup>−1</sup>)<sup>−1</sup></span>，先求 <span class="m">|A<sup>−1</sup>|</span>：</p>
<div class="formula"><span class="m">|A<sup>−1</sup>| = 1·(6−1) − 1·(3−1) + 1·(1−2) = 5 − 2 − 1 = 2</span></div>
<p>故 <span class="m">|A| = 1/2</span>，<span class="m">(A<sup>*</sup>)<sup>−1</sup> = 2A</span>。</p>
<p>再算 <span class="m">A = (A<sup>−1</sup>)<sup>−1</sup></span>：伴随法得</p>
<div class="formula"><span class="m">A = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="mat par"><span class="mrow"><span>5</span><span>−2</span><span>−1</span></span><span class="mrow"><span>−2</span><span>2</span><span>0</span></span><span class="mrow"><span>−1</span><span>0</span><span>1</span></span></span></span></div>
<p>所以 <span class="m">(A<sup>*</sup>)<sup>−1</sup> = 2A = <span class="mat par"><span class="mrow"><span>5</span><span>−2</span><span>−1</span></span><span class="mrow"><span>−2</span><span>2</span><span>0</span></span><span class="mrow"><span>−1</span><span>0</span><span>1</span></span></span></span></p>
<p class="trap-fix"><b>捷径</b>：<span class="m">(A<sup>*</sup>)<sup>−1</sup> = A/|A|</span>，也可写成 <span class="m">(A<sup>−1</sup>)<sup>*</sup>/|A<sup>−1</sup>|</span> 之类——但最稳的是直接套 <span class="m">A<sup>*</sup> = |A|A<sup>−1</sup></span> 反解。</p>`
  },
  {
    id: 'ex-90', no: '例 90', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、3',
    title: '||A|A*|：指数是 n+2',
    question: `<p>设 <span class="m">A</span> 为 3 阶方阵，<span class="m">|A| = <span class="frac"><span class="num">1</span><span class="den">2</span></span></span>，<span class="m">A<sup>*</sup></span> 为 <span class="m">A</span> 的伴随阵，则 <span class="m">||A|A<sup>*</sup>| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m"><span class="frac"><span class="num">1</span><span class="den">32</span></span></span></p>`,
    explain: `<p><span class="m">|A|A<sup>*</sup> = |A|·|A|A<sup>−1</sup> = |A|<sup>2</sup>A<sup>−1</sup></span>。取行列式（3 阶）：</p>
<div class="formula"><span class="m">||A|A<sup>*</sup>| = (|A|<sup>2</sup>)<sup>3</sup>|A<sup>−1</sup>| = |A|<sup>6</sup>·<span class="frac"><span class="num">1</span><span class="den">|A|</span></span> = |A|<sup>5</sup> = (<span class="frac"><span class="num">1</span><span class="den">2</span></span>)<sup>5</sup> = <span class="frac"><span class="num">1</span><span class="den">32</span></span></span></div>
<p class="trap-fix"><b>通式</b>：<span class="m">||A|A<sup>*</sup>| = |A|<sup>n+2</sup></span>。这题 <span class="m">n=3</span>，指数 5。记住这个结论，考场上不用推。</p>`
  },
  {
    id: 'ex-91', no: '例 91', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、3',
    title: '同型题：|A| = 2 时答案 32',
    question: `<p>设 <span class="m">A</span> 为 3 阶方阵，且 <span class="m">|A| = 2</span>，<span class="m">A<sup>*</sup></span> 为 <span class="m">A</span> 的伴随阵，则 <span class="m">||A|A<sup>*</sup>| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">32</span></p>`,
    explain: `<p>直接套 <span class="m">||A|A<sup>*</sup>| = |A|<sup>n+2</sup></span>：</p>
<div class="formula"><span class="m">||A|A<sup>*</sup>| = 2<sup>3+2</sup> = 2<sup>5</sup> = 32</span></div>
<p class="trap-fix"><b>和例 90 对照</b>：那题 <span class="m">|A| = 1/2</span> 得 <span class="m">1/32</span>，这题 <span class="m">|A| = 2</span> 得 <span class="m">32</span>。同一个公式，只是底数不同。<b>不要把 <span class="m">|A|</span> 和 <span class="m">|A|A<sup>*</sup></span> 搞混</b>——前者是数，后者是矩阵。</p>`
  },
  {
    id: 'ex-92', no: '例 92', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、6',
    title: 'A² + A + E = O：A⁻¹ = −(A + E)',
    question: `<p>已知 <span class="m">A<sup>2</sup> + A + E = O</span>，<span class="m">E</span> 为单位矩阵，则 <span class="m">A<sup>−1</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">A<sup>−1</sup> = −(A + E)</span></p>`,
    explain: `<p>由 <span class="m">A<sup>2</sup> + A + E = O</span> 得 <span class="m">A<sup>2</sup> + A = −E</span>，即</p>
<div class="formula"><span class="m">A(A + E) = −E ⟹ A·[−(A+E)] = E</span></div>
<p>故 <span class="m">A<sup>−1</sup> = −(A + E)</span>。</p>
<p class="trap-fix"><b>注意符号</b>：常数项是 <span class="m">+E</span>，移过去是 <span class="m">−E</span>，所以逆带负号。若题面是 <span class="m">A<sup>2</sup> + A − E = O</span>，答案就是 <span class="m">A + E</span>（无负号）。</p>`
  },
  {
    id: 'ex-93', no: '例 93', chapter: 'ch2', kind: 'exam',
    source: '2009–2010 学年第一学期《线性代数》期末考试试题（A）一、1',
    title: 'AX = 2X + A：先移项再提公因子',
    question: `<p>已知矩阵 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>−1</span></span><span class="mrow"><span>−1</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>−1</span><span>1</span></span></span></span>，求矩阵 <span class="m">X</span>，满足 <span class="m">AX = 2X + A</span>。</p>`,
    answer: `<p><span class="m">X = <span class="mat par"><span class="mrow"><span>0</span><span>−1</span><span>1</span></span><span class="mrow"><span>1</span><span>0</span><span>−1</span></span><span class="mrow"><span>−1</span><span>1</span><span>0</span></span></span></span></p>`,
    explain: `<p>移项：<span class="m">AX − 2X = A</span>，即 <span class="m">(A − 2E)X = A</span>。若 <span class="m">A − 2E</span> 可逆，则 <span class="m">X = (A−2E)<sup>−1</sup>A</span>。</p>
<p><span class="m">A − 2E = <span class="mat par"><span class="mrow"><span>−1</span><span>0</span><span>−1</span></span><span class="mrow"><span>−1</span><span>−1</span><span>0</span></span><span class="mrow"><span>0</span><span>−1</span><span>−1</span></span></span></span></span>，其行列式 <span class="m">= −1·(1−0) − 0 − 1·(1−0) = −2 ≠ 0</span>，可逆。</p>
<p>用初等行变换 <span class="m">[(A−2E) | A] → [E | X]</span> 求解，得</p>
<div class="formula"><span class="m">X = <span class="mat par"><span class="mrow"><span>0</span><span>−1</span><span>1</span></span><span class="mrow"><span>1</span><span>0</span><span>−1</span></span><span class="mrow"><span>−1</span><span>1</span><span>0</span></span></span></span></div>
<p class="trap-fix"><b>易错</b>：<span class="m">AX − 2X</span> 提公因子时，<span class="m">X</span> 必须在<b>右边</b>：<span class="m">(A−2E)X</span>。写成 <span class="m">X(A−2E)</span> 就错了（矩阵不可交换）。</p>`
  },
  {
    id: 'ex-94', no: '例 94', chapter: 'ch2', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（B）卷三（8 分）',
    title: 'BA = A − 3B：把 B 凑到一边',
    question: `<p>已知矩阵 <span class="m">A = <span class="mat par"><span class="mrow"><span>−14</span><span>−4</span><span>6</span></span><span class="mrow"><span>2</span><span>−3</span><span>−1</span></span><span class="mrow"><span>2</span><span>1</span><span>−4</span></span></span></span>，若矩阵 <span class="m">B</span> 满足 <span class="m">BA = A − 3B</span>，求 <span class="m">B</span>。</p>`,
    answer: `<p><span class="m">B = <span class="mat par"><span class="mrow"><span>−2</span><span>−6</span><span>−12</span></span><span class="mrow"><span>0</span><span>4</span><span>−3</span></span><span class="mrow"><span>−6</span><span>−9</span><span>−23</span></span></span></span></p>`,
    explain: `<p>移项：<span class="m">BA + 3B = A</span>。注意 <span class="m">B</span> 在左边，提出来时也放左边：</p>
<div class="formula"><span class="m">B(A + 3E) = A ⟹ B = A(A + 3E)<sup>−1</sup></span></div>
<p><span class="m">A + 3E = <span class="mat par"><span class="mrow"><span>−11</span><span>−4</span><span>6</span></span><span class="mrow"><span>2</span><span>0</span><span>−1</span></span><span class="mrow"><span>2</span><span>1</span><span>−1</span></span></span></span></span>，<span class="m">|A+3E| = −11(0+1) − (−4)(−2+2) + 6(2−0) = −11 + 12 = 1</span>，可逆。</p>
<p>求逆后代回得 <span class="m">B</span>（见答案）。验证：<span class="m">BA − A + 3B = O</span> ✓。</p>
<p class="trap-fix"><b>口诀</b>：<b>B 在哪边，提出来就在哪边</b>。<span class="m">BA + 3B</span> 提成 <span class="m">B(A+3E)</span>；若是 <span class="m">AB + 3B</span> 则提成 <span class="m">(A+3E)B</span>。这一步错了后面全废。</p>`
  },
  {
    id: 'ex-95', no: '例 95', chapter: 'ch2', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（B）一、3',
    title: 'AB + E = A² + B：答案正好是 A + E',
    question: `<p>已知 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>−1</span></span><span class="mrow"><span>0</span><span>3</span><span>0</span></span><span class="mrow"><span>2</span><span>0</span><span>1</span></span></span></span>，且 <span class="m">AB + E = A<sup>2</sup> + B</span>，则 <span class="m">B = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">B = A + E = <span class="mat par"><span class="mrow"><span>2</span><span>0</span><span>−1</span></span><span class="mrow"><span>0</span><span>4</span><span>0</span></span><span class="mrow"><span>2</span><span>0</span><span>2</span></span></span></span></p>`,
    explain: `<p>移项：<span class="m">AB − B = A<sup>2</sup> − E</span>，即 <span class="m">(A−E)B = (A−E)(A+E)</span>。</p>
<p><span class="m">A − E = <span class="mat par"><span class="mrow"><span>0</span><span>0</span><span>−1</span></span><span class="mrow"><span>0</span><span>2</span><span>0</span></span><span class="mrow"><span>2</span><span>0</span><span>0</span></span></span></span></span>，<span class="m">|A−E| = 0·0 − 0·0 + (−1)(0−4) = 4 ≠ 0</span>，可逆。</p>
<p>两边左乘 <span class="m">(A−E)<sup>−1</sup></span>：</p>
<div class="formula"><span class="m">B = A + E</span></div>
<p class="trap-fix"><b>这题的设计</b>：右边恰好能分解出 <span class="m">(A−E)</span>，所以不用真的求逆。<b>先看能不能约分，再决定算不算逆矩阵</b>——这是矩阵方程题的第一反应。</p>`
  },
  {
    id: 'ex-96', no: '例 96', chapter: 'ch2', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（A）卷三（10 分）',
    title: 'AB = A + 2B：B = (A − 2E)⁻¹A',
    question: `<p>已知矩阵 <span class="m">A = <span class="mat par"><span class="mrow"><span>4</span><span>1</span><span>−1</span></span><span class="mrow"><span>2</span><span>1</span><span>2</span></span><span class="mrow"><span>3</span><span>0</span><span>3</span></span></span></span>，且矩阵 <span class="m">A, B</span> 满足方程 <span class="m">AB = A + 2B</span>，求矩阵 <span class="m">B</span>。</p>`,
    answer: `<p><span class="m">B = <span class="mat par"><span class="mrow"><span>3</span><span>2</span><span>−2</span></span><span class="mrow"><span>−8</span><span>−9</span><span>12</span></span><span class="mrow"><span>−6</span><span>−6</span><span>9</span></span></span></span></p>`,
    explain: `<p>移项：<span class="m">AB − 2B = A</span>，即 <span class="m">(A − 2E)B = A</span>。</p>
<div class="formula"><span class="m">A − 2E = <span class="mat par"><span class="mrow"><span>2</span><span>1</span><span>−1</span></span><span class="mrow"><span>2</span><span>−1</span><span>2</span></span><span class="mrow"><span>3</span><span>0</span><span>1</span></span></span></span>,　|A−2E| = 2(−1) − 1(2−6) + (−1)(0+3) = −2 + 4 − 3 = −1 ≠ 0</span></div>
<p>故 <span class="m">B = (A−2E)<sup>−1</sup>A</span>。用 <span class="m">[(A−2E)|A] → [E|B]</span> 行变换求得 <span class="m">B</span>（见答案）。</p>
<p class="trap-fix"><b>注意左右</b>：<span class="m">AB = A + 2B</span> 里 <span class="m">B</span> 在右，提成 <span class="m">(A−2E)B</span>；若写成 <span class="m">B(A−2E)</span> 就错了。</p>`
  },
  {
    id: 'ex-97', no: '例 97', chapter: 'ch2', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（B）卷三（10 分）',
    title: 'A⁻¹BA = 2A + BA：两边先消去一个 A',
    question: `<p>已知矩阵 <span class="m">A = <span class="mat par"><span class="mrow"><span>0</span><span>2</span><span>3</span></span><span class="mrow"><span>1</span><span>0</span><span>−1</span></span><span class="mrow"><span>2</span><span>−5</span><span>−8</span></span></span></span>，且矩阵 <span class="m">A, B</span> 满足方程 <span class="m">A<sup>−1</sup>BA = 2A + BA</span>，求矩阵 <span class="m">B</span>。</p>`,
    answer: `<p><span class="m">B = <span class="mat par"><span class="mrow"><span>−10</span><span>−6</span><span>−2</span></span><span class="mrow"><span>−14</span><span>−8</span><span>−4</span></span><span class="mrow"><span>6</span><span>2</span><span>0</span></span></span></span></p>`,
    explain: `<p><b>第一步：两边右乘 <span class="m">A<sup>−1</sup></span></b>，把 <span class="m">A<sup>−1</sup></span> 消掉：</p>
<div class="formula"><span class="m">A<sup>−1</sup>B = 2E + B</span></div>
<p><b>第二步：左乘 <span class="m">A</span></b>：<span class="m">B = 2A + AB</span>，即 <span class="m">B − AB = 2A</span>，<span class="m">(E − A)B = 2A</span>。</p>
<p><span class="m">E − A = <span class="mat par"><span class="mrow"><span>1</span><span>−2</span><span>−3</span></span><span class="mrow"><span>−1</span><span>1</span><span>1</span></span><span class="mrow"><span>−2</span><span>5</span><span>9</span></span></span></span></span>，<span class="m">|E−A| = 1(9−5) + 2(−9+2) − 3(−5+2) = 4 − 14 + 9 = −1 ≠ 0</span>。</p>
<div class="formula"><span class="m">B = 2(E−A)<sup>−1</sup>A</span></div>
<p>代入得答案（验证 <span class="m">A<sup>−1</sup>BA − 2A − BA = O</span> ✓）。</p>
<p class="trap-fix"><b>这题的技巧</b>：<span class="m">A<sup>−1</sup></span> 不好处理，但两边同乘 <span class="m">A</span> 就变成了普通矩阵方程。<b>看到 A⁻¹ 先想着"两边乘 A 消掉它"</b>。</p>`
  }
]);
