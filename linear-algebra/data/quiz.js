/* 随堂测验题库：选择 / 判断 / 填空 */
window.LA_QUIZ = [
  /* ---------------- 选择题 ---------------- */
  {
    id: 'la-1-01', chapter: 'ch1', kind: 'mcq',
    q: '设 <span class="m">A<sub>ij</sub></span>、<span class="m">M<sub>ij</sub></span> 分别为 <span class="m">n</span> 阶行列式中元素 <span class="m">a<sub>ij</sub></span> 的代数余子式与余子式，则（　）',
    options: [
      '<span class="m">A<sub>ij</sub> = (−1)<sup>i+j</sup>M<sub>ij</sub></span>',
      '<span class="m">A<sub>ij</sub> = (−1)<sup>i+j+1</sup>M<sub>ij</sub></span>',
      '<span class="m">A<sub>ij</sub> = M<sub>ij</sub></span>',
      '<span class="m">A<sub>ij</sub> = −M<sub>ij</sub></span>'
    ],
    answer: 0,
    explain: '划去第 i 行、第 j 列得到余子式，再乘 (−1) 的 i+j 次方。i+j 为偶数时取正，为奇数时取负。'
  },
  {
    id: 'la-2-01', chapter: 'ch2', kind: 'mcq',
    q: '设 <span class="m">A</span> 为 <span class="m">n</span> 阶可逆矩阵，<span class="m">A*</span> 为其伴随矩阵，则 <span class="m">|A*| = </span>（　）',
    options: [
      '<span class="m">|A|<sup>n−1</sup></span>',
      '<span class="m">|A|<sup>n</sup></span>',
      '<span class="m">|A|</span>',
      '<span class="m">|A|<sup>n+1</sup></span>'
    ],
    answer: 0,
    explain: '由 <span class="m">AA* = |A|E</span> 两边取行列式得 <span class="m">|A||A*| = |A|<sup>n</sup></span>，因 <span class="m">|A| ≠ 0</span> 可约去一个 <span class="m">|A|</span>，故 <span class="m">|A*| = |A|<sup>n−1</sup></span>。'
  },
  {
    id: 'la-2-02', chapter: 'ch2', kind: 'mcq',
    q: '设 <span class="m">A, B</span> 均为 <span class="m">n</span> 阶矩阵，下列结论正确的是（　）',
    options: [
      '<span class="m">|A+B| = |A| + |B|</span>',
      '<span class="m">|AB| = |A||B|</span>',
      '<span class="m">(A+B)<sup>2</sup> = A<sup>2</sup> + 2AB + B<sup>2</sup></span>',
      '<span class="m">(AB)<sup>T</sup> = A<sup>T</sup>B<sup>T</sup></span>'
    ],
    answer: 1,
    explain: '行列式对乘法可拆，对加法不可拆；<span class="m">(A+B)<sup>2</sup></span> 需 <span class="m">AB = BA</span> 才成立；转置要反序：<span class="m">(AB)<sup>T</sup> = B<sup>T</sup>A<sup>T</sup></span>。'
  },
  {
    id: 'la-4-01', chapter: 'ch4', kind: 'mcq',
    q: '向量组 <span class="m">α<sub>1</sub>, …, α<sub>s</sub></span>（<span class="m">s ≥ 2</span>）线性相关的充要条件是（　）',
    options: [
      '其中至少有一个向量可由其余向量线性表示',
      '其中每个向量都可由其余向量线性表示',
      '其中含有零向量',
      '该向量组的秩等于 <span class="m">s</span>'
    ],
    answer: 0,
    explain: '相关 ⟺ 存在不全为零的系数使线性组合为零，把系数非零的那一项解出来，就得到"可由其余表示"。反过来也成立。含零向量只是相关的充分条件，不是必要条件。'
  },
  {
    id: 'la-5-01', chapter: 'ch5', kind: 'mcq',
    q: '设 <span class="m">A</span> 为 <span class="m">m × n</span> 矩阵，若齐次方程组 <span class="m">Ax = 0</span> 只有零解，则必有（　）',
    options: [
      '<span class="m">m &gt; n</span>',
      '<span class="m">r(A) = n</span>',
      '<span class="m">r(A) = m</span>',
      '<span class="m">A</span> 的行向量组线性相关'
    ],
    answer: 1,
    explain: '只有零解 ⟺ 解空间维数 <span class="m">n − r(A) = 0</span> ⟺ <span class="m">r(A) = n</span>。满列秩要求 m ≥ n，但不要求严格大于，例如单位矩阵就满足 m=n。'
  },
  {
    id: 'la-6-01', chapter: 'ch6', kind: 'mcq',
    q: '若 <span class="m">n</span> 阶矩阵 <span class="m">A</span> 与 <span class="m">B</span> 相似，则下列各项中<b>不一定</b>成立的是（　）',
    options: [
      '<span class="m">|A| = |B|</span>',
      '<span class="m">r(A) = r(B)</span>',
      '<span class="m">A</span> 与 <span class="m">B</span> 有相同的特征向量',
      '<span class="m">tr(A) = tr(B)</span>'
    ],
    answer: 2,
    explain: '相似 <span class="m">B = P<sup>−1</sup>AP</span> 保持特征多项式不变，故特征值、迹、行列式、秩都相同；但特征向量会被 <span class="m">P</span> 变换，一般不同：若 <span class="m">Ax = λx</span>，则 <span class="m">B(P<sup>−1</sup>x) = λ(P<sup>−1</sup>x)</span>。'
  },
  {
    id: 'la-7-01', chapter: 'ch7', kind: 'mcq',
    q: '实对称矩阵 <span class="m">A</span> 正定的充要条件是（　）',
    options: [
      '<span class="m">A</span> 的所有元素都为正',
      '<span class="m">A</span> 的所有顺序主子式都大于零',
      '<span class="m">|A| &gt; 0</span>',
      '<span class="m">A</span> 的特征值都非负'
    ],
    answer: 1,
    explain: '顺序主子式全大于零是正定的充要条件。仅有 <span class="m">|A| &gt; 0</span> 不够（如 <span class="m">diag(−1,−1,1)</span>）；特征值"非负"要改成"全为正"（否则只是半正定）；元素全正与正定无关。'
  },
  {
    id: 'la-7-02', chapter: 'ch7', kind: 'mcq',
    q: '二次型 <span class="m">f(x<sub>1</sub>, x<sub>2</sub>) = 2x<sub>1</sub>x<sub>2</sub></span> 的矩阵是（　）',
    options: [
      '<span class="m"><span class="mat par"><span class="mrow"><span>0</span><span>1</span></span><span class="mrow"><span>1</span><span>0</span></span></span></span>',
      '<span class="m"><span class="mat par"><span class="mrow"><span>0</span><span>2</span></span><span class="mrow"><span>2</span><span>0</span></span></span></span>',
      '<span class="m"><span class="mat par"><span class="mrow"><span>2</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span></span></span></span>',
      '<span class="m"><span class="mat par"><span class="mrow"><span>0</span><span>1</span></span><span class="mrow"><span>0</span><span>0</span></span></span></span>'
    ],
    answer: 0,
    explain: '交叉项 <span class="m">2x<sub>1</sub>x<sub>2</sub></span> 的系数一半分给 <span class="m">a<sub>12</sub></span> 与 <span class="m">a<sub>21</sub></span>，各为 1，所以矩阵是 <span class="m">[[0,1],[1,0]]</span>。写成 <span class="m">[[0,2],[2,0]]</span> 是常见的系数错误。'
  },
  {
    id: 'la-6-02', chapter: 'ch6', kind: 'mcq',
    q: '设 3 阶矩阵 <span class="m">A</span> 的特征值为 <span class="m">1, 2, 3</span>，则 <span class="m">|A<sup>2</sup> − A + E| = </span>（　）',
    options: ['21', '6', '11', '27'],
    answer: 0,
    explain: '若 <span class="m">λ</span> 是 <span class="m">A</span> 的特征值，则 <span class="m">λ<sup>2</sup> − λ + 1</span> 是 <span class="m">A<sup>2</sup>−A+E</span> 的特征值。三个值分别为 <span class="m">1, 3, 7</span>，行列式为乘积 <span class="m">21</span>。'
  },
  {
    id: 'la-6-03', chapter: 'ch6', kind: 'mcq',
    q: '<span class="m">n</span> 阶矩阵 <span class="m">A</span> 可对角化的充要条件是（　）',
    options: [
      '<span class="m">A</span> 有 <span class="m">n</span> 个特征值（按代数重数计）',
      '<span class="m">A</span> 有 <span class="m">n</span> 个线性无关的特征向量',
      '<span class="m">A</span> 是实对称矩阵',
      '<span class="m">A</span> 的特征值互不相同'
    ],
    answer: 1,
    explain: '可对角化 ⟺ 存在由特征向量构成的可逆矩阵 <span class="m">P</span> ⟺ 有 <span class="m">n</span> 个线性无关的特征向量。实对称只是充分条件；特征值互异也只是充分条件。'
  },
  {
    id: 'la-2-03', chapter: 'ch2', kind: 'mcq',
    q: '设 <span class="m">α, β</span> 为非零的 3 维列向量，<span class="m">A = αβ<sup>T</sup></span>，则 <span class="m">r(A) = </span>（　）',
    options: ['0', '1', '2', '3'],
    answer: 1,
    explain: '<span class="m">αβ<sup>T</sup></span> 的每一列都是 <span class="m">α</span> 的倍数，列空间至多一维；又 <span class="m">β<sup>T</sup> ≠ 0</span> 使某列非零，故秩恰为 1。它的迹是 <span class="m">β<sup>T</sup>α</span>，也是唯一的非零特征值。'
  },
  {
    id: 'la-8-01', chapter: 'ch8', kind: 'mcq',
    q: '空间曲线 <span class="m">{ x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup> = 1；z = 1/2 }</span> 在 <span class="m">xOy</span> 面上的投影是（　）',
    options: [
      '圆 <span class="m">x<sup>2</sup> + y<sup>2</sup> = 3/4</span>',
      '椭圆 <span class="m">x<sup>2</sup> + 4y<sup>2</sup> = 1</span>',
      '双曲线 <span class="m">x<sup>2</sup> − y<sup>2</sup> = 3/4</span>',
      '抛物线 <span class="m">y<sup>2</sup> = 1 − x</span>'
    ],
    answer: 0,
    explain: '把 <span class="m">z = 1/2</span> 代入球面方程得 <span class="m">x<sup>2</sup> + y<sup>2</sup> = 1 − 1/4 = 3/4</span>，再补上 <span class="m">z = 0</span> 即为投影曲线。'
  },
  {
    id: 'la-4-02', chapter: 'ch4', kind: 'mcq',
    q: '设 <span class="m">α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub></span> 线性无关，则下列向量组中线性无关的是（　）',
    options: [
      '<span class="m">α<sub>1</sub>+α<sub>2</sub>, α<sub>2</sub>+α<sub>3</sub>, α<sub>3</sub>+α<sub>1</sub></span>',
      '<span class="m">α<sub>1</sub>−α<sub>2</sub>, α<sub>2</sub>−α<sub>3</sub>, α<sub>3</sub>−α<sub>1</sub></span>',
      '<span class="m">α<sub>1</sub>+α<sub>2</sub>, α<sub>2</sub>+α<sub>3</sub>, α<sub>1</sub>+2α<sub>2</sub>+α<sub>3</sub></span>',
      '<span class="m">α<sub>1</sub>, α<sub>1</sub>+α<sub>2</sub>, 2α<sub>1</sub>+α<sub>2</sub></span>'
    ],
    answer: 0,
    explain: 'B 三项之和为零；C 中第三项 = 前两项之和；D 中第三项 = 第一项 + 第二项，都相关。A 的过渡矩阵行列式为 2（偶数阶的循环矩阵），非零，故无关。'
  },
  {
    id: 'la-1-02', chapter: 'ch1', kind: 'mcq',
    q: '设 <span class="m">A</span> 为 3 阶矩阵，<span class="m">|A| = 2</span>，则 <span class="m">|2A| = </span>（　）',
    options: ['4', '8', '16', '2'],
    answer: 2,
    explain: '数乘矩阵时，每个元素都乘 <span class="m">k</span>，<span class="m">n</span> 阶行列式要提出 <span class="m">k<sup>n</sup></span>：<span class="m">|2A| = 2<sup>3</sup>·|A| = 8 × 2 = 16</span>。'
  },
  {
    id: 'la-5-02', chapter: 'ch5', kind: 'mcq',
    q: '设 <span class="m">A</span> 为 <span class="m">m × n</span> 矩阵，则齐次方程组 <span class="m">Ax = 0</span> 有非零解的充要条件是（　）',
    options: [
      '<span class="m">r(A) &lt; n</span>',
      '<span class="m">r(A) = n</span>',
      '<span class="m">m &lt; n</span>',
      '<span class="m">|A| = 0</span>'
    ],
    answer: 0,
    explain: '解空间维数为 <span class="m">n − r(A)</span>，有非零解 ⟺ 维数大于零 ⟺ <span class="m">r(A) &lt; n</span>。<span class="m">m &lt; n</span> 是充分条件（此时必有 <span class="m">r(A) ≤ m &lt; n</span>），但对方阵以外的情形不必要；<span class="m">|A|</span> 只在方阵时有定义。'
  },

  /* ---------------- 判断题 ---------------- */
  {
    id: 'la-1-03', chapter: 'ch1', kind: 'tf',
    q: '若 <span class="m">n</span> 阶矩阵 <span class="m">A</span> 满足 <span class="m">|A| = 0</span>，则 <span class="m">A</span> 必有两行成比例。',
    answer: false,
    explain: '错。反例：<span class="m">[[1,0,1],[0,1,1],[1,1,2]]</span> 的第三行等于前两行之和，行列式为零，但任意两行都不成比例。零行列式只说明行向量组线性相关，相关不等于"某两行成比例"。'
  },
  {
    id: 'la-7-03', chapter: 'ch7', kind: 'tf',
    q: '两个同阶实对称矩阵合同的充要条件是它们的正、负惯性指数分别相等。',
    answer: true,
    explain: '对。合同保持惯性指数，而惯性指数是合同关系下的完全不变量。注意"相似"看的是特征值，"合同"看的是惯性指数，两者不能混。'
  },
  {
    id: 'la-2-04', chapter: 'ch2', kind: 'tf',
    q: '若 <span class="m">n</span> 阶矩阵 <span class="m">A</span> 可逆，则其伴随矩阵 <span class="m">A*</span> 也可逆。',
    answer: true,
    explain: '对。由 <span class="m">|A*| = |A|<sup>n−1</sup></span>，<span class="m">|A| ≠ 0</span> 时 <span class="m">|A*| ≠ 0</span>，故 <span class="m">A*</span> 可逆，且 <span class="m">(A*)<sup>−1</sup> = (1/|A|)A</span>。'
  },
  {
    id: 'la-4-03', chapter: 'ch4', kind: 'tf',
    q: '若 <span class="m">α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub></span> 线性相关，则其中每一个向量都能由另外两个线性表示。',
    answer: false,
    explain: '错。相关只能保证"至少有一个"可由其余表示。例如 <span class="m">α<sub>1</sub> = (1,0), α<sub>2</sub> = (2,0), α<sub>3</sub> = (0,1)</span> 相关，但 <span class="m">α<sub>3</sub></span> 无法由 <span class="m">α<sub>1</sub>, α<sub>2</sub></span> 表示。'
  },
  {
    id: 'la-6-04', chapter: 'ch6', kind: 'tf',
    q: '<span class="m">n</span> 阶矩阵 <span class="m">A</span> 的特征值全不为零，当且仅当 <span class="m">A</span> 可逆。',
    answer: true,
    explain: '对。特征值之积等于 <span class="m">|A|</span>，全不为零 ⟺ <span class="m">|A| ≠ 0</span> ⟺ 可逆。'
  },
  {
    id: 'la-6-05', chapter: 'ch6', kind: 'tf',
    q: '相似的两个矩阵必有相同的特征向量。',
    answer: false,
    explain: '错。相似只保证特征值相同。若 <span class="m">B = P<sup>−1</sup>AP</span>，<span class="m">A</span> 的特征向量 <span class="m">x</span> 对应到 <span class="m">B</span> 的是 <span class="m">P<sup>−1</sup>x</span>，一般不再是原来的 <span class="m">x</span>。'
  },
  {
    id: 'la-7-04', chapter: 'ch7', kind: 'tf',
    q: '若 <span class="m">A</span> 为正定矩阵，则 <span class="m">A</span> 的主对角线元素全为正。',
    answer: true,
    explain: '对。取 <span class="m">x = e<sub>i</sub></span>（第 <span class="m">i</span> 个单位向量），由正定性 <span class="m">e<sub>i</sub><sup>T</sup>Ae<sub>i</sub> = a<sub>ii</sub> &gt; 0</span>。这是判断"不正定"最快的排除法。'
  },
  {
    id: 'la-2-05', chapter: 'ch2', kind: 'tf',
    q: '若 3 阶矩阵 <span class="m">A</span> 满足 <span class="m">A<sup>2</sup> = O</span>，则 <span class="m">A = O</span>。',
    answer: false,
    explain: '错。反例：<span class="m">A = [[0,1,0],[0,0,0],[0,0,0]]</span> 满足 <span class="m">A<sup>2</sup> = O</span> 但 <span class="m">A ≠ O</span>。不过此时 <span class="m">A</span> 的特征值全为 0，<span class="m">|A| = 0</span>，必不可逆。'
  },

  /* ---------------- 填空题 ---------------- */
  {
    id: 'la-1-04', chapter: 'ch1', kind: 'fill',
    q: '5 阶行列式中，项 <span class="m">a<sub>15</sub>a<sub>24</sub>a<sub>33</sub>a<sub>42</sub>a<sub>51</sub></span> 的符号为 <b class="blank">____</b>（填"正"或"负"）。',
    answer: '正',
    accept: ['正号', '+', '正的'],
    answerText: '正',
    explain: '行标已按自然序排列，只看列排列 <span class="m">5,4,3,2,1</span> 的逆序数：<span class="m">4+3+2+1 = 10</span>，为偶数，故取正号。'
  },
  {
    id: 'la-2-06', chapter: 'ch2', kind: 'fill',
    q: '设 <span class="m">A</span> 为 4 阶矩阵，<span class="m">|A| = 3</span>，则 <span class="m">|A*| = </span><b class="blank">____</b>。',
    answer: '27',
    answerText: '27',
    explain: '<span class="m">|A*| = |A|<sup>n−1</sup> = 3<sup>3</sup> = 27</span>。'
  },
  {
    id: 'la-3-01', chapter: 'ch3', kind: 'fill',
    q: '设 <span class="m">α = (1, 2, 3)<sup>T</sup></span>，<span class="m">β = (1, 0, −1)<sup>T</sup></span>，则 <span class="m">α<sup>T</sup>β = </span><b class="blank">____</b>。',
    answer: '-2',
    accept: ['−2', '－2', '-2.0'],
    answerText: '−2',
    explain: '<span class="m">α<sup>T</sup>β = 1×1 + 2×0 + 3×(−1) = 1 − 3 = −2</span>，是一个数（1 阶矩阵），不是向量。'
  },
  {
    id: 'la-4-04', chapter: 'ch4', kind: 'fill',
    q: '向量组 <span class="m">α<sub>1</sub> = (1,1,1)<sup>T</sup></span>，<span class="m">α<sub>2</sub> = (1,2,3)<sup>T</sup></span>，<span class="m">α<sub>3</sub> = (1,4,9)<sup>T</sup></span> 的秩为 <b class="blank">____</b>。',
    answer: '3',
    answerText: '3',
    explain: '以它们为列构成范德蒙德行列式，值 <span class="m">(2−1)(3−1)(3−2) = 2 ≠ 0</span>，三列线性无关，秩为 3。'
  },
  {
    id: 'la-1-05', chapter: 'ch1', kind: 'fill',
    q: '行列式 <span class="m"><span class="mat det"><span class="mrow"><span>1</span><span>2</span><span>3</span></span><span class="mrow"><span>0</span><span>1</span><span>4</span></span><span class="mrow"><span>5</span><span>6</span><span>0</span></span></span></span> 的值为 <b class="blank">____</b>。',
    answer: '1',
    answerText: '1',
    explain: '按第一行展开：<span class="m">1(0−24) − 2(0−20) + 3(0−5) = −24 + 40 − 15 = 1</span>。'
  },
  {
    id: 'la-6-06', chapter: 'ch6', kind: 'fill',
    q: '设 3 阶矩阵 <span class="m">A</span> 的特征值为 <span class="m">1, −1, 2</span>，则 <span class="m">|A| = </span><b class="blank">____</b>。',
    answer: '-2',
    accept: ['−2', '－2'],
    answerText: '−2',
    explain: '行列式等于特征值之积：<span class="m">1 × (−1) × 2 = −2</span>。'
  },
  {
    id: 'la-6-07', chapter: 'ch6', kind: 'fill',
    q: '设 3 阶矩阵 <span class="m">A</span> 的特征值为 <span class="m">1, 2, 3</span>，则 <span class="m">tr(A<sup>2</sup>) = </span><b class="blank">____</b>。',
    answer: '14',
    answerText: '14',
    explain: '<span class="m">A<sup>2</sup></span> 的特征值是 <span class="m">1, 4, 9</span>，迹为特征值之和 <span class="m">14</span>。'
  },
  {
    id: 'la-7-05', chapter: 'ch7', kind: 'fill',
    q: '二次型 <span class="m">f = x<sub>1</sub><sup>2</sup> + 4x<sub>1</sub>x<sub>2</sub> + x<sub>2</sub><sup>2</sup></span> 的正惯性指数为 <b class="blank">____</b>。',
    answer: '1',
    answerText: '1',
    explain: '矩阵为 <span class="m">[[1,2],[2,1]]</span>，特征值 <span class="m">3</span> 与 <span class="m">−1</span>，一正一负，故正惯性指数为 1。也可配方：<span class="m">f = (x<sub>1</sub>+2x<sub>2</sub>)<sup>2</sup> − 3x<sub>2</sub><sup>2</sup></span>，一个正平方项、一个负平方项，同样得 1。'
  },
  {
    id: 'la-7-06', chapter: 'ch7', kind: 'fill',
    q: '二次型 <span class="m">f = 2x<sub>1</sub><sup>2</sup> + 3x<sub>2</sub><sup>2</sup> + 4x<sub>3</sub><sup>2</sup></span> 的矩阵的行列式为 <b class="blank">____</b>。',
    answer: '24',
    answerText: '24',
    explain: '无交叉项，矩阵就是 <span class="m">diag(2,3,4)</span>，行列式 <span class="m">2×3×4 = 24</span>。'
  },
  {
    id: 'la-5-03', chapter: 'ch5', kind: 'fill',
    q: '设 <span class="m">A</span> 为 3 阶矩阵，<span class="m">r(A) = 2</span>，则齐次方程组 <span class="m">Ax = 0</span> 的基础解系含 <b class="blank">____</b> 个向量。',
    answer: '1',
    answerText: '1',
    explain: '基础解系所含向量个数为 <span class="m">n − r(A) = 3 − 2 = 1</span>。'
  },
  {
    id: 'la-6-08', chapter: 'ch6', kind: 'fill',
    q: '若 3 阶矩阵 <span class="m">A</span> 与 <span class="m">diag(1, 1, 0)</span> 相似，则 <span class="m">r(A) = </span><b class="blank">____</b>。',
    answer: '2',
    answerText: '2',
    explain: '相似保持秩不变，<span class="m">diag(1,1,0)</span> 的秩为 2，故 <span class="m">r(A) = 2</span>。'
  },
  {
    id: 'la-4-05', chapter: 'ch4', kind: 'fill',
    q: '设 <span class="m">α = (1, −1, 2)<sup>T</sup></span> 与 <span class="m">β = (2, k, 4)<sup>T</sup></span> 线性相关，则 <span class="m">k = </span><b class="blank">____</b>。',
    answer: '-2',
    accept: ['−2', '－2'],
    answerText: '−2',
    explain: '相关即对应分量成比例：<span class="m">2/1 = k/(−1) = 4/2 = 2</span>，故 <span class="m">k = −2</span>。'
  },
  {
    id: 'la-1-06', chapter: 'ch1', kind: 'fill',
    q: '3 阶行列式中，项 <span class="m">a<sub>11</sub>a<sub>23</sub>a<sub>32</sub></span> 的符号为 <b class="blank">____</b>（填"正"或"负"）。',
    answer: '负',
    accept: ['负号', '-', '负的'],
    answerText: '负',
    explain: '列排列为 <span class="m">1, 3, 2</span>，逆序数 <span class="m">1</span>，为奇数，取负号。'
  },
  {
    id: 'la-2-07', chapter: 'ch2', kind: 'fill',
    q: '设 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>1</span></span><span class="mrow"><span>0</span><span>1</span></span></span></span>，则 <span class="m">A<sup>10</sup></span> 的第 1 行第 2 列元素为 <b class="blank">____</b>。',
    answer: '10',
    answerText: '10',
    explain: '<span class="m">A</span> 是单位阵加幂零阵：<span class="m">A = E + N</span>，<span class="m">N = [[0,1],[0,0]]</span>，<span class="m">N<sup>2</sup> = O</span>。故 <span class="m">A<sup>n</sup> = E + nN = [[1,n],[0,1]]</span>，取 <span class="m">n = 10</span> 得 10。'
  },
  {
    id: 'la-6-09', chapter: 'ch6', kind: 'fill',
    q: '若 3 阶矩阵 <span class="m">A</span> 的特征值为 <span class="m">2, 2, 3</span> 且 <span class="m">A</span> 可对角化，则 <span class="m">r(2E − A) = </span><b class="blank">____</b>。',
    answer: '1',
    answerText: '1',
    explain: '<span class="m">A</span> 可对角化说明 <span class="m">λ = 2</span> 的几何重数等于代数重数 2，即 <span class="m">3 − r(2E − A) = 2</span>，故 <span class="m">r(2E − A) = 1</span>。'
  },
  {
    id: 'la-2-08', chapter: 'ch2', kind: 'fill',
    q: '设 <span class="m">A</span> 为 3 阶矩阵，<span class="m">|A| = 2</span>，则 <span class="m">|A<sup>T</sup>A| = </span><b class="blank">____</b>。',
    answer: '4',
    answerText: '4',
    explain: '<span class="m">|A<sup>T</sup>A| = |A<sup>T</sup>||A| = |A|<sup>2</sup> = 4</span>。'
  },
  /* 分章补充练习 */
  {"id": "la-1-07", "chapter": "ch1", "q": "把一个行列式的第二行加上第一行的 3 倍，再交换第一、三行。原值为 −5，新值是 ____。", "kind": "fill", "answer": "5", "explain": "倍加不变，交换两行变号，所以新值是 −(−5)。"},
  {"id": "la-1-08", "chapter": "ch1", "q": "若三阶行列式的三列依次为 α、β、γ，值为 4，则以 β、α、2γ 为列的行列式等于多少？", "kind": "mcq", "options": ["−4", "8", "−8", "4"], "answer": 2, "explain": "先交换前两列得到 −4，再把第三列乘 2，结果为 −8。"},
  {"id": "la-1-09", "chapter": "ch1", "q": "三阶行列式某一行的元素与另一行对应元素的代数余子式相乘再求和，结果一定为 0。", "kind": "tf", "answer": true, "explain": "这是把另一行替换成该行后按替换行展开。新行列式有两行相同，所以为 0。"},
  {"id": "la-1-10", "chapter": "ch1", "q": "用克拉默法则解 2x+y=7，x−y=2。将第一列替换为常数列，所得行列式的值为 ____。", "kind": "fill", "answer": "-9", "explain": "第一列换成 (7,2)ᵀ，第二列仍是 (1,−1)ᵀ，故 Dₓ=7×(−1)−2×1=−9。题目问的是 Dₓ，不是 x。"},
  {"id": "la-2-09", "chapter": "ch2", "q": "A 是 3×2 矩阵，B 是 2×4 矩阵。AB 的阶数为（　）", "kind": "mcq", "options": ["2×2", "3×4", "4×3", "3×2"], "answer": 1, "explain": "内侧维数 2 相同，可以相乘。结果保留 A 的行数 3 和 B 的列数 4。"},
  {"id": "la-2-10", "chapter": "ch2", "q": "若 A²−3A+2E=O，E 为单位矩阵，下列哪个式子一定等于 A 的逆矩阵？", "kind": "mcq", "options": ["3E−A", "(A−3E)/2", "(3E−A)/2", "A−2E"], "answer": 2, "explain": "移项得 A(3E−A)=2E，两边除以 2 即得逆矩阵。"},
  {"id": "la-3-02", "chapter": "ch3", "q": "向量 a=(1,2,−1)，b=(2,0,2)。它们的夹角为（　）", "kind": "mcq", "options": ["0°", "45°", "90°", "180°"], "answer": 2, "explain": "点积为 2+0−2=0，且两个向量都非零，故互相垂直。"},
  {"id": "la-3-03", "chapter": "ch3", "q": "点 (1,2,3) 到平面 2x−y+2z−3=0 的距离为 ____。", "kind": "fill", "answer": "1", "explain": "把坐标代入平面方程得 3，法向量长度为 √(4+1+4)=3，距离为 3/3=1。"},
  {"id": "la-3-04", "chapter": "ch3", "q": "过点 (1,0,−1)，法向量为 (2,1,3) 的平面是（　）", "kind": "mcq", "options": ["2x+y+3z+1=0", "2x+y+3z−1=0", "x+2y+3z=0", "2x+y−3z=0"], "answer": 0, "explain": "点法式为 2(x−1)+y+3(z+1)=0，展开得到第一项。"},
  {"id": "la-3-05", "chapter": "ch3", "q": "两个非零向量的向量积为零，则这两个向量一定垂直。", "kind": "tf", "answer": false, "explain": "向量积的模为两向量长度之积乘以夹角的正弦，结果为 0 说明它们共线。"},
  {"id": "la-3-06", "chapter": "ch3", "q": "a=(1,0,0)，b=(0,2,0)，c=(0,0,3)。以它们为相邻棱的平行六面体体积为 ____。", "kind": "fill", "answer": "6", "explain": "体积是混合积的绝对值。三个向量组成对角矩阵，行列式为 1×2×3=6。"},
  {"id": "la-3-07", "chapter": "ch3", "q": "直线 x=1+t，y=2−t，z=2t 与平面 x−y+2z=0 的位置关系是（　）", "kind": "mcq", "options": ["平行且不在面内", "在平面内", "相交但不垂直", "垂直"], "answer": 3, "explain": "直线方向向量 (1,−1,2) 正好是平面法向量，所以直线垂直于平面。"},
  {"id": "la-3-08", "chapter": "ch3", "q": "三维空间中两条直线的方向向量垂直，则它们必相交。", "kind": "tf", "answer": false, "explain": "两直线也可能异面。例如 x 轴与经过 (0,0,1) 且平行 y 轴的直线没有交点。"},
  {"id": "la-3-09", "chapter": "ch3", "q": "向量 (3,4,0) 在单位向量 (0,1,0) 方向上的数量投影为 ____。", "kind": "fill", "answer": "4", "explain": "数量投影等于原向量与给定单位向量的点积，得到 4。"},
  {"id": "la-3-10", "chapter": "ch3", "q": "若平面 x+ky−z=0 与平面 2x+y+z=1 垂直，则 k=____。", "kind": "fill", "answer": "-1", "explain": "法向量垂直，故 (1,k,−1) 与 (2,1,1) 的点积 2+k−1 为 0。"},
  {"id": "la-4-06", "chapter": "ch4", "q": "在三维实向量空间中任取四个向量，它们一定线性相关。", "kind": "tf", "answer": true, "explain": "向量组的秩不超过空间维数 3，因此小于向量个数 4。"},
  {"id": "la-4-07", "chapter": "ch4", "q": "向量组的秩为 3，向其中加入一个向量。新向量组的秩可能是（　）", "kind": "mcq", "options": ["仅为 3", "仅为 4", "2 或 3", "3 或 4"], "answer": 3, "explain": "原来的极大无关组仍无关。新向量能表示时秩不变，否则秩加 1。"},
  {"id": "la-4-08", "chapter": "ch4", "q": "若 α、β 线性无关，则 α+β 与 α−β 线性无关（实数域）。", "kind": "tf", "answer": true, "explain": "令 s(α+β)+t(α−β)=0，比较系数得 s+t=s−t=0，只有零解。"},
  {"id": "la-4-09", "chapter": "ch4", "q": "α=(1,0,1)，β=(0,1,1)，γ=(2,3,k)。若 γ 可由 α、β 线性表示，则 k=____。", "kind": "fill", "answer": "5", "explain": "前两个分量确定 γ=2α+3β，第三个分量为 2+3=5。"},
  {"id": "la-4-10", "chapter": "ch4", "q": "向量组中有 6 个向量，其所有极大线性无关组均含 4 个向量。该向量组的秩为 ____。", "kind": "fill", "answer": "4", "explain": "极大线性无关组的向量个数就是秩，原组中的其余两个向量均可由这 4 个向量表示。"},
  {"id": "la-5-04", "chapter": "ch5", "q": "线性方程组 Ax=b 的系数矩阵秩为 2，增广矩阵秩为 3，则该方程组（　）", "kind": "mcq", "options": ["无解", "有唯一解", "有无穷多解", "还需知道未知数个数"], "answer": 0, "explain": "增广后秩增加，说明 b 不在 A 的列空间中，因此无解。"},
  {"id": "la-5-05", "chapter": "ch5", "q": "四元非齐次线性方程组有解，系数矩阵秩为 2。通解中独立的自由参数有 ____ 个。", "kind": "fill", "answer": "2", "explain": "在一个特解上加齐次通解。齐次解空间维数为 4−2=2。"},
  {"id": "la-5-06", "chapter": "ch5", "q": "若 x₁ 和 x₂ 都是 Ax=b 的解，则 x₁−x₂ 一定是 Ax=0 的解。", "kind": "tf", "answer": true, "explain": "A(x₁−x₂)=Ax₁−Ax₂=b−b=0。"},
  {"id": "la-5-07", "chapter": "ch5", "q": "若 b≠0，x₁、x₂ 都是 Ax=b 的解，哪一个仍是它的解？", "kind": "mcq", "options": ["x₁+x₂", "2x₁−x₂", "x₁−x₂", "3x₁"], "answer": 1, "explain": "系数之和为 1 时右端才仍为 b。第二项的系数之和是 2−1=1。"},
  {"id": "la-5-08", "chapter": "ch5", "q": "齐次方程组只有零解时，其系数矩阵一定是方阵。", "kind": "tf", "answer": false, "explain": "例如三行两列的矩阵，前两行组成单位矩阵，第三行为零，仍然满列秩。"},
  {"id": "la-5-09", "chapter": "ch5", "q": "方程 x+y+z=0 的一组基础解系是（　）", "kind": "mcq", "options": ["(1,−1,0)", "(1,1,−2),(2,2,−4)", "(1,−1,0),(1,0,−1)", "(1,0,0),(0,1,0)"], "answer": 2, "explain": "解空间维数为 2。第三组选出的两个向量都满足方程，且不成比例。"},
  {"id": "la-5-10", "chapter": "ch5", "q": "方程组 x+y=1，2x+2y=k 有无穷多解，则 k=____。", "kind": "fill", "answer": "2", "explain": "第二式左端是第一式的两倍，右端也必须是两倍，此时只剩一个独立方程。"},
  {"id": "la-6-10", "chapter": "ch6", "q": "上三角矩阵的主对角元依次为 −2、1、4，它的最大特征值为 ____。", "kind": "fill", "answer": "4", "explain": "三角矩阵的特征多项式是对角因子之积，特征值正是三个对角元。"},
  {"id": "la-7-07", "chapter": "ch7", "q": "二次型 x²+4xy+5y² 的标准形可取（　）", "kind": "mcq", "options": ["u²−v²", "u²+v²", "u²", "−u²−v²"], "answer": 1, "explain": "配平方得 (x+2y)²+y²，令 u=x+2y，v=y，这是可逆换元。"},
  {"id": "la-7-08", "chapter": "ch7", "q": "两个实对称矩阵只要秩相同就一定合同。", "kind": "tf", "answer": false, "explain": "单位矩阵和它的相反数秩相同，正惯性指数却分别为 n 和 0，因此不合同。"},
  {"id": "la-7-09", "chapter": "ch7", "q": "实二次型经可逆线性变换化为 3u²−v²−5w²，它的负惯性指数是 ____。", "kind": "fill", "answer": "2", "explain": "化成标准形后数负系数的平方项。−v² 和 −5w² 共两项。"},
  {"id": "la-7-10", "chapter": "ch7", "q": "实对称矩阵 [[2,1],[1,t]] 正定的充要条件是（　）", "kind": "mcq", "options": ["t&gt;0", "t≥1/2", "t&gt;1/2", "t&lt;1/2"], "answer": 2, "explain": "一阶顺序主子式为 2，二阶顺序主子式 2t−1 还要严格大于 0。"},
  {"id": "la-8-02", "chapter": "ch8", "q": "曲面 x²+y²=4 在三维空间中表示什么？", "kind": "mcq", "options": ["球面", "圆锥面", "圆柱面", "抛物面"], "answer": 2, "explain": "z 可以自由取值，任意水平截面均为半径 2 的圆，所以是以 z 轴为轴的圆柱面。"},
  {"id": "la-8-03", "chapter": "ch8", "q": "球面 x²+y²+z²−4x+2y−4=0 的半径为 ____。", "kind": "fill", "answer": "3", "explain": "配方得 (x−2)²+(y+1)²+z²=9，所以半径为 3。"},
  {"id": "la-8-04", "chapter": "ch8", "q": "曲面 z=x²−y² 是（　）", "kind": "mcq", "options": ["双曲抛物面", "椭圆抛物面", "单叶双曲面", "圆锥面"], "answer": 0, "explain": "沿 x 轴和 y 轴方向的两个竖直截面是开口相反的抛物线，呈马鞍形。"},
  {"id": "la-8-05", "chapter": "ch8", "q": "曲面 x²+y²−z²=1 与平面 z=0 没有交点。", "kind": "tf", "answer": false, "explain": "令 z=0，得到 x²+y²=1，交线为单位圆。"},
  {"id": "la-8-06", "chapter": "ch8", "q": "曲线 x=t，y=t²，z=t³ 在 xOy 面上的投影满足哪个关系？", "kind": "mcq", "options": ["y=x³", "z=x²", "y²=x", "y=x²"], "answer": 3, "explain": "消去 t 得 y=x²，投影点的第三个坐标为 0。"},
  {"id": "la-8-07", "chapter": "ch8", "q": "曲面 z=x²+y² 在 z=9 的截面圆半径为 ____。", "kind": "fill", "answer": "3", "explain": "代入 z=9 得 x²+y²=9，半径为 √9。"},
  {"id": "la-8-08", "chapter": "ch8", "q": "把 xOz 面上的抛物线 z=x² 绕 z 轴旋转，所得曲面方程为 z=x²+y²。", "kind": "tf", "answer": true, "explain": "旋转保持点到 z 轴的距离，原式的 x² 换成距离平方 x²+y²。"},
  {"id": "la-8-09", "chapter": "ch8", "q": "椭球面 x²/9+y²/4+z²=1 在 x 轴上两截点间的距离为 ____。", "kind": "fill", "answer": "6", "explain": "令 y=z=0，得 x=±3，两点之间的距离为 6。"},
  {"id": "la-8-10", "chapter": "ch8", "q": "方程 x²+y²=z² 描述的曲面关于原点对称。", "kind": "tf", "answer": true, "explain": "同时用 −x、−y、−z 替换三个坐标后方程不变，所以上下两部分关于原点对称。"},
  {"id": "la-9-01", "chapter": "ch9", "q": "实系数次数不超过 3 的多项式构成的向量空间维数为 ____。", "kind": "fill", "answer": "4", "explain": "可取基 1，x，x²，x³。常数项也贡献一个维度。"},
  {"id": "la-9-02", "chapter": "ch9", "q": "下列哪个集合是实平面中的线性子空间？", "kind": "mcq", "options": ["x+y=1 的点集", "x=2y 的点集", "xy=1 的点集", "x≥0 的点集"], "answer": 1, "explain": "第二个集合由 (2,1) 的所有实数倍组成。前后两个等式 x+y=1 和 xy=1 不过原点，半平面不对负数倍封闭。"},
  {"id": "la-9-03", "chapter": "ch9", "q": "线性变换 T 必把零向量映为零向量。", "kind": "tf", "answer": true, "explain": "由 T(0)=T(0+0)=T(0)+T(0)，两边减去 T(0) 得结论。"},
  {"id": "la-9-04", "chapter": "ch9", "q": "从五维空间到三维空间的线性映射秩为 3，它的核的维数为 ____。", "kind": "fill", "answer": "2", "explain": "定义域维数等于秩与核维数之和，所以核维数为 5−3=2。"},
  {"id": "la-9-05", "chapter": "ch9", "q": "设 T(x,y)=(x+y,2y)。它在标准基下的矩阵是（　）", "kind": "mcq", "options": ["[[1,0],[1,2]]", "[[1,1],[0,2]]", "[[1,2],[0,1]]", "[[0,1],[1,2]]"], "answer": 1, "explain": "T(1,0)=(1,0)，T(0,1)=(1,2)。把两个像向量按列排放。"},
  {"id": "la-9-06", "chapter": "ch9", "q": "实平面上的映射 T(x,y)=(x+1,y) 是线性变换。", "kind": "tf", "answer": false, "explain": "零向量被映到 (1,0)，不满足线性变换的必要条件。"},
  {"id": "la-9-07", "chapter": "ch9", "q": "在有序基 (1,1)、(1,−1) 下，向量 (5,1) 的第一个坐标为 ____。", "kind": "fill", "answer": "3", "explain": "令 a+b=5，a−b=1，相加得到 2a=6，故 a=3。"},
  {"id": "la-9-08", "chapter": "ch9", "q": "同一线性变换在同一有限维空间的两组基下的矩阵一定（　）", "kind": "mcq", "options": ["相等", "互为转置", "相似", "互为逆矩阵"], "answer": 2, "explain": "若过渡矩阵为 P，则新矩阵为 P⁻¹AP，正是相似关系。"},
  {"id": "la-9-09", "chapter": "ch9", "q": "所有二阶实对称矩阵组成的实向量空间的维数为 ____。", "kind": "fill", "answer": "3", "explain": "两个对角元和一个非对角元可以独立选取，另一个非对角元由对称性决定。"},
  {"id": "la-9-10", "chapter": "ch9", "q": "在次数不超过 2 的实多项式空间上，求导变换的核由所有常数多项式组成。", "kind": "tf", "answer": true, "explain": "导数恒为零当且仅当一次项和二次项系数都为零，常数项可任取。"}
];
