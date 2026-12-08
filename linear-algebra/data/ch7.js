/* 第 7 章 二次型 */
window.LA_CHAPTERS = (window.LA_CHAPTERS || []).concat([
  {
    id: 'ch7',
    no: '07',
    title: '二次型',
    summary: '内积与正交化、实对称矩阵的对角化、二次型的标准形、惯性定理与正定性。',
    exam: '二次型的矩阵与标准形 18/21，正交对角化 15/21，施密特正交化 7/21',
    intro: `<div class="hook">
<p class="hook-q"><span class="hook-tag">从哪来</span>把二次曲线 <span class="m">ax<sup>2</sup> + bxy + cy<sup>2</sup> = 1</span> 画出来，会发现它是个<b>歪着的</b>椭圆（或双曲线）。歪，是因为有 <span class="m">xy</span> 这一项——两个坐标轴被"混"在一起了。想看清它到底是椭圆还是双曲线、长短轴多长，就得把坐标系转到跟它对齐。</p>
<figure class="fig">
<svg viewBox="0 0 400 220" role="img" aria-label="含 xy 项的二次曲线经过旋转变成标准形">
<g transform="translate(100,110)">
<line class="ax" x1="-82" y1="0" x2="82" y2="0"/><line class="ax" x1="0" y1="-86" x2="0" y2="86"/>
<ellipse class="ink" cx="0" cy="0" rx="62" ry="26" transform="rotate(-30)"/>
<line class="warn" x1="-54" y1="31" x2="54" y2="-31"/><line class="warn" x1="-31" y1="-54" x2="31" y2="54"/>
<text class="lbl" x="-78" y="-62">有 xy 项</text>
</g>
<text class="lbl" x="188" y="114">正交变换 →</text>
<g transform="translate(305,110)">
<line class="ax" x1="-82" y1="0" x2="82" y2="0"/><line class="ax" x1="0" y1="-86" x2="0" y2="86"/>
<ellipse class="acc" cx="0" cy="0" rx="62" ry="26"/>
<line class="acc" x1="-62" y1="0" x2="62" y2="0" stroke-dasharray="3 3"/><line class="acc" x1="0" y1="-26" x2="0" y2="26" stroke-dasharray="3 3"/>
<text class="lbl-ink" x="64" y="4">a</text><text class="lbl-ink" x="4" y="-30">b</text>
<text class="lbl" x="-60" y="-62">λ₁y₁² + λ₂y₂² = 1</text>
</g>
</svg>
<figcaption>旋转坐标轴（正交变换）后，<span class="m">xy</span> 项消失，方程变成 <span class="m">λ<sub>1</sub>y<sub>1</sub><sup>2</sup> + λ<sub>2</sub>y<sub>2</sub><sup>2</sup> = 1</span>。两个系数 <span class="m">λ<sub>1</sub>, λ<sub>2</sub></span> 就是二次型矩阵的特征值——正负号决定是椭圆（同号）还是双曲线（异号），大小决定轴长。这就是<b>惯性定理</b>：不管怎么变换，正系数的个数（正惯性指数）永远不变。</figcaption>
</figure>
<p class="hook-a"><span class="hook-tag">记住这一句</span><b>化二次型为标准形 = 把歪掉的图形「转正」，看清它是什么。</b>正惯性指数 <span class="m">p</span> 是正特征值的个数，负惯性指数 <span class="m">q</span> 是负的个数。<span class="m">p = n</span> 时图形是封闭的（正定，像椭球），<span class="m">q &gt; 0</span> 时一定有开口方向（不定，像马鞍面）。这一章 18/21 的考频，考的就是这条流水线：写矩阵 → 求特征值 → 正交单位化 → 写标准形。</p>
</div>`,
    topics: [
      {
        id: '7-1',
        no: '7.1',
        title: '内积、正交向量组与施密特正交化',
        tags: ['正交化', '7/21'],
        html: `
<p>在 <span class="m">R<sup>n</sup></span> 中定义内积 <span class="m">(α, β) = α<sup>T</sup>β = Σ a<sub>i</sub>b<sub>i</sub></span>，长度 <span class="m">|α| = <span class="sqrt">(α,α)</span></span>。若 <span class="m">(α,β) = 0</span> 则称 <span class="m">α, β</span> <strong>正交</strong>。</p>
<h4>施密特正交化</h4>
<p>把线性无关组 <span class="m">α<sub>1</sub>,…,α<sub>s</sub></span> 变成等价的正交组 <span class="m">β<sub>1</sub>,…,β<sub>s</sub></span>：</p>
<div class="formula left">
<span class="m">β<sub>1</sub> = α<sub>1</sub></span><br>
<span class="m">β<sub>2</sub> = α<sub>2</sub> − <span class="frac"><span class="num">(α<sub>2</sub>, β<sub>1</sub>)</span><span class="den">(β<sub>1</sub>, β<sub>1</sub>)</span></span> β<sub>1</sub></span><br>
<span class="m">β<sub>3</sub> = α<sub>3</sub> − <span class="frac"><span class="num">(α<sub>3</sub>, β<sub>1</sub>)</span><span class="den">(β<sub>1</sub>, β<sub>1</sub>)</span></span> β<sub>1</sub> − <span class="frac"><span class="num">(α<sub>3</sub>, β<sub>2</sub>)</span><span class="den">(β<sub>2</sub>, β<sub>2</sub>)</span></span> β<sub>2</sub></span>
</div>
<p>再单位化 <span class="m">e<sub>i</sub> = β<sub>i</sub>/|β<sub>i</sub>|</span>，就得到标准正交组。</p>
<div class="warn"><b>用更新后的 β 做投影</b>算 <span class="m">β<sub>3</sub></span> 时，减去的两项分别用 <span class="m">β<sub>1</sub></span> 和<strong>刚算出的</strong> <span class="m">β<sub>2</sub></span>，不是原来的 <span class="m">α<sub>2</sub></span>。这是正交化最常见的错误。</div>
<h4>正交矩阵</h4>
<p>满足 <span class="m">Q<sup>T</sup>Q = E</span> 的方阵叫正交矩阵，等价条件：<span class="m">Q<sup>−1</sup> = Q<sup>T</sup></span>；列（行）向量组是标准正交组；<span class="m">|Q| = ±1</span>；正交变换保持内积与长度不变。</p>
<div class="note"><b>构造正交矩阵</b>已知第一列 <span class="m">q<sub>1</sub></span>，要补全成 4 阶正交阵：解 <span class="m">q<sub>1</sub><sup>T</sup>x = 0</span> 得三个线性无关解，再对它们做施密特正交化并单位化。2013–2014 卷的 8 分题就是这个。</div>
<div class="tip"><b>正交性的快速检验</b>把结果代回算内积，只要有一对不为 0 就说明某一步投影系数算错了。这一步检查只要几十秒，能救整道大题。</div>`
      },
      {
        id: '7-2',
        no: '7.2',
        title: '实对称矩阵的正交对角化',
        tags: ['核心', '15/21'],
        html: `
<p>实对称矩阵 <span class="m">A</span>（<span class="m">A<sup>T</sup> = A</span>）有三条黄金性质：</p>
<ol>
  <li>特征值全是<strong>实数</strong>；</li>
  <li>不同特征值对应的特征向量<strong>自动正交</strong>；</li>
  <li>一定存在正交矩阵 <span class="m">Q</span> 使 <span class="m">Q<sup>T</sup>AQ = Λ</span>（对角阵）。</li>
</ol>
<h4>正交对角化四步</h4>
<ol>
  <li>解 <span class="m">|λE − A| = 0</span> 得特征值；</li>
  <li>对每个 <span class="m">λ<sub>i</sub></span> 解 <span class="m">(λ<sub>i</sub>E − A)x = 0</span> 得基础解系；</li>
  <li><strong>同一特征值内部</strong>做施密特正交化（不同特征值之间已自动正交，不用处理）；</li>
  <li>全部单位化，按列拼成 <span class="m">Q</span>，则 <span class="m">Q<sup>T</sup>AQ = diag(λ<sub>1</sub>,…,λ<sub>n</sub>)</span>。</li>
</ol>
<div class="note"><b>只有重根才需要正交化</b>如果三个特征值互不相同，三个特征向量两两正交，只需单位化。很多人对互不相同的特征向量也去做施密特，白费时间还容易算错。</div>
<div class="warn"><b>对角元的顺序要和列对应</b><span class="m">Q = (q<sub>1</sub>, q<sub>2</sub>, q<sub>3</sub>)</span> 对应 <span class="m">Λ = diag(λ<sub>1</sub>, λ<sub>2</sub>, λ<sub>3</sub>)</span>。顺序写反在阅卷中算错。另外 <span class="m">Q</span> 不唯一（特征向量可乘 −1），只要自洽即可。</div>
<h4>由标准形反求矩阵</h4>
<p>已知正交变换 <span class="m">x = Qy</span> 把 <span class="m">f = x<sup>T</sup>Ax</span> 化为 <span class="m">y<sub>1</sub><sup>2</sup> + y<sub>2</sub><sup>2</sup></span>，且已知 <span class="m">Q</span> 的第三列 <span class="m">q<sub>3</sub></span>。则 <span class="m">q<sub>3</sub></span> 对应特征值 0，故 <span class="m">Aq<sub>3</sub> = 0</span>；另外两个特征值都是 1，且 <span class="m">A</span> 在 <span class="m">q<sub>3</sub></span> 的正交补上是恒等变换。于是</p>
<div class="formula"><span class="m">A = Q diag(1, 1, 0) Q<sup>T</sup> = E − q<sub>3</sub>q<sub>3</sub><sup>T</sup></span></div>
<p>这个技巧在 2023–2024、2025–2026 两套卷都出现了，比设未知数硬解快得多。</p>`
      },
      {
        id: '7-3',
        no: '7.3',
        title: '二次型及其矩阵、正交变换化标准形',
        tags: ['18/21', '大题'],
        html: `
<p>含 <span class="m">n</span> 个变量的二次齐次多项式叫二次型，可写成</p>
<div class="formula"><span class="m">f(x<sub>1</sub>,…,x<sub>n</sub>) = x<sup>T</sup>Ax</span>（<span class="m">A</span> 为实对称矩阵）</div>
<h4>写矩阵的规则</h4>
<ul>
  <li>平方项 <span class="m">a<sub>ii</sub>x<sub>i</sub><sup>2</sup></span> 的系数直接放在对角元 <span class="m">a<sub>ii</sub></span>；</li>
  <li>交叉项 <span class="m">2a<sub>ij</sub>x<sub>i</sub>x<sub>j</sub></span> 的系数<strong>除以 2</strong> 放在 <span class="m">a<sub>ij</sub></span> 与 <span class="m">a<sub>ji</sub></span>；</li>
  <li>缺项补 0。</li>
</ul>
<div class="warn"><b>交叉项系数必须除以 2</b>这是二次型最经典的失分点。<span class="m">f = x<sub>1</sub><sup>2</sup> + 2x<sub>2</sub><sup>2</sup> + 2x<sub>1</sub>x<sub>2</sub></span> 的矩阵是 <span class="m">[[1,1],[1,2]]</span>，不是 <span class="m">[[1,2],[2,2]]</span>。</div>
<h4>正交变换化标准形（标准流水线）</h4>
<ol>
  <li>写出 <span class="m">A</span>，并确认它对称；</li>
  <li>求 <span class="m">A</span> 的特征值 <span class="m">λ<sub>1</sub>, λ<sub>2</sub>, λ<sub>3</sub></span>；</li>
  <li>求各特征值的特征向量，重根内部正交化，全部单位化；</li>
  <li>令 <span class="m">Q = (q<sub>1</sub>, q<sub>2</sub>, q<sub>3</sub>)</span>，作正交变换 <span class="m">x = Qy</span>，得标准形</li>
</ol>
<div class="formula"><span class="m">f = λ<sub>1</sub>y<sub>1</sub><sup>2</sup> + λ<sub>2</sub>y<sub>2</sub><sup>2</sup> + λ<sub>3</sub>y<sub>3</sub><sup>2</sup></span></div>
<h4>已知标准形反求参数</h4>
<p>若题给「在正交变换下化为 <span class="m">f = y<sub>1</sub><sup>2</sup> + ay<sub>2</sub><sup>2</sup> + by<sub>3</sub><sup>2</sup></span>」，则 <span class="m">1, a, b</span> 就是 <span class="m">A</span> 的三个特征值。用 <span class="m">tr(A) = 1 + a + b</span>、<span class="m">|A| = ab</span> 解出 <span class="m">a, b</span>，再求特征向量组 <span class="m">Q</span>。这是 2018–2019、2017–2018 卷的标准套路。</p>
<div class="tip"><b>验证特征值</b>算完 <span class="m">λ</span> 后立刻检查 <span class="m">Σλ = tr(A)</span> 与 <span class="m">Πλ = |A|</span>。两个都对，特征值基本不会错；有一个不对，回去查特征多项式。</div>`
      },
      {
        id: '7-4',
        no: '7.4',
        title: '合同变换、惯性定理与规范形',
        tags: ['惯性指数', '选择高频'],
        html: `
<p>若存在可逆矩阵 <span class="m">C</span> 使 <span class="m">C<sup>T</sup>AC = B</span>，则称 <span class="m">A</span> 与 <span class="m">B</span> <strong>合同</strong>。作可逆线性变换 <span class="m">x = Cy</span>，二次型的矩阵就从 <span class="m">A</span> 变成 <span class="m">C<sup>T</sup>AC</span>。</p>
<h4>惯性定理</h4>
<p>二次型的标准形中，正项个数 <span class="m">p</span>（<strong>正惯性指数</strong>）与负项个数 <span class="m">q</span>（<strong>负惯性指数</strong>）由二次型本身唯一确定，与所用的可逆变换无关。<span class="m">p + q = r(A)</span>，符号差 <span class="m">= p − q</span>。</p>
<div class="note"><b>规范形</b>在惯性指数不变的前提下，把系数都变成 ±1：<span class="m">f = y<sub>1</sub><sup>2</sup> + … + y<sub>p</sub><sup>2</sup> − y<sub>p+1</sub><sup>2</sup> − … − y<sub>p+q</sub><sup>2</sup></span>。任何二次型都可通过可逆线性变换化为规范形，且规范形唯一。</div>
<h4>三个「指数」的换算</h4>
<table class="tbl">
  <thead><tr><th>量</th><th>怎么求</th></tr></thead>
  <tbody>
    <tr><td>正惯性指数 <span class="m">p</span></td><td>正特征值的个数（用正交变换时，标准形系数就是特征值）</td></tr>
    <tr><td>负惯性指数 <span class="m">q</span></td><td>负特征值的个数</td></tr>
    <tr><td>秩</td><td><span class="m">p + q</span>，也等于非零特征值个数</td></tr>
  </tbody>
</table>
<div class="warn"><b>合同只看「秩 + 惯性指数」</b>两个实对称矩阵合同 ⟺ 秩相同且正负惯性指数相同。相似要求更高（特征值全同），等价只要求秩相同。三者关系是：相似 ⟹ 合同 ⟹ 等价（对实对称矩阵），反过来都不成立。</div>
<h4>由惯性指数求参数</h4>
<p>例：<span class="m">f = a(x<sub>1</sub><sup>2</sup>+x<sub>2</sub><sup>2</sup>+x<sub>3</sub><sup>2</sup>) + 2x<sub>1</sub>x<sub>2</sub> + 2x<sub>2</sub>x<sub>3</sub> + 2x<sub>1</sub>x<sub>3</sub></span>，正负惯性指数为 <span class="m">1, 2</span>。矩阵是 <span class="m">aI + 2J − 2E</span> 型，特征值为 <span class="m">a+4, a−2, a−2</span>。要「一正两负」，需 <span class="m">a+4 &gt; 0</span> 且 <span class="m">a−2 &lt; 0</span>，即 <span class="m">−2 &lt; a &lt; 1</span>（还要保证 <span class="m">a−2≠0</span>）。</p>`
      },
      {
        id: '7-5',
        no: '7.5',
        title: '正定二次型与正定矩阵',
        tags: ['正定', '6/21'],
        html: `
<p>若对任意 <span class="m">x ≠ 0</span> 都有 <span class="m">x<sup>T</sup>Ax &gt; 0</span>，则称 <span class="m">A</span> 正定。等价判据有一串，考试用哪条取决于题目给什么。</p>
<div class="note"><b>五条等价判据</b>
① 全部特征值 <span class="m">&gt; 0</span>；
② 正惯性指数 <span class="m">p = n</span>；
③ 与 <span class="m">E</span> 合同（存在可逆 <span class="m">C</span> 使 <span class="m">C<sup>T</sup>AC = E</span>）；
④ 各阶<strong>顺序主子式</strong>全 <span class="m">&gt; 0</span>；
⑤ 存在可逆 <span class="m">P</span> 使 <span class="m">A = P<sup>T</sup>P</span>。</div>
<h4>顺序主子式法（最常用）</h4>
<p>对 <span class="m">A = (a<sub>ij</sub>)</span>，依次算左上角的 <span class="m">1, 2, …, n</span> 阶子式 <span class="m">Δ<sub>1</sub>, Δ<sub>2</sub>, …, Δ<sub>n</sub></span>，全部大于 0 即正定。求参数范围时最直接。</p>
<div class="warn"><b>是「顺序」主子式，不是「所有」主子式</b>正定要求各阶<strong>顺序</strong>主子式全正；而「所有主子式全正」是更强的等价条件，二者对正定等价，但计算时用顺序主子式即可，别把任意挑的子式拿来判。</div>
<h4>必要条件（快速排除）</h4>
<ul>
  <li>对角元 <span class="m">a<sub>ii</sub> &gt; 0</span>；</li>
  <li><span class="m">|A| &gt; 0</span>；</li>
  <li>正定矩阵的逆、和（同阶正定之和）、<span class="m">kA (k&gt;0)</span> 仍正定。</li>
</ul>
<h4>证明题套路</h4>
<p>要证 <span class="m">C<sup>T</sup>AC</span> 正定（<span class="m">A</span> 正定、<span class="m">C</span> 列满秩）：对任意 <span class="m">x ≠ 0</span>，因 <span class="m">C</span> 列满秩，<span class="m">Cx ≠ 0</span>，故 <span class="m">x<sup>T</sup>(C<sup>T</sup>AC)x = (Cx)<sup>T</sup>A(Cx) &gt; 0</span>。<strong>关键是说明 <span class="m">Cx ≠ 0</span></strong>，这一步不写会扣分。</p>
<div class="tip"><b>由标准形判断正定</b>若已化得标准形 <span class="m">λ<sub>1</sub>y<sub>1</sub><sup>2</sup>+…+λ<sub>n</sub>y<sub>n</sub><sup>2</sup></span>，则正定 ⟺ 所有 <span class="m">λ<sub>i</sub> &gt; 0</span>。这比算顺序主子式快，前提是你已经求出特征值。</div>`
      }
    ]
  }
]);
