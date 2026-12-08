/* 第 6 章 特征值与特征向量 */
window.LA_CHAPTERS = (window.LA_CHAPTERS || []).concat([
  {
    id: 'ch6',
    no: '06',
    title: '特征值与特征向量',
    summary: '特征多项式、特征值的性质、相似不变量、相似对角化与矩阵的幂。',
    exam: '矩阵多项式及其特征值 15/21，特征值计算 8/21，对角化 7/21',
    intro: `<div class="hook">
<p class="hook-q"><span class="hook-tag">从哪来</span>矩阵乘向量，几何上是把空间「揉」了一下：拉长、压扁、旋转、剪切。揉完之后，绝大多数向量的方向都变了。可是——<b>有没有一些向量，方向纹丝不动，只是长度变了？</b></p>
<figure class="fig">
<svg viewBox="0 0 400 250" role="img" aria-label="线性变换把单位圆变成椭圆，特征向量方向不变">
<g transform="translate(105,125)">
<circle class="ink" cx="0" cy="0" r="52" fill="none" stroke-dasharray="4 3"/>
<line class="ax" x1="-72" y1="0" x2="72" y2="0"/><line class="ax" x1="0" y1="-72" x2="0" y2="72"/>
<line class="acc" x1="0" y1="0" x2="66" y2="-42"/><circle class="dot" cx="66" cy="-42" r="3"/>
<line class="warn" x1="0" y1="0" x2="-34" y2="-40"/><circle class="dot-w" cx="-34" cy="-40" r="3"/>
<text class="lbl" x="-66" y="-58">变换前</text>
</g>
<path class="ink" d="M 208 125 L 236 125" stroke-width="1.6"/><polygon points="240,125 232,121 232,129" fill="var(--ink)"/>
<text class="lbl" x="208" y="112">A</text>
<g transform="translate(315,125)">
<ellipse class="ink" cx="0" cy="0" rx="46" ry="20" transform="rotate(-24)"/>
<line class="ax" x1="-70" y1="0" x2="70" y2="0"/><line class="ax" x1="0" y1="-62" x2="0" y2="62"/>
<line class="acc" x1="0" y1="0" x2="62" y2="-28"/><circle class="dot" cx="62" cy="-28" r="3"/>
<line class="warn" x1="0" y1="0" x2="-20" y2="-44"/><circle class="dot-w" cx="-20" cy="-44" r="3"/>
<text class="lbl" x="-40" y="-58">变换后</text>
<text class="lbl-ink" x="66" y="-24">λ₁</text><text class="lbl-ink" x="-32" y="-48">λ₂</text>
</g>
</svg>
<figcaption>单位圆被 <span class="m">A</span> 揉成椭圆。椭圆的两条轴，就是那两个「只变长度、不变方向」的方向——它们叫<b>特征向量</b>，长度倍数叫<b>特征值</b>。椭圆的长短轴互相垂直（<span class="m">A</span> 对称时），这正是「实对称矩阵一定能正交对角化」的几何来源。</figcaption>
</figure>
<p class="hook-a"><span class="hook-tag">记住这一句</span><b><span class="m">Ax = λx</span> 的意思是：<span class="m">A</span> 在这个方向上只是「拉伸 <span class="m">λ</span> 倍」。</b>由此可以直接推出后面所有性质：<span class="m">A<sup>2</sup>x = λ<sup>2</sup>x</span>（拉伸两次）、<span class="m">A<sup>−1</sup>x = λ<sup>−1</sup>x</span>（拉伸的逆）、<span class="m">f(A)x = f(λ)x</span>（任何多项式）。<span class="m">λ = 0</span> 意味着这个方向被压成一点，矩阵不可逆。</p>
</div>`,
    topics: [
      {
        id: '6-1',
        no: '6.1',
        title: '特征值与特征向量的计算与性质',
        tags: ['特征多项式', '8/21'],
        html: `
<p>若存在数 <span class="m">λ</span> 与非零向量 <span class="m">x</span> 使</p>
<div class="formula"><span class="m">Ax = λx</span>（<span class="m">x ≠ 0</span>）</div>
<p>则 <span class="m">λ</span> 是 <span class="m">A</span> 的<strong>特征值</strong>，<span class="m">x</span> 是对应的<strong>特征向量</strong>。移项得 <span class="m">(λE − A)x = 0</span>，要有非零解必须</p>
<div class="formula"><span class="m">|λE − A| = 0</span>（特征方程）</div>
<h4>求法三步</h4>
<ol>
  <li>算特征多项式 <span class="m">|λE − A|</span>，解出全部特征值（含重数）；</li>
  <li>对每个 <span class="m">λ<sub>i</sub></span>，解齐次组 <span class="m">(λ<sub>i</sub>E − A)x = 0</span>；</li>
  <li>取基础解系，即该特征值对应的全部线性无关特征向量。</li>
</ol>
<h4>必须记住的性质</h4>
<div class="formula left">
<span class="m">λ<sub>1</sub> + λ<sub>2</sub> + … + λ<sub>n</sub> = tr(A) = a<sub>11</sub> + a<sub>22</sub> + … + a<sub>nn</sub></span><br>
<span class="m">λ<sub>1</sub>λ<sub>2</sub>…λ<sub>n</sub> = |A|</span>
</div>
<p>这两条是「已知特征值求矩阵中参数」的钥匙：<span class="m">tr</span> 定和，<span class="m">|A|</span> 定积。</p>
<h4>派生矩阵的特征值</h4>
<table class="tbl">
  <thead><tr><th>矩阵</th><th>特征值</th><th>特征向量</th></tr></thead>
  <tbody>
    <tr><td><span class="m">kA</span></td><td><span class="m">kλ</span></td><td>不变</td></tr>
    <tr><td><span class="m">A<sup>m</sup></span></td><td><span class="m">λ<sup>m</sup></span></td><td>不变</td></tr>
    <tr><td><span class="m">f(A)</span></td><td><span class="m">f(λ)</span></td><td>不变</td></tr>
    <tr><td><span class="m">A<sup>−1</sup></span></td><td><span class="m">1/λ</span>（<span class="m">λ≠0</span>）</td><td>不变</td></tr>
    <tr><td><span class="m">A<sup>*</sup></span></td><td><span class="m">|A|/λ</span></td><td>不变</td></tr>
    <tr><td><span class="m">A<sup>T</sup></span></td><td><span class="m">λ</span></td><td><strong>会变</strong></td></tr>
  </tbody>
</table>
<div class="note"><b>一条极好用的推论</b><span class="m">|A + kE| = ∏(λ<sub>i</sub> + k)</span>。因为 <span class="m">A + kE</span> 的特征值是 <span class="m">λ<sub>i</sub> + k</span>，行列式等于特征值之积。同理 <span class="m">|A<sup>2</sup> − A + E| = ∏(λ<sub>i</sub><sup>2</sup> − λ<sub>i</sub> + 1)</span>。这类题不用求特征向量，几秒钟出答案。</div>
<div class="warn"><b>不同特征值的特征向量一定无关，但同一特征值的要自己筛</b>一个特征值可能对应多个线性无关的特征向量（重根时），必须解方程组取基础解系，不能凭感觉写一个。</div>`
      },
      {
        id: '6-2',
        no: '6.2',
        title: '相似矩阵与相似不变量',
        tags: ['相似', '6/21'],
        html: `
<p>若存在可逆矩阵 <span class="m">P</span> 使</p>
<div class="formula"><span class="m">P<sup>−1</sup>AP = B</span></div>
<p>则称 <span class="m">A</span> 与 <span class="m">B</span> <strong>相似</strong>，记 <span class="m">A ~ B</span>。相似是一种等价关系。</p>
<h4>相似不变量（必背）</h4>
<p>相似矩阵有相同的：<strong>特征多项式、特征值（含重数）、行列式、迹、秩</strong>。但<strong>特征向量不同</strong>。</p>
<div class="note"><b>由相似求参数</b>已知 <span class="m">A ~ B</span>，且 <span class="m">B</span> 是对角阵，则 <span class="m">B</span> 的对角元就是 <span class="m">A</span> 的全部特征值。于是可以用 <span class="m">tr(A) = tr(B)</span>、<span class="m">|A| = |B|</span> 列两个方程解两个参数。<a class="qref"><span class="qref-y">2014–2015</span> 卷</a>的「<span class="m">A</span> 与对角阵相似，求 <span class="m">a, b</span>」就是这么做。</div>
<h4>相似 vs 等价 vs 合同</h4>
<table class="tbl">
  <thead><tr><th>关系</th><th>定义</th><th>不变量</th></tr></thead>
  <tbody>
    <tr><td>等价</td><td><span class="m">PAQ = B</span>（<span class="m">P,Q</span> 可逆）</td><td>秩（同型时秩相等即等价）</td></tr>
    <tr><td>相似</td><td><span class="m">P<sup>−1</sup>AP = B</span></td><td>秩、行列式、迹、特征值</td></tr>
    <tr><td>合同</td><td><span class="m">C<sup>T</sup>AC = B</span>（<span class="m">C</span> 可逆）</td><td>秩、正负惯性指数（实对称）</td></tr>
  </tbody>
</table>
<p>关系：<strong>相似 ⟹ 等价</strong>；对实对称矩阵，<strong>相似 ⟹ 合同</strong>（因为可取正交的 <span class="m">P</span>，此时 <span class="m">P<sup>−1</sup> = P<sup>T</sup></span>）。但合同不蕴含相似（如 <span class="m">E</span> 与 <span class="m">2E</span> 合同但不相似）。</p>
<div class="warn"><b>相似 ≠ 合同</b>对一般的非对称矩阵，相似与合同没有包含关系。只有实对称矩阵这两者才在「正交对角化」这条路上重合。<a class="qref"><span class="qref-y">2025–2026</span> 卷</a>有一道 6 分的论述题专门考这个区别。</div>`
      },
      {
        id: '6-3',
        no: '6.3',
        title: '相似对角化与矩阵的幂',
        tags: ['对角化', '大题'],
        html: `
<p><span class="m">A</span> 可对角化 ⟺ 存在可逆 <span class="m">P</span> 使 <span class="m">P<sup>−1</sup>AP = Λ</span>（对角阵）⟺ <span class="m">A</span> 有 <span class="m">n</span> 个线性无关的特征向量。</p>
<h4>两个判别准则</h4>
<ul>
  <li><strong>充分条件</strong>：<span class="m">n</span> 个特征值互不相同 ⟹ 必可对角化（但不是必要）。</li>
  <li><strong>充要条件</strong>：对每个重根 <span class="m">λ<sub>i</sub></span>，几何重数 <span class="m">n − r(λ<sub>i</sub>E − A)</span> 等于代数重数（它在特征多项式里的重数）。</li>
  <li><strong>实对称矩阵一定可以正交对角化</strong>，且不同特征值的特征向量自动正交。</li>
</ul>
<h4>操作流程</h4>
<ol>
  <li>求全部特征值；</li>
  <li>对每个特征值求基础解系，凑齐 <span class="m">n</span> 个无关特征向量；</li>
  <li>令 <span class="m">P = (p<sub>1</sub>, p<sub>2</sub>, …, p<sub>n</sub>)</span>，则 <span class="m">Λ = diag(λ<sub>1</sub>, …, λ<sub>n</sub>)</span>，<strong>顺序必须与列一一对应</strong>；</li>
  <li>需要正交矩阵时，再把每个特征值内部的向量做施密特正交化并单位化。</li>
</ol>
<h4>用对角化求幂</h4>
<div class="formula"><span class="m">A<sup>k</sup> = P Λ<sup>k</sup> P<sup>−1</sup> = P diag(λ<sub>1</sub><sup>k</sup>, …, λ<sub>n</sub><sup>k</sup>) P<sup>−1</sup></span></div>
<div class="note"><b>不用求 P<sup>−1</sup> 的写法</b>若 <span class="m">A = PΛP<sup>−1</sup></span>，则 <span class="m">A<sup>k</sup> = PΛ<sup>k</sup>P<sup>−1</sup></span>，而 <span class="m">P<sup>−1</sup></span> 可由 <span class="m">P<sup>−1</sup>P = E</span> 现算。考场上更稳的做法是设 <span class="m">A<sup>k</sup> = PΛ<sup>k</sup>Q</span>，用 <span class="m">QP = E</span> 解出 <span class="m">Q</span>。</div>
<div class="warn"><b>「有重根」不等于「不可对角化」</b>重根也可能可对角化，判据是几何重数是否等于代数重数。例如 <span class="m">A = diag(1,1,2)</span> 有二重根 1，但它本来就是对角的。反过来，<span class="m">[[1,1],[0,1]]</span> 二重根 1 但只有一个无关特征向量，不可对角化。</div>
<div class="tip"><b>已知 <span class="m">Aα<sub>i</sub> = λ<sub>i</sub>α<sub>i</sub></span> 直接写对角化</b>若题目给了三个特征向量与对应特征值，且 <span class="m">P = (α<sub>3</sub>, α<sub>1</sub>, α<sub>2</sub>)</span>，则 <span class="m">P<sup>−1</sup>AP = diag(λ<sub>3</sub>, λ<sub>1</sub>, λ<sub>2</sub>)</span>——<strong>列的次序决定对角元的次序</strong>，不用真去乘。</div>`
      }
    ]
  }
]);
