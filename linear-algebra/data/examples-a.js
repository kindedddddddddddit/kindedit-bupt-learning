/* 例题库（一）：第 1–4 章 */
window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([
  /* ---------------- 第 1 章 ---------------- */
  {
    id: 'ex-1', no: '例 1', chapter: 'ch1', kind: 'exam',
    source: '2025–2026 学年第一学期期末 A 卷一、2',
    title: '循环三阶行列式：主对角相同、其余相同',
    question: `<p>行列式 <span class="mat det"><span class="mrow"><span><span class="m">a</span></span><span><span class="m">b</span></span><span><span class="m">b</span></span></span><span class="mrow"><span><span class="m">b</span></span><span><span class="m">a</span></span><span><span class="m">b</span></span></span><span class="mrow"><span><span class="m">b</span></span><span><span class="m">b</span></span><span><span class="m">a</span></span></span></span> = （　）</p>
<ol class="opt-list"><li><b>A.</b> <span class="m">(a+2b)(a−b)<sup>2</sup></span></li><li><b>B.</b> <span class="m">(a+b)(a−b)<sup>2</sup></span></li><li><b>C.</b> <span class="m">(a+2b)(a−b)</span></li><li><b>D.</b> <span class="m">(a−b)<sup>2</sup></span></li></ol>`,
    answer: `<p>A．<span class="m">(a+2b)(a−b)<sup>2</sup></span></p>`,
    explain: `<p>每行元素之和都是 <span class="m">a+2b</span>。把第二、三列加到第一列，提出公因子：</p>
<div class="formula left"><span class="m">D = (a+2b)<span class="mat det"><span class="mrow"><span>1</span><span><span class="m">b</span></span><span><span class="m">b</span></span></span><span class="mrow"><span>1</span><span><span class="m">a</span></span><span><span class="m">b</span></span></span><span class="mrow"><span>1</span><span><span class="m">b</span></span><span><span class="m">a</span></span></span></span></span></div>
<p>再作 <span class="m">R<sub>2</sub>−R<sub>1</sub>、R<sub>3</sub>−R<sub>1</sub></span> 得上三角，对角元为 <span class="m">1, a−b, a−b</span>，故 <span class="m">D = (a+2b)(a−b)<sup>2</sup></span>。</p>
<p><b>为什么想到加列</b>三个元素 <span class="m">a,b,b</span> 循环出现，每行和相同——这是「各行和相等」型的信号，先把和凑到一列上。</p>`
  },
  {
    id: 'ex-2', no: '例 2', chapter: 'ch1', kind: 'exam',
    source: '2013–2014 学年第一学期期末 一、1',
    title: '含 a₁₄a₄₂ 的正项',
    question: `<p>设 4 阶行列式 <span class="m">D = det(a<sub>ij</sub>)</span>，则 <span class="m">D</span> 中含有因子 <span class="m">a<sub>14</sub>a<sub>42</sub></span> 的正项是 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">a<sub>14</sub>a<sub>21</sub>a<sub>33</sub>a<sub>42</sub></span></p>`,
    explain: `<p>行列式每一项在每行、每列各取一个元素。已取 <span class="m">a<sub>14</sub></span>（第 1 行第 4 列）与 <span class="m">a<sub>42</sub></span>（第 4 行第 2 列），剩下必须取自第 2、3 行和第 1、3 列，只有两种配对：</p>
<div class="formula left"><span class="m">a<sub>14</sub>a<sub>21</sub>a<sub>33</sub>a<sub>42</sub></span>（列排列 <span class="m">4,1,3,2</span>，<span class="m">τ=3+0+1=4</span>，正）<br>
<span class="m">a<sub>14</sub>a<sub>23</sub>a<sub>31</sub>a<sub>42</sub></span>（列排列 <span class="m">4,3,1,2</span>，<span class="m">τ=3+2=5</span>，负）</div>
<p>故正项为前者。</p>
<p><b>关键动作</b>不是硬算，而是先把「剩下的行列」列全，再数逆序数定符号。</p>`
  },
  {
    id: 'ex-3', no: '例 3', chapter: 'ch1', kind: 'exam',
    source: '2020–2021 学年第一学期期末 A 卷一、4',
    title: '已知 |A|、|B|，求 |A+B|',
    question: `<p>设 4 阶方阵 <span class="m">A = (α, β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub>)</span>，<span class="m">B = (γ, β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub>)</span>，其中各列均为 4 维列向量，且 <span class="m">|A| = 4</span>，<span class="m">|B| = 1</span>，则 <span class="m">|A+B| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">40</span></p>`,
    explain: `<p>矩阵相加按列相加：<span class="m">A+B = (α+γ, 2β<sub>1</sub>, 2β<sub>2</sub>, 2β<sub>3</sub>)</span>。后三列各提出一个 2，得 <span class="m">2<sup>3</sup></span>；再用第一列的线性性拆开：</p>
<div class="formula left"><span class="m">|A+B| = 8(|α,β<sub>1</sub>,β<sub>2</sub>,β<sub>3</sub>| + |γ,β<sub>1</sub>,β<sub>2</sub>,β<sub>3</sub>|) = 8(4+1) = 40</span></div>
<p><b>易错点</b>把 <span class="m">|A+B|</span> 当成 <span class="m">|A|+|B|</span> 直接写 5。必须先按列拆、再把公共列提出来。</p>`
  },
  {
    id: 'ex-4', no: '例 4', chapter: 'ch1', kind: 'exam',
    source: '2023–2024 学年第一学期期末 A 卷一、1',
    title: '四阶循环行列式',
    question: `<p>计算 <span class="m">D = <span class="mat det"><span class="mrow"><span>1</span><span>2</span><span>3</span><span>4</span></span><span class="mrow"><span>2</span><span>3</span><span>4</span><span>1</span></span><span class="mrow"><span>3</span><span>4</span><span>1</span><span>2</span></span><span class="mrow"><span>4</span><span>1</span><span>2</span><span>3</span></span></span></span>。</p>`,
    answer: `<p><span class="m">D = 160</span></p>`,
    explain: `<p>每行、每列之和都是 10。把后三列加到第一列，提出 10，第一列变成全 1：</p>
<div class="formula left"><span class="m">D = 10<span class="mat det"><span class="mrow"><span>1</span><span>2</span><span>3</span><span>4</span></span><span class="mrow"><span>1</span><span>3</span><span>4</span><span>1</span></span><span class="mrow"><span>1</span><span>4</span><span>1</span><span>2</span></span><span class="mrow"><span>1</span><span>1</span><span>2</span><span>3</span></span></span></span></div>
<p>作 <span class="m">R<sub>2</sub>−R<sub>1</sub>、R<sub>3</sub>−R<sub>1</sub>、R<sub>4</sub>−R<sub>1</sub></span>，第一列只剩一个 1，沿第一列展开得三阶行列式，再算得 16。故 <span class="m">D = 160</span>。</p>
<p><b>提示</b>这类「1,2,3,4 循环」的行列式一定先造全 1 列，别硬展开 24 项。</p>`
  },
  {
    id: 'ex-5', no: '例 5', chapter: 'ch1', kind: 'exam',
    source: '2019–2020 学年期末 A 卷一、2',
    title: '范德蒙德型：求含参行列式',
    question: `<p>计算 <span class="m">D = <span class="mat det"><span class="mrow"><span>1</span><span>8</span><span>27</span><span><span class="m">a</span><sup>3</sup></span></span><span class="mrow"><span>1</span><span>4</span><span>9</span><span><span class="m">a</span><sup>2</sup></span></span><span class="mrow"><span>1</span><span>2</span><span>3</span><span><span class="m">a</span></span></span><span class="mrow"><span>1</span><span>1</span><span>1</span><span>1</span></span></span></span>。</p>`,
    answer: `<p><span class="m">D = 2(a−1)(a−2)(a−3)</span></p>`,
    explain: `<p>四行分别是节点 <span class="m">1,2,3,a</span> 的三次、二次、一次、零次幂。把四列按相反次序重排（共 <span class="m">4×3/2 = 6</span> 次相邻对换，符号不变），得到标准范德蒙德行列式，于是</p>
<div class="formula left"><span class="m">D = (2−1)(3−1)(a−1)(3−2)(a−2)(a−3) = 2(a−1)(a−2)(a−3)</span></div>
<p><b>符号判断</b>交换次数为偶数时不变号。若交换次数是奇数，记得补一个负号。</p>`
  },
  {
    id: 'ex-6', no: '例 6', chapter: 'ch1', kind: 'exam',
    source: '2010–2011 学年第一学期期末 A 卷二（10 分）',
    title: '四阶含参行列式：正负交错结构',
    question: `<p>计算 <span class="m">D = <span class="mat det"><span class="mrow"><span>1</span><span>−1</span><span>−1</span><span><span class="m">k</span></span></span><span class="mrow"><span>−1</span><span>1</span><span><span class="m">k</span></span><span>−1</span></span><span class="mrow"><span>−1</span><span><span class="m">k</span></span><span>1</span><span>−1</span></span><span class="mrow"><span><span class="m">k</span></span><span>−1</span><span>−1</span><span>1</span></span></span></span>。</p>`,
    answer: `<p><span class="m">D = (k−1)<sup>3</sup>(k+3)</span></p>`,
    explain: `<p>每行之和都是 <span class="m">k−3</span>。把后三列加到第一列，提出 <span class="m">k−3</span>，第一列变成全 1；再作 <span class="m">R<sub>2</sub>−R<sub>1</sub>、R<sub>3</sub>−R<sub>1</sub>、R<sub>4</sub>−R<sub>1</sub></span>，第一列只剩一个 1，沿它展开得到三阶行列式：</p>
<div class="formula left"><span class="m">D = (k−3)<span class="mat det"><span class="mrow"><span>2</span><span><span class="m">k</span>+1</span><span>0</span></span><span class="mrow"><span><span class="m">k</span>+1</span><span>2</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>2</span></span></span></span></div>
<p>该三阶行列式 <span class="m">= 2(4 − (k+1)<sup>2</sup>) = −2(k−1)(k+3)</span>，相乘得 <span class="m">D = (k−1)<sup>3</sup>(k+3)</span>。</p>
<p><b>验算</b>令 <span class="m">k = 1</span>，原行列式第一、二行互为相反数，应为 0；代入结果 <span class="m">0<sup>3</sup>·4 = 0</span> ✓。</p>`
  },
  {
    id: 'ex-7', no: '例 7', chapter: 'ch1', kind: 'exam',
    source: '2018–2019 学年期末 A 卷二（10 分）',
    title: 'n 阶「对角 + 右上角」行列式',
    question: `<p>计算 <span class="m">n</span> 阶行列式</p>
<div class="formula"><span class="m">D<sub>n</sub> = <span class="mat det"><span class="mrow"><span><span class="m">x</span></span><span>0</span><span>…</span><span>0</span><span><span class="m">y</span></span></span><span class="mrow"><span><span class="m">y</span></span><span><span class="m">x</span></span><span>…</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span><span class="m">y</span></span><span>⋱</span><span>⋮</span><span>⋮</span></span><span class="mrow"><span>⋮</span><span>⋮</span><span>⋱</span><span><span class="m">x</span></span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>…</span><span><span class="m">y</span></span><span><span class="m">x</span></span></span></span></span>（<span class="m">n ≥ 2</span>）</p>`,
    answer: `<p><span class="m">D<sub>n</sub> = x<sup>n</sup> + (−1)<sup>n−1</sup>y<sup>n</sup></span></p>`,
    explain: `<p>按定义，每行只有主对角位置 <span class="m">x</span> 与「下一行位置」<span class="m">y</span> 可能非零。若某行取了 <span class="m">y</span>，为了不重复用列，后面每一行都只能取 <span class="m">y</span>，形成一个大循环，最后第一行也必须取右上角的 <span class="m">y</span>。所以非零项只有两项：</p>
<ul>
  <li>全取主对角：<span class="m">x<sup>n</sup></span>，符号为正；</li>
  <li>全取 <span class="m">y</span>：对应列排列 <span class="m">(2,3,…,n,1)</span>，逆序数 <span class="m">n−1</span>，符号 <span class="m">(−1)<sup>n−1</sup></span>。</li>
</ul>
<p>故 <span class="m">D<sub>n</sub> = x<sup>n</sup> + (−1)<sup>n−1</sup>y<sup>n</sup></span>。</p>
<p><b>验证</b><span class="m">n=2</span> 时 <span class="m">x<sup>2</sup>−y<sup>2</sup></span>，与直接算一致。</p>`
  },
  {
    id: 'ex-8', no: '例 8', chapter: 'ch1', kind: 'exam',
    source: '2017–2018 学年期末 A 卷一、1',
    title: '用异乘变零求代数余子式之和',
    question: `<p>已知 <span class="m">D = <span class="mat det"><span class="mrow"><span><span class="m">a</span><sub>11</sub></span><span>2</span><span><span class="m">a</span><sub>31</sub></span><span>1</span></span><span class="mrow"><span><span class="m">a</span><sub>12</sub></span><span>2</span><span><span class="m">a</span><sub>32</sub></span><span>1</span></span><span class="mrow"><span><span class="m">a</span><sub>13</sub></span><span>1</span><span><span class="m">a</span><sub>33</sub></span><span>2</span></span><span class="mrow"><span><span class="m">a</span><sub>14</sub></span><span>1</span><span><span class="m">a</span><sub>34</sub></span><span>2</span></span></span> = 27</span>，第二行元素的代数余子式依次为 <span class="m">A<sub>21</sub>, A<sub>22</sub>, A<sub>23</sub>, A<sub>24</sub></span>，则 <span class="m">A<sub>21</sub> + A<sub>22</sub> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">18</span></p>`,
    explain: `<p>记 <span class="m">u = A<sub>21</sub>+A<sub>22</sub></span>，<span class="m">v = A<sub>23</sub>+A<sub>24</sub></span>。</p>
<p>按第二行展开：<span class="m">2u + v = D = 27</span>。</p>
<p>第四行元素乘第二行的代数余子式（异乘）：<span class="m">1·A<sub>21</sub> + 1·A<sub>22</sub> + 2·A<sub>23</sub> + 2·A<sub>24</sub> = 0</span>，即 <span class="m">u + 2v = 0</span>。</p>
<p>联立解得 <span class="m">v = −u/2</span>，代回 <span class="m">2u − u/2 = 27</span>，故 <span class="m">u = 18</span>。</p>
<p><b>思路</b>不逐个算余子式，而是用「展开定理 + 异乘变零」凑两个方程。</p>`
  },
  {
    id: 'ex-9', no: '例 9', chapter: 'ch1', kind: 'exam',
    source: '2013–2014 学年第一学期期末 一、2',
    title: '克拉默法则 + 范德蒙德',
    question: `<p>设方程组 <span class="m">x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> = 1</span>，<span class="m">a<sub>1</sub>x<sub>1</sub> + a<sub>2</sub>x<sub>2</sub> + a<sub>3</sub>x<sub>3</sub> = a<sub>4</sub></span>，<span class="m">a<sub>1</sub><sup>2</sup>x<sub>1</sub> + a<sub>2</sub><sup>2</sup>x<sub>2</sub> + a<sub>3</sub><sup>2</sup>x<sub>3</sub> = a<sub>4</sub><sup>2</sup></span>，其中 <span class="m">a<sub>1</sub>,a<sub>2</sub>,a<sub>3</sub>,a<sub>4</sub></span> 两两不同，则 <span class="m">x<sub>1</sub> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x<sub>1</sub> = <span class="frac"><span class="num">(a<sub>4</sub>−a<sub>2</sub>)(a<sub>4</sub>−a<sub>3</sub>)</span><span class="den">(a<sub>1</sub>−a<sub>2</sub>)(a<sub>1</sub>−a<sub>3</sub>)</span></span></span></p>`,
    explain: `<p>系数行列式是节点 <span class="m">a<sub>1</sub>,a<sub>2</sub>,a<sub>3</sub></span> 的范德蒙德行列式，因三者互异而不为零，可用克拉默法则。</p>
<p>把第一列换成右端 <span class="m">(1, a<sub>4</sub>, a<sub>4</sub><sup>2</sup>)<sup>T</sup></span>，得到的 <span class="m">D<sub>1</sub></span> 是节点 <span class="m">a<sub>4</sub>,a<sub>2</sub>,a<sub>3</sub></span> 的范德蒙德行列式。相除后公共因子 <span class="m">(a<sub>3</sub>−a<sub>2</sub>)</span> 约掉：</p>
<div class="formula left"><span class="m">x<sub>1</sub> = <span class="frac"><span class="num">D<sub>1</sub></span><span class="den">D</span></span> = <span class="frac"><span class="num">(a<sub>4</sub>−a<sub>2</sub>)(a<sub>4</sub>−a<sub>3</sub>)</span><span class="den">(a<sub>1</sub>−a<sub>2</sub>)(a<sub>1</sub>−a<sub>3</sub>)</span></span></span></div>
<p><b>注意</b>分子是「新节点减其余两个节点」，顺序不能反，否则整体多一个负号。</p>`
  },

  /* ---------------- 第 2 章 ---------------- */
  {
    id: 'ex-10', no: '例 10', chapter: 'ch2', kind: 'exam',
    source: '2023–2024 学年第一学期期末 B 卷一、3',
    title: 'A = E + αβᵀ 且 αᵀβ = 0，求 Aⁿ',
    question: `<p>设 <span class="m">A = E + αβ<sup>T</sup></span>，<span class="m">α, β</span> 为 <span class="m">n</span> 维实列向量，且 <span class="m">α<sup>T</sup>β = 0</span>，则 <span class="m">A<sup>n</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">A<sup>n</sup> = E + nαβ<sup>T</sup></span></p>`,
    explain: `<p>先看 <span class="m">αβ<sup>T</sup></span> 的平方：<span class="m">(αβ<sup>T</sup>)(αβ<sup>T</sup>) = α(β<sup>T</sup>α)β<sup>T</sup></span>。因 <span class="m">β<sup>T</sup>α = α<sup>T</sup>β = 0</span>（数），故 <span class="m">(αβ<sup>T</sup>)<sup>2</sup> = O</span>。</p>
<p><span class="m">E</span> 与任何矩阵可交换，二项式定理可用，所有二次以上项全消失：</p>
<div class="formula left"><span class="m">A<sup>n</sup> = (E + αβ<sup>T</sup>)<sup>n</sup> = E + nαβ<sup>T</sup></span></div>
<p><b>对比</b>若 <span class="m">α<sup>T</sup>β = λ ≠ 0</span>，则 <span class="m">(αβ<sup>T</sup>)<sup>2</sup> = λ αβ<sup>T</sup></span>，结果为 <span class="m">E + <span class="frac"><span class="num">(1+λ)<sup>n</sup>−1</span><span class="den">λ</span></span>αβ<sup>T</sup></span>。先看 <span class="m">λ</span> 是否为 0 是关键。</p>`
  },
  {
    id: 'ex-11', no: '例 11', chapter: 'ch2', kind: 'exam',
    source: '2018–2019 学年期末 A 卷一、2',
    title: 'A = E + ααᵀ，求 A²',
    question: `<p>已知 <span class="m">α = (1, −1, 1)<sup>T</sup></span>，<span class="m">A = E + αα<sup>T</sup></span>，则 <span class="m">A<sup>2</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">A<sup>2</sup> = <span class="mat par"><span class="mrow"><span>6</span><span>−5</span><span>5</span></span><span class="mrow"><span>−5</span><span>6</span><span>−5</span></span><span class="mrow"><span>5</span><span>−5</span><span>6</span></span></span></span></p>`,
    explain: `<p><span class="m">α<sup>T</sup>α = 1+1+1 = 3</span>，于是</p>
<div class="formula left"><span class="m">A<sup>2</sup> = E + 2αα<sup>T</sup> + α(α<sup>T</sup>α)α<sup>T</sup> = E + (2+3)αα<sup>T</sup> = E + 5αα<sup>T</sup></span></div>
<p>而 <span class="m">αα<sup>T</sup> = <span class="mat par"><span class="mrow"><span>1</span><span>−1</span><span>1</span></span><span class="mrow"><span>−1</span><span>1</span><span>−1</span></span><span class="mrow"><span>1</span><span>−1</span><span>1</span></span></span></span>，逐项加 <span class="m">E</span> 即得答案。</p>
<p><b>套路</b>秩 1 矩阵的幂：<span class="m">(αα<sup>T</sup>)<sup>k</sup> = (α<sup>T</sup>α)<sup>k−1</sup>αα<sup>T</sup></span>。算出 <span class="m">α<sup>T</sup>α</span> 这个数，整道题就完了。</p>`
  },
  {
    id: 'ex-12', no: '例 12', chapter: 'ch2', kind: 'exam',
    source: '2025–2026 学年第一学期期末 B 卷一、7',
    title: 'A* = −2A 推 A²',
    question: `<p>设 <span class="m">A</span> 为 3 阶非零方阵，<span class="m">A<sup>*</sup> = −2A</span>，则 <span class="m">A<sup>2</sup> = </span>（　）</p>
<ol class="opt-list"><li><b>A.</b> <span class="m">E</span></li><li><b>B.</b> <span class="m">4E</span></li><li><b>C.</b> <span class="m">−E</span></li><li><b>D.</b> <span class="m">−4E</span></li></ol>`,
    answer: `<p>B．<span class="m">A<sup>2</sup> = 4E</span></p>`,
    explain: `<p>两边取行列式：<span class="m">|A<sup>*</sup>| = |−2A|</span>。左边 <span class="m">|A<sup>*</sup>| = |A|<sup>3−1</sup> = |A|<sup>2</sup></span>，右边 <span class="m">(−2)<sup>3</sup>|A| = −8|A|</span>，故 <span class="m">|A|<sup>2</sup> = −8|A|</span>，得 <span class="m">|A| = −8</span>（<span class="m">A≠O</span> 排除 0）。</p>
<p>又 <span class="m">A<sup>*</sup> = |A|A<sup>−1</sup> = −8A<sup>−1</sup></span>，与 <span class="m">A<sup>*</sup> = −2A</span> 比较得 <span class="m">A<sup>−1</sup> = A/4</span>，即 <span class="m">A<sup>2</sup> = 4E</span>。</p>
<p><b>两步走</b>先用行列式定 <span class="m">|A|</span>，再用 <span class="m">A<sup>*</sup> = |A|A<sup>−1</sup></span> 建立 <span class="m">A</span> 与 <span class="m">A<sup>−1</sup></span> 的关系。</p>`
  },
  {
    id: 'ex-13', no: '例 13', chapter: 'ch2', kind: 'exam',
    source: '2023–2024 学年第一学期期末 B 卷一、6',
    title: '由矩阵多项式求逆',
    question: `<p>设矩阵 <span class="m">A</span> 满足 <span class="m">A<sup>2</sup> − A − 4E = O</span>，则 <span class="m">(A−E)<sup>−1</sup> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">(A−E)<sup>−1</sup> = <span class="frac"><span class="num">A</span><span class="den">4</span></span></span></p>`,
    explain: `<p>把等式凑成「<span class="m">(A−E)·X = E</span>」的形状：</p>
<div class="formula left"><span class="m">A<sup>2</sup> − A = 4E ⟹ A(A−E) = 4E ⟹ (A−E)·<span class="frac"><span class="num">A</span><span class="den">4</span></span> = E</span></div>
<p>所以 <span class="m">(A−E)<sup>−1</sup> = A/4</span>。</p>
<p><b>方法名</b>定义法求逆：不需要知道 <span class="m">A</span> 的具体元素，只要凑出 <span class="m">(A−E)X = kE</span>。</p>`
  },
  {
    id: 'ex-14', no: '例 14', chapter: 'ch2', kind: 'exam',
    source: '2018–2019 学年期末 B 卷一、3',
    title: '|A⁻¹+B| 与 |B⁻¹+A| 的换算',
    question: `<p>设 <span class="m">A, B</span> 为 3 阶矩阵，<span class="m">|A| = 3</span>，<span class="m">|B| = 2</span>，若 <span class="m">|A<sup>−1</sup>+B| = 2</span>，则 <span class="m">|B<sup>−1</sup>+A| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">3</span></p>`,
    explain: `<p>两边都提出公因子，化成同一个 <span class="m">|E+AB|</span>：</p>
<div class="formula left"><span class="m">|A<sup>−1</sup>+B| = |A<sup>−1</sup>(E+AB)| = <span class="frac"><span class="num">|E+AB|</span><span class="den">|A|</span></span></span>，<span class="m">|B<sup>−1</sup>+A| = <span class="frac"><span class="num">|E+AB|</span><span class="den">|B|</span></span></span></div>
<p>两式相除：<span class="m">|B<sup>−1</sup>+A| = |A<sup>−1</sup>+B|·<span class="frac"><span class="num">|A|</span><span class="den">|B|</span></span> = 2 × <span class="frac"><span class="num">3</span><span class="den">2</span></span> = 3</span>。</p>
<p><b>别硬算</b>这类题永远不要假设 <span class="m">A,B</span> 的具体元素，提公因子是唯一正路。</p>`
  },
  {
    id: 'ex-15', no: '例 15', chapter: 'ch2', kind: 'exam',
    source: '2025–2026 学年第一学期期末 B 卷二（8 分）',
    title: 'A+B = AB：先证可逆，再求 A',
    question: `<p>设 <span class="m">n</span> 阶矩阵 <span class="m">A, B</span> 满足 <span class="m">A + B = AB</span>。</p>
<p>(1) 证明 <span class="m">A−E</span> 可逆；</p>
<p>(2) 若 <span class="m">B = <span class="mat par"><span class="mrow"><span>1</span><span>−3</span><span>0</span></span><span class="mrow"><span>2</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>2</span></span></span></span>，求 <span class="m">A</span>。</p>`,
    answer: `<p>(1) 见解析；(2) <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>1/2</span><span>0</span></span><span class="mrow"><span>−1/3</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>2</span></span></span></span></p>`,
    explain: `<p><b>(1)</b> 由 <span class="m">A+B = AB</span> 得 <span class="m">AB − A − B = O</span>，两边加 <span class="m">E</span>：</p>
<div class="formula left"><span class="m">AB − A − B + E = E ⟹ (A−E)(B−E) = E</span></div>
<p>两个矩阵乘积为单位阵，故 <span class="m">A−E</span> 可逆，且 <span class="m">(A−E)<sup>−1</sup> = B−E</span>。</p>
<p><b>(2)</b> 由 <span class="m">(A−E)(B−E) = E</span> 得 <span class="m">A = E + (B−E)<sup>−1</sup></span>。计算</p>
<div class="formula left"><span class="m">B−E = <span class="mat par"><span class="mrow"><span>0</span><span>−3</span><span>0</span></span><span class="mrow"><span>2</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span>，(B−E)<sup>−1</sup> = <span class="mat par"><span class="mrow"><span>0</span><span>1/2</span><span>0</span></span><span class="mrow"><span>−1/3</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>1</span></span></span></span></div>
<p>故 <span class="m">A = E + (B−E)<sup>−1</sup> = <span class="mat par"><span class="mrow"><span>1</span><span>1/2</span><span>0</span></span><span class="mrow"><span>−1/3</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>2</span></span></span></span>。</p>
<p><b>验算</b>代回 <span class="m">A+B−AB</span>，结果为零矩阵。</p>`
  },
  {
    id: 'ex-16', no: '例 16', chapter: 'ch2', kind: 'exam',
    source: '2023–2024 学年第一学期期末 A 卷一、5',
    title: '二阶伴随的伴随',
    question: `<p>已知 <span class="m">n</span> 阶矩阵 <span class="m">A</span> 的行列式 <span class="m">|A| = 3</span>，<span class="m">A<sup>*</sup></span> 为其伴随矩阵，则 <span class="m">|(A<sup>*</sup>)<sup>*</sup>| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">3<sup>(n−1)<sup>2</sup></sup></span></p>`,
    explain: `<p>连续用两次 <span class="m">|A<sup>*</sup>| = |A|<sup>n−1</sup></span>：</p>
<div class="formula left"><span class="m">|(A<sup>*</sup>)<sup>*</sup>| = |A<sup>*</sup>|<sup>n−1</sup> = (|A|<sup>n−1</sup>)<sup>n−1</sup> = |A|<sup>(n−1)<sup>2</sup></sup> = 3<sup>(n−1)<sup>2</sup></sup></span></div>
<p><b>另法</b>直接用 <span class="m">(A<sup>*</sup>)<sup>*</sup> = |A|<sup>n−2</sup>A</span>，取行列式得 <span class="m">(|A|<sup>n−2</sup>)<sup>n</sup>|A| = |A|<sup>n(n−2)+1</sup> = |A|<sup>(n−1)<sup>2</sup></sup></span>，一致。</p>`
  },

  /* ---------------- 第 3 章 ---------------- */
  {
    id: 'ex-17', no: '例 17', chapter: 'ch3', kind: 'exam',
    source: '2013–2014 学年第一学期期末 一、5',
    title: '由顶点求三角形的高',
    question: `<p>已知三角形 <span class="m">ABC</span> 的顶点为 <span class="m">A(1,−1,2)</span>、<span class="m">B(2,1,4)</span>、<span class="m">C(0,1,3)</span>，则边 <span class="m">AB</span> 上的高 <span class="m">h = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">h = <span class="frac"><span class="num">√29</span><span class="den">3</span></span></span></p>`,
    explain: `<p>三角形面积 <span class="m">S = <span class="frac"><span class="num">1</span><span class="den">2</span></span>|<b>AB</b>×<b>AC</b>|</span>，又 <span class="m">S = <span class="frac"><span class="num">1</span><span class="den">2</span></span>|<b>AB</b>|·h</span>，所以 <span class="m">h = |<b>AB</b>×<b>AC</b>|/|<b>AB</b>|</span>。</p>
<p><span class="m"><b>AB</b> = (1,2,2)</span>，<span class="m"><b>AC</b> = (−1,2,1)</span>，叉乘</p>
<div class="formula left"><span class="m"><b>AB</b>×<b>AC</b> = <span class="mat det"><span class="mrow"><span><b>i</b></span><span><b>j</b></span><span><b>k</b></span></span><span class="mrow"><span>1</span><span>2</span><span>2</span></span><span class="mrow"><span>−1</span><span>2</span><span>1</span></span></span> = (−2,−3,4)</span>，<span class="m">|·| = √29</span>；又 <span class="m">|<b>AB</b>| = 3</span>。</div>
<p>故 <span class="m">h = √29/3</span>。</p>
<p><b>易错</b>叉乘 <span class="m"><b>j</b></span> 项前有负号，算成 <span class="m">(2,3,4)</span> 结果一样但过程会被扣分；若算成 <span class="m">(−2,3,4)</span> 则模长就错了。</p>`
  },
  {
    id: 'ex-18', no: '例 18', chapter: 'ch3', kind: 'exam',
    source: '2018–2019 学年期末 B 卷一、5',
    title: '由截距与两点求平面方程',
    question: `<p>平面 <span class="m">π</span> 在 <span class="m">x</span> 轴上的截距为 2，且过点 <span class="m">A(0,−1,0)</span> 和 <span class="m">B(2,1,3)</span>，则 <span class="m">π</span> 的方程为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">3x − 6y + 2z = 6</span></p>`,
    explain: `<p>截距为 2 意味着 <span class="m">π</span> 过点 <span class="m">C(2,0,0)</span>。于是有三点，取</p>
<div class="formula left"><span class="m"><b>CA</b> = (−2,−1,0)</span>，<span class="m"><b>CB</b> = (0,1,3)</span>，<span class="m"><b>n</b> = <b>CA</b>×<b>CB</b> = (−3,6,−2)</span></div>
<p>用法向量 <span class="m">(3,−6,2)</span> 与点 <span class="m">A(0,−1,0)</span> 写点法式：<span class="m">3x − 6(y+1) + 2z = 0</span>，即 <span class="m">3x−6y+2z = 6</span>。</p>
<p><b>验算</b>代入 <span class="m">C(2,0,0)</span> 得 6 ✓，代入 <span class="m">B(2,1,3)</span> 得 6 ✓。</p>`
  },
  {
    id: 'ex-19', no: '例 19', chapter: 'ch3', kind: 'exam',
    source: '2020–2021 学年第一学期期末 A 卷一、3',
    title: '垂直于平面的直线方程',
    question: `<p>过点 <span class="m">M<sub>0</sub>(2,3,−5)</span> 且垂直于平面 <span class="m">2x+7y−2z+5=0</span> 的直线，其标准方程为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m"><span class="frac"><span class="num">x−2</span><span class="den">2</span></span> = <span class="frac"><span class="num">y−3</span><span class="den">7</span></span> = <span class="frac"><span class="num">z+5</span><span class="den">−2</span></span></span></p>`,
    explain: `<p>直线垂直于平面，方向向量就取平面的法向量 <span class="m"><b>n</b> = (2,7,−2)</span>。代入点向式：</p>
<div class="formula left"><span class="m"><span class="frac"><span class="num">x−2</span><span class="den">2</span></span> = <span class="frac"><span class="num">y−3</span><span class="den">7</span></span> = <span class="frac"><span class="num">z−(−5)</span><span class="den">−2</span></span></span></div>
<p><b>符号提醒</b><span class="m">z − (−5) = z + 5</span>，分子写成 <span class="m">z−5</span> 是最常见的抄错。</p>`
  },
  {
    id: 'ex-20', no: '例 20', chapter: 'ch3', kind: 'exam',
    source: '2017–2018 学年期末 A 卷一、5',
    title: '直线与平面的夹角',
    question: `<p>直线 <span class="m">L: x−1 = y+2 = −z−4</span> 与平面 <span class="m">π: x−z−5=0</span> 的夹角为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">θ = arcsin <span class="frac"><span class="num">√6</span><span class="den">3</span></span></span></p>`,
    explain: `<p>由 <span class="m">x−1 = y+2 = −(z+4)</span> 读出方向向量 <span class="m"><b>s</b> = (1,1,−1)</span>；平面法向量 <span class="m"><b>n</b> = (1,0,−1)</span>。</p>
<div class="formula left"><span class="m">sin θ = <span class="frac"><span class="num">|<b>s</b>·<b>n</b>|</span><span class="den">|<b>s</b>||<b>n</b>|</span></span> = <span class="frac"><span class="num">|1+0+1|</span><span class="den">√3·√2</span></span> = <span class="frac"><span class="num">2</span><span class="den">√6</span></span> = <span class="frac"><span class="num">√6</span><span class="den">3</span></span></span></div>
<p><b>核心</b>线面夹角用 <span class="m">sin</span>，不是 <span class="m">cos</span>。写成 <span class="m">arccos(√6/3)</span> 就错了。</p>`
  },

  /* ---------------- 第 4 章 ---------------- */
  {
    id: 'ex-21', no: '例 21', chapter: 'ch4', kind: 'exam',
    source: '2023–2024 学年第一学期期末 A 卷一、7',
    title: '线性相关且两两无关，求 ab',
    question: `<p>若向量组 <span class="m">α<sub>1</sub> = (a,1,−1,1)<sup>T</sup></span>，<span class="m">α<sub>2</sub> = (1,1,b,a)<sup>T</sup></span>，<span class="m">α<sub>3</sub> = (1,a,−1,1)<sup>T</sup></span> 线性相关，且其中任意两个向量线性无关，则 <span class="m">ab = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">ab = −4</span></p>`,
    explain: `<p>三个 4 维向量相关 ⟺ 以它们为列的矩阵秩小于 3 ⟺ 所有三阶子式为零。列出三阶子式：</p>
<div class="formula left"><span class="m">−(a−1)(ab+b+2)，−(a−1)<sup>2</sup>(a+2)，(a−1)(a+b)</span></div>
<p>若 <span class="m">a = 1</span>，则 <span class="m">α<sub>1</sub> = α<sub>3</sub></span>，与「任意两个无关」矛盾，故 <span class="m">a ≠ 1</span>。于是要求</p>
<div class="formula left"><span class="m">ab+b+2 = 0，a = −2，a+b = 0</span></div>
<p>由后两式得 <span class="m">a = −2, b = 2</span>，代回第一式 <span class="m">−4+2+2 = 0</span> ✓。故 <span class="m">ab = −4</span>。</p>
<p><b>关键</b>「两两无关」这个附加条件用来排除 <span class="m">a=1</span> 的伪解，不能漏。</p>`
  },
  {
    id: 'ex-22', no: '例 22', chapter: 'ch4', kind: 'exam',
    source: '2020–2021 学年第一学期期末 A 卷六（12 分）',
    title: '相邻和向量组的相关性',
    question: `<p>已知向量组 <span class="m">α<sub>1</sub>, α<sub>2</sub>, …, α<sub>s</sub></span>（<span class="m">s ≥ 1</span>）线性无关，讨论向量组 <span class="m">α<sub>1</sub>+α<sub>2</sub>, α<sub>2</sub>+α<sub>3</sub>, …, α<sub>s</sub>+α<sub>1</sub></span> 的线性相关性。</p>`,
    answer: `<p><span class="m">s</span> 为奇数时线性无关；<span class="m">s</span> 为偶数时线性相关。</p>`,
    explain: `<p>记新向量组为 <span class="m">β<sub>i</sub> = α<sub>i</sub> + α<sub>i+1</sub></span>（<span class="m">α<sub>s+1</sub> = α<sub>1</sub></span>），系数矩阵</p>
<div class="formula left"><span class="m">C = <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>…</span><span>0</span><span>1</span></span><span class="mrow"><span>1</span><span>1</span><span>…</span><span>0</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span>⋱</span><span>⋮</span><span>⋮</span></span><span class="mrow"><span>⋮</span><span>⋮</span><span>⋱</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>…</span><span>1</span><span>1</span></span></span></span></div>
<p>这是循环矩阵，行列式为 <span class="m">1 + (−1)<sup>s+1</sup></span>：<span class="m">s</span> 为奇数时等于 2，<span class="m">s</span> 为偶数时等于 0。</p>
<p>由于 <span class="m">α</span> 组无关，<span class="m">β</span> 组的相关性完全由 <span class="m">|C|</span> 决定：<span class="m">|C| ≠ 0</span> 则无关，<span class="m">|C| = 0</span> 则相关。</p>
<p><b>另一种说法</b><span class="m">s</span> 为偶数时，<span class="m">β<sub>1</sub> − β<sub>2</sub> + β<sub>3</sub> − … − β<sub>s</sub> = 0</span>，直接给出非平凡线性关系。</p>`
  },
  {
    id: 'ex-23', no: '例 23', chapter: 'ch4', kind: 'exam',
    source: '2018–2019 学年期末 B 卷一、7',
    title: '三阶行列式判相关',
    question: `<p>已知 <span class="m">α<sub>1</sub> = (1,1,2)<sup>T</sup></span>，<span class="m">α<sub>2</sub> = (−3,2,1)<sup>T</sup></span>，<span class="m">α<sub>3</sub> = (1,6,a)<sup>T</sup></span>，当 <span class="m">a = </span><b class="blank">____</b> 时，三者线性相关。</p>`,
    answer: `<p><span class="m">a = 9</span></p>`,
    explain: `<p>三个三维向量，行列式为零即相关：</p>
<div class="formula left"><span class="m"><span class="mat det"><span class="mrow"><span>1</span><span>−3</span><span>1</span></span><span class="mrow"><span>1</span><span>2</span><span>6</span></span><span class="mrow"><span>2</span><span>1</span><span><span class="m">a</span></span></span></span> = 5a − 45</span></div>
<p>令 <span class="m">5a−45 = 0</span>，得 <span class="m">a = 9</span>。</p>
<p><b>注意</b>「个数 = 维数」时才能用行列式。若是四个三维向量，必须用秩。</p>`
  },
  {
    id: 'ex-24', no: '例 24', chapter: 'ch4', kind: 'exam',
    source: '2023–2024 学年第一学期期末 A 卷三（12 分）',
    title: '求极大无关组并线性表示',
    question: `<p>已知 <span class="m">α<sub>1</sub> = (1,1,1,1)<sup>T</sup></span>，<span class="m">α<sub>2</sub> = (2,3,4,3)<sup>T</sup></span>，<span class="m">α<sub>3</sub> = (1,0,−1,0)<sup>T</sup></span>，<span class="m">α<sub>4</sub> = (1,3,6,4)<sup>T</sup></span>。求该向量组的一个极大无关组，并把不在其中的向量用极大无关组线性表示。</p>`,
    answer: `<p>极大无关组为 <span class="m">{α<sub>1</sub>, α<sub>2</sub>, α<sub>4</sub>}</span>，且 <span class="m">α<sub>3</sub> = 3α<sub>1</sub> − α<sub>2</sub></span>。</p>`,
    explain: `<p>按列摆成矩阵，只做初等行变换：</p>
<div class="formula left"><span class="m">A = (α<sub>1</sub>,α<sub>2</sub>,α<sub>3</sub>,α<sub>4</sub>) ⟶ <span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>3</span><span>0</span></span><span class="mrow"><span>0</span><span>1</span><span>−1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>0</span><span>1</span></span><span class="mrow"><span>0</span><span>0</span><span>0</span><span>0</span></span></span></span></div>
<p>主元在第 1、2、4 列，故 <span class="m">{α<sub>1</sub>, α<sub>2</sub>, α<sub>4</sub>}</span> 是一个极大无关组，秩为 3。行最简形第 3 列为 <span class="m">(3,−1,0)<sup>T</sup></span>，直接读出</p>
<div class="formula left"><span class="m">α<sub>3</sub> = 3α<sub>1</sub> − α<sub>2</sub></span></div>
<p><b>为什么只做行变换</b>行变换保持列之间的线性关系；一旦做列变换，主元列就不再对应原来的 <span class="m">α<sub>i</sub></span>。</p>`
  },
  {
    id: 'ex-25', no: '例 25', chapter: 'ch4', kind: 'exam',
    source: '2018–2019 学年期末 B 卷一、6',
    title: '求向量在给定基下的坐标',
    question: `<p><span class="m">R<sup>3</sup></span> 中向量 <span class="m">β = (1,−1,2)<sup>T</sup></span> 在基 <span class="m">α<sub>1</sub> = (1,0,0)<sup>T</sup></span>，<span class="m">α<sub>2</sub> = (1,1,0)<sup>T</sup></span>，<span class="m">α<sub>3</sub> = (1,1,1)<sup>T</sup></span> 下的坐标为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">(2, −3, 2)<sup>T</sup></span></p>`,
    explain: `<p>设 <span class="m">β = x<sub>1</sub>α<sub>1</sub> + x<sub>2</sub>α<sub>2</sub> + x<sub>3</sub>α<sub>3</sub></span>，按分量列方程：</p>
<div class="formula left"><span class="m">x<sub>1</sub>+x<sub>2</sub>+x<sub>3</sub> = 1；x<sub>2</sub>+x<sub>3</sub> = −1；x<sub>3</sub> = 2</span></div>
<p>回代得 <span class="m">x<sub>3</sub>=2</span>，<span class="m">x<sub>2</sub> = −3</span>，<span class="m">x<sub>1</sub> = 2</span>。坐标为 <span class="m">(2,−3,2)<sup>T</sup></span>。</p>
<p><b>矩阵写法</b><span class="m">(α<sub>1</sub>,α<sub>2</sub>,α<sub>3</sub>)x = β</span>，该矩阵是上三角，从下往上回代最快。</p>`
  },
  {
    id: 'ex-26', no: '例 26', chapter: 'ch4', kind: 'exam',
    source: '2025–2026 学年第一学期期末 A 卷一、5',
    title: '线性表示与「不能表示」的推理',
    question: `<p>设向量 <span class="m">β</span> 可由向量组 <span class="m">α<sub>1</sub>,…,α<sub>m</sub></span> 线性表示，但不能由 <span class="m">(I): α<sub>1</sub>,…,α<sub>m−1</sub></span> 线性表示。已知向量组 <span class="m">(II): α<sub>1</sub>,…,α<sub>m−1</sub>,β</span>，则（　）</p>
<ol class="opt-list"><li><b>A.</b> <span class="m">α<sub>m</sub></span> 既不能由 (I) 表示，也不能由 (II) 表示</li><li><b>B.</b> <span class="m">α<sub>m</sub></span> 不能由 (I) 表示，但可由 (II) 表示</li><li><b>C.</b> <span class="m">α<sub>m</sub></span> 可由 (I) 表示，也可由 (II) 表示</li><li><b>D.</b> <span class="m">α<sub>m</sub></span> 可由 (I) 表示，但不能由 (II) 表示</li></ol>`,
    answer: `<p>B</p>`,
    explain: `<p>设 <span class="m">β = k<sub>1</sub>α<sub>1</sub> + … + k<sub>m</sub>α<sub>m</sub></span>。若 <span class="m">k<sub>m</sub> = 0</span>，则 <span class="m">β</span> 可由 (I) 表示，矛盾，故 <span class="m">k<sub>m</sub> ≠ 0</span>。于是</p>
<div class="formula left"><span class="m">α<sub>m</sub> = <span class="frac"><span class="num">1</span><span class="den">k<sub>m</sub></span></span>(β − k<sub>1</sub>α<sub>1</sub> − … − k<sub>m−1</sub>α<sub>m−1</sub>)</span></div>
<p>说明 <span class="m">α<sub>m</sub></span> 可由 (II) 表示。若 <span class="m">α<sub>m</sub></span> 也能由 (I) 表示，则 <span class="m">β</span> 可由 (I) 表示，矛盾。故 B。</p>
<p><b>思路</b>这类题不需要算，关键是抓住「表示系数中 <span class="m">α<sub>m</sub></span> 的系数必须非零」。</p>`
  }
]);
