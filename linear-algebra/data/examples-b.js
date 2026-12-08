/* 例题库（二）：第 5–9 章 */
window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([
  /* ---------------- 第 5 章 线性方程组 ---------------- */
  {
    id: 'ex-27', no: '例 27', chapter: 'ch5', kind: 'exam',
    source: '2025–2026 学年第一学期期末 B 卷四（12 分）',
    title: '由 AM = O 反推 Ax = 0 的通解',
    question: `<p>已知 3 阶方阵 <span class="m">A</span> 的第一行 <span class="m">(a, b, c)</span> 不全为零，且满足</p>
<div class="formula"><span class="m">A<span class="mat par"><span class="mrow"><span>1</span><span>2</span><span>3</span></span><span class="mrow"><span>2</span><span>4</span><span>6</span></span><span class="mrow"><span>3</span><span>6</span><span><span class="m">k</span></span></span></span> = O</span></div>
<p>其中 <span class="m">k</span> 是常数。求线性方程组 <span class="m">Ax = 0</span> 的通解。</p>`,
    answer: `<p><span class="m">k ≠ 9</span> 时 <span class="m">x = c<sub>1</sub>(1,2,3)<sup>T</sup> + c<sub>2</sub>(3,6,k)<sup>T</sup></span>；</p>
<p><span class="m">k = 9</span> 且 <span class="m">r(A) = 2</span> 时 <span class="m">x = s(1,2,3)<sup>T</sup></span>；</p>
<p><span class="m">k = 9</span> 且 <span class="m">r(A) = 1</span> 时 <span class="m">x = c<sub>1</sub>u + c<sub>2</sub>w</span>，其中 <span class="m">u = (1,2,3)<sup>T</sup></span>，<span class="m">w = (2c−3b, 3a−c, b−2a)<sup>T</sup></span>。</p>`,
    explain: `<p>记 <span class="m">u = (1,2,3)<sup>T</sup></span>，<span class="m">v = (3,6,k)<sup>T</sup></span>。矩阵乘法的列观点给出关键一句：<b><span class="m">AM = O</span> 等价于 <span class="m">M</span> 的每一列都是 <span class="m">Ax = 0</span> 的解</b>。所以 <span class="m">Au = Av = 0</span>。</p>
<p>又 <span class="m">A</span> 的第一行不全为零，故 <span class="m">r(A) ≥ 1</span>。</p>
<p><b>情形一：<span class="m">k ≠ 9</span></b>。此时 <span class="m">u, v</span> 不成比例，线性无关，解空间维数 <span class="m">≥ 2</span>，即 <span class="m">3 − r(A) ≥ 2</span>，故 <span class="m">r(A) ≤ 1</span>。与 <span class="m">r(A) ≥ 1</span> 合并得 <span class="m">r(A) = 1</span>，解空间恰为二维，通解就是 <span class="m">c<sub>1</sub>u + c<sub>2</sub>v</span>。</p>
<p><b>情形二：<span class="m">k = 9</span></b>。此时 <span class="m">v = 3u</span>，只给出一个无关解，<span class="m">r(A) ≤ 2</span>，但无法唯一确定秩，必须分开讨论：</p>
<p>若 <span class="m">r(A) = 2</span>，解空间一维，通解为 <span class="m">x = s·u</span>。</p>
<p>若 <span class="m">r(A) = 1</span>，则三行都与非零第一行 <span class="m">(a,b,c)</span> 成比例，而 <span class="m">Au = 0</span> 意味着 <span class="m">a + 2b + 3c = 0</span>。取</p>
<div class="formula"><span class="m">w = u × (a,b,c)<sup>T</sup> = (2c − 3b, 3a − c, b − 2a)<sup>T</sup></span></div>
<p>叉积同时垂直于 <span class="m">u</span> 和第一行，故 <span class="m">Aw = 0</span>；又第一行与 <span class="m">u</span> 正交且非零，二者不可能平行，故 <span class="m">w ≠ 0</span> 且与 <span class="m">u</span> 无关，通解为 <span class="m">c<sub>1</sub>u + c<sub>2</sub>w</span>。</p>
<p class="trap-fix"><b>这道题真正考的是"分类"</b>只写 <span class="m">k ≠ 9</span> 一种情形会丢一半分。看到"由解反推秩"的题，先问自己：解向量的个数够不够把秩夹死？夹不死就要分情形。</p>`
  },
  {
    id: 'ex-28', no: '例 28', chapter: 'ch5', kind: 'exam',
    source: '2019–2020 学年第一学期期末 A 卷一、8',
    title: '伴随矩阵给出基础解系',
    question: `<p>已知 <span class="m">n</span> 阶矩阵 <span class="m">A = (a<sub>ij</sub>)</span>，<span class="m">|A| = 0</span>，元素 <span class="m">a<sub>ij</sub></span> 的余子式为 <span class="m">M<sub>ij</sub></span>（<span class="m">i, j = 1, 2, …, n</span>）。若 <span class="m">M<sub>11</sub> ≠ 0</span>，则方程组 <span class="m">Ax = 0</span> 的通解为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x = k(M<sub>11</sub>, −M<sub>12</sub>, M<sub>13</sub>, …, (−1)<sup>n+1</sup>M<sub>1n</sub>)<sup>T</sup></span>，<span class="m">k ∈ R</span></p>`,
    explain: `<p><b>第一步夹住秩。</b><span class="m">M<sub>11</sub> ≠ 0</span> 说明存在一个 <span class="m">n−1</span> 阶非零子式，故 <span class="m">r(A) ≥ n−1</span>；<span class="m">|A| = 0</span> 说明 <span class="m">r(A) &lt; n</span>。于是 <span class="m">r(A) = n−1</span>，解空间是一维的。</p>
<p><b>第二步找一个非零解。</b>伴随恒等式</p>
<div class="formula"><span class="m">A A* = |A| E = O</span></div>
<p>说明 <span class="m">A*</span> 的每一列都落在解空间里。而伴随矩阵是代数余子式矩阵的转置，故 <span class="m">A*</span> 的第一列为</p>
<div class="formula"><span class="m">v = (A<sub>11</sub>, A<sub>12</sub>, …, A<sub>1n</sub>)<sup>T</sup> = (M<sub>11</sub>, −M<sub>12</sub>, M<sub>13</sub>, …)<sup>T</sup></span></div>
<p>它的第一个分量 <span class="m">M<sub>11</sub> ≠ 0</span>，所以 <span class="m">v ≠ 0</span>。一维解空间里的非零向量就是基础解系，通解 <span class="m">x = kv</span>。</p>
<p class="trap-fix"><b>符号别写错</b>代数余子式 <span class="m">A<sub>1j</sub> = (−1)<sup>1+j</sup>M<sub>1j</sub></span>，所以是"正、负、正、负"交替，不是全取余子式。</p>`
  },
  {
    id: 'ex-29', no: '例 29', chapter: 'ch5', kind: 'exam',
    source: '2017–2018 学年期末 A 卷五（10 分）',
    title: '四元非齐次方程组求通解',
    question: `<p>求下面方程组的通解：</p>
<div class="formula left"><span class="m">x<sub>1</sub> + x<sub>2</sub> − 2x<sub>3</sub> + 3x<sub>4</sub> = 0<br>
2x<sub>1</sub> + x<sub>2</sub> − 6x<sub>3</sub> + 4x<sub>4</sub> = −1<br>
3x<sub>1</sub> + 2x<sub>2</sub> − 8x<sub>3</sub> + 7x<sub>4</sub> = −1<br>
x<sub>1</sub> − x<sub>2</sub> − 6x<sub>3</sub> − x<sub>4</sub> = −2</span></div>`,
    answer: `<p><span class="m">x = (−1, 1, 0, 0)<sup>T</sup> + c<sub>1</sub>(4, −2, 1, 0)<sup>T</sup> + c<sub>2</sub>(−1, −2, 0, 1)<sup>T</sup></span>，<span class="m">c<sub>1</sub>, c<sub>2</sub> ∈ R</span></p>`,
    explain: `<p>对增广矩阵作初等行变换化为行最简形：</p>
<div class="formula"><span class="m">(A | β) ⟶ <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>−4</span><span>1</span><span>−1</span></span><span class="mrow"><span>0</span><span>1</span><span>2</span><span>2</span><span>1</span></span><span class="mrow"><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span></span></span></div>
<p>主元在第 1、2 列，<span class="m">r(A) = r(A|β) = 2 &lt; 4</span>，方程组有无穷多解，自由未知量为 <span class="m">x<sub>3</sub>, x<sub>4</sub></span>。由行最简形读出</p>
<div class="formula left"><span class="m">x<sub>1</sub> = −1 + 4x<sub>3</sub> − x<sub>4</sub>，x<sub>2</sub> = 1 − 2x<sub>3</sub> − 2x<sub>4</sub></span></div>
<p>令 <span class="m">x<sub>3</sub> = x<sub>4</sub> = 0</span> 得特解 <span class="m">η* = (−1, 1, 0, 0)<sup>T</sup></span>；再分别令 <span class="m">(x<sub>3</sub>, x<sub>4</sub>) = (1,0)</span> 与 <span class="m">(0,1)</span>，得导出组的基础解系 <span class="m">ξ<sub>1</sub> = (4, −2, 1, 0)<sup>T</sup></span>，<span class="m">ξ<sub>2</sub> = (−1, −2, 0, 1)<sup>T</sup></span>。</p>
<p>于是通解 <span class="m">x = η* + c<sub>1</sub>ξ<sub>1</sub> + c<sub>2</sub>ξ<sub>2</sub></span>。</p>
<p class="trap-fix"><b>三个自查动作</b>① 特解代回原方程四行都要成立；② <span class="m">ξ<sub>1</sub>, ξ<sub>2</sub></span> 代回<b>导出组</b>（右端为 0）而不是原方程；③ 自由未知量的个数 <span class="m">= 4 − r = 2</span>，与基础解系向量个数一致。</p>`
  },
  {
    id: 'ex-30', no: '例 30', chapter: 'ch5', kind: 'exam',
    source: '2025–2026 学年第一学期期末 A 卷五（14 分）',
    title: '含参无解 + 正规方程的通解',
    question: `<p>已知矩阵</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>1</span><span>1−a</span></span><span class="mrow"><span>1</span><span>0</span><span><span class="m">a</span></span></span><span class="mrow"><span>a+1</span><span>1</span><span>a+1</span></span></span>，β = <span class="mat par"><span class="mrow"><span>0</span></span><span class="mrow"><span>1</span></span><span class="mrow"><span>2a−2</span></span></span></span></div>
<p>且方程组 <span class="m">Ax = β</span> 无解。</p>
<p>(1) 求 <span class="m">a</span> 的值；(2) 求方程组 <span class="m">A<sup>T</sup>Ax = A<sup>T</sup>β</span> 的通解。</p>`,
    answer: `<p>(1) <span class="m">a = 0</span>。</p>
<p>(2) <span class="m">x = (1, −2, 0)<sup>T</sup> + k(0, −1, 1)<sup>T</sup></span>，<span class="m">k ∈ R</span>。</p>`,
    explain: `<p><b>(1)</b> 先算系数行列式：</p>
<div class="formula"><span class="m">|A| = a(a − 2)</span></div>
<p>当 <span class="m">a ≠ 0</span> 且 <span class="m">a ≠ 2</span> 时 <span class="m">|A| ≠ 0</span>，方程组有唯一解，与"无解"矛盾。剩下两个值分别检验：</p>
<p><span class="m">a = 2</span> 时 <span class="m">A</span> 的第三行恰为"第一行 + 2×第二行"，而右端 <span class="m">2 = 0 + 2×1</span> 也满足同一关系，故有解（且无穷多解）。</p>
<p><span class="m">a = 0</span> 时 <span class="m">A</span> 的第一、三行相同，右端却是 <span class="m">0</span> 与 <span class="m">−2</span>，<span class="m">r(A) = 2 &lt; r(A|β) = 3</span>，无解。</p>
<p>所以 <span class="m">a = 0</span>。</p>
<p><b>(2)</b> 代入 <span class="m">a = 0</span>，<span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>1</span><span>1</span></span><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>1</span><span>1</span><span>1</span></span></span></span>，<span class="m">β = (0,1,−2)<sup>T</sup></span>。计算</p>
<div class="formula"><span class="m">A<sup>T</sup>A = <span class="mat par"><span class="mrow"><span>3</span><span>2</span><span>2</span></span><span class="mrow"><span>2</span><span>2</span><span>2</span></span><span class="mrow"><span>2</span><span>2</span><span>2</span></span></span>，A<sup>T</sup>β = <span class="mat par"><span class="mrow"><span>−1</span></span><span class="mrow"><span>−2</span></span><span class="mrow"><span>−2</span></span></span></span></div>
<p>对增广矩阵消元：</p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>3</span><span>2</span><span>2</span><span>−1</span></span><span class="mrow"><span>2</span><span>2</span><span>2</span><span>−2</span></span><span class="mrow"><span>2</span><span>2</span><span>2</span><span>−2</span></span></span> ⟶ <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span><span>1</span></span><span class="mrow"><span>0</span><span>1</span><span>1</span><span>−2</span></span><span class="mrow"><span>0</span><span>0</span><span>0</span><span>0</span></span></span></span></div>
<p>得 <span class="m">x<sub>1</sub> = 1</span>，<span class="m">x<sub>2</sub> + x<sub>3</sub> = −2</span>，故 <span class="m">x = (1, −2, 0)<sup>T</sup> + k(0, −1, 1)<sup>T</sup></span>。</p>
<p><b>为什么一定有解</b><span class="m">A<sup>T</sup>Ax = A<sup>T</sup>β</span> 就是最小二乘的正规方程。由 <span class="m">r(A<sup>T</sup>A) = r(A<sup>T</sup>) = r(A<sup>T</sup>A | A<sup>T</sup>β)</span>，正规方程<b>永远相容</b>——原方程无解，正规方程却有解，这正是最小二乘的意义。算完可以用这个结论自查。</p>`
  },

  /* ---------------- 第 6 章 特征值 ---------------- */
  {
    id: 'ex-31', no: '例 31', chapter: 'ch6', kind: 'exam',
    source: '2018–2019 学年期末 A 卷一、7',
    title: '由三个特征值反求矩阵中的参数',
    question: `<p>已知 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>2</span><span>3</span></span><span class="mrow"><span><span class="m">x</span></span><span><span class="m">y</span></span><span><span class="m">z</span></span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span></span> 的 3 个特征值为 <span class="m">1, 2, 3</span>，则 <span class="m">x = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x = −1</span></p>`,
    explain: `<p>特征值之和等于迹，之积等于行列式。先看迹：</p>
<div class="formula"><span class="m">1 + y + 1 = 1 + 2 + 3 = 6 ⟹ y = 4</span></div>
<p>再看行列式，按第一列展开只有 <span class="m">1·(y·1 − z·0) = y</span> 与 <span class="m">x·(2·1 − 3·0) = 2x</span> 两项：</p>
<div class="formula"><span class="m">|A| = y − 2x = 6</span></div>
<p>代入 <span class="m">y = 4</span> 得 <span class="m">4 − 2x = 6</span>，故 <span class="m">x = −1</span>。</p>
<p><b>顺便验证</b><span class="m">z</span> 不出现在迹和行列式里，说明它不影响特征值——直接算特征多项式会得到 <span class="m">(λ−1)(λ−2)(λ−3)</span>，确实与 <span class="m">z</span> 无关。所以本题只问 <span class="m">x</span>，是有道理的。</p>`
  },
  {
    id: 'ex-32', no: '例 32', chapter: 'ch6', kind: 'exam',
    source: '2014–2015 学年期末 A 卷一、9',
    title: '相似矩阵：先用特征值夹住参数',
    question: `<p>已知矩阵</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>−2</span><span>0</span><span>0</span></span><span class="mrow"><span>2</span><span><span class="m">a</span></span><span>2</span></span><span class="mrow"><span>3</span><span>1</span><span>1</span></span></span>，B = <span class="mat par"><span class="mrow"><span>−1</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>2</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span><span class="m">b</span></span></span></span></span></div>
<p>且 <span class="m">A</span> 与 <span class="m">B</span> 相似，则 <span class="m">a = </span><b class="blank">____</b>，<span class="m">b = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">a = 0</span>，<span class="m">b = −2</span></p>`,
    explain: `<p><b>第一刀：<span class="m">B</span> 有特征值 2，<span class="m">A</span> 也必须有。</b></p>
<div class="formula"><span class="m">|A − 2E| = <span class="mat det"><span class="mrow"><span>−4</span><span>0</span><span>0</span></span><span class="mrow"><span>2</span><span>a−2</span><span>2</span></span><span class="mrow"><span>3</span><span>1</span><span>−1</span></span></span> = −4[(a−2)(−1) − 2] = 4a</span></div>
<p>令其为零得 <span class="m">a = 0</span>。</p>
<p><b>第二刀：迹相等。</b><span class="m">A</span> 的迹是 <span class="m">−2 + a + 1 = a − 1</span>，<span class="m">B</span> 的迹是 <span class="m">−1 + 2 + b = 1 + b</span>，故</p>
<div class="formula"><span class="m">a − 1 = 1 + b ⟹ b = a − 2 = −2</span></div>
<p><b>第三刀：验证真的相似。</b>代回得 <span class="m">A</span> 的三个特征值为 <span class="m">−2, −1, 2</span>，互不相同，故 <span class="m">A</span> 可对角化到 <span class="m">diag(−2, −1, 2)</span>；而 <span class="m">B = diag(−1, 2, −2)</span> 与它只差对角元的排列，也相似。所以 <span class="m">a = 0, b = −2</span> 成立。</p>
<p class="trap-fix"><b>为什么必须验第三步</b>迹相同、行列式相同只是相似的必要条件。本题因为特征值互异才"必要即充分"；若出现重根，就必须再比 <span class="m">r(λE − A)</span>。</p>`
  },
  {
    id: 'ex-33', no: '例 33', chapter: 'ch6', kind: 'exam',
    source: '2017–2018 学年期末 A 卷六（8 分）',
    title: '特征值 + 是否可对角化',
    question: `<p>设 <span class="m">A = <span class="mat par"><span class="mrow"><span>−2</span><span>−3</span><span>3</span></span><span class="mrow"><span>3</span><span>−8</span><span>3</span></span><span class="mrow"><span>6</span><span>−6</span><span>1</span></span></span></span>。(1) 求 <span class="m">A</span> 的特征值；(2) 讨论 <span class="m">A</span> 是否可以对角化。</p>`,
    answer: `<p>(1) <span class="m">λ<sub>1</sub> = 1</span>，<span class="m">λ<sub>2</sub> = λ<sub>3</sub> = −5</span>。</p>
<p>(2) <span class="m">A</span> 可以对角化。</p>`,
    explain: `<p><b>(1) 拆成"数量矩阵 + 秩一矩阵"。</b>观察 <span class="m">A + 5E</span> 的三列成比例：</p>
<div class="formula"><span class="m">A + 5E = <span class="mat par"><span class="mrow"><span>3</span><span>−3</span><span>3</span></span><span class="mrow"><span>3</span><span>−3</span><span>3</span></span><span class="mrow"><span>6</span><span>−6</span><span>6</span></span></span> = 3uv<sup>T</sup>，u = (1,1,2)<sup>T</sup>，v = (1,−1,1)<sup>T</sup></span></div>
<p>即 <span class="m">A = −5E + 3uv<sup>T</sup></span>，且 <span class="m">v<sup>T</sup>u = 1 − 1 + 2 = 2</span>。于是</p>
<div class="formula"><span class="m">Au = −5u + 3u(v<sup>T</sup>u) = −5u + 6u = u</span></div>
<p>所以 <span class="m">u</span> 是 <span class="m">λ = 1</span> 的特征向量。对任意满足 <span class="m">v<sup>T</sup>w = 0</span> 的 <span class="m">w</span>，有 <span class="m">Aw = −5w</span>，而平面 <span class="m">w<sub>1</sub> − w<sub>2</sub> + w<sub>3</sub> = 0</span> 是二维的，故 <span class="m">−5</span> 是二重特征值。</p>
<p><b>(2)</b> <span class="m">λ = −5</span> 的特征子空间就是那个二维平面，维数 2，等于代数重数 2；<span class="m">λ = 1</span> 是单根，必然一维。三个特征向量可以取成</p>
<div class="formula"><span class="m">p<sub>1</sub> = (1,1,0)<sup>T</sup>，p<sub>2</sub> = (1,0,−1)<sup>T</sup>，p<sub>3</sub> = (1,1,2)<sup>T</sup></span></div>
<p>它们线性无关，故 <span class="m">P = (p<sub>1</sub>, p<sub>2</sub>, p<sub>3</sub>)</span> 可逆，<span class="m">P<sup>−1</sup>AP = diag(−5, −5, 1)</span>。</p>
<p><b>判据记住这一条就够</b>每个特征值的几何重数 <span class="m">= n − r(λE − A)</span> 是否等于代数重数。单根永远达标，所以只需检查重根。</p>`
  },
  {
    id: 'ex-34', no: '例 34', chapter: 'ch6', kind: 'exam',
    source: '2008–2009 学年第一学期期末 A 卷六（12 分）',
    title: '对角化求 P，再求 A 的 k 次幂',
    question: `<p>设矩阵 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>−2</span><span>−2</span></span><span class="mrow"><span>2</span><span>−3</span><span>−2</span></span><span class="mrow"><span>−2</span><span>2</span><span>1</span></span></span></span>。(1) 求可逆矩阵 <span class="m">P</span>，使 <span class="m">P<sup>−1</sup>AP = Λ</span> 为对角阵；(2) 求 <span class="m">A<sup>k</sup></span>。</p>`,
    answer: `<p>(1) <span class="m">P = <span class="mat par"><span class="mrow"><span>1</span><span>1</span><span>−1</span></span><span class="mrow"><span>1</span><span>0</span><span>−1</span></span><span class="mrow"><span>0</span><span>1</span><span>1</span></span></span></span>，Λ = diag(−1, −1, 1)</span>。</p>
<p>(2) <span class="m">A<sup>k</sup> = A</span>（<span class="m">k</span> 为奇数），<span class="m">A<sup>k</sup> = E</span>（<span class="m">k</span> 为偶数）。</p>`,
    explain: `<p><b>先看结构。</b><span class="m">A + E</span> 的三列成比例：</p>
<div class="formula"><span class="m">A + E = <span class="mat par"><span class="mrow"><span>2</span><span>−2</span><span>−2</span></span><span class="mrow"><span>2</span><span>−2</span><span>−2</span></span><span class="mrow"><span>−2</span><span>2</span><span>2</span></span></span> = 2uv<sup>T</sup>，u = (1,1,−1)<sup>T</sup>，v = (1,−1,−1)<sup>T</sup></span></div>
<p><span class="m">v<sup>T</sup>u = 1 − 1 + 1 = 1</span>，故 <span class="m">Au = −u + 2u·1 = u</span>，即 <span class="m">λ = 1</span> 对应 <span class="m">u</span>。对 <span class="m">v<sup>T</sup>w = 0</span> 的平面 <span class="m">w<sub>1</sub> − w<sub>2</sub> − w<sub>3</sub> = 0</span> 中的向量有 <span class="m">Aw = −w</span>，取</p>
<div class="formula"><span class="m">p<sub>1</sub> = (1,1,0)<sup>T</sup>，p<sub>2</sub> = (1,0,1)<sup>T</sup>，p<sub>3</sub> = (1,1,−1)<sup>T</sup></span></div>
<p>三者无关（<span class="m">|P| = 1 ≠ 0</span>），且</p>
<div class="formula"><span class="m">P<sup>−1</sup>AP = diag(−1, −1, 1) = Λ</span></div>
<p><b>(2)</b> 由 <span class="m">A = PΛP<sup>−1</sup></span> 得 <span class="m">A<sup>k</sup> = PΛ<sup>k</sup>P<sup>−1</sup></span>。关键观察是 <span class="m">(−1)<sup>k</sup></span> 只有两种取值：</p>
<div class="formula"><span class="m">Λ<sup>k</sup> = diag((−1)<sup>k</sup>, (−1)<sup>k</sup>, 1)</span></div>
<p><span class="m">k</span> 为奇数时 <span class="m">Λ<sup>k</sup> = Λ</span>，故 <span class="m">A<sup>k</sup> = PΛP<sup>−1</sup> = A</span>；<span class="m">k</span> 为偶数时 <span class="m">Λ<sup>k</sup> = E</span>，故 <span class="m">A<sup>k</sup> = E</span>。等价地，<span class="m">A<sup>2</sup> = E</span>（直接乘一遍可验证），之后以 2 为周期。</p>
<p class="trap-fix"><b>幂的题不要硬算</b>看到 <span class="m">A<sup>k</sup></span> 就问：能不能对角化？特征值是不是只有 <span class="m">0, ±1</span>？只要出现 <span class="m">±1</span>，幂就会"振荡"成有限种形态。</p>`
  },

  /* ---------------- 第 7 章 二次型 ---------------- */
  {
    id: 'ex-35', no: '例 35', chapter: 'ch7', kind: 'exam',
    source: '2019–2020 学年期末 A 卷七（12 分）',
    title: '正交变换化二次型为标准形',
    question: `<p>用正交变换将二次型</p>
<div class="formula"><span class="m">f(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>) = 3x<sub>1</sub><sup>2</sup> + 4x<sub>2</sub><sup>2</sup> + 2x<sub>3</sub><sup>2</sup> − 4x<sub>1</sub>x<sub>2</sub> − 4x<sub>1</sub>x<sub>3</sub></span></div>
<p>化为标准形。</p>`,
    answer: `<p>取 <span class="m">x = Py</span>，其中</p>
<div class="formula"><span class="m">P = <span class="mat par"><span class="mrow"><span>2/3</span><span>−1/3</span><span>−2/3</span></span><span class="mrow"><span>1/3</span><span>−2/3</span><span>2/3</span></span><span class="mrow"><span>2/3</span><span>2/3</span><span>1/3</span></span></span></span></div>
<p>则 <span class="m">f = 3y<sub>2</sub><sup>2</sup> + 6y<sub>3</sub><sup>2</sup></span>。</p>`,
    explain: `<p><b>第一步写矩阵。</b>平方项系数放对角元，交叉项系数<b>取一半</b>放对称位置：</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>3</span><span>−2</span><span>−2</span></span><span class="mrow"><span>−2</span><span>4</span><span>0</span></span><span class="mrow"><span>−2</span><span>0</span><span>2</span></span></span></span></div>
<p><b>第二步求特征值。</b><span class="m">|λE − A| = λ(λ−3)(λ−6)</span>，得 <span class="m">λ<sub>1</sub> = 0, λ<sub>2</sub> = 3, λ<sub>3</sub> = 6</span>。</p>
<p><b>第三步求特征向量并单位化。</b></p>
<div class="formula left"><span class="m">λ<sub>1</sub> = 0：u<sub>1</sub> = (1, 1/2, 1)<sup>T</sup> ⟹ q<sub>1</sub> = (2/3, 1/3, 2/3)<sup>T</sup><br>
λ<sub>2</sub> = 3：u<sub>2</sub> = (−1/2, −1, 1)<sup>T</sup> ⟹ q<sub>2</sub> = (−1/3, −2/3, 2/3)<sup>T</sup><br>
λ<sub>3</sub> = 6：u<sub>3</sub> = (−2, 2, 1)<sup>T</sup> ⟹ q<sub>3</sub> = (−2/3, 2/3, 1/3)<sup>T</sup></span></div>
<p>本题特征值互不相同，三个特征向量自动正交（实对称矩阵的性质），只需各自单位化，<b>不需要施密特正交化</b>。</p>
<p><b>第四步写结果。</b><span class="m">P = (q<sub>1</sub>, q<sub>2</sub>, q<sub>3</sub>)</span> 是正交矩阵，<span class="m">P<sup>T</sup>AP = diag(0, 3, 6)</span>，于是</p>
<div class="formula"><span class="m">f = 0·y<sub>1</sub><sup>2</sup> + 3y<sub>2</sub><sup>2</sup> + 6y<sub>3</sub><sup>2</sup> = 3y<sub>2</sub><sup>2</sup> + 6y<sub>3</sub><sup>2</sup></span></div>
<p class="trap-fix"><b>顺序必须对齐</b>第 <span class="m">i</span> 列放的是 <span class="m">λ<sub>i</sub></span> 的特征向量，标准形里第 <span class="m">i</span> 个系数就是 <span class="m">λ<sub>i</sub></span>。写错顺序不会影响"标准形是 0, 3, 6"，但会让 <span class="m">P</span> 与系数错配，整题失分。</p>`
  },
  {
    id: 'ex-36', no: '例 36', chapter: 'ch7', kind: 'exam',
    source: '2025–2026 学年第一学期期末 A 卷七（12 分）',
    title: '由正交变换反求 A，再证正定',
    question: `<p>已知实二次型 <span class="m">f(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>) = x<sup>T</sup>Ax</span> 在正交变换 <span class="m">x = Qy</span> 下的标准形为 <span class="m">y<sub>1</sub><sup>2</sup> + y<sub>2</sub><sup>2</sup></span>，并且 <span class="m">Q</span> 的第三列为 <span class="m">(<span class="frac"><span class="num">√2</span><span class="den">2</span></span>, 0, <span class="frac"><span class="num">√2</span><span class="den">2</span></span>)<sup>T</sup></span>。</p>
<p>(1) 求 <span class="m">A</span>；(2) 求证 <span class="m">A + E</span> 为正定矩阵。</p>`,
    answer: `<p>(1) <span class="m">A = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>−1</span></span><span class="mrow"><span>0</span><span>2</span><span>0</span></span><span class="mrow"><span>−1</span><span>0</span><span>1</span></span></span></span>。</p>
<p>(2) 见解析：<span class="m">A = E − uu<sup>T</sup></span>（<span class="m">‖u‖ = 1</span>），故 <span class="m">x<sup>T</sup>(A+E)x ≥ ‖x‖<sup>2</sup> &gt; 0</span>。</p>`,
    explain: `<p><b>(1) 用谱分解反过来拼。</b>标准形是 <span class="m">y<sub>1</sub><sup>2</sup> + y<sub>2</sub><sup>2</sup></span>，即</p>
<div class="formula"><span class="m">Q<sup>T</sup>AQ = diag(1, 1, 0) ⟹ A = Q diag(1,1,0) Q<sup>T</sup></span></div>
<p>把 <span class="m">diag(1,1,0)</span> 写成 <span class="m">E − diag(0,0,1)</span>，再利用 <span class="m">QQ<sup>T</sup> = E</span>：</p>
<div class="formula"><span class="m">A = QEQ<sup>T</sup> − Q diag(0,0,1) Q<sup>T</sup> = E − uu<sup>T</sup></span></div>
<p>其中 <span class="m">u</span> 就是 <span class="m">Q</span> 的第三列，<span class="m">u = <span class="frac"><span class="num">1</span><span class="den">√2</span></span>(1,0,1)<sup>T</sup></span>。计算</p>
<div class="formula"><span class="m">uu<sup>T</sup> = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>1</span></span><span class="mrow"><span>0</span><span>0</span><span>0</span></span><span class="mrow"><span>1</span><span>0</span><span>1</span></span></span> ⟹ A = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>−1</span></span><span class="mrow"><span>0</span><span>2</span><span>0</span></span><span class="mrow"><span>−1</span><span>0</span><span>1</span></span></span></span></div>
<p><b>(2)</b> <span class="m">A + E = 2E − uu<sup>T</sup></span>，它显然实对称。对任意 <span class="m">x ≠ 0</span>，由 Cauchy 不等式 <span class="m">|u<sup>T</sup>x| ≤ ‖u‖‖x‖ = ‖x‖</span>：</p>
<div class="formula"><span class="m">x<sup>T</sup>(A+E)x = 2‖x‖<sup>2</sup> − (u<sup>T</sup>x)<sup>2</sup> ≥ 2‖x‖<sup>2</sup> − ‖x‖<sup>2</sup> = ‖x‖<sup>2</sup> &gt; 0</span></div>
<p>故 <span class="m">A + E</span> 正定。</p>
<p><b>也可以看特征值</b><span class="m">A</span> 的特征值是 <span class="m">1, 1, 0</span>，故 <span class="m">A + E</span> 的是 <span class="m">2, 2, 1</span>，全为正。考场上两种写法都行，特征值法更快，但用定义 + Cauchy 不等式更"证明"。</p>`
  },
  {
    id: 'ex-37', no: '例 37', chapter: 'ch7', kind: 'exam',
    source: '2025–2026 学年第一学期期末 A 卷一、9',
    title: '由惯性指数反推参数范围',
    question: `<p>二次型 <span class="m">f(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>) = a(x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> + x<sub>3</sub><sup>2</sup>) + 2x<sub>1</sub>x<sub>2</sub> + 2x<sub>2</sub>x<sub>3</sub> + 2x<sub>1</sub>x<sub>3</sub></span> 的正、负惯性指数分别为 <span class="m">1, 2</span>，那么（　）</p>
<ol class="opt-list"><li><b>A.</b> <span class="m">a &gt; 1</span></li><li><b>B.</b> <span class="m">a &lt; −2</span></li><li><b>C.</b> <span class="m">−2 &lt; a &lt; 1</span></li><li><b>D.</b> <span class="m">a = 1</span> 或 <span class="m">a = −2</span></li></ol>`,
    answer: `<p>C</p>`,
    explain: `<p>二次型的矩阵对角元全为 <span class="m">a</span>、非对角元全为 <span class="m">1</span>，可以写成</p>
<div class="formula"><span class="m">A = (a − 1)E + J</span></div>
<p>其中 <span class="m">J</span> 是全 1 矩阵。<span class="m">J</span> 的特征值是 <span class="m">3, 0, 0</span>（对应特征向量 <span class="m">(1,1,1)<sup>T</sup></span> 与其正交补），所以 <span class="m">A</span> 的特征值是</p>
<div class="formula"><span class="m">λ<sub>1</sub> = a + 2（单根），λ<sub>2</sub> = λ<sub>3</sub> = a − 1（二重）</span></div>
<p>正惯性指数为 1 意味着只有一个正特征值，负惯性指数为 2 意味着有两个负特征值。由于二重根只能同号，必然是</p>
<div class="formula"><span class="m">a + 2 &gt; 0 且 a − 1 &lt; 0 ⟹ −2 &lt; a &lt; 1</span></div>
<p>故选 C。</p>
<p class="trap-fix"><b>端点要单独看</b><span class="m">a = 1</span> 时有两个零特征值，正惯性指数是 1、负是 0，不是 <span class="m">1, 2</span>；<span class="m">a = −2</span> 时有一个零特征值，正惯性指数是 0。所以 D 是专门用来骗"只看符号不看端点"的选项。</p>`
  },
  {
    id: 'ex-38', no: '例 38', chapter: 'ch7', kind: 'exam',
    source: '2023–2024 学年第一学期期末 B 卷一、10',
    title: '与单位矩阵合同 ⟺ 正定',
    question: `<p>已知实对称矩阵 <span class="m"><span class="mat par"><span class="mrow"><span><span class="m">a</span></span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span><span class="m">a</span></span></span><span class="mrow"><span>0</span><span><span class="m">a</span></span><span>1</span></span></span></span> 与三阶单位矩阵合同，则 <span class="m">a</span> 的取值范围是 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">0 &lt; a &lt; 1</span></p>`,
    explain: `<p><b>先把"合同于 <span class="m">E</span>"翻译成人话。</b>实对称矩阵与单位阵合同的充要条件是它的正惯性指数为 3，也就是它<b>正定</b>。</p>
<p>用顺序主子式判别，记该矩阵为 <span class="m">A</span>：</p>
<div class="formula left"><span class="m">Δ<sub>1</sub> = a，Δ<sub>2</sub> = <span class="mat det"><span class="mrow"><span>a</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span></span></span> = a，Δ<sub>3</sub> = |A| = a(1 − a<sup>2</sup>)</span></div>
<p>正定要求 <span class="m">Δ<sub>1</sub> &gt; 0, Δ<sub>2</sub> &gt; 0, Δ<sub>3</sub> &gt; 0</span>。由前两个得 <span class="m">a &gt; 0</span>；再要 <span class="m">1 − a<sup>2</sup> &gt; 0</span>，即 <span class="m">|a| &lt; 1</span>。合并得</p>
<div class="formula"><span class="m">0 &lt; a &lt; 1</span></div>
<p><b>另解（配方）</b>对应二次型是 <span class="m">ax<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> + 2ax<sub>2</sub>x<sub>3</sub> + x<sub>3</sub><sup>2</sup></span>，后三项配成 <span class="m">(x<sub>2</sub> + ax<sub>3</sub>)<sup>2</sup> + (1 − a<sup>2</sup>)x<sub>3</sub><sup>2</sup></span>。可逆代换 <span class="m">(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>) ↦ (x<sub>1</sub>, x<sub>2</sub> + ax<sub>3</sub>, x<sub>3</sub>)</span> 不改变惯性指数，故规范形为 <span class="m">ay<sub>1</sub><sup>2</sup> + y<sub>2</sub><sup>2</sup> + (1−a<sup>2</sup>)y<sub>3</sub><sup>2</sup></span>，三个系数全正即得同样结论。</p>
<p class="trap-fix"><b>两个常见失分</b>① 把"与 <span class="m">E</span> 合同"当成"与 <span class="m">E</span> 相似"——相似要求特征值全为 1，条件强得多；② 忘了 <span class="m">a &gt; 0</span> 这一半，只写 <span class="m">|a| &lt; 1</span>。</p>`
  },

  /* ---------------- 第 8 章 空间曲面与曲线 ---------------- */
  {
    id: 'ex-39', no: '例 39', chapter: 'ch8', kind: 'exam',
    source: '2018–2019 学年期末 B 卷一、10',
    title: '抛物线绕坐标轴旋转',
    question: `<p><span class="m">xOy</span> 平面上的抛物线 <span class="m">y = 4x<sup>2</sup></span> 绕 <span class="m">y</span> 轴旋转而成的曲面方程为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">y = 4(x<sup>2</sup> + z<sup>2</sup>)</span></p>`,
    explain: `<p>旋转时，<b>轴上的坐标不变，垂直于轴的坐标合成"到轴的距离"</b>。绕 <span class="m">y</span> 轴旋转，<span class="m">y</span> 不变，点到 <span class="m">y</span> 轴的距离是 <span class="m">r = √(x<sup>2</sup> + z<sup>2</sup>)</span>。</p>
<p>原曲线在 <span class="m">xOy</span> 面内，此时 <span class="m">z = 0</span>，距离就是 <span class="m">|x|</span>。把方程里的 <span class="m">x<sup>2</sup></span> 换成 <span class="m">r<sup>2</sup> = x<sup>2</sup> + z<sup>2</sup></span>：</p>
<div class="formula"><span class="m">y = 4(x<sup>2</sup> + z<sup>2</sup>)</span></div>
<p><b>自查</b>令 <span class="m">z = 0</span>，方程退化为 <span class="m">y = 4x<sup>2</sup></span>，正好还原原抛物线；再令 <span class="m">y = 4</span>，得 <span class="m">x<sup>2</sup> + z<sup>2</sup> = 1</span>，是半径 1 的圆——符合"旋转抛物面"的截面特征。</p>
<p class="trap-fix"><b>口诀</b>绕谁转，谁不动；另外两个平方和替换掉"变化的那个"。绕 <span class="m">y</span> 轴转，就把 <span class="m">x<sup>2</sup></span> 写成 <span class="m">x<sup>2</sup> + z<sup>2</sup></span>；若绕 <span class="m">x</span> 轴转，则把 <span class="m">y</span> 写成 <span class="m">±√(y<sup>2</sup> + z<sup>2</sup>)</span>，结果里只剩 <span class="m">y<sup>2</sup> + z<sup>2</sup></span>。</p>`
  },
  {
    id: 'ex-40', no: '例 40', chapter: 'ch8', kind: 'exam',
    source: '2018–2019 学年期末 A 卷一、10',
    title: '空间曲线在坐标面上的投影',
    question: `<p>空间曲线 <span class="m">{ x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup> = 9；y − z = 1 }</span> 在 <span class="m">xOy</span> 面上的投影曲线方程为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">{ x<sup>2</sup> + 2y<sup>2</sup> − 2y − 8 = 0；z = 0 }</span></p>`,
    explain: `<p><b>投影 = 消去投影方向上的坐标，再补上该坐标为零。</b>往 <span class="m">xOy</span> 面投影，就要消去 <span class="m">z</span>。</p>
<p>由第二式得 <span class="m">z = y − 1</span>，代入第一式：</p>
<div class="formula"><span class="m">x<sup>2</sup> + y<sup>2</sup> + (y − 1)<sup>2</sup> = 9</span></div>
<p>展开整理：</p>
<div class="formula"><span class="m">x<sup>2</sup> + 2y<sup>2</sup> − 2y + 1 = 9 ⟹ x<sup>2</sup> + 2y<sup>2</sup> − 2y − 8 = 0</span></div>
<p>这是一个母线平行于 <span class="m">z</span> 轴的<b>投影柱面</b>。投影曲线还要限定在 <span class="m">xOy</span> 面内，所以最终写成</p>
<div class="formula"><span class="m">{ x<sup>2</sup> + 2y<sup>2</sup> − 2y − 8 = 0；z = 0 }</span></div>
<p><b>形状</b>配方得 <span class="m">x<sup>2</sup> + 2(y − 1/2)<sup>2</sup> = 17/2</span>，是中心在 <span class="m">(0, 1/2)</span> 的椭圆。</p>
<p class="trap-fix"><b>只写柱面方程要扣分</b>题目问的是"投影<b>曲线</b>"，必须联立 <span class="m">z = 0</span>；若问"投影柱面"，才只写第一个方程。看清问的是哪个。</p>`
  },
  {
    id: 'ex-41', no: '例 41', chapter: 'ch8', kind: 'exam',
    source: '2025–2026 学年第一学期期末 A 卷一、10',
    title: '由二次型的惯性指数判断曲面类型',
    question: `<p>设实二次型 <span class="m">f(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>) = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> + x<sub>3</sub><sup>2</sup> + 4x<sub>1</sub>x<sub>2</sub> + 4x<sub>2</sub>x<sub>3</sub> + 4x<sub>1</sub>x<sub>3</sub></span>，那么 <span class="m">f(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>) = 2</span> 在空间直角坐标系下表示的二次曲面为（　）</p>
<ol class="opt-list"><li><b>A.</b> 单叶双曲面</li><li><b>B.</b> 双叶双曲面</li><li><b>C.</b> 椭球面</li><li><b>D.</b> 柱面</li></ol>`,
    answer: `<p>B</p>`,
    explain: `<p>二次型矩阵为</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>2</span><span>2</span></span><span class="mrow"><span>2</span><span>1</span><span>2</span></span><span class="mrow"><span>2</span><span>2</span><span>1</span></span></span> = 2J − E</span></div>
<p><span class="m">J</span> 的特征值是 <span class="m">3, 0, 0</span>，故 <span class="m">A</span> 的特征值是</p>
<div class="formula"><span class="m">2×3 − 1 = 5，2×0 − 1 = −1，2×0 − 1 = −1</span></div>
<p>即正惯性指数 1、负惯性指数 2。经正交变换后方程化为</p>
<div class="formula"><span class="m">5y<sub>1</sub><sup>2</sup> − y<sub>2</sub><sup>2</sup> − y<sub>3</sub><sup>2</sup> = 2 ⟹ <span class="frac"><span class="num">5</span><span class="den">2</span></span>y<sub>1</sub><sup>2</sup> − <span class="frac"><span class="num">1</span><span class="den">2</span></span>y<sub>2</sub><sup>2</sup> − <span class="frac"><span class="num">1</span><span class="den">2</span></span>y<sub>3</sub><sup>2</sup> = 1</span></div>
<p>形如 <span class="m">y<sub>1</sub><sup>2</sup>/a<sup>2</sup> − y<sub>2</sub><sup>2</sup>/b<sup>2</sup> − y<sub>3</sub><sup>2</sup>/c<sup>2</sup> = 1</span>：只有一个正号，沿 <span class="m">y<sub>1</sub></span> 轴分成两支，是<b>双叶双曲面</b>。选 B。</p>
<p><b>怎么快速区分</b>看标准方程里负号的个数：</p>
<div class="formula left"><span class="m">两正一负 → 单叶双曲面（<span class="frac"><span class="num">x<sup>2</sup></span><span class="den">a<sup>2</sup></span></span> + <span class="frac"><span class="num">y<sup>2</sup></span><span class="den">b<sup>2</sup></span></span> − <span class="frac"><span class="num">z<sup>2</sup></span><span class="den">c<sup>2</sup></span></span> = 1）<br>
一正两负 → 双叶双曲面（<span class="frac"><span class="num">x<sup>2</sup></span><span class="den">a<sup>2</sup></span></span> − <span class="frac"><span class="num">y<sup>2</sup></span><span class="den">b<sup>2</sup></span></span> − <span class="frac"><span class="num">z<sup>2</sup></span><span class="den">c<sup>2</sup></span></span> = 1）<br>
三正 → 椭球面；出现零特征值 → 柱面</span></div>
<p class="trap-fix"><b>注意交叉项系数要取半</b><span class="m">4x<sub>1</sub>x<sub>2</sub></span> 对应的矩阵元是 <span class="m">a<sub>12</sub> = 2</span>，不是 4。写成 4 会得到错误的特征值 <span class="m">9, −3, −3</span>，虽然惯性指数同样是 <span class="m">(1, 2)</span>、答案侥幸不变，但后面求标准形就全错了。</p>`
  },

  /* ---------------- 第 9 章 线性空间与线性变换 ---------------- */
  {
    id: 'ex-42', no: '例 42', chapter: 'ch9', kind: 'exam',
    source: '2025–2026 学年第一学期期末 B 卷三（12 分）',
    title: '过渡矩阵与坐标变换',
    question: `<p>设向量 <span class="m">α<sub>1</sub> = (1,0,1)<sup>T</sup></span>，<span class="m">α<sub>2</sub> = (−1,0,0)<sup>T</sup></span>，<span class="m">α<sub>3</sub> = (0,1,1)<sup>T</sup></span>；<span class="m">β<sub>1</sub> = (1,2,3)<sup>T</sup></span>，<span class="m">β<sub>2</sub> = (2,2,1)<sup>T</sup></span>，<span class="m">β<sub>3</sub> = (3,4,3)<sup>T</sup></span>。</p>
<p>(1) 证明 <span class="m">α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub></span> 是 <span class="m">R<sup>3</sup></span> 的一组基；</p>
<p>(2) 求矩阵 <span class="m">P</span> 使 <span class="m">(β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub>) = (α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>)P</span>，并证明 <span class="m">β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub></span> 也是 <span class="m">R<sup>3</sup></span> 的一组基；</p>
<p>(3) 若向量 <span class="m">α</span> 在基 <span class="m">β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub></span> 下的坐标是 <span class="m">(2,3,−1)<sup>T</sup></span>，求 <span class="m">α</span> 在基 <span class="m">α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub></span> 下的坐标。</p>`,
    answer: `<p>(1) <span class="m">|A| = −1 ≠ 0</span>，故三列线性无关，构成基。</p>
<p>(2) <span class="m">P = <span class="mat par"><span class="mrow"><span>1</span><span>−1</span><span>−1</span></span><span class="mrow"><span>0</span><span>−3</span><span>−4</span></span><span class="mrow"><span>2</span><span>2</span><span>4</span></span></span></span>，|P| = −2 ≠ 0</span>，故 <span class="m">β</span> 组也是基。</p>
<p>(3) 坐标为 <span class="m">(0, −5, 6)<sup>T</sup></span>。</p>`,
    explain: `<p><b>(1)</b> 以 <span class="m">α<sub>i</sub></span> 为列组成矩阵 <span class="m">A</span>，算行列式：</p>
<div class="formula"><span class="m">|A| = <span class="mat det"><span class="mrow"><span>1</span><span>−1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span><span class="mrow"><span>1</span><span>0</span><span>1</span></span></span> = −1 ≠ 0</span></div>
<p>三个三维向量行列式非零 ⟺ 线性无关 ⟺ 构成 <span class="m">R<sup>3</sup></span> 的基。</p>
<p><b>(2)</b> 设 <span class="m">B = (β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub>)</span>，则 <span class="m">B = AP</span>，故 <span class="m">P = A<sup>−1</sup>B</span>。用行变换解 <span class="m">(A | B) ⟶ (E | P)</span>，得</p>
<div class="formula"><span class="m">P = <span class="mat par"><span class="mrow"><span>1</span><span>−1</span><span>−1</span></span><span class="mrow"><span>0</span><span>−3</span><span>−4</span></span><span class="mrow"><span>2</span><span>2</span><span>4</span></span></span></span></div>
<p>再算 <span class="m">|P| = 1(−12 + 8) − (−1)(0 + 8) + (−1)(0 + 6) = −4 + 8 − 6 = −2 ≠ 0</span>。由 <span class="m">|B| = |A||P| = (−1)(−2) = 2 ≠ 0</span>，<span class="m">β</span> 组也线性无关，是基。</p>
<p><b>(3)</b> 记 <span class="m">x<sub>β</sub> = (2,3,−1)<sup>T</sup></span>，<span class="m">x<sub>α</sub></span> 为所求。由 <span class="m">(β) = (α)P</span> 得坐标关系</p>
<div class="formula"><span class="m">x<sub>α</sub> = P x<sub>β</sub></span></div>
<p>代入计算：</p>
<div class="formula"><span class="m"><span class="mat par"><span class="mrow"><span>1</span><span>−1</span><span>−1</span></span><span class="mrow"><span>0</span><span>−3</span><span>−4</span></span><span class="mrow"><span>2</span><span>2</span><span>4</span></span></span><span class="mat par"><span class="mrow"><span>2</span></span><span class="mrow"><span>3</span></span><span class="mrow"><span>−1</span></span></span> = <span class="mat par"><span class="mrow"><span>2−3+1</span></span><span class="mrow"><span>0−9+4</span></span><span class="mrow"><span>4+6−4</span></span></span> = <span class="mat par"><span class="mrow"><span>0</span></span><span class="mrow"><span>−5</span></span><span class="mrow"><span>6</span></span></span></span></div>
<p><b>方向别搞反</b>过渡矩阵 <span class="m">P</span> 满足"新基 = 旧基 × <span class="m">P</span>"，而坐标变换是<b>反过来</b>的：<span class="m">x<sub>旧</sub> = P x<sub>新</sub></span>。这是本题最容易错的一步，用 <span class="m">P<sup>−1</sup></span> 去乘会得到完全不同的答案。</p>`
  },
  {
    id: 'ex-43', no: '例 43', chapter: 'ch9', kind: 'exam',
    source: '2025–2026 学年第一学期期末 B 卷七、2',
    title: '换基后线性变换的矩阵如何变',
    question: `<p>设 <span class="m">R<sup>3</sup></span> 上的一个线性变换为 <span class="m">f: y = Ax</span>，即把向量 <span class="m">x = (x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>)<sup>T</sup></span> 映到 <span class="m">y = (y<sub>1</sub>, y<sub>2</sub>, y<sub>3</sub>)<sup>T</sup></span>。现另取 <span class="m">R<sup>3</sup></span> 的一组基 <span class="m">β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub></span>，向量 <span class="m">x, y</span> 在该基下的新坐标分别记为 <span class="m">x̃, ỹ</span>。若 <span class="m">ỹ = Bx̃</span>，问 <span class="m">A, B</span> 的关系是什么？并说明理由。</p>`,
    answer: `<p><span class="m">B = P<sup>−1</sup>AP</span>，其中 <span class="m">P = (β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub>)</span> 是以 <span class="m">β<sub>i</sub></span> 为列构成的过渡矩阵。</p>`,
    explain: `<p>设 <span class="m">P = (β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub>)</span>，它把"新坐标"翻译成"标准坐标"：</p>
<div class="formula"><span class="m">x = P x̃，y = P ỹ</span></div>
<p>把这两人代进 <span class="m">y = Ax</span>：</p>
<div class="formula"><span class="m">P ỹ = A P x̃ ⟹ ỹ = P<sup>−1</sup>A P x̃</span></div>
<p>与 <span class="m">ỹ = Bx̃</span> 对任意 <span class="m">x̃</span> 比较，得</p>
<div class="formula"><span class="m">B = P<sup>−1</sup>AP</span></div>
<p>即 <span class="m">A</span> 与 <span class="m">B</span> <b>相似</b>。这也解释了"同一个线性变换在不同基下的矩阵相似"这句话：换基相当于做一次相似变换。</p>
<p><b>几何含义</b><span class="m">A</span> 描述变换在标准基下的作用，<span class="m">B</span> 描述同一个变换在新基下的作用。相似矩阵有相同的特征值、迹、行列式、秩，正是因为它们描述的是同一件事。</p>
<p class="trap-fix"><b>顺序不能颠倒</b>写成 <span class="m">B = PAP<sup>−1</sup></span> 是错的。判断方法：<span class="m">P</span> 的列是<b>新基在旧基下的坐标</b>，所以"新 → 旧"是乘 <span class="m">P</span>，"旧 → 新"是乘 <span class="m">P<sup>−1</sup></span>；从输入到输出走一圈，顺序就是 <span class="m">P<sup>−1</sup></span>、<span class="m">A</span>、<span class="m">P</span>。</p>`
  }
]);
