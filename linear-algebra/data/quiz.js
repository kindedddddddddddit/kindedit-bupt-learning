/* 随堂测验题库：选择 / 判断 / 填空 */
window.LA_QUIZ = [
  /* ---------------- 选择题 ---------------- */
  {
    kind: 'mcq',
    q: '设 <span class="m">A<sub>ij</sub></span>、<span class="m">M<sub>ij</sub></span> 分别为 <span class="m">n</span> 阶行列式中元素 <span class="m">a<sub>ij</sub></span> 的代数余子式与余子式，则（　）',
    options: [
      '<span class="m">A<sub>ij</sub> = (−1)<sup>i+j</sup>M<sub>ij</sub></span>',
      '<span class="m">A<sub>ij</sub> = (−1)<sup>i−j</sup>M<sub>ij</sub></span>',
      '<span class="m">A<sub>ij</sub> = M<sub>ij</sub></span>',
      '<span class="m">A<sub>ij</sub> = −M<sub>ij</sub></span>'
    ],
    answer: 0,
    explain: '代数余子式 = 符号 × 余子式，符号由所在位置的行号加列号的奇偶决定。'
  },
  {
    kind: 'mcq',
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
    kind: 'mcq',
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
    kind: 'mcq',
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
    kind: 'mcq',
    q: '设 <span class="m">A</span> 为 <span class="m">m × n</span> 矩阵，若齐次方程组 <span class="m">Ax = 0</span> 只有零解，则必有（　）',
    options: [
      '<span class="m">m ≥ n</span>',
      '<span class="m">r(A) = n</span>',
      '<span class="m">r(A) = m</span>',
      '<span class="m">A</span> 的行向量组线性相关'
    ],
    answer: 1,
    explain: '只有零解 ⟺ 解空间维数 <span class="m">n − r(A) = 0</span> ⟺ <span class="m">r(A) = n</span>。注意 <span class="m">m ≥ n</span> 只是"能取到满列秩"的必要前提，本身不保证只有零解。'
  },
  {
    kind: 'mcq',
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
    kind: 'mcq',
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
    kind: 'mcq',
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
    kind: 'mcq',
    q: '设 3 阶矩阵 <span class="m">A</span> 的特征值为 <span class="m">1, 2, 3</span>，则 <span class="m">|A<sup>2</sup> − A + E| = </span>（　）',
    options: ['21', '6', '11', '27'],
    answer: 0,
    explain: '若 <span class="m">λ</span> 是 <span class="m">A</span> 的特征值，则 <span class="m">λ<sup>2</sup> − λ + 1</span> 是 <span class="m">A<sup>2</sup>−A+E</span> 的特征值。三个值分别为 <span class="m">1, 3, 7</span>，行列式为乘积 <span class="m">21</span>。'
  },
  {
    kind: 'mcq',
    q: '<span class="m">n</span> 阶矩阵 <span class="m">A</span> 可对角化的充要条件是（　）',
    options: [
      '<span class="m">A</span> 有 <span class="m">n</span> 个特征值',
      '<span class="m">A</span> 有 <span class="m">n</span> 个线性无关的特征向量',
      '<span class="m">A</span> 是实对称矩阵',
      '<span class="m">A</span> 的特征值互不相同'
    ],
    answer: 1,
    explain: '可对角化 ⟺ 存在由特征向量构成的可逆矩阵 <span class="m">P</span> ⟺ 有 <span class="m">n</span> 个线性无关的特征向量。实对称只是充分条件；特征值互异也只是充分条件。'
  },
  {
    kind: 'mcq',
    q: '设 <span class="m">α, β</span> 为非零的 3 维列向量，<span class="m">A = αβ<sup>T</sup></span>，则 <span class="m">r(A) = </span>（　）',
    options: ['0', '1', '2', '3'],
    answer: 1,
    explain: '<span class="m">αβ<sup>T</sup></span> 的每一列都是 <span class="m">α</span> 的倍数，列空间至多一维；又 <span class="m">β<sup>T</sup> ≠ 0</span> 使某列非零，故秩恰为 1。它的迹是 <span class="m">β<sup>T</sup>α</span>，也是唯一的非零特征值。'
  },
  {
    kind: 'mcq',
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
    kind: 'mcq',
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
    kind: 'mcq',
    q: '设 <span class="m">A</span> 为 3 阶矩阵，<span class="m">|A| = 2</span>，则 <span class="m">|2A| = </span>（　）',
    options: ['4', '8', '16', '2'],
    answer: 2,
    explain: '数乘矩阵时，每个元素都乘 <span class="m">k</span>，<span class="m">n</span> 阶行列式要提出 <span class="m">k<sup>n</sup></span>：<span class="m">|2A| = 2<sup>3</sup>·|A| = 8 × 2 = 16</span>。'
  },
  {
    kind: 'mcq',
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
    kind: 'tf',
    q: '若 <span class="m">n</span> 阶矩阵 <span class="m">A</span> 满足 <span class="m">|A| = 0</span>，则 <span class="m">A</span> 必有两行成比例。',
    answer: false,
    explain: '错。反例：<span class="m">[[1,1],[1,2]]</span> 加一行变 <span class="m">[[1,1,0],[1,2,0],[0,0,0]]</span>，行列式为零但没有两行成比例。零行列式只说明行向量组线性相关，相关不等于"某两行成比例"。'
  },
  {
    kind: 'tf',
    q: '两个同阶实对称矩阵合同的充要条件是它们的正、负惯性指数分别相等。',
    answer: true,
    explain: '对。合同保持惯性指数，而惯性指数是合同关系下的完全不变量。注意"相似"看的是特征值，"合同"看的是惯性指数，两者不能混。'
  },
  {
    kind: 'tf',
    q: '若 <span class="m">n</span> 阶矩阵 <span class="m">A</span> 可逆，则其伴随矩阵 <span class="m">A*</span> 也可逆。',
    answer: true,
    explain: '对。由 <span class="m">|A*| = |A|<sup>n−1</sup></span>，<span class="m">|A| ≠ 0</span> 时 <span class="m">|A*| ≠ 0</span>，故 <span class="m">A*</span> 可逆，且 <span class="m">(A*)<sup>−1</sup> = (1/|A|)A</span>。'
  },
  {
    kind: 'tf',
    q: '若 <span class="m">α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub></span> 线性相关，则其中每一个向量都能由另外两个线性表示。',
    answer: false,
    explain: '错。相关只能保证"至少有一个"可由其余表示。例如 <span class="m">α<sub>1</sub> = (1,0), α<sub>2</sub> = (2,0), α<sub>3</sub> = (0,1)</span> 相关，但 <span class="m">α<sub>3</sub></span> 无法由 <span class="m">α<sub>1</sub>, α<sub>2</sub></span> 表示。'
  },
  {
    kind: 'tf',
    q: '<span class="m">n</span> 阶矩阵 <span class="m">A</span> 的特征值全不为零，当且仅当 <span class="m">A</span> 可逆。',
    answer: true,
    explain: '对。特征值之积等于 <span class="m">|A|</span>，全不为零 ⟺ <span class="m">|A| ≠ 0</span> ⟺ 可逆。'
  },
  {
    kind: 'tf',
    q: '相似的两个矩阵必有相同的特征向量。',
    answer: false,
    explain: '错。相似只保证特征值相同。若 <span class="m">B = P<sup>−1</sup>AP</span>，<span class="m">A</span> 的特征向量 <span class="m">x</span> 对应到 <span class="m">B</span> 的是 <span class="m">P<sup>−1</sup>x</span>，一般不再是原来的 <span class="m">x</span>。'
  },
  {
    kind: 'tf',
    q: '若 <span class="m">A</span> 为正定矩阵，则 <span class="m">A</span> 的主对角线元素全为正。',
    answer: true,
    explain: '对。取 <span class="m">x = e<sub>i</sub></span>（第 <span class="m">i</span> 个单位向量），由正定性 <span class="m">e<sub>i</sub><sup>T</sup>Ae<sub>i</sub> = a<sub>ii</sub> &gt; 0</span>。这是判断"不正定"最快的排除法。'
  },
  {
    kind: 'tf',
    q: '若 3 阶矩阵 <span class="m">A</span> 满足 <span class="m">A<sup>2</sup> = O</span>，则 <span class="m">A = O</span>。',
    answer: false,
    explain: '错。反例：<span class="m">A = [[0,1],[0,0]]</span> 满足 <span class="m">A<sup>2</sup> = O</span> 但 <span class="m">A ≠ O</span>。不过此时 <span class="m">A</span> 的特征值全为 0，<span class="m">|A| = 0</span>，必不可逆。'
  },

  /* ---------------- 填空题 ---------------- */
  {
    kind: 'fill',
    q: '5 阶行列式中，项 <span class="m">a<sub>15</sub>a<sub>24</sub>a<sub>33</sub>a<sub>42</sub>a<sub>51</sub></span> 的符号为 <b class="blank">____</b>（填"正"或"负"）。',
    answer: '正',
    accept: ['正号', '+', '正的'],
    answerText: '正',
    explain: '行标已按自然序排列，只看列排列 <span class="m">5,4,3,2,1</span> 的逆序数：<span class="m">4+3+2+1 = 10</span>，为偶数，故取正号。'
  },
  {
    kind: 'fill',
    q: '设 <span class="m">A</span> 为 4 阶矩阵，<span class="m">|A| = 3</span>，则 <span class="m">|A*| = </span><b class="blank">____</b>。',
    answer: '27',
    answerText: '27',
    explain: '<span class="m">|A*| = |A|<sup>n−1</sup> = 3<sup>3</sup> = 27</span>。'
  },
  {
    kind: 'fill',
    q: '设 <span class="m">α = (1, 2, 3)<sup>T</sup></span>，<span class="m">β = (1, 0, −1)<sup>T</sup></span>，则 <span class="m">α<sup>T</sup>β = </span><b class="blank">____</b>。',
    answer: '-2',
    accept: ['−2', '－2', '-2.0'],
    answerText: '−2',
    explain: '<span class="m">α<sup>T</sup>β = 1×1 + 2×0 + 3×(−1) = 1 − 3 = −2</span>，是一个数（1 阶矩阵），不是向量。'
  },
  {
    kind: 'fill',
    q: '向量组 <span class="m">α<sub>1</sub> = (1,1,1)<sup>T</sup></span>，<span class="m">α<sub>2</sub> = (1,2,3)<sup>T</sup></span>，<span class="m">α<sub>3</sub> = (1,4,9)<sup>T</sup></span> 的秩为 <b class="blank">____</b>。',
    answer: '3',
    answerText: '3',
    explain: '以它们为列构成范德蒙德行列式，值 <span class="m">(2−1)(3−1)(3−2) = 2 ≠ 0</span>，三列线性无关，秩为 3。'
  },
  {
    kind: 'fill',
    q: '行列式 <span class="m"><span class="mat det"><span class="mrow"><span>1</span><span>2</span><span>3</span></span><span class="mrow"><span>0</span><span>1</span><span>4</span></span><span class="mrow"><span>5</span><span>6</span><span>0</span></span></span></span> 的值为 <b class="blank">____</b>。',
    answer: '1',
    answerText: '1',
    explain: '按第一行展开：<span class="m">1(0−24) − 2(0−20) + 3(0−5) = −24 + 40 − 15 = 1</span>。'
  },
  {
    kind: 'fill',
    q: '设 3 阶矩阵 <span class="m">A</span> 的特征值为 <span class="m">1, −1, 2</span>，则 <span class="m">|A| = </span><b class="blank">____</b>。',
    answer: '-2',
    accept: ['−2', '－2'],
    answerText: '−2',
    explain: '行列式等于特征值之积：<span class="m">1 × (−1) × 2 = −2</span>。'
  },
  {
    kind: 'fill',
    q: '设 3 阶矩阵 <span class="m">A</span> 的特征值为 <span class="m">1, 2, 3</span>，则 <span class="m">tr(A<sup>2</sup>) = </span><b class="blank">____</b>。',
    answer: '14',
    answerText: '14',
    explain: '<span class="m">A<sup>2</sup></span> 的特征值是 <span class="m">1, 4, 9</span>，迹为特征值之和 <span class="m">14</span>。'
  },
  {
    kind: 'fill',
    q: '二次型 <span class="m">f = x<sub>1</sub><sup>2</sup> + 4x<sub>1</sub>x<sub>2</sub> + x<sub>2</sub><sup>2</sup></span> 的正惯性指数为 <b class="blank">____</b>。',
    answer: '1',
    answerText: '1',
    explain: '矩阵为 <span class="m">[[1,2],[2,1]]</span>，特征值 <span class="m">3</span> 与 <span class="m">−1</span>，一正一负，故正惯性指数为 1。也可配方：<span class="m">f = (x<sub>1</sub>+2x<sub>2</sub>)<sup>2</sup> − 3x<sub>2</sub><sup>2</sup></span>，一个正平方项、一个负平方项，同样得 1。'
  },
  {
    kind: 'fill',
    q: '二次型 <span class="m">f = 2x<sub>1</sub><sup>2</sup> + 3x<sub>2</sub><sup>2</sup> + 4x<sub>3</sub><sup>2</sup></span> 的矩阵的行列式为 <b class="blank">____</b>。',
    answer: '24',
    answerText: '24',
    explain: '无交叉项，矩阵就是 <span class="m">diag(2,3,4)</span>，行列式 <span class="m">2×3×4 = 24</span>。'
  },
  {
    kind: 'fill',
    q: '设 <span class="m">A</span> 为 3 阶矩阵，<span class="m">r(A) = 2</span>，则齐次方程组 <span class="m">Ax = 0</span> 的基础解系含 <b class="blank">____</b> 个向量。',
    answer: '1',
    answerText: '1',
    explain: '基础解系所含向量个数为 <span class="m">n − r(A) = 3 − 2 = 1</span>。'
  },
  {
    kind: 'fill',
    q: '若 3 阶矩阵 <span class="m">A</span> 与 <span class="m">diag(1, 1, 0)</span> 相似，则 <span class="m">r(A) = </span><b class="blank">____</b>。',
    answer: '2',
    answerText: '2',
    explain: '相似保持秩不变，<span class="m">diag(1,1,0)</span> 的秩为 2，故 <span class="m">r(A) = 2</span>。'
  },
  {
    kind: 'fill',
    q: '设 <span class="m">α = (1, −1, 2)<sup>T</sup></span> 与 <span class="m">β = (2, k, 4)<sup>T</sup></span> 线性相关，则 <span class="m">k = </span><b class="blank">____</b>。',
    answer: '-2',
    accept: ['−2', '－2'],
    answerText: '−2',
    explain: '相关即对应分量成比例：<span class="m">2/1 = k/(−1) = 4/2 = 2</span>，故 <span class="m">k = −2</span>。'
  },
  {
    kind: 'fill',
    q: '3 阶行列式中，项 <span class="m">a<sub>11</sub>a<sub>23</sub>a<sub>32</sub></span> 的符号为 <b class="blank">____</b>（填"正"或"负"）。',
    answer: '负',
    accept: ['负号', '-', '负的'],
    answerText: '负',
    explain: '列排列为 <span class="m">1, 3, 2</span>，逆序数 <span class="m">1</span>，为奇数，取负号。'
  },
  {
    kind: 'fill',
    q: '设 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>1</span></span><span class="mrow"><span>0</span><span>1</span></span></span></span>，则 <span class="m">A<sup>10</sup></span> 的第 1 行第 2 列元素为 <b class="blank">____</b>。',
    answer: '10',
    answerText: '10',
    explain: '<span class="m">A</span> 是单位阵加幂零阵：<span class="m">A = E + N</span>，<span class="m">N = [[0,1],[0,0]]</span>，<span class="m">N<sup>2</sup> = O</span>。故 <span class="m">A<sup>n</sup> = E + nN = [[1,n],[0,1]]</span>，取 <span class="m">n = 10</span> 得 10。'
  },
  {
    kind: 'fill',
    q: '若 3 阶矩阵 <span class="m">A</span> 的特征值为 <span class="m">2, 2, 3</span> 且 <span class="m">A</span> 可对角化，则 <span class="m">r(2E − A) = </span><b class="blank">____</b>。',
    answer: '1',
    answerText: '1',
    explain: '<span class="m">A</span> 可对角化说明 <span class="m">λ = 2</span> 的几何重数等于代数重数 2，即 <span class="m">3 − r(2E − A) = 2</span>，故 <span class="m">r(2E − A) = 1</span>。'
  },
  {
    kind: 'fill',
    q: '设 <span class="m">A</span> 为 3 阶矩阵，<span class="m">|A| = 2</span>，则 <span class="m">|A<sup>T</sup>A| = </span><b class="blank">____</b>。',
    answer: '4',
    answerText: '4',
    explain: '<span class="m">|A<sup>T</sup>A| = |A<sup>T</sup>||A| = |A|<sup>2</sup> = 4</span>。'
  }
];
