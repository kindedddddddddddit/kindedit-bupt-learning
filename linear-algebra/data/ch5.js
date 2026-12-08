/* 第 5 章 线性方程组 */
window.LA_CHAPTERS = (window.LA_CHAPTERS || []).concat([
  {
    id: 'ch5',
    no: '05',
    title: '线性方程组',
    summary: '齐次组的基础解系、非齐次组的通解结构、含参方程组的解的讨论。',
    exam: '非齐次通解 19/21，含参讨论 15/21，齐次基础解系 9/21',
    intro: '这是整张卷子分值最高的一章。所有题都归结为一句话：<b>化行最简形，读秩，写通解</b>。练到不假思索，这一章就是稳拿的分。',
    topics: [
      {
        id: '5-1',
        no: '5.1',
        title: '齐次线性方程组与基础解系',
        tags: ['基础解系', '9/21'],
        html: `
<p>齐次组 <span class="m">Ax = 0</span>（<span class="m">A</span> 为 <span class="m">m×n</span>）永远有零解。它的解集构成一个向量空间，叫<strong>解空间</strong>，维数为</p>
<div class="formula"><span class="m">dim N(A) = n − r(A)</span></div>
<p>解空间的一组基叫<strong>基础解系</strong>，恰好含 <span class="m">n − r</span> 个线性无关的解向量。通解为</p>
<div class="formula"><span class="m">x = k<sub>1</sub>ξ<sub>1</sub> + k<sub>2</sub>ξ<sub>2</sub> + … + k<sub>n−r</sub>ξ<sub>n−r</sub></span>（<span class="m">k<sub>i</sub></span> 任意）</div>
<h4>求基础解系的标准流程</h4>
<ol>
  <li>对系数矩阵 <span class="m">A</span> 做初等行变换，化成<strong>行最简形</strong>；</li>
  <li>主元所在列对应的未知量叫<strong>主变量</strong>，其余叫<strong>自由变量</strong>；</li>
  <li>自由变量依次取 <span class="m">(1,0,…,0), (0,1,…,0), …</span>，回代求出主变量；</li>
  <li>每组解就是一个基础解系向量，写成列向量。</li>
</ol>
<div class="note"><b>结论速记</b><span class="m">r(A) = n</span> ⟹ 只有零解（无基础解系）；<span class="m">r(A) &lt; n</span> ⟹ 有非零解，基础解系含 <span class="m">n − r</span> 个向量。<br>
特别地：<span class="m">m &lt; n</span>（方程少于未知数）时必有非零解。</div>
<div class="warn"><b>基础解系不是唯一的</b>任何 <span class="m">n−r</span> 个线性无关的解都可以当基础解系。所以「求一个基础解系」类题目，答案形式可能不同，但<strong>个数必须正确</strong>，且必须线性无关。阅卷看的是维数和无关性，不是你取的哪组。</div>
<div class="tip"><b>由解反推方程</b>若已知 <span class="m">Ax = 0</span> 的基础解系是 <span class="m">ξ<sub>1</sub>, ξ<sub>2</sub></span>，则 <span class="m">A</span> 的每一行都与它们正交，即 <span class="m">A</span> 的行向量是方程组 <span class="m">ξ<sub>1</sub><sup>T</sup>y = 0, ξ<sub>2</sub><sup>T</sup>y = 0</span> 的解。这类反问题用「行向量与基础解系正交」处理最快。</div>`
      },
      {
        id: '5-2',
        no: '5.2',
        title: '非齐次线性方程组与通解结构',
        tags: ['通解', '19/21'],
        html: `
<p>对 <span class="m">Ax = b</span>，记增广矩阵 <span class="m">\bar{A} = (A | b)</span>，则</p>
<table class="tbl">
  <thead><tr><th>条件</th><th>结论</th></tr></thead>
  <tbody>
    <tr><td><span class="m">r(A) &lt; r(\bar{A})</span></td><td>无解</td></tr>
    <tr><td><span class="m">r(A) = r(\bar{A}) = n</span></td><td>有唯一解</td></tr>
    <tr><td><span class="m">r(A) = r(\bar{A}) = r &lt; n</span></td><td>有无穷多解，通解含 <span class="m">n−r</span> 个任意常数</td></tr>
  </tbody>
</table>
<h4>解的结构</h4>
<div class="formula"><span class="m">x = η<sup>*</sup> + k<sub>1</sub>ξ<sub>1</sub> + … + k<sub>n−r</sub>ξ<sub>n−r</sub></span></div>
<p><span class="m">η<sup>*</sup></span> 是 <span class="m">Ax=b</span> 的任一<strong>特解</strong>，<span class="m">ξ<sub>i</sub></span> 是对应齐次组 <span class="m">Ax=0</span> 的基础解系。<strong>非齐次通解 = 一个特解 + 齐次通解</strong>。</p>
<h4>解的三条性质</h4>
<ul>
  <li>若 <span class="m">η<sub>1</sub>, η<sub>2</sub></span> 都是 <span class="m">Ax=b</span> 的解，则 <span class="m">η<sub>1</sub> − η<sub>2</sub></span> 是 <span class="m">Ax=0</span> 的解。</li>
  <li>若 <span class="m">η</span> 是 <span class="m">Ax=b</span> 的解、<span class="m">ξ</span> 是 <span class="m">Ax=0</span> 的解，则 <span class="m">η + ξ</span> 仍是 <span class="m">Ax=b</span> 的解。</li>
  <li>若 <span class="m">η<sub>1</sub>, η<sub>2</sub></span> 都是 <span class="m">Ax=b</span> 的解，则 <span class="m">(η<sub>1</sub>+η<sub>2</sub>)/2</span> 也是解（系数和为 1 的线性组合仍是解）。</li>
</ul>
<div class="note"><b>已知若干解求通解</b>若 <span class="m">r(A)=3</span>、四元方程组，已知三个解 <span class="m">η<sub>1</sub>,η<sub>2</sub>,η<sub>3</sub></span>，则 <span class="m">η<sub>1</sub>−η<sub>3</sub></span> 与 <span class="m">η<sub>2</sub>−η<sub>3</sub></span> 是齐次解，正好凑够 <span class="m">n−r=1</span> 个时取一个即可。通解 <span class="m">= η<sub>3</sub> + k(η<sub>1</sub>−η<sub>3</sub>)</span>。这是填空题的固定套路。</div>
<div class="warn"><b>特解必须真的满足方程</b>写通解时先写 <span class="m">η<sup>*</sup></span> 再写齐次部分，且要注明 <span class="m">k</span> 为任意常数。很多同学把特解写成零向量（那是齐次组的解），整题作废。</div>`
      },
      {
        id: '5-3',
        no: '5.3',
        title: '含参方程组的解的讨论',
        tags: ['大题', '15/21'],
        html: `
<p>题型：方程（或右端项）含参数 <span class="m">a, b, λ</span>，问何时无解、有唯一解、有无穷多解，并在有解时求通解。</p>
<h4>两条路线</h4>
<table class="tbl">
  <thead><tr><th>情形</th><th>做法</th></tr></thead>
  <tbody>
    <tr><td>方程个数 = 未知数个数（方阵）</td><td>先算 <span class="m">D = |A|</span>。<span class="m">D ≠ 0</span> 唯一解；<span class="m">D = 0</span> 时把该参数值代回，用秩判断无解还是无穷多解</td></tr>
    <tr><td>方程个数 ≠ 未知数个数</td><td>直接对增广矩阵做行变换，把参数留到最后一行，再讨论</td></tr>
  </tbody>
</table>
<h4>行变换讨论的要领</h4>
<p>把 <span class="m">\bar{A}</span> 化成阶梯形后，最后一行通常形如</p>
<div class="formula"><span class="m">(0, 0, …, 0 | f(a))</span></div>
<p>若 <span class="m">f(a) ≠ 0</span> 则 <span class="m">r(A) &lt; r(\bar{A})</span>，无解；若 <span class="m">f(a) = 0</span> 则继续看非零行数 <span class="m">r</span> 与 <span class="m">n</span> 的关系。</p>
<div class="warn"><b>不要用含参的式子做除数</b>行变换时若要用 <span class="m">a−1</span> 去除某一行，必须先声明 <span class="m">a ≠ 1</span>，再单独讨论 <span class="m">a = 1</span>。直接除会漏掉一整种情况，这是含参大题最常见的扣分点。</div>
<h4>「无解」条件的另一条用法</h4>
<p><a class="qref"><span class="qref-y">2025–2026</span> 卷</a>的题：已知 <span class="m">Ax = β</span> 无解，求 <span class="m">a</span>，再求 <span class="m">A<sup>T</sup>Ax = A<sup>T</sup>β</span> 的通解。要点是：<span class="m">Ax=β</span> 无解 ⟹ <span class="m">r(A) &lt; r(A|β)</span>；而 <span class="m">A<sup>T</sup>Ax = A<sup>T</sup>β</span> 是<strong>法方程</strong>，它一定有解（最小二乘意义），且解集是 <span class="m">Ax=β</span> 的最小二乘解全体。此时 <span class="m">r(A<sup>T</sup>A) = r(A)</span>，自由度为 <span class="m">n − r(A)</span>。</p>
<div class="tip"><b>检查答案的三个动作</b>① 把通解代回原方程验算一行；② 数一数任意常数的个数是否等于 <span class="m">n−r</span>；③ 确认特解不是零向量（除非 <span class="m">b=0</span>）。三步都过，基本不会错。</div>`
      }
    ]
  }
]);
