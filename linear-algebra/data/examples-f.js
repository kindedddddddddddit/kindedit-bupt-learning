/* 例题库（六）：第 5、8、9 章补全 —— 解的结构、曲面与投影、线性空间 */
window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([
  {
    id: 'ex-115', no: '例 115', chapter: 'ch5', kind: 'exam',
    source: '2010–2011 学年第一学期《线性代数》期末考试试题（A）一、6',
    title: '齐次方程组结论辨析：只有「行满秩」才敢说唯一零解',
    question: `<p>设 <span class="m">A</span> 为 <span class="m">m × n</span> 矩阵，那么对于齐次线性方程组 <span class="m">Ax = 0</span>，下列结论成立的是（　）。</p>
<p>A. 当 <span class="m">m ≥ n</span> 时，方程组只有零解<br>B. 当 <span class="m">m &lt; n</span> 时，方程组有非零解，且基础解系中含 <span class="m">n − m</span> 个线性无关的解向量</p>`,
    answer: `<p><b>B</b>（A 错在 <span class="m">m ≥ n</span> 不够，必须 <span class="m">r(A) = n</span>）</p>`,
    explain: `<p>齐次方程组 <span class="m">Ax = 0</span> 恒有零解，非零解存在 ⟺ <span class="m">r(A) &lt; n</span>，此时基础解系含 <span class="m">n − r(A)</span> 个向量。</p>
<p><b>A 错</b>：<span class="m">m ≥ n</span> 只保证「方程个数不少于未知数」，但若 <span class="m">r(A) &lt; n</span>（比如有两行相同），仍有非零解。</p>
<p><b>B 对</b>：<span class="m">m &lt; n</span> 时 <span class="m">r(A) ≤ m &lt; n</span>，必有无穷多解；又 <span class="m">r(A) ≤ m</span>，基础解系至少 <span class="m">n − m</span> 个——严格说应是 <span class="m">n − r(A)</span> 个，题目给的是<b>下界</b>，措辞略松但方向正确。</p>
<p class="trap-fix"><b>判断口诀</b>：<b>看秩不看形状</b>。任何关于「有没有非零解」的判断，一律翻译成 <span class="m">r(A)</span> 与 <span class="m">n</span> 的比较。</p>`
  },
  {
    id: 'ex-116', no: '例 116', chapter: 'ch5', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、9',
    title: '秩为 1 的矩阵：基础解系只有一个向量',
    question: `<p>设 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>1</span></span><span class="mrow"><span>2</span><span>2</span></span><span class="mrow"><span>1</span><span>1</span></span><span class="mrow"><span>2</span><span>2</span></span></span></span>，则齐次线性方程组 <span class="m">Ax = 0</span> 的一个基础解系为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">ξ = (1, −1)<sup>T</sup></span></p>`,
    explain: `<p><span class="m">A</span> 的每一行都是 <span class="m">(1,1)</span> 或 <span class="m">(2,2)</span> 的倍数，故 <span class="m">r(A) = 1</span>。</p>
<p>解空间维数 <span class="m">= 2 − 1 = 1</span>，基础解系只有一个向量。</p>
<p>方程即 <span class="m">x<sub>1</sub> + x<sub>2</sub> = 0</span>，取 <span class="m">x<sub>1</sub> = 1</span> 得 <span class="m">x<sub>2</sub> = −1</span>。</p>
<p class="trap-fix"><b>易错</b>：基础解系不唯一，<span class="m">(1,−1)<sup>T</sup></span>、<span class="m">(−1,1)<sup>T</sup></span>、<span class="m">(2,−2)<sup>T</sup></span> 都对。但<b>必须写一个非零向量</b>，写 <span class="m">(0,0)<sup>T</sup></span> 是零分。</p>`
  },
  {
    id: 'ex-117', no: '例 117', chapter: 'ch5', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、4',
    title: 'r(A) = n − 1：两个解之差就是基础解系',
    question: `<p>已知 <span class="m">η<sub>1</sub>, η<sub>2</sub></span> 是 <span class="m">n</span> 元齐次线性方程组 <span class="m">Ax = 0</span> 的两个不同的解，若 <span class="m">r(A) = n − 1</span>，则 <span class="m">Ax = 0</span> 的通解为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x = c(η<sub>1</sub> − η<sub>2</sub>)</span>，<span class="m">c ∈ R</span></p>`,
    explain: `<p><span class="m">r(A) = n−1</span> ⟹ 解空间维数 <span class="m">= 1</span>，基础解系只含一个向量。</p>
<p><span class="m">η<sub>1</sub>, η<sub>2</sub></span> 都是解，故 <span class="m">η<sub>1</sub> − η<sub>2</sub></span> 也是解（齐次方程组的解对线性组合封闭）。</p>
<p>又 <span class="m">η<sub>1</sub> ≠ η<sub>2</sub></span>，故 <span class="m">η<sub>1</sub> − η<sub>2</sub> ≠ 0</span>，它就是一个基础解系。</p>
<p class="trap-fix"><b>经典套路</b>：题目给两个解而不给矩阵，一定是让你<b>作差</b>。<span class="m">η<sub>1</sub>+η<sub>2</sub></span> 一般不是解（除非齐次），<span class="m">η<sub>1</sub>−η<sub>2</sub></span> 才是。</p>`
  },
  {
    id: 'ex-118', no: '例 118', chapter: 'ch5', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、5',
    title: 'A* 的两列就是两个解：再作差',
    question: `<p>已知 <span class="m">A</span> 为 <span class="m">n</span> 阶方阵，<span class="m">|A| = 0</span>，<span class="m">A<sup>*</sup></span> 为 <span class="m">A</span> 的伴随矩阵。<span class="m">β<sub>1</sub>, β<sub>2</sub></span> 为 <span class="m">A<sup>*</sup></span> 的两个不同的列向量，则齐次线性方程组 <span class="m">Ax = 0</span> 的通解为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x = c(β<sub>1</sub> − β<sub>2</sub>)</span>，<span class="m">c ∈ R</span></p>`,
    explain: `<p><b>关键恒等式</b>：<span class="m">A<sup>*</sup>A = |A|E = O</span>（因 <span class="m">|A| = 0</span>）。所以 <span class="m">A<sup>*</sup></span> 的<b>每一列</b>都是 <span class="m">Ax = 0</span> 的解。</p>
<p>又 <span class="m">β<sub>1</sub> ≠ β<sub>2</sub></span> 说明 <span class="m">A<sup>*</sup> ≠ O</span>，从而 <span class="m">r(A<sup>*</sup>) ≥ 1</span>，由三分法得 <span class="m">r(A) = n − 1</span>，解空间一维。</p>
<p>于是 <span class="m">β<sub>1</sub> − β<sub>2</sub> ≠ 0</span> 就是基础解系。</p>
<p class="trap-fix"><b>这题串了三章</b>：伴随的性质（第 2 章）+ 伴随的秩（第 2 章）+ 解的结构（第 5 章）。<b>看到 <span class="m">A<sup>*</sup></span> 与 <span class="m">Ax=0</span> 同时出现，立刻写 <span class="m">A<sup>*</sup>A = |A|E</span></b>。</p>`
  },
  {
    id: 'ex-119', no: '例 119', chapter: 'ch5', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、7',
    title: '每行和为 0：全 1 向量就是解',
    question: `<p>已知 3 阶矩阵 <span class="m">A</span> 的每行元素之和均为零，且 <span class="m">A</span> 的伴随矩阵 <span class="m">A<sup>*</sup></span> 为非零矩阵，则方程组 <span class="m">Ax = 0</span> 的通解为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x = c(1, 1, 1)<sup>T</sup></span>，<span class="m">c ∈ R</span></p>`,
    explain: `<p>「每行元素之和为 0」等价于 <span class="m">A(1,1,1)<sup>T</sup> = 0</span>，所以 <span class="m">(1,1,1)<sup>T</sup></span> 是一个非零解，<span class="m">r(A) ≤ 2</span>。</p>
<p>又 <span class="m">A<sup>*</sup> ≠ O</span>，由三分法 <span class="m">r(A) = n−1 = 2</span>，解空间恰为一维。</p>
<p>故通解 <span class="m">x = c(1,1,1)<sup>T</sup></span>。</p>
<p class="trap-fix"><b>两个条件各管一头</b>：「行和为 0」给出<b>下界</b>（至少一维解空间），「<span class="m">A<sup>*</sup> ≠ O</span>」给出<b>上界</b>（至多一维）。缺一个就定不死。</p>`
  },
  {
    id: 'ex-120', no: '例 120', chapter: 'ch5', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（A）一、7',
    title: '由向量关系直接读出基础解系',
    question: `<p>已知 <span class="m">A = (α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>, α<sub>4</sub>)</span> 是 3 × 4 矩阵，且 <span class="m">A</span> 的行向量组线性无关。若 <span class="m">α<sub>1</sub> + 2α<sub>2</sub> − α<sub>3</sub> − 3α<sub>4</sub> = 0</span>，则方程组 <span class="m">Ax = 0</span> 的通解为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x = c(1, 2, −1, −3)<sup>T</sup></span>，<span class="m">c ∈ R</span></p>`,
    explain: `<p><span class="m">A</span> 是 3×4 且行向量组无关，故 <span class="m">r(A) = 3</span>，解空间维数 <span class="m">= 4 − 3 = 1</span>。</p>
<p>关系式 <span class="m">α<sub>1</sub> + 2α<sub>2</sub> − α<sub>3</sub> − 3α<sub>4</sub> = 0</span> 正是 <span class="m">A(1,2,−1,−3)<sup>T</sup> = 0</span>——<b>系数就是解</b>。</p>
<p class="trap-fix"><b>秒杀点</b>：题目给「<span class="m">α<sub>1</sub>, …, α<sub>4</sub></span> 的线性关系」，本质就是给了 <span class="m">Ax = 0</span> 的一个解。<b>把系数抄下来就是解向量</b>，不用算矩阵。这类题年年考。</p>`
  },
  {
    id: 'ex-121', no: '例 121', chapter: 'ch5', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（A）卷五（10 分）',
    title: '四元非齐次：rref 之后直接读通解',
    question: `<p>求下面方程组的通解：</p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>x<sub>1</sub> + x<sub>2</sub> − 2x<sub>3</sub> + 3x<sub>4</sub> = 0</span></span><span class="mrow"><span>2x<sub>1</sub> + x<sub>2</sub> − 6x<sub>3</sub> + 4x<sub>4</sub> = −1</span></span><span class="mrow"><span>3x<sub>1</sub> + 2x<sub>2</sub> − 8x<sub>3</sub> + 7x<sub>4</sub> = −1</span></span><span class="mrow"><span>x<sub>1</sub> − x<sub>2</sub> − 6x<sub>3</sub> − x<sub>4</sub> = −2</span></span></span></span></div>`,
    answer: `<p><span class="m">x = (−1, 1, 0, 0)<sup>T</sup> + c<sub>1</sub>(4, −2, 1, 0)<sup>T</sup> + c<sub>2</sub>(−1, −2, 0, 1)<sup>T</sup></span></p>`,
    explain: `<p>对增广矩阵做行变换，得</p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>−4</span><span>1</span><span>−1</span></span><span class="mrow"><span>0</span><span>1</span><span>2</span><span>2</span><span>1</span></span><span class="mrow"><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span></span></span></div>
<p><span class="m">r(A) = r(A|b) = 2 &lt; 4</span>，有无穷多解，自由未知量 <span class="m">x<sub>3</sub>, x<sub>4</sub></span>。</p>
<p>回代：<span class="m">x<sub>1</sub> = −1 + 4x<sub>3</sub> − x<sub>4</sub></span>，<span class="m">x<sub>2</sub> = 1 − 2x<sub>3</sub> − 2x<sub>4</sub></span>。</p>
<p>取特解 <span class="m">x<sub>3</sub> = x<sub>4</sub> = 0</span> 得 <span class="m">(−1,1,0,0)<sup>T</sup></span>；取 <span class="m">x<sub>3</sub>=1,x<sub>4</sub>=0</span> 得 <span class="m">(4,−2,1,0)<sup>T</sup></span>；取 <span class="m">x<sub>3</sub>=0,x<sub>4</sub>=1</span> 得 <span class="m">(−1,−2,0,1)<sup>T</sup></span>。</p>
<p class="trap-fix"><b>标准流程</b>：增广矩阵 → 行最简形 → 主元变量用自由变量表示 → 写「特解 + 基础解系线性组合」。<b>先判断 <span class="m">r(A)</span> 与 <span class="m">r(A|b)</span> 是否相等</b>，不等就无解，别硬算。</p>`
  },
  {
    id: 'ex-122', no: '例 122', chapter: 'ch5', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（A）卷五（10 分）',
    title: '唯一主元三个、自由变量一个：解集是条直线',
    question: `<p>求下面非齐次线性方程组的通解：</p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>x<sub>1</sub> + x<sub>2</sub> − 6x<sub>3</sub> − 4x<sub>4</sub> = −1</span></span><span class="mrow"><span>3x<sub>1</sub> − x<sub>2</sub> − 6x<sub>3</sub> − 4x<sub>4</sub> = 9</span></span><span class="mrow"><span>2x<sub>1</sub> + 3x<sub>2</sub> + 9x<sub>3</sub> + 2x<sub>4</sub> = 7</span></span></span></span></div>`,
    answer: `<p><span class="m">x = (<span class="frac"><span class="num">7</span><span class="den">2</span></span>, −<span class="frac"><span class="num">3</span><span class="den">2</span></span>, <span class="frac"><span class="num">1</span><span class="den">2</span></span>, 0)<sup>T</sup> + c(<span class="frac"><span class="num">1</span><span class="den">2</span></span>, <span class="frac"><span class="num">1</span><span class="den">2</span></span>, −<span class="frac"><span class="num">1</span><span class="den">2</span></span>, 1)<sup>T</sup></span></p>`,
    explain: `<p>行变换得行最简形</p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span><span>−<span class="frac"><span class="num">1</span><span class="den">2</span></span></span><span><span class="frac"><span class="num">7</span><span class="den">2</span></span></span></span><span class="mrow"><span>0</span><span>1</span><span>0</span><span>−<span class="frac"><span class="num">1</span><span class="den">2</span></span></span><span>−<span class="frac"><span class="num">3</span><span class="den">2</span></span></span></span><span class="mrow"><span>0</span><span>0</span><span>1</span><span><span class="frac"><span class="num">1</span><span class="den">2</span></span></span><span><span class="frac"><span class="num">1</span><span class="den">2</span></span></span></span></span></span></div>
<p><span class="m">r = 3</span>，<span class="m">n = 4</span>，自由变量只有 <span class="m">x<sub>4</sub></span>，解集是一条<b>直线</b>。</p>
<p>令 <span class="m">x<sub>4</sub> = 0</span> 得特解，令 <span class="m">x<sub>4</sub> = 1</span> 得方向向量，两者相减即得基础解系。</p>
<p class="trap-fix"><b>几何直觉</b>：<span class="m">n − r</span> 就是解集的维数。<span class="m">n−r=0</span> 一个点，<span class="m">=1</span> 一条直线，<span class="m">=2</span> 一个平面。<b>先算维数，就知道答案该有几项</b>。</p>`
  },
  {
    id: 'ex-123', no: '例 123', chapter: 'ch5', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、8',
    title: 'λ 取何值有唯一解：只看系数行列式',
    question: `<p>当 <span class="m">λ</span> 满足条件 <b class="blank">____</b> 时，线性方程组</p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>λx<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> = 1</span></span><span class="mrow"><span>x<sub>1</sub> + λx<sub>2</sub> + x<sub>3</sub> = λ</span></span><span class="mrow"><span>x<sub>1</sub> + x<sub>2</sub> + λx<sub>3</sub> = λ<sup>2</sup></span></span></span></span></div>
<p>有唯一解。</p>`,
    answer: `<p><span class="m">λ ≠ 1</span> 且 <span class="m">λ ≠ −2</span></p>`,
    explain: `<p>系数行列式（「对角 <span class="m">λ</span>、其余 1」型）：</p>
<div class="formula"><span class="m">D = (λ−1)<sup>2</sup>(λ+2)</span></div>
<p>唯一解 ⟺ <span class="m">D ≠ 0</span> ⟺ <span class="m">λ ≠ 1</span> 且 <span class="m">λ ≠ −2</span>。</p>
<p class="trap-fix"><b>注意题目问的是什么</b>：「有唯一解」只看 <span class="m">D ≠ 0</span>；「有无穷多解」要 <span class="m">D = 0</span> 且 <span class="m">r(A) = r(A|b) &lt; n</span>；「无解」要 <span class="m">r(A) &lt; r(A|b)</span>。<b>三种问法要分别验证</b>，不能只算行列式。</p>`
  },
  {
    id: 'ex-124', no: '例 124', chapter: 'ch5', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、7',
    title: '同型方程组：有无穷多解的条件',
    question: `<p>当 <span class="m">λ</span> 满足条件 <b class="blank">____</b> 时，线性方程组</p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>λx<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> = 1</span></span><span class="mrow"><span>x<sub>1</sub> + λx<sub>2</sub> + x<sub>3</sub> = λ</span></span><span class="mrow"><span>x<sub>1</sub> + x<sub>2</sub> + λx<sub>3</sub> = λ<sup>2</sup></span></span></span></span></div>
<p>有无穷多解。</p>`,
    answer: `<p><span class="m">λ = 1</span></p>`,
    explain: `<p><span class="m">D = (λ−1)<sup>2</sup>(λ+2) = 0</span> 给出两个候选：<span class="m">λ = 1</span>、<span class="m">λ = −2</span>。</p>
<p><b>λ = 1</b>：三式全变成 <span class="m">x<sub>1</sub>+x<sub>2</sub>+x<sub>3</sub> = 1</span>，<span class="m">r(A) = r(A|b) = 1 &lt; 3</span>，无穷多解 ✓</p>
<p><b>λ = −2</b>：<span class="m">r(A) = 2</span>，但代入后 <span class="m">r(A|b) = 3</span>，<b>无解</b> ✗</p>
<p class="trap-fix"><b>这就是「必须回代验证」的原因</b>。<span class="m">D = 0</span> 只说明不是唯一解，到底是无穷多解还是无解，必须比较两个秩。上题和这题是同一方程组的两个问法，对照着看最清楚。</p>`
  },
  {
    id: 'ex-125', no: '例 125', chapter: 'ch5', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（A）一、9',
    title: 'r = 3 的四元方程组：由两个解的和反推',
    question: `<p>已知四元非齐次线性方程组的系数矩阵的秩为 3，且 <span class="m">α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub></span> 是它的三个解向量，其中 <span class="m">α<sub>1</sub> = (2, 0, 0, 8)<sup>T</sup></span>，<span class="m">α<sub>2</sub> + α<sub>3</sub> = (2, 0, 0, 9)<sup>T</sup></span>，则该方程组的通解为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x = (2, 0, 0, 8)<sup>T</sup> + c(1, 0, 0, <span class="frac"><span class="num">7</span><span class="den">2</span></span>)<sup>T</sup></span>，<span class="m">c ∈ R</span></p>`,
    explain: `<p><span class="m">r(A) = 3</span>，<span class="m">n = 4</span>，对应齐次方程组解空间维数 <span class="m">= 1</span>。</p>
<p>非齐次的两个解之差是齐次解：<span class="m">α<sub>2</sub> − α<sub>3</sub></span> 是齐次解，但题目只给了 <span class="m">α<sub>2</sub> + α<sub>3</sub></span>。用<b>解的组合性质</b>：若 <span class="m">α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub></span> 都是 <span class="m">Ax = b</span> 的解，则</p>
<div class="formula"><span class="m">2α<sub>1</sub> − (α<sub>2</sub> + α<sub>3</sub>)</span></div>
<p>满足 <span class="m">A[2α<sub>1</sub> − (α<sub>2</sub>+α<sub>3</sub>)] = 2b − 2b = 0</span>，是齐次解。</p>
<p>代入：<span class="m">2(2,0,0,8) − (2,0,0,9) = (2,0,0,7)</span>，取基础解系 <span class="m">(1,0,0,7/2)<sup>T</sup></span>（或直接用 <span class="m">(2,0,0,7)<sup>T</sup></span>）。</p>
<p>通解 <span class="m">x = α<sub>1</sub> + c(2,0,0,7)<sup>T</sup></span>。</p>
<p class="trap-fix"><b>系数之和必须为 0</b>：<span class="m">k<sub>1</sub>α<sub>1</sub> + k<sub>2</sub>α<sub>2</sub> + k<sub>3</sub>α<sub>3</sub></span> 是齐次解 ⟺ <span class="m">k<sub>1</sub>+k<sub>2</sub>+k<sub>3</sub> = 0</span>。这里取 <span class="m">2, −1, −1</span>，和恰好为 0。</p>`
  },

  /* ---------------- 第 8 章 ---------------- */
  {
    id: 'ex-126', no: '例 126', chapter: 'ch8', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、9',
    title: '绕 z 轴旋转：把 x² 换成 x² + y²',
    question: `<p><span class="m">xOz</span> 平面上的曲线 <span class="m">C: <span class="mat par"><span class="mrow"><span>z = 6 − x<sup>2</sup></span></span><span class="mrow"><span>y = 0</span></span></span></span> 绕 <span class="m">z</span> 轴旋转形成的曲面方程为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">z = 6 − (x<sup>2</sup> + y<sup>2</sup>)</span></p>`,
    explain: `<p><b>旋转法则</b>：绕哪根轴转，就把该轴之外的另一个变量的平方换成「到该轴距离的平方」。</p>
<p>绕 <span class="m">z</span> 轴转，到 <span class="m">z</span> 轴的距离是 <span class="m">√(x<sup>2</sup>+y<sup>2</sup>)</span>，所以把 <span class="m">x<sup>2</sup></span> 换成 <span class="m">x<sup>2</sup>+y<sup>2</sup></span>：</p>
<div class="formula"><span class="m">z = 6 − (x<sup>2</sup> + y<sup>2</sup>)</span></div>
<p>这是开口向下的旋转抛物面。</p>
<p class="trap-fix"><b>三种情形</b>：绕 <span class="m">x</span> 轴把 <span class="m">y<sup>2</sup> → y<sup>2</sup>+z<sup>2</sup></span>；绕 <span class="m">y</span> 轴把 <span class="m">x<sup>2</sup> → x<sup>2</sup>+z<sup>2</sup></span>；绕 <span class="m">z</span> 轴把 <span class="m">x<sup>2</sup> → x<sup>2</sup>+y<sup>2</sup></span>。别搞反。</p>`
  },
  {
    id: 'ex-127', no: '例 127', chapter: 'ch8', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（B）一、9',
    title: '两曲面交线在 xy 面上的投影：消去 z',
    question: `<p>空间曲线 <span class="m">C: <span class="mat par"><span class="mrow"><span>z = 6 − x<sup>2</sup> − y<sup>2</sup></span></span><span class="mrow"><span>z = 2x<sup>2</sup> + y<sup>2</sup></span></span></span></span> 在 <span class="m">xy</span> 平面上的投影曲线方程为 <b class="blank">____</b>（用空间曲线的一般方程表示）。</p>`,
    answer: `<p><span class="m"><span class="mat par"><span class="mrow"><span>3x<sup>2</sup> + 2y<sup>2</sup> = 6</span></span><span class="mrow"><span>z = 0</span></span></span></span></p>`,
    explain: `<p><b>投影到 <span class="m">xy</span> 面：消去 <span class="m">z</span>，再补上 <span class="m">z = 0</span>。</b></p>
<p>两式相减消 <span class="m">z</span>：<span class="m">6 − x<sup>2</sup> − y<sup>2</sup> = 2x<sup>2</sup> + y<sup>2</sup></span>，整理得</p>
<div class="formula"><span class="m">3x<sup>2</sup> + 2y<sup>2</sup> = 6</span></div>
<p>这是 <span class="m">xy</span> 面上的椭圆。投影曲线要写成空间曲线，故补 <span class="m">z = 0</span>。</p>
<p class="trap-fix"><b>最常见错误</b>：只写 <span class="m">3x<sup>2</sup>+2y<sup>2</sup>=6</span>。那是<b>柱面</b>不是曲线。<b>投影曲线 = 消元后的方程 + 投影面方程</b>，两个方程缺一不可。</p>`
  },

  /* ---------------- 第 9 章 ---------------- */
  {
    id: 'ex-128', no: '例 128', chapter: 'ch9', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、10',
    title: '次数小于 n 的多项式：是线性空间',
    question: `<p>设 <span class="m">V</span> 为全体次数小于 <span class="m">n</span>（<span class="m">n ≥ 1</span>）的实系数多项式的集合，按多项式的加法与数乘运算，<span class="m">V</span> <b class="blank">____</b>（填「是」或「不是」）实线性空间。</p>`,
    answer: `<p><b>是</b></p>`,
    explain: `<p>「次数小于 <span class="m">n</span>」的多项式形如 <span class="m">a<sub>0</sub> + a<sub>1</sub>x + ⋯ + a<sub>n−1</sub>x<sup>n−1</sup></span>，<b>包含零多项式</b>（系数全为 0）。</p>
<p>验证八条公理：加法封闭（次数不会超过 <span class="m">n−1</span>）、数乘封闭、零元存在、负元存在、交换律结合律分配律都成立。</p>
<p>维数为 <span class="m">n</span>，一组基是 <span class="m">1, x, x<sup>2</sup>, ⋯, x<sup>n−1</sup></span>。</p>
<p class="trap-fix"><b>易错点</b>：若题目说「次数<b>等于</b> <span class="m">n</span> 的多项式」，则<b>不是</b>——因为两个 <span class="m">n</span> 次多项式相加可能降次（如 <span class="m">x<sup>n</sup></span> 与 <span class="m">−x<sup>n</sup></span> 相加得 0），且零多项式不在集合内。<b>「小于 n」和「等于 n」是两回事</b>。</p>`
  },
  {
    id: 'ex-129', no: '例 129', chapter: 'ch9', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（A）一、10',
    title: '子空间判定：对加法和数乘都封闭',
    question: `<p>下列集合 <span class="m">W</span> 中，是 <span class="m">R<sup>3</sup></span> 的子空间的是（　）。</p>
<p>A. <span class="m">W = {(x, y, z) | x + y + z = 1}</span><br>B. <span class="m">W = {(x, y, z) | x<sup>2</sup> + y<sup>2</sup> = 0}</span><br>C. <span class="m">W = {(x, y, z) | xyz = 0}</span></p>`,
    answer: `<p><b>B</b></p>`,
    explain: `<p><b>A 错</b>：不含零元（<span class="m">0+0+0 = 0 ≠ 1</span>），是不过原点的平面。</p>
<p><b>B 对</b>：<span class="m">x<sup>2</sup>+y<sup>2</sup> = 0</span> ⟺ <span class="m">x = y = 0</span>，即 <span class="m">z</span> 轴，是过原点的直线，对加法和数乘都封闭。</p>
<p><b>C 错</b>：<span class="m">(1,0,0)</span> 与 <span class="m">(0,1,0)</span> 都在 <span class="m">W</span> 中，但它们的和 <span class="m">(1,1,0)</span> 不满足 <span class="m">xyz = 0</span>——对加法不封闭。</p>
<p class="trap-fix"><b>三条判据（按顺序查最快）</b>：① 含不含零元？② 对加法封闭？③ 对数乘封闭？<b>任一不满足就不是子空间</b>。过原点这个条件最容易被忽略。</p>`
  }
]);
