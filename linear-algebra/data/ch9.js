/* 第 9 章 线性空间与线性变换 */
window.LA_CHAPTERS = (window.LA_CHAPTERS || []).concat([
  {
    id: 'ch9',
    no: '09',
    title: '线性空间与线性变换',
    summary: '线性空间与子空间的判定、基变换与坐标变换、线性变换的矩阵表示、欧氏空间。',
    exam: '子空间判定 2/21，过渡矩阵 1/21，线性变换 1/21',
    intro: '这一章是「抽象版」的前八章：把 <span class="m">R<sup>n</sup></span> 换成任意线性空间，把矩阵换成线性变换。考点少、分值低，把定义和过渡矩阵的公式记住即可。',
    topics: [
      {
        id: '9-1',
        no: '9.1',
        title: '线性空间与子空间的判定',
        tags: ['定义', '2/21'],
        html: `
<p>设 <span class="m">V</span> 是非空集合，<span class="m">F</span> 是数域，若在 <span class="m">V</span> 上定义了加法与数乘，且满足八条公理（加法交换、结合、有零元、有负元；数乘结合、单位元；两条分配律），则称 <span class="m">V</span> 是 <span class="m">F</span> 上的<strong>线性空间</strong>。</p>
<h4>子空间的三条判据</h4>
<p><span class="m">W ⊆ V</span> 是子空间 ⟺ 非空，且对加法与数乘封闭：</p>
<div class="formula left"><span class="m">α, β ∈ W ⟹ α + β ∈ W</span>；<span class="m">α ∈ W, k ∈ F ⟹ kα ∈ W</span></div>
<p>等价于：<span class="m">α, β ∈ W, k, l ∈ F ⟹ kα + lβ ∈ W</span>。</p>
<h4>常见判定结论</h4>
<table class="tbl">
  <thead><tr><th>集合</th><th>是否线性空间</th><th>原因</th></tr></thead>
  <tbody>
    <tr><td>全体 <span class="m">m×n</span> 实矩阵（按矩阵加法与数乘）</td><td>是</td><td>八条公理逐条成立</td></tr>
    <tr><td>次数小于 <span class="m">n</span> 的多项式（含零多项式）</td><td>是</td><td>维数为 <span class="m">n</span>，基为 <span class="m">1, x, …, x<sup>n−1</sup></span></td></tr>
    <tr><td>次数<strong>等于</strong> <span class="m">n</span> 的多项式</td><td>否</td><td>两个 <span class="m">n</span> 次多项式相加可能降次，不封闭</td></tr>
    <tr><td><span class="m">{x | Ax = 0}</span></td><td>是</td><td>齐次方程组的解空间</td></tr>
    <tr><td><span class="m">{x | Ax = b}, b ≠ 0</span></td><td>否</td><td>不含零元，对加法不封闭</td></tr>
  </tbody>
</table>
<div class="warn"><b>「次数小于 <span class="m">n</span>」与「次数等于 <span class="m">n</span>」是两回事</b>前者含零多项式，构成 <span class="m">n</span> 维空间；后者不含零元，连加法都不封闭，不是线性空间。2012–2013 卷 A、B 两套都考了这个点。</div>
<div class="tip"><b>最快的否定方法</b>先看集合里有没有零元。没有零元（如 <span class="m">Ax=b, b≠0</span>、正定矩阵全体）一定不是线性空间。这条能秒杀大部分判断题。</div>`
      },
      {
        id: '9-2',
        no: '9.2',
        title: '基变换与坐标变换',
        tags: ['过渡矩阵'],
        html: `
<p>设 <span class="m">α<sub>1</sub>,…,α<sub>n</sub></span> 与 <span class="m">β<sub>1</sub>,…,β<sub>n</sub></span> 是同一空间的两组基，若</p>
<div class="formula"><span class="m">(β<sub>1</sub>, β<sub>2</sub>, …, β<sub>n</sub>) = (α<sub>1</sub>, α<sub>2</sub>, …, α<sub>n</sub>) P</span></div>
<p>则 <span class="m">P</span> 是从基 <span class="m">α</span> 到基 <span class="m">β</span> 的<strong>过渡矩阵</strong>，且 <span class="m">P</span> 可逆。求法：对 <span class="m">(α<sub>1</sub>…α<sub>n</sub> | β<sub>1</sub>…β<sub>n</sub>)</span> 作初等行变换，左边化为 <span class="m">E</span>，右边即为 <span class="m">P</span>。</p>
<h4>坐标变换</h4>
<p>若向量 <span class="m">ξ</span> 在旧基下坐标为 <span class="m">x</span>、在新基下坐标为 <span class="m">y</span>，则</p>
<div class="formula"><span class="m">x = P y</span>，即 <span class="m">y = P<sup>−1</sup> x</span></div>
<div class="note"><b>方向记忆法</b><span class="m">(β) = (α)P</span> 说的是「新基用旧基表示」，而 <span class="m">x = Py</span> 说的是「旧坐标用新坐标表示」。两个式子的 <span class="m">P</span> 在同一侧，所以好记：<strong>基怎么换，坐标就反着换</strong>。</div>
<div class="warn"><b>过渡矩阵不是坐标变换矩阵</b>题目问「<span class="m">β</span> 基到 <span class="m">α</span> 基的过渡矩阵」时，答案是 <span class="m">P<sup>−1</sup></span>，不是 <span class="m">P</span>。看清问的方向。</div>
<h4>验证两组向量都是基</h4>
<p>证明 <span class="m">β<sub>1</sub>,β<sub>2</sub>,β<sub>3</sub></span> 也是基：只需说明 <span class="m">P</span> 可逆（<span class="m">|P| ≠ 0</span>）。因为 <span class="m">β</span> 组是 <span class="m">α</span> 组的可逆线性组合，线性无关性保持不变。这是 2025–2026 卷 12 分题的第 (2) 问。</p>`
      },
      {
        id: '9-3',
        no: '9.3',
        title: '线性变换及其矩阵表示',
        tags: ['换基'],
        html: `
<p>映射 <span class="m">T: V → V</span> 若满足 <span class="m">T(kα + lβ) = kT(α) + lT(β)</span>，则称<strong>线性变换</strong>。</p>
<h4>矩阵表示</h4>
<p>取定基 <span class="m">α<sub>1</sub>,…,α<sub>n</sub></span>，把每个基向量的像用该基表示：</p>
<div class="formula"><span class="m">T(α<sub>j</sub>) = Σ<sub>i</sub> a<sub>ij</sub> α<sub>i</sub></span>，矩阵 <span class="m">A = (a<sub>ij</sub>)</span> 就是 <span class="m">T</span> 在该基下的矩阵</div>
<p>于是 <span class="m">T</span> 作用在向量上等价于矩阵乘坐标：<span class="m">T(ξ)</span> 的坐标是 <span class="m">Ax</span>。</p>
<h4>换基后的矩阵</h4>
<p>若从旧基到新基的过渡矩阵为 <span class="m">P</span>，<span class="m">T</span> 在旧基下矩阵为 <span class="m">A</span>、新基下为 <span class="m">B</span>，则</p>
<div class="formula"><span class="m">B = P<sup>−1</sup> A P</span></div>
<p>即「同一个线性变换在不同基下的矩阵<strong>相似</strong>」。这句话把第 6 章的相似理论与本章接上了：找一组基使矩阵对角化，就是找特征向量作基。</p>
<div class="note"><b>一个常见问法</b>「<span class="m">y = Ax</span>，另取基 <span class="m">β</span>，坐标变为 <span class="m">x̃, ỹ</span>，且 <span class="m">ỹ = Bx̃</span>，问 <span class="m">A</span> 与 <span class="m">B</span> 的关系」——答：<span class="m">B = P<sup>−1</sup>AP</span>，<span class="m">P</span> 为过渡矩阵。理由是把 <span class="m">x = Px̃</span>、<span class="m">y = Pỹ</span> 代入 <span class="m">y = Ax</span> 即得。</div>
<div class="warn"><b>矩阵的列是「像的坐标」</b>构造 <span class="m">A</span> 时，第 <span class="m">j</span> 列是 <span class="m">T(α<sub>j</sub>)</span> 的坐标，不是 <span class="m">α<sub>j</sub></span> 的像本身（在 <span class="m">R<sup>n</sup></span> 标准基下两者恰好相同，容易养成坏习惯）。</div>`
      },
      {
        id: '9-4',
        no: '9.4',
        title: '欧氏空间与度量矩阵',
        tags: ['Gram 矩阵'],
        html: `
<p>定义了内积的实线性空间叫<strong>欧氏空间</strong>。内积满足对称性、对第一变元的线性性、正定性。</p>
<h4>度量矩阵（Gram 矩阵）</h4>
<p>取基 <span class="m">α<sub>1</sub>,…,α<sub>n</sub></span>，令 <span class="m">g<sub>ij</sub> = (α<sub>i</sub>, α<sub>j</sub>)</span>，矩阵 <span class="m">G = (g<sub>ij</sub>)</span> 叫度量矩阵。它是对称矩阵，且</p>
<div class="formula"><span class="m">(ξ, η) = x<sup>T</sup> G y</span>（<span class="m">x, y</span> 为两向量的坐标）</div>
<h4>核心结论</h4>
<div class="note"><b>向量组线性无关 ⟺ Gram 行列式非零</b>若 <span class="m">α<sub>1</sub>,…,α<sub>m</sub></span> 线性无关，则其 Gram 矩阵的行列式 <span class="m">|G| ≠ 0</span>；事实上 <span class="m">G</span> 还是正定的。证明思路：对任意 <span class="m">x ≠ 0</span>，<span class="m">x<sup>T</sup>Gx = |Σx<sub>i</sub>α<sub>i</sub>|<sup>2</sup> &gt; 0</span>（因为组合非零），故 <span class="m">G</span> 正定，行列式大于 0。</div>
<p>这道 6 分证明题（2012–2013 卷 A 卷第八题）几乎是本章唯一会出的大题，把「<span class="m">x<sup>T</sup>Gx</span> 是组合长度的平方」这一步写出来就基本满分。</p>
<div class="warn"><b>Gram 矩阵正定，但一般对称矩阵不一定</b>Gram 矩阵的特殊性来自它是「内积的坐标化」。不要把它和任意对称矩阵混为一谈。</div>
<div class="tip"><b>与二次型的联系</b><span class="m">(ξ,ξ) = x<sup>T</sup>Gx</span> 本身就是一个二次型。所以「度量矩阵正定」与「二次型正定」是同一件事的两种说法。</div>`
      }
    ]
  }
]);
