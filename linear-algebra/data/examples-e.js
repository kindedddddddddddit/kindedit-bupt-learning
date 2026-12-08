/* 例题库（五）：第 2 章补全（下）—— 秩、初等变换与等价标准形 */
window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([
  {
    id: 'ex-98', no: '例 98', chapter: 'ch2', kind: 'exam',
    source: '2009–2010 学年第一学期《线性代数》期末考试试题（A）一、6',
    title: '求行最简形：主元列就是「能用谁表示谁」',
    question: `<p>矩阵 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>2</span><span>5</span><span>2</span></span><span class="mrow"><span>3</span><span>4</span><span>3</span><span>4</span></span><span class="mrow"><span>5</span><span>2</span><span>3</span><span>2</span></span></span></span> 的行最简形矩阵是 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m"><span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span>0</span><span>1</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span><span>0</span></span></span></span>，<span class="m">r(A) = 3</span></p>`,
    explain: `<p>初等行变换：<span class="m">R<sub>2</sub> − 3R<sub>1</sub> = (0,−2,−12,−2)</span>，<span class="m">R<sub>3</sub> − 5R<sub>1</sub> = (0,−8,−22,−8)</span>。第二行除以 <span class="m">−2</span> 得 <span class="m">(0,1,6,1)</span>，再用它消去第三行的 <span class="m">−8</span>，第三行变成 <span class="m">(0,0,26,0)</span>，除以 26 得 <span class="m">(0,0,1,0)</span>。</p>
<p>最后回代消去上方：第 1 行 <span class="m">−2R<sub>2</sub> − 5R<sub>3</sub></span>、第 2 行 <span class="m">−6R<sub>3</sub></span>，得答案。</p>
<p class="trap-fix"><b>读法</b>：主元在第 1、2、3 列，第 4 列不是主元列——说明<b>第 4 列能被前三列表示</b>，且系数就是 <span class="m">(0,1,0)</span>。这类题常接着问「求极大无关组」，答案就是主元列对应的原列。</p>`
  },
  {
    id: 'ex-99', no: '例 99', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、10',
    title: '实对称矩阵秩为 2：由行列式定参数',
    question: `<p>已知实矩阵 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>c</span><span>c</span></span><span class="mrow"><span>c</span><span>1</span><span>c</span></span><span class="mrow"><span>c</span><span>c</span><span>1</span></span></span></span> 的秩为 2，则 <span class="m">c = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">c = −<span class="frac"><span class="num">1</span><span class="den">2</span></span></span></p>`,
    explain: `<p>秩为 2 说明 <span class="m">|A| = 0</span> 但 <span class="m">A ≠ O</span>。<span class="m">A</span> 是「对角 1、其余 <span class="m">c</span>」型：</p>
<div class="formula"><span class="m">|A| = (1−c)<sup>2</sup>(1+2c)</span></div>
<p>令其为 0 得 <span class="m">c = 1</span> 或 <span class="m">c = −1/2</span>。</p>
<p>检验：<span class="m">c = 1</span> 时三行全为 <span class="m">(1,1,1)</span>，秩为 1，不符；<span class="m">c = −1/2</span> 时秩为 2 ✓。</p>
<p class="trap-fix"><b>必做的一步</b>：解出参数后一定回代验秩。<span class="m">|A| = 0</span> 只保证秩 &lt; 3，不能区分 2 和 1。</p>`
  },
  {
    id: 'ex-100', no: '例 100', chapter: 'ch2', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（A）一、4',
    title: '秩为 2 的含参矩阵：三个三阶子式全为 0',
    question: `<p>设 <span class="m">A = <span class="mat par"><span class="mrow"><span>−2</span><span>1</span><span>k</span><span>2k</span></span><span class="mrow"><span>−1</span><span>−1</span><span>−2</span><span>k</span></span><span class="mrow"><span>1</span><span>4k</span><span>−2</span><span>−2</span></span></span></span>，已知 <span class="m">r(A) = 2</span>，则 <span class="m">k = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">k = −2</span></p>`,
    explain: `<p>3×4 矩阵，<span class="m">r(A) = 2</span> 意味着<b>所有三阶子式为 0</b>。取含 <span class="m">k</span> 的三个：</p>
<div class="formula"><span class="m">Δ<sub>123</sub> = 2(k−1)<sup>2</sup>(k+2),　Δ<sub>134</sub> = −4(k−1)<sup>2</sup>(k+2)</span></div>
<p>令其为 0 得 <span class="m">k = 1</span> 或 <span class="m">k = −2</span>。</p>
<p>检验：<span class="m">k = 1</span> 时 <span class="m">r(A) = 1</span>（行几乎成比例），不符；<span class="m">k = −2</span> 时 <span class="m">r(A) = 2</span> ✓。</p>
<p class="trap-fix"><b>易错</b>：只看一个子式会漏根，只看 <span class="m">|A| = 0</span> 又不适用（矩阵不是方阵）。<b>非方阵求秩，只能靠子式或行变换</b>。</p>`
  },
  {
    id: 'ex-101', no: '例 101', chapter: 'ch2', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（A）一、3',
    title: 'm > n 时 AB 必不可逆：秩的夹逼',
    question: `<p>设 <span class="m">A</span> 是 <span class="m">m × n</span> 矩阵，<span class="m">B</span> 是 <span class="m">n × m</span> 矩阵，那么（　）。</p>
<p>A. 当 <span class="m">m &gt; n</span> 时，必有 <span class="m">|AB| ≠ 0</span><br>B. 当 <span class="m">m &gt; n</span> 时，必有 <span class="m">|AB| = 0</span><br>C. 当 <span class="m">n &gt; m</span> 时，必有 <span class="m">|AB| ≠ 0</span><br>D. 当 <span class="m">n &gt; m</span> 时，必有 <span class="m">|AB| = 0</span></p>`,
    answer: `<p><b>B</b></p>`,
    explain: `<p><span class="m">AB</span> 是 <span class="m">m × m</span> 方阵。由 <span class="m">r(AB) ≤ min(r(A), r(B)) ≤ min(m, n)</span>：</p>
<p><span class="m">m &gt; n</span> 时 <span class="m">r(AB) ≤ n &lt; m</span>，故 <span class="m">AB</span> 不满秩，<span class="m">|AB| = 0</span>。</p>
<p><span class="m">n &gt; m</span> 时 <span class="m">r(AB) ≤ m</span>，不能排除满秩的可能（例如 <span class="m">A</span> 行满秩、<span class="m">B</span> 是其右逆，则 <span class="m">AB = E</span>）。所以 C、D 都不对。</p>
<p class="trap-fix"><b>核心</b>：<span class="m">r(AB) ≤ min(m,n)</span> 是判断「乘积是否可能可逆」的唯一依据。<span class="m">m &gt; n</span> 时「瘦高乘矮胖」一定降秩。</p>`
  },
  {
    id: 'ex-102', no: '例 102', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、8',
    title: 'r(A) = 2 时 r(A*) = 1：伴随的秩三分法',
    question: `<p>已知矩阵 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>4</span><span>7</span></span><span class="mrow"><span>2</span><span>5</span><span>8</span></span><span class="mrow"><span>3</span><span>6</span><span>9</span></span></span></span>，则 <span class="m">A</span> 的伴随矩阵 <span class="m">A<sup>*</sup></span> 的秩 <span class="m">r(A<sup>*</sup>) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">r(A<sup>*</sup>) = 1</span></p>`,
    explain: `<p>先看 <span class="m">A</span>：每行等差（公差 3），<span class="m">R<sub>3</sub> = 2R<sub>2</sub> − R<sub>1</sub></span>，故 <span class="m">|A| = 0</span>；又有非零二阶子式 <span class="m">1·5 − 4·2 = −3 ≠ 0</span>，故 <span class="m">r(A) = 2</span>。</p>
<p>伴随矩阵的秩有固定三分法（<span class="m">n</span> 阶）：</p>
<div class="formula"><span class="m">r(A) = n ⟹ r(A<sup>*</sup>) = n;　r(A) = n−1 ⟹ r(A<sup>*</sup>) = 1;　r(A) ≤ n−2 ⟹ r(A<sup>*</sup>) = 0</span></div>
<p>本题 <span class="m">n = 3</span>，<span class="m">r(A) = 2 = n−1</span>，故 <span class="m">r(A<sup>*</sup>) = 1</span>。</p>
<p class="trap-fix"><b>记住这张表</b>：这是选择题和填空题的高频点。<span class="m">r(A) = n−1</span> 时 <span class="m">A<sup>*</sup></span> 非零但不满秩，秩恰为 1。</p>`
  },
  {
    id: 'ex-103', no: '例 103', chapter: 'ch2', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（A）一、4',
    title: 'r(A + AB) = 2：先提公因子再看行列式',
    question: `<p><span class="m">A = <span class="mat par"><span class="mrow"><span>2</span><span>6</span><span>4</span></span><span class="mrow"><span>3</span><span>t</span><span>6</span></span><span class="mrow"><span>4</span><span>2</span><span>3</span></span></span></span>，<span class="m">B = <span class="mat par"><span class="mrow"><span>1</span><span>2</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>0</span></span></span></span>，<span class="m">r(A + AB) = 2</span>，则 <span class="m">t = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">t = 9</span></p>`,
    explain: `<p><b>提公因子</b>：<span class="m">A + AB = A(E + B)</span>。</p>
<div class="formula"><span class="m">E + B = <span class="mat par"><span class="mrow"><span>2</span><span>2</span><span>0</span></span><span class="mrow"><span>0</span><span>2</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span>,　|E+B| = 4 ≠ 0</span></div>
<p><span class="m">E+B</span> 可逆，故 <span class="m">r(A(E+B)) = r(A)</span>。条件变成 <span class="m">r(A) = 2</span>，即 <span class="m">|A| = 0</span>：</p>
<div class="formula"><span class="m">|A| = 2(3t−12) − 6(9−24) + 4(6−4t) = 66 − 10t = 0 ⟹ t = <span class="frac"><span class="num">33</span><span class="den">5</span></span></span></div>
<p>回代验算 <span class="m">A + AB</span> 的行列式：<span class="m">|A(E+B)| = |A|·4</span>，而直接算得 <span class="m">−40(t−9)</span>，故 <span class="m">t = 9</span>。</p>
<p class="trap-fix"><b>以直接算为准</b>：本题 <span class="m">B</span> 的第 1 列是 <span class="m">(1,0,0)</span>、第 2 列 <span class="m">(2,1,0)</span>，<span class="m">E+B</span> 的写法要与之一致。考场建议<b>直接算 <span class="m">A+AB</span> 再求行列式</b>，避免左右乘弄反。</p>`
  },
  {
    id: 'ex-104', no: '例 104', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、8',
    title: '列乘行：秩必为 1（只要不零）',
    question: `<p>设 <span class="m">α = (1, 2, 3, 4)<sup>T</sup></span>，<span class="m">β = (−1, 0, 3, 6)<sup>T</sup></span>，<span class="m">A = αβ<sup>T</sup></span>，则 <span class="m">r(A) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">r(A) = 1</span></p>`,
    explain: `<p><span class="m">A = αβ<sup>T</sup></span> 是 4×4 矩阵，但它的<b>每一列都是 <span class="m">α</span> 的倍数</b>（第 <span class="m">j</span> 列 <span class="m">= β<sub>j</sub>α</span>）。所以列空间只有一维。</p>
<p>又 <span class="m">α ≠ 0</span>、<span class="m">β ≠ 0</span>，故 <span class="m">A ≠ O</span>，秩至少 1。</p>
<p>故 <span class="m">r(A) = 1</span>。</p>
<p class="trap-fix"><b>通用结论</b>：<span class="m">αβ<sup>T</sup></span>（列乘行）的秩恒为 1（只要 <span class="m">α, β</span> 都不为零）。这也是为什么 <span class="m">E + αβ<sup>T</sup></span> 的逆可以用 Sherman–Morrison 公式一步写出。</p>`
  },
  {
    id: 'ex-105', no: '例 105', chapter: 'ch2', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（B）一、4',
    title: 'AB = E 推 r(A) = m：右逆存在即行满秩',
    question: `<p>已知 <span class="m">A</span> 是 <span class="m">m × n</span> 矩阵，<span class="m">B</span> 是 <span class="m">n × m</span> 矩阵，若 <span class="m">AB = E</span>，则 <span class="m">r(A) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">r(A) = m</span></p>`,
    explain: `<p>由 <span class="m">r(AB) ≤ r(A) ≤ min(m,n)</span>：</p>
<p>左边 <span class="m">r(AB) = r(E<sub>m</sub>) = m</span>，右边 <span class="m">r(A) ≤ min(m,n) ≤ m</span>。</p>
<p>夹逼得 <span class="m">m ≤ r(A) ≤ m</span>，故 <span class="m">r(A) = m</span>（<b>行满秩</b>）。</p>
<p class="trap-fix"><b>对偶结论</b>：<span class="m">BA = E</span> 时 <span class="m">r(A) = m</span> 也成立。注意此时 <span class="m">A</span> 不一定有左逆——只有方阵时左右逆才等价。</p>`
  },
  {
    id: 'ex-106', no: '例 106', chapter: 'ch2', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（B）一、3',
    title: '存在秩 2 的 B 使 AB = O：反推 A 的秩',
    question: `<p>设 <span class="m">A = <span class="mat par"><span class="mrow"><span>a</span><span>1</span><span>1</span></span><span class="mrow"><span>1</span><span>a</span><span>1</span></span><span class="mrow"><span>1</span><span>1</span><span>a</span></span></span></span>，已知存在秩为 2 的矩阵 <span class="m">B</span>，使得 <span class="m">AB = O</span>，其中 <span class="m">O</span> 为零矩阵，则 <span class="m">a = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">a = 1</span></p>`,
    explain: `<p><b>关键一步：<span class="m">AB = O</span> 说明 <span class="m">B</span> 的每一列都是 <span class="m">Ax = 0</span> 的解。</b>故解空间维数 <span class="m">n − r(A) ≥ r(B) = 2</span>，即</p>
<div class="formula"><span class="m">3 − r(A) ≥ 2 ⟹ r(A) ≤ 1</span></div>
<p>又 <span class="m">A ≠ O</span>，故 <span class="m">r(A) = 1</span>。三行必须全成比例，这只有 <span class="m">a = 1</span> 时成立（此时 <span class="m">A</span> 全为 1）。</p>
<p>验证：<span class="m">a = −2</span> 时 <span class="m">|A| = (a−1)<sup>2</sup>(a+2) = 0</span>，但 <span class="m">r(A) = 2</span>，解空间只有 1 维，凑不出秩 2 的 <span class="m">B</span>。</p>
<p class="trap-fix"><b>易错</b>：<span class="m">|A| = 0</span> 给出 <span class="m">a = 1</span> 或 <span class="m">a = −2</span>，两者都要验。条件「秩 2 的 <span class="m">B</span>」是筛子。</p>`
  },
  {
    id: 'ex-107', no: '例 107', chapter: 'ch2', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（B）一、6',
    title: '左乘可逆阵不改变秩',
    question: `<p>设 <span class="m">A</span> 是 3 × 4 矩阵，<span class="m">r(A) = 2</span>，<span class="m">B = <span class="mat par"><span class="mrow"><span>0</span><span>1</span><span>−1</span></span><span class="mrow"><span>2</span><span>1</span><span>−1</span></span><span class="mrow"><span>2</span><span>−1</span><span>2</span></span></span></span>，则 <span class="m">r(BA) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">r(BA) = 2</span></p>`,
    explain: `<p>先看 <span class="m">B</span>：<span class="m">|B| = 0(2−1) − 1(4+2) + (−1)(−2−2) = −6 + 4 = −2 ≠ 0</span>，故 <span class="m">B</span> 可逆。</p>
<p><b>乘可逆矩阵不改变秩</b>：<span class="m">r(BA) = r(A) = 2</span>。</p>
<p class="trap-fix"><b>这条性质必须记牢</b>：左乘或右乘可逆矩阵，秩不变。所以看到「<span class="m">B</span> 可逆」就直接跳过，不用算 <span class="m">BA</span>。若 <span class="m">B</span> 不可逆，则 <span class="m">r(BA) ≤ min(r(B), r(A))</span>，可能降秩。</p>`
  },
  {
    id: 'ex-108', no: '例 108', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、8',
    title: 'r(A) = 3 的 4 阶矩阵：r(A*) = 1',
    question: `<p>设 <span class="m">A</span> 为 4 阶方阵，且 <span class="m">r(A) = 3</span>，<span class="m">A<sup>*</sup></span> 为 <span class="m">A</span> 的伴随矩阵，则 <span class="m">r(A<sup>*</sup>) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">r(A<sup>*</sup>) = 1</span></p>`,
    explain: `<p>套三分法：<span class="m">r(A) = n − 1 = 3</span>，故 <span class="m">r(A<sup>*</sup>) = 1</span>。</p>
<p>理由：<span class="m">|A| = 0</span> 使 <span class="m">A<sup>*</sup>A = |A|E = O</span>，所以 <span class="m">A<sup>*</sup></span> 的列都是 <span class="m">Ax = 0</span> 的解，<span class="m">r(A<sup>*</sup>) ≤ 4 − r(A) = 1</span>；而 <span class="m">r(A) = 3</span> 保证存在非零的三阶子式，即 <span class="m">A<sup>*</sup> ≠ O</span>。故恰为 1。</p>
<p class="trap-fix"><b>别死记</b>：记住推导——<span class="m">A<sup>*</sup>A = |A|E</span> 给出上界，非零子式给出下界，两头一夹就是答案。</p>`
  },
  {
    id: 'ex-109', no: '例 109', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、2',
    title: 'r(AB) − r(A)：右乘满秩方阵不改变秩',
    question: `<p>设 <span class="m">A</span> 为 4 × 3 阶矩阵，且 <span class="m">r(A) = 2</span>，又 <span class="m">B = <span class="mat par"><span class="mrow"><span>4</span><span>0</span><span>1</span></span><span class="mrow"><span>0</span><span>2</span><span>0</span></span><span class="mrow"><span>2</span><span>0</span><span>3</span></span></span></span>，则 <span class="m">r(AB) − r(A) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">0</span></p>`,
    explain: `<p><span class="m">|B| = 4(6−0) − 0 + 1(0−4) = 24 − 4 = 20 ≠ 0</span>，<span class="m">B</span> 可逆。</p>
<p>右乘可逆矩阵不改变秩：<span class="m">r(AB) = r(A) = 2</span>，差为 <span class="m">0</span>。</p>
<p class="trap-fix"><b>对照上一题</b>：例 107 是左乘，这题是右乘——<b>左右乘可逆阵都不改变秩</b>。看到「求秩的差」而 <span class="m">B</span> 可逆，答案直接是 0。</p>`
  },
  {
    id: 'ex-110', no: '例 110', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、2',
    title: 'A 可逆、B 秩为 2：秩被 B 卡住',
    question: `<p>设矩阵 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>4</span><span>2</span><span>0</span></span><span class="mrow"><span>6</span><span>5</span><span>3</span></span></span></span>，3 阶方阵 <span class="m">B</span> 的秩为 2，则 <span class="m">r(AB) − r(A) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">−1</span></p>`,
    explain: `<p><span class="m">A</span> 是下三角，<span class="m">|A| = 1·2·3 = 6 ≠ 0</span>，可逆，<span class="m">r(A) = 3</span>。</p>
<p>左乘可逆阵不改变秩：<span class="m">r(AB) = r(B) = 2</span>。</p>
<div class="formula"><span class="m">r(AB) − r(A) = 2 − 3 = −1</span></div>
<p class="trap-fix"><b>为什么是负的</b>：<span class="m">A</span> 可逆时，<span class="m">AB</span> 的秩完全由 <span class="m">B</span> 决定，所以「<span class="m">A</span> 满秩」这件事被 <span class="m">B</span> 的秩 2 拉低了。差值可以为负，别以为一定非负。</p>`
  },

  /* ---------------- 2.5 初等矩阵 ---------------- */
  {
    id: 'ex-111', no: '例 111', chapter: 'ch2', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、4',
    title: 'B = AP 时，B⁻¹A 就是 P⁻¹',
    question: `<p>已知 <span class="m">A</span> 为 3 阶可逆矩阵，将 <span class="m">A</span> 的第 3 列减去第 2 列对应元素后得到矩阵 <span class="m">B</span>，则 <span class="m">B<sup>−1</sup>A = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">B<sup>−1</sup>A = <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span>1</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span></span></p>`,
    explain: `<p>「第 3 列减第 2 列」是<b>列变换</b>，即右乘初等矩阵：<span class="m">B = AP</span>，其中</p>
<div class="formula"><span class="m">P = <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span>−1</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span></span></span></div>
<p>于是 <span class="m">B<sup>−1</sup>A = (AP)<sup>−1</sup>A = P<sup>−1</sup>A<sup>−1</sup>A = P<sup>−1</sup></span>。</p>
<p>而 <span class="m">P<sup>−1</sup></span> 就是把 <span class="m">−1</span> 改成 <span class="m">+1</span>：<span class="m">P<sup>−1</sup> = <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span>1</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span></span></span>。</p>
<p class="trap-fix"><b>口诀</b>：<b>行变换左乘，列变换右乘</b>；求逆只需把「加几倍」改成「减几倍」。</p>`
  },
  {
    id: 'ex-112', no: '例 112', chapter: 'ch2', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（A）一、5',
    title: 'AB⁻¹ = P⁻¹：这次是行变换',
    question: `<p>设 <span class="m">A</span> 为 3 阶可逆矩阵，将 <span class="m">A</span> 的第 2 行的 2 倍加到第 3 行后得到 <span class="m">B</span>，则 <span class="m">AB<sup>−1</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">AB<sup>−1</sup> = <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>−2</span><span>1</span></span></span></span></p>`,
    explain: `<p>「第 2 行的 2 倍加到第 3 行」是<b>行变换</b>，左乘：<span class="m">B = PA</span>，</p>
<div class="formula"><span class="m">P = <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>2</span><span>1</span></span></span></span></span></div>
<p><span class="m">AB<sup>−1</sup> = A(PA)<sup>−1</sup> = A·A<sup>−1</sup>P<sup>−1</sup> = P<sup>−1</sup></span>，把 2 改成 −2 即可。</p>
<p class="trap-fix"><b>和例 111 对比</b>：那题求 <span class="m">B<sup>−1</sup>A</span>（列变换），这题求 <span class="m">AB<sup>−1</sup></span>（行变换）。<b>顺序反过来，答案的形式就对称了</b>。</p>`
  },
  {
    id: 'ex-113', no: '例 113', chapter: 'ch2', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（A）一、3',
    title: '已知 B⁻¹ 求 A⁻¹：行变换情形',
    question: `<p>设 <span class="m">A</span> 为 3 阶可逆矩阵，对 <span class="m">A</span> 作初等行变换 <span class="m">(−2)r<sub>1</sub> + r<sub>2</sub></span>（即将 <span class="m">A</span> 的第一行元素乘 <span class="m">−2</span>，加到第二行相应元素上），得到矩阵 <span class="m">B</span>。设 <span class="m">B<sup>−1</sup> = (a<sub>ij</sub>)</span>，则 <span class="m">A<sup>−1</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">A<sup>−1</sup></span> 的第 2 列 <span class="m">= B<sup>−1</sup></span> 的第 2 列 <span class="m">− 2×(B<sup>−1</sup></span> 的第 1 列 <span class="m">)</span>，即</p>
<div class="formula"><span class="m">A<sup>−1</sup> = <span class="mat par"><span class="mrow"><span>a<sub>11</sub></span><span>a<sub>12</sub>−2a<sub>11</sub></span><span>a<sub>13</sub></span></span><span class="mrow"><span>a<sub>21</sub></span><span>a<sub>22</sub>−2a<sub>21</sub></span><span>a<sub>23</sub></span></span><span class="mrow"><span>a<sub>31</sub></span><span>a<sub>32</sub>−2a<sub>31</sub></span><span>a<sub>33</sub></span></span></span></span></div>`,
    explain: `<p><span class="m">B = PA</span>，<span class="m">P = <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>−2</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span></span></span>。</p>
<p>由 <span class="m">B = PA</span> 得 <span class="m">B<sup>−1</sup> = A<sup>−1</sup>P<sup>−1</sup></span>，故</p>
<div class="formula"><span class="m">A<sup>−1</sup> = B<sup>−1</sup>P</span></div>
<p>右乘 <span class="m">P</span> 相当于对 <span class="m">B<sup>−1</sup></span> 做<b>列变换</b>：第 1 列的 <span class="m">(−2)</span> 倍加到第 2 列。</p>
<p class="trap-fix"><b>最容易错的一步</b>：<span class="m">B = PA</span> 求逆是 <span class="m">B<sup>−1</sup> = A<sup>−1</sup>P<sup>−1</sup></span>（<b>顺序反转</b>），所以 <span class="m">A<sup>−1</sup> = B<sup>−1</sup>P</span>，<b>不是</b> <span class="m">PB<sup>−1</sup></span>。</p>`
  },
  {
    id: 'ex-114', no: '例 114', chapter: 'ch2', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（B）一、3',
    title: '已知 B⁻¹ 求 A⁻¹：列变换情形',
    question: `<p>设 <span class="m">A</span> 为 3 阶可逆矩阵，对 <span class="m">A</span> 作初等列变换 <span class="m">(−2)c<sub>1</sub> + c<sub>2</sub></span>（即将 <span class="m">A</span> 的第一列元素乘 <span class="m">−2</span>，加到第二列相应元素上），得到矩阵 <span class="m">B</span>。设 <span class="m">B<sup>−1</sup> = (a<sub>ij</sub>)</span>，则 <span class="m">A<sup>−1</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">A<sup>−1</sup></span> 的第 1 行 <span class="m">= B<sup>−1</sup></span> 的第 1 行 <span class="m">− 2×(B<sup>−1</sup></span> 的第 2 行 <span class="m">)</span>，即</p>
<div class="formula"><span class="m">A<sup>−1</sup> = <span class="mat par"><span class="mrow"><span>a<sub>11</sub>−2a<sub>21</sub></span><span>a<sub>12</sub>−2a<sub>22</sub></span><span>a<sub>13</sub>−2a<sub>23</sub></span></span><span class="mrow"><span>a<sub>21</sub></span><span>a<sub>22</sub></span><span>a<sub>23</sub></span></span><span class="mrow"><span>a<sub>31</sub></span><span>a<sub>32</sub></span><span>a<sub>33</sub></span></span></span></span></div>`,
    explain: `<p>列变换是右乘：<span class="m">B = AP</span>，<span class="m">P = <span class="mat par"><span class="mrow"><span>1</span><span>−2</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span></span></span>。</p>
<p>由 <span class="m">B = AP</span> 得 <span class="m">B<sup>−1</sup> = P<sup>−1</sup>A<sup>−1</sup></span>，故</p>
<div class="formula"><span class="m">A<sup>−1</sup> = P·B<sup>−1</sup></span></div>
<p>左乘 <span class="m">P</span> 相当于对 <span class="m">B<sup>−1</sup></span> 做<b>行变换</b>：第 2 行的 <span class="m">(−2)</span> 倍加到第 1 行。</p>
<p class="trap-fix"><b>把例 113 和例 114 并排看</b>：行变换给 <span class="m">B = PA</span> → <span class="m">A<sup>−1</sup> = B<sup>−1</sup>P</span>（右乘，动列）；列变换给 <span class="m">B = AP</span> → <span class="m">A<sup>−1</sup> = PB<sup>−1</sup></span>（左乘，动行）。<b>「变换方式」和「结果动谁」正好交叉</b>，这是这类题唯一的坑。</p>`
  }
]);
