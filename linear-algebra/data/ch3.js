/* 第 3 章 向量代数、平面与直线 */
window.LA_CHAPTERS = (window.LA_CHAPTERS || []).concat([
  {
    id: 'ch3',
    no: '03',
    title: '向量代数、平面与直线',
    summary: '数量积、向量积、混合积的几何意义，以及平面、直线方程的建立与位置关系。',
    exam: '直线与平面位置关系 4/21，平面方程 3/21，直线方程 3/21',
    intro: `<div class="hook">
<p class="hook-q"><span class="hook-tag">从哪来</span>空间里两样东西最要紧：<b>「有多斜」</b>和<b>「围出多大」</b>。前者是夹角，后者是面积。三个乘积正好各管一件事——数量积管夹角，向量积管面积，混合积管体积。</p>
<figure class="fig">
<svg viewBox="0 0 400 215" role="img" aria-label="数量积是投影，向量积是平行四边形面积">
<g transform="translate(100,140)">
<line class="ax" x1="-72" y1="0" x2="80" y2="0"/><line class="ax" x1="0" y1="-108" x2="0" y2="22"/>
<line class="acc" x1="0" y1="0" x2="62" y2="-40"/><line class="warn" x1="0" y1="0" x2="72" y2="0"/>
<line class="ink" x1="62" y1="-40" x2="62" y2="0" stroke-dasharray="4 3"/>
<path class="ink" d="M 30 0 A 30 30 0 0 0 24 -19" fill="none" stroke-width="1.2"/>
<text class="lbl-ink" x="66" y="-40">a</text><text class="lbl-ink" x="76" y="14">b</text>
<text class="lbl" x="34" y="-8">θ</text>
<text class="lbl" x="20" y="-60">|a|cosθ 是投影</text>
</g>
<g transform="translate(300,140)">
<line class="ax" x1="-72" y1="0" x2="80" y2="0"/><line class="ax" x1="0" y1="-108" x2="0" y2="22"/>
<polygon class="warn-fill" points="0,0 58,-16 74,-62 16,-46"/>
<line class="warn" x1="0" y1="0" x2="58" y2="-16"/><line class="acc" x1="0" y1="0" x2="16" y2="-46"/>
<line class="ink" x1="58" y1="-16" x2="74" y2="-62" stroke-dasharray="4 3"/>
<line class="ink" x1="16" y1="-46" x2="74" y2="-62" stroke-dasharray="4 3"/>
<text class="lbl-ink" x="62" y="-14">a</text><text class="lbl-ink" x="6" y="-50">b</text>
<text class="lbl" x="-24" y="-70">|a×b| = 面积</text>
</g>
</svg>
<figcaption>左：<span class="m">a·b = |a||b|cos θ</span>，本质是「<span class="m">a</span> 在 <span class="m">b</span> 上的投影乘以 <span class="m">|b|</span>」。垂直时投影为 0，所以 <span class="m">a·b = 0 ⟺ a ⊥ b</span>。右：<span class="m">|a×b|</span> 是以 <span class="m">a, b</span> 为邻边的平行四边形面积，方向由右手法则确定，所以 <span class="m">a×b</span> 同时垂直于 <span class="m">a</span> 和 <span class="m">b</span>——这正是<b>求平面法向量</b>的标准手段。</figcaption>
</figure>
<p class="hook-a"><span class="hook-tag">记住这一句</span><b>点 + 方向（法向）确定一切。</b>平面要一个点加一个法向量，直线要一个点加一个方向向量。所以：求平面 → 先找法向量（常靠叉积）；求直线 → 先找方向向量；判垂直 → 点积为 0；判平行 → 叉积为 0。混合积 <span class="m">(a×b)·c</span> 则是平行六面体体积，为 0 就说明三向量共面。</p>
</div>`,
    topics: [
      {
        id: '3-1',
        no: '3.1',
        title: '向量的坐标、模与方向余弦',
        tags: ['基本概念'],
        html: `
<p>向量既有大小又有方向。在空间直角坐标系中，以原点为起点、<span class="m">M(x,y,z)</span> 为终点的向量记作 <span class="m"><b>r</b> = (x, y, z)</span>，三个分量就是终点坐标。</p>
<h4>模与方向余弦</h4>
<div class="formula"><span class="m">|<b>a</b>| = <span class="sqrt"><span class="m">x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup></span></span></div>
<p>与三个坐标轴正向的夹角 <span class="m">α, β, γ</span> 叫方向角，其余弦为</p>
<div class="formula"><span class="m">cos α = <span class="frac"><span class="num">x</span><span class="den">|<b>a</b>|</span></span>，cos β = <span class="frac"><span class="num">y</span><span class="den">|<b>a</b>|</span></span>，cos γ = <span class="frac"><span class="num">z</span><span class="den">|<b>a</b>|</span></span>，且 cos<sup>2</sup>α + cos<sup>2</sup>β + cos<sup>2</sup>γ = 1</span></div>
<p>那个平方和恒等于 1 的式子，是填空题的常客：给两个方向余弦求第三个。</p>
<h4>单位向量与两点间向量</h4>
<div class="formula left"><span class="m"><b>e</b><sub>a</sub> = <span class="frac"><span class="num"><b>a</b></span><span class="den">|<b>a</b>|</span></span></span>；<span class="m">A(x<sub>1</sub>,y<sub>1</sub>,z<sub>1</sub>) → B(x<sub>2</sub>,y<sub>2</sub>,z<sub>2</sub>)</span> 时 <span class="m"><b>AB</b> = (x<sub>2</sub>−x<sub>1</sub>, y<sub>2</sub>−y<sub>1</sub>, z<sub>2</sub>−z<sub>1</sub>)</span></div>
<h4>投影</h4>
<div class="formula"><span class="m">Prj<sub><b>b</b></sub><b>a</b> = |<b>a</b>| cos θ = <span class="frac"><span class="num"><b>a</b> · <b>b</b></span><span class="den">|<b>b</b>|</span></span></span></div>
<p>投影是<strong>数</strong>，可正可负；分向量才是向量。</p>
<div class="warn"><b>方向余弦不是单位向量的分量吗？</b>是。单位向量 <span class="m">(cosα, cosβ, cosγ)</span> 的三个分量就是三个方向余弦，所以它自动满足平方和为 1。求「与 <span class="m"><b>a</b></span> 同向的单位向量」就是求这组方向余弦。</div>`
      },
      {
        id: '3-2',
        no: '3.2',
        title: '数量积、向量积与混合积',
        tags: ['几何度量', '面积体积'],
        html: `
<p>三种积各有几何含义，考法固定：<strong>数量积算角度和投影，向量积算面积和法向量，混合积算体积和共面</strong>。</p>
<table class="tbl">
  <thead><tr><th>名称</th><th>定义与坐标式</th><th>几何意义</th><th>判定</th></tr></thead>
  <tbody>
    <tr>
      <td>数量积</td>
      <td><span class="m"><b>a</b>·<b>b</b> = |<b>a</b>||<b>b</b>|cos θ = x<sub>1</sub>x<sub>2</sub>+y<sub>1</sub>y<sub>2</sub>+z<sub>1</sub>z<sub>2</sub></span></td>
      <td>结果是数；<span class="m">|<b>a</b>|<sup>2</sup> = <b>a</b>·<b>a</b></span></td>
      <td>垂直 ⟺ <span class="m"><b>a</b>·<b>b</b> = 0</span></td>
    </tr>
    <tr>
      <td>向量积</td>
      <td><span class="m"><b>a</b>×<b>b</b> = <span class="mat det"><span class="mrow"><span><b>i</b></span><span><b>j</b></span><span><b>k</b></span></span><span class="mrow"><span>x<sub>1</sub></span><span>y<sub>1</sub></span><span>z<sub>1</sub></span></span><span class="mrow"><span>x<sub>2</sub></span><span>y<sub>2</sub></span><span>z<sub>2</sub></span></span></span></span></td>
      <td>结果是向量，垂直于两者；<span class="m">|<b>a</b>×<b>b</b>| =</span> 平行四边形面积</td>
      <td>平行 ⟺ <span class="m"><b>a</b>×<b>b</b> = <b>0</b></span> ⟺ 坐标成比例</td>
    </tr>
    <tr>
      <td>混合积</td>
      <td><span class="m">[<b>a</b><b>b</b><b>c</b>] = (<b>a</b>×<b>b</b>)·<b>c</b></span>，等于以三者为行的三阶行列式</td>
      <td>绝对值 = 平行六面体体积</td>
      <td>共面 ⟺ <span class="m">[<b>a</b><b>b</b><b>c</b>] = 0</span></td>
    </tr>
  </tbody>
</table>
<h4>由顶点算面积与高</h4>
<p>三角形 <span class="m">ABC</span>：<span class="m">S = <span class="frac"><span class="num">1</span><span class="den">2</span></span>|<b>AB</b> × <b>AC</b>|</span>。边 <span class="m">AB</span> 上的高满足 <span class="m">S = <span class="frac"><span class="num">1</span><span class="den">2</span></span>|AB|·h</span>，所以</p>
<div class="formula"><span class="m">h = <span class="frac"><span class="num">|<b>AB</b> × <b>AC</b>|</span><span class="den">|<b>AB</b>|</span></span></span></div>
<p><a class="qref"><span class="qref-y">2013–2014</span> 卷</a>的填空题正是：<span class="m">A(1,−1,2)、B(2,1,4)、C(0,1,3)</span>，算得 <span class="m"><b>AB</b>=(1,2,2)</span>、<span class="m"><b>AC</b>=(−1,2,1)</span>，叉乘 <span class="m">(−2,−3,4)</span>，模 <span class="m">√29</span>，除以 <span class="m">|<b>AB</b>|=3</span> 得 <span class="m">h = √29/3</span>。</p>
<div class="warn"><b>两个必须记牢的区别</b>① <span class="m"><b>a</b>×<b>b</b> = −<b>b</b>×<b>a</b></span>（反交换），而 <span class="m"><b>a</b>·<b>b</b> = <b>b</b>·<b>a</b></span>；② <span class="m"><b>a</b>×<b>a</b> = <b>0</b></span>，而 <span class="m"><b>a</b>·<b>a</b> = |<b>a</b>|<sup>2</sup></span>。把叉乘写成点乘、或忘了叉乘的顺序，是最常见的计算失分。</div>
<div class="tip"><b>算叉乘的小技巧</b>按第一行展开时，<span class="m"><b>j</b></span> 那一项前面是<strong>负号</strong>：<span class="m">(y<sub>1</sub>z<sub>2</sub>−z<sub>1</sub>y<sub>2</sub>)<b>i</b> − (x<sub>1</sub>z<sub>2</sub>−z<sub>1</sub>x<sub>2</sub>)<b>j</b> + (x<sub>1</sub>y<sub>2</sub>−y<sub>1</sub>x<sub>2</sub>)<b>k</b></span>。符号一丢，后面求法向量、求平面全错。</div>`
      },
      {
        id: '3-3',
        no: '3.3',
        title: '平面方程与位置关系',
        tags: ['点法式', '距离'],
        html: `
<p>确定一个平面只需<strong>一点 + 一个法向量</strong>。法向量垂直于平面内任意向量，通常由两个方向向量叉乘得到。</p>
<h4>四种方程形式</h4>
<table class="tbl">
  <thead><tr><th>形式</th><th>方程</th><th>适用</th></tr></thead>
  <tbody>
    <tr><td>点法式</td><td><span class="m">A(x−x<sub>0</sub>) + B(y−y<sub>0</sub>) + C(z−z<sub>0</sub>) = 0</span></td><td>已知点和法向量</td></tr>
    <tr><td>一般式</td><td><span class="m">Ax + By + Cz + D = 0</span>，法向量 <span class="m"><b>n</b> = (A,B,C)</span></td><td>任何平面</td></tr>
    <tr><td>截距式</td><td><span class="m"><span class="frac"><span class="num">x</span><span class="den">a</span></span> + <span class="frac"><span class="num">y</span><span class="den">b</span></span> + <span class="frac"><span class="num">z</span><span class="den">c</span></span> = 1</span></td><td>三轴截距都非零</td></tr>
    <tr><td>三点式</td><td>三点共面，用 <span class="m"><b>M<sub>1</sub>M</b>·(<b>M<sub>1</sub>M<sub>2</sub></b>×<b>M<sub>1</sub>M<sub>3</sub></b>) = 0</span></td><td>已知三点</td></tr>
  </tbody>
</table>
<h4>点到平面的距离</h4>
<div class="formula"><span class="m">d = <span class="frac"><span class="num">|Ax<sub>0</sub> + By<sub>0</sub> + Cz<sub>0</sub> + D|</span><span class="den"><span class="sqrt"><span class="m">A<sup>2</sup>+B<sup>2</sup>+C<sup>2</sup></span></span></span></span></div>
<h4>两平面的位置关系</h4>
<ul>
  <li>平行 ⟺ <span class="m"><b>n</b><sub>1</sub> ∥ <b>n</b><sub>2</sub></span>（坐标成比例）且不重合；</li>
  <li>垂直 ⟺ <span class="m"><b>n</b><sub>1</sub> · <b>n</b><sub>2</sub> = 0</span>；</li>
  <li>夹角 <span class="m">θ</span> 满足 <span class="m">cos θ = <span class="frac"><span class="num">|<b>n</b><sub>1</sub>·<b>n</b><sub>2</sub>|</span><span class="den">|<b>n</b><sub>1</sub>||<b>n</b><sub>2</sub>|</span></span></span>。</li>
</ul>
<div class="note"><b>过两平面交线的平面束</b>过 <span class="m">π<sub>1</sub>: A<sub>1</sub>x+B<sub>1</sub>y+C<sub>1</sub>z+D<sub>1</sub>=0</span> 与 <span class="m">π<sub>2</sub></span> 交线的所有平面可写成<br>
<span class="m">A<sub>1</sub>x+B<sub>1</sub>y+C<sub>1</sub>z+D<sub>1</sub> + λ(A<sub>2</sub>x+B<sub>2</sub>y+C<sub>2</sub>z+D<sub>2</sub>) = 0</span><br>
「求过交线且满足某条件的平面」用这个设，比先求交线再求平面快得多。</div>
<div class="warn"><b>截距式的前提</b>截距式要求三个截距都存在且非零。题目说「在 <span class="m">x</span> 轴上的截距为 2」只是给了 <span class="m">a = 2</span>，<span class="m">b, c</span> 仍需由另外两个条件定，不能直接套截距式就完事。</div>`
      },
      {
        id: '3-4',
        no: '3.4',
        title: '空间直线方程与线面位置关系',
        tags: ['对称式', '夹角'],
        html: `
<p>确定一条直线需要<strong>一点 + 一个方向向量</strong>。</p>
<h4>三种方程形式</h4>
<ul>
  <li><strong>对称式（点向式）</strong>：<span class="m"><span class="frac"><span class="num">x−x<sub>0</sub></span><span class="den">l</span></span> = <span class="frac"><span class="num">y−y<sub>0</sub></span><span class="den">m</span></span> = <span class="frac"><span class="num">z−z<sub>0</sub></span><span class="den">n</span></span></span>，方向向量 <span class="m"><b>s</b> = (l,m,n)</span>；</li>
  <li><strong>参数式</strong>：<span class="m">x = x<sub>0</sub> + lt，y = y<sub>0</sub> + mt，z = z<sub>0</sub> + nt</span>；</li>
  <li><strong>一般式</strong>：两个平面方程联立，方向向量 <span class="m"><b>s</b> = <b>n</b><sub>1</sub> × <b>n</b><sub>2</sub></span>。</li>
</ul>
<h4>由条件建直线</h4>
<table class="tbl">
  <thead><tr><th>已知</th><th>方向向量取</th></tr></thead>
  <tbody>
    <tr><td>过两点 <span class="m">A, B</span></td><td><span class="m"><b>AB</b></span></td></tr>
    <tr><td>垂直于平面 <span class="m">π</span></td><td>平面的法向量 <span class="m"><b>n</b></span>（线垂直于面 ⟹ 线平行于法向）</td></tr>
    <tr><td>平行于两平面 <span class="m">π<sub>1</sub>, π<sub>2</sub></span></td><td><span class="m"><b>n</b><sub>1</sub> × <b>n</b><sub>2</sub></span></td></tr>
    <tr><td>与已知直线垂直且与已知平面平行</td><td>两个方向向量的叉乘</td></tr>
  </tbody>
</table>
<h4>线面夹角与线线夹角</h4>
<div class="formula left"><span class="m">线面夹角：sin θ = <span class="frac"><span class="num">|<b>s</b> · <b>n</b>|</span><span class="den">|<b>s</b>||<b>n</b>|</span></span></span>；<span class="m">线线夹角：cos θ = <span class="frac"><span class="num">|<b>s</b><sub>1</sub> · <b>s</b><sub>2</sub>|</span><span class="den">|<b>s</b><sub>1</sub>||<b>s</b><sub>2</sub>|</span></span></span></div>
<p>线面夹角用 <strong>sin</strong>，因为方向向量与法向量夹角的余角才是线面角。这是最容易记反的一处。</p>
<h4>位置关系判定</h4>
<ul>
  <li>线 ∥ 面：<span class="m"><b>s</b>·<b>n</b> = 0</span> 且直线上一点不在平面内；</li>
  <li>线 ⊥ 面：<span class="m"><b>s</b> ∥ <b>n</b></span>；</li>
  <li>两直线共面：<span class="m">[<b>M<sub>1</sub>M<sub>2</sub></b>, <b>s</b><sub>1</sub>, <b>s</b><sub>2</sub>] = 0</span>；</li>
  <li>两直线平行：<span class="m"><b>s</b><sub>1</sub> × <b>s</b><sub>2</sub> = <b>0</b></span>；异面则混合积不为零。</li>
</ul>
<div class="warn"><b>对称式的分母可以是 0</b>写 <span class="m">(x−1)/0</span> 不是除零，而是表示 <span class="m">x ≡ 1</span>（该方向分量为零，直线在 <span class="m">x = 1</span> 这个平面内）。有些教材要求改写成分段形式，但考试中保留 0 分母是通行写法。</div>`
      }
    ]
  }
]);
