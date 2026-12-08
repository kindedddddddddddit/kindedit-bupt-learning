/* 第 2 章 矩阵 */
window.LA_CHAPTERS = (window.LA_CHAPTERS || []).concat([
  {
    id: 'ch2',
    no: '02',
    title: '矩阵',
    summary: '运算规则、方阵的幂、逆矩阵与伴随矩阵、矩阵方程、秩与初等变换。',
    exam: '矩阵方程 19/21，逆矩阵与伴随 15/21，乘积的秩 12/21',
    intro: `<div class="hook">
<p class="hook-q"><span class="hook-tag">从哪来</span>矩阵乘法的规则「行乘列相加」看起来毫无道理——为什么不是对应元素相乘？因为矩阵不是数表，它是<b>一个动作</b>：把向量搬到另一个地方。<span class="m">Ax</span> 的意思是「对 <span class="m">x</span> 做一次 <span class="m">A</span> 这个动作」。既然如此，<span class="m">AB</span> 就该读作「先做 <span class="m">B</span>，再做 <span class="m">A</span>」，因为 <span class="m">(AB)x = A(Bx)</span>。</p>
<figure class="fig">
<svg viewBox="0 0 400 215" role="img" aria-label="矩阵的列就是基向量被变换后的像">
<g transform="translate(95,155)">
<line class="grid" x1="-55" y1="0" x2="55" y2="0"/><line class="grid" x1="0" y1="-55" x2="0" y2="55"/>
<rect class="acc-fill" x="0" y="-40" width="40" height="40"/>
<rect class="acc" x="0" y="-40" width="40" height="40" fill="none"/>
<line class="warn" x1="0" y1="0" x2="40" y2="0"/><line class="warn" x1="0" y1="0" x2="0" y2="-40"/>
<text class="lbl-ink" x="44" y="4">e₁</text><text class="lbl-ink" x="-14" y="-44">e₂</text>
<text class="lbl" x="-50" y="-58">单位正方形，面积 1</text>
</g>
<path class="ink" d="M 168 130 L 196 130" stroke-width="1.6"/><polygon points="200,130 192,126 192,134" fill="var(--ink)"/>
<text class="lbl" x="168" y="118">A</text>
<g transform="translate(295,155)">
<line class="grid" x1="-70" y1="0" x2="70" y2="0"/><line class="grid" x1="0" y1="-90" x2="0" y2="45"/>
<polygon class="acc-fill" points="0,0 44,-22 66,-66 22,-44"/>
<polygon class="acc" points="0,0 44,-22 66,-66 22,-44" fill="none"/>
<line class="warn" x1="0" y1="0" x2="44" y2="-22"/><line class="warn" x1="0" y1="0" x2="22" y2="-44"/>
<text class="lbl-ink" x="48" y="-18">(2,1)</text><text class="lbl-ink" x="24" y="-48">(1,2)</text>
<text class="lbl" x="-64" y="-78">面积 = |det A| = 3</text>
</g>
</svg>
<figcaption>矩阵的两列，就是两个基向量被搬到了哪里：<span class="m">e<sub>1</sub> → (2,1)</span>，<span class="m">e<sub>2</sub> → (1,2)</span>。正方形被拉成平行四边形，面积从 1 变成 <span class="m">|det A| = 3</span>——行列式就是「面积放大率」。若 <span class="m">det A = 0</span>，面积被压成 0，整个平面塌成一条线，<span class="m">A</span> 就不可逆了。</figcaption>
</figure>
<p class="hook-a"><span class="hook-tag">记住这一句</span><b>矩阵 = 动作，乘法 = 动作的复合，行列式 = 体积放大率。</b>顺着这三句话，本章的公式全都不是背的：<span class="m">(AB)<sup>−1</sup> = B<sup>−1</sup>A<sup>−1</sup></span>（倒着撤销）、<span class="m">A<sup>*</sup>A = |A|E</span>（伴随是"逆向动作"的原料）、秩 <span class="m">r(AB) ≤ min(r(A), r(B))</span>（复合之后维度只会更小）。</p>
</div>`,
    topics: [
      {
        id: '2-1',
        no: '2.1',
        title: '矩阵运算、转置与对称分解',
        tags: ['运算规则', '易错'],
        html: `
<p>矩阵的加法与数乘按元素进行，乘法则是「左行乘右列」：<span class="m">(AB)<sub>ij</sub> = Σ<sub>k</sub> a<sub>ik</sub>b<sub>kj</sub></span>。要求 <span class="m">A</span> 的列数等于 <span class="m">B</span> 的行数，结果形状是「前者的行数 × 后者的列数」。</p>
<h4>四条与数不同的规则</h4>
<ul>
  <li><strong>不交换</strong>：一般 <span class="m">AB ≠ BA</span>，甚至一边有定义另一边没有。</li>
  <li><strong>无消去律</strong>：<span class="m">AB = AC</span> 且 <span class="m">A ≠ O</span>，推不出 <span class="m">B = C</span>（除非 <span class="m">A</span> 可逆）。</li>
  <li><strong>有零因子</strong>：<span class="m">AB = O</span> 推不出 <span class="m">A = O</span> 或 <span class="m">B = O</span>。</li>
  <li><strong>幂不分配</strong>：一般 <span class="m">(AB)<sup>k</sup> ≠ A<sup>k</sup>B<sup>k</sup></span>；只有 <span class="m">AB = BA</span> 时二项式定理才成立。</li>
</ul>
<h4>转置的三条法则</h4>
<div class="formula left"><span class="m">(A<sup>T</sup>)<sup>T</sup> = A，(A+B)<sup>T</sup> = A<sup>T</sup> + B<sup>T</sup>，(kA)<sup>T</sup> = kA<sup>T</sup>，(AB)<sup>T</sup> = B<sup>T</sup>A<sup>T</sup></span></div>
<p>最后一条<strong>顺序要颠倒</strong>，这是选择题的固定考点。</p>
<h4>对称分解</h4>
<p>任意方阵都能唯一写成「对称 + 反对称」：</p>
<div class="formula"><span class="m">A = <span class="frac"><span class="num">A + A<sup>T</sup></span><span class="den">2</span></span> + <span class="frac"><span class="num">A − A<sup>T</sup></span><span class="den">2</span></span></span></div>
<p>前一项满足 <span class="m">X<sup>T</sup> = X</span>，后一项满足 <span class="m">X<sup>T</sup> = −X</span>。<a class="qref"><span class="qref-y">2023–2024</span> 卷</a>就考了「已知 <span class="m">N = A + C</span>，<span class="m">A</span> 对称、<span class="m">C</span> 反对称，求 <span class="m">C</span>」，答案就是 <span class="m">(N − N<sup>T</sup>)/2</span>，逐个元素算即可。</p>
<div class="warn"><b>别把 <span class="m">(AB)<sup>T</sup></span> 写成 <span class="m">A<sup>T</sup>B<sup>T</sup></span></b>这是阅卷里最高频的低级错误之一。同理 <span class="m">(ABC)<sup>T</sup> = C<sup>T</sup>B<sup>T</sup>A<sup>T</sup></span>，整个顺序反过来。</div>`
      },
      {
        id: '2-2',
        no: '2.2',
        title: '方阵的幂与矩阵多项式',
        tags: ['秩1矩阵', '8/21'],
        html: `
<p>求 <span class="m">A<sup>n</sup></span> 的题只有三条路，先判断属于哪一类。</p>
<h4>路线一：秩 1 矩阵（<span class="m">A = αβ<sup>T</sup></span>）</h4>
<p>关键恒等式：<span class="m">β<sup>T</sup>α</span> 是一个<strong>数</strong>，可以自由移动，于是</p>
<div class="formula"><span class="m">A<sup>2</sup> = α(β<sup>T</sup>α)β<sup>T</sup> = (β<sup>T</sup>α)A</span>，<span class="m">A<sup>k</sup> = (β<sup>T</sup>α)<sup>k−1</sup>A</span></div>
<p>例：<span class="m">α = (1,5,3)</span>，<span class="m">β = (1, 1/5, 1/3)</span>，则 <span class="m">β<sup>T</sup>α = 1 + 1 + 1 = 3</span>，故 <span class="m">A<sup>n</sup> = 3<sup>n−1</sup>A</span>。</p>
<h4>路线二：<span class="m">A = E + αβ<sup>T</sup></span>（单位阵加秩 1）</h4>
<p>因为 <span class="m">E</span> 与任何矩阵可交换，二项式定理可用。若 <span class="m">α<sup>T</sup>β = 0</span>，则 <span class="m">(αβ<sup>T</sup>)<sup>2</sup> = O</span>，高阶项全消失：</p>
<div class="formula"><span class="m">A<sup>n</sup> = E + nαβ<sup>T</sup></span></div>
<p>若 <span class="m">α<sup>T</sup>β = λ ≠ 0</span>，则 <span class="m">A<sup>n</sup> = E + <span class="frac"><span class="num">(1+λ)<sup>n</sup> − 1</span><span class="den">λ</span></span> αβ<sup>T</sup></span>。</p>
<h4>路线三：找规律或化归</h4>
<ul>
  <li>算出 <span class="m">A<sup>2</sup>, A<sup>3</sup></span> 看周期（如 <span class="m">A<sup>6</sup> = E</span> 则 <span class="m">A<sup>11</sup> = A<sup>5</sup> = A<sup>−1</sup></span>）。</li>
  <li>由等式 <span class="m">A<sup>2</sup> − 3A + 2E = O</span> 把高次幂降下来。</li>
  <li>用对角化 <span class="m">A<sup>k</sup> = PΛ<sup>k</sup>P<sup>−1</sup></span>（第 6 章）。</li>
</ul>
<div class="note"><b>矩阵多项式</b>若 <span class="m">f(x) = a<sub>0</sub> + a<sub>1</sub>x + … + a<sub>m</sub>x<sup>m</sup></span>，则 <span class="m">f(A) = a<sub>0</sub>E + a<sub>1</sub>A + … + a<sub>m</sub>A<sup>m</sup></span>。常数项必须乘 <span class="m">E</span>，不能直接写数字。</div>
<div class="warn"><b>先看能不能交换</b><span class="m">(A+B)<sup>2</sup> = A<sup>2</sup> + 2AB + B<sup>2</sup></span> 只在 <span class="m">AB = BA</span> 时成立。题目没说可交换就展开成 <span class="m">A<sup>2</sup>+AB+BA+B<sup>2</sup></span>，这是 <a class="qref"><span class="qref-y">2019–2020</span> 卷</a>选择题的陷阱。</div>`
      },
      {
        id: '2-3',
        no: '2.3',
        title: '逆矩阵与伴随矩阵',
        tags: ['核心公式', '15/21'],
        html: `
<p>若存在 <span class="m">B</span> 使 <span class="m">AB = BA = E</span>，则 <span class="m">A</span> 可逆，<span class="m">B = A<sup>−1</sup></span>。可逆 ⟺ <span class="m">|A| ≠ 0</span> ⟺ <span class="m">r(A) = n</span>。</p>
<h4>伴随矩阵：一条主线，全部公式</h4>
<div class="formula"><span class="m">A<sup>*</sup>A = AA<sup>*</sup> = |A|E</span></div>
<p>由此立刻得到（<span class="m">|A| ≠ 0</span> 时）：</p>
<table class="tbl">
  <thead><tr><th>公式</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td><span class="m">A<sup>−1</sup> = <span class="frac"><span class="num">A<sup>*</sup></span><span class="den">|A|</span></span></span></td><td>求逆的第一种方法（二阶最快：主对调、副变号、除以行列式）</td></tr>
    <tr><td><span class="m">|A<sup>*</sup>| = |A|<sup>n−1</sup></span></td><td>由 <span class="m">|A<sup>*</sup>A| = ||A|E|</span> 两边取行列式推出</td></tr>
    <tr><td><span class="m">(A<sup>*</sup>)<sup>*</sup> = |A|<sup>n−2</sup>A</span></td><td><a class="qref"><span class="qref-y">2018–2019</span> 卷</a>证明题原题</td></tr>
    <tr><td><span class="m">(A<sup>*</sup>)<sup>−1</sup> = (A<sup>−1</sup>)<sup>*</sup> = <span class="frac"><span class="num">A</span><span class="den">|A|</span></span></span></td><td>三个量互相换算</td></tr>
    <tr><td><span class="m">(kA)<sup>*</sup> = k<sup>n−1</sup>A<sup>*</sup></span></td><td>注意是 <span class="m">n−1</span> 次方，不是 <span class="m">k</span></td></tr>
    <tr><td><span class="m">(AB)<sup>*</sup> = B<sup>*</sup>A<sup>*</sup></span></td><td>顺序颠倒</td></tr>
  </tbody>
</table>
<h4>伴随矩阵的秩</h4>
<div class="formula"><span class="m">r(A<sup>*</sup>) = n (r(A)=n)；1 (r(A)=n−1)；0 (r(A)&lt;n−1)</span></div>
<p>推理：<span class="m">r(A)=n−1</span> 时 <span class="m">AA<sup>*</sup>=O</span> 且 <span class="m">A<sup>*</sup> ≠ O</span>，故 <span class="m">r(A<sup>*</sup>) = 1</span>。这是「已知 <span class="m">r(A)</span> 求 <span class="m">r(A<sup>*</sup>)</span>」的唯一判据。</p>
<h4>用定义法求逆（多项式型）</h4>
<p>由 <span class="m">A<sup>2</sup> − A − 4E = O</span> 求 <span class="m">(A−E)<sup>−1</sup></span>：把等式凑成 <span class="m">(A−E)·X = E</span> 的形状。</p>
<div class="formula left"><span class="m">A<sup>2</sup> − A = 4E ⟹ A(A−E) = 4E ⟹ (A−E)·<span class="frac"><span class="num">A</span><span class="den">4</span></span> = E ⟹ (A−E)<sup>−1</sup> = <span class="frac"><span class="num">A</span><span class="den">4</span></span></span></div>
<p>套路固定：<strong>把要求逆的那个因子当成整体，剩下的部分除过去</strong>。</p>
<div class="warn"><b>三个高频错点</b>① <span class="m">|A+B| ≠ |A| + |B|</span>，<span class="m">(A+B)<sup>−1</sup> ≠ A<sup>−1</sup>+B<sup>−1</sup></span>；② <span class="m">(AB)<sup>−1</sup> = B<sup>−1</sup>A<sup>−1</sup></span>，顺序颠倒；③ <span class="m">|kA| = k<sup>n</sup>|A|</span>，而 <span class="m">|A<sup>*</sup>| = |A|<sup>n−1</sup></span>，两个指数别串。</div>`
      },
      {
        id: '2-4',
        no: '2.4',
        title: '矩阵方程',
        tags: ['大题', '19/21'],
        html: `
<p>矩阵方程只有一个核心动作：<strong>把未知矩阵孤立出来</strong>。关键是每次乘逆矩阵都要分清左乘还是右乘。</p>
<table class="tbl">
  <thead><tr><th>方程</th><th>解</th><th>前提</th></tr></thead>
  <tbody>
    <tr><td><span class="m">AX = B</span></td><td><span class="m">X = A<sup>−1</sup>B</span></td><td><span class="m">A</span> 可逆</td></tr>
    <tr><td><span class="m">XA = B</span></td><td><span class="m">X = BA<sup>−1</sup></span></td><td><span class="m">A</span> 可逆</td></tr>
    <tr><td><span class="m">AXB = C</span></td><td><span class="m">X = A<sup>−1</sup>CB<sup>−1</sup></span></td><td><span class="m">A, B</span> 都可逆</td></tr>
    <tr><td><span class="m">AX = X + B</span></td><td><span class="m">(A−E)X = B</span></td><td>先移项合并</td></tr>
  </tbody>
</table>
<h4>含未知矩阵的化简三步</h4>
<ol>
  <li><strong>移项</strong>：把所有含 <span class="m">X</span> 的项挪到同一边。</li>
  <li><strong>提公因子</strong>：<span class="m">AX − X = (A−E)X</span>，注意 <span class="m">X</span> 在右边时提出的是右因子。</li>
  <li><strong>两边乘逆</strong>：<span class="m">(A−E)X = B ⟹ X = (A−E)<sup>−1</sup>B</span>。</li>
</ol>
<div class="note"><b>先证可逆再求逆</b>大题标准写法是两问：先证 <span class="m">A−E</span> 可逆，再求解。证明方式是把等式整理成 <span class="m">(A−E)(…) = kE</span>，由「乘积为 <span class="m">kE</span>（<span class="m">k≠0</span>）即互为逆」直接得结论，<strong>不要</strong>先假设可逆再算。</div>
<div class="warn"><b>不能直接除</b>矩阵没有除法，也没有交换律。写 <span class="m">X = B/A</span> 或 <span class="m">X = A<sup>−1</sup>B</span> 与 <span class="m">X = BA<sup>−1</sup></span> 混用，是这类大题最常见的 0 分原因。判断口诀：<strong>未知矩阵在左，逆矩阵左乘；在右，逆矩阵右乘</strong>。</div>
<div class="tip"><b>验算技巧</b>求出 <span class="m">X</span> 后代回原方程左右各算一次，只要有一次不相等就说明乘反了。考场上花 30 秒能救 12 分。</div>`
      },
      {
        id: '2-5',
        no: '2.5',
        title: '矩阵的秩与初等变换',
        tags: ['秩', '12/21'],
        html: `
<p>秩 <span class="m">r(A)</span> 有三种等价说法：<strong>最高阶非零子式的阶数</strong>、<strong>行阶梯形中非零行的行数</strong>、<strong>行（列）向量组的极大无关组所含向量个数</strong>。求秩一律用初等行变换化行阶梯形，数非零行。</p>
<h4>秩的不等式（选择题主战场）</h4>
<div class="formula left">
<span class="m">r(A) = r(A<sup>T</sup>) = r(A<sup>T</sup>A) = r(AA<sup>T</sup>)</span><br>
<span class="m">r(A+B) ≤ r(A) + r(B)</span><br>
<span class="m">r(AB) ≤ min{r(A), r(B)}</span><br>
<span class="m">r(AB) ≥ r(A) + r(B) − n</span>（<span class="m">A</span> 是 <span class="m">m×n</span>，<span class="m">B</span> 是 <span class="m">n×s</span>）
</div>
<p>后两个合起来给出<strong>夹逼</strong>：若 <span class="m">AB = O</span>，则 <span class="m">r(A) + r(B) ≤ n</span>。</p>
<h4>乘可逆矩阵不改变秩</h4>
<p>若 <span class="m">P, Q</span> 可逆，则 <span class="m">r(PAQ) = r(A)</span>。这条在「已知 <span class="m">PAQ = B</span> 求秩」时直接秒杀。</p>
<h4>满秩分解</h4>
<p>若 <span class="m">r(A) = r</span>，则存在列满秩的 <span class="m">B</span>（<span class="m">m×r</span>）与行满秩的 <span class="m">C</span>（<span class="m">r×s</span>），使 <span class="m">A = BC</span>。做法：把 <span class="m">A</span> 化行最简形，取 <span class="m">A</span> 的 <span class="m">r</span> 个主元列组成 <span class="m">B</span>，取行最简形的非零行组成 <span class="m">C</span>。</p>
<div class="warn"><b>三个常见误判</b>① 由 <span class="m">r(A) = r</span> 推不出「任意 <span class="m">r</span> 阶子式非零」，只能说<strong>存在</strong>一个 <span class="m">r</span> 阶子式非零；② <span class="m">r(A) = r(B)</span> 推不出 <span class="m">A, B</span> 等价，还要同型；③ <span class="m">AB = O</span> 时不能推出 <span class="m">A = O</span> 或 <span class="m">B = O</span>，只能得秩的和不超过 <span class="m">n</span>。</div>`
      },
      {
        id: '2-6',
        no: '2.6',
        title: '初等矩阵与分块矩阵',
        tags: ['左行右列', '分块求逆'],
        html: `
<p>对单位矩阵做一次初等变换得到的矩阵叫<strong>初等矩阵</strong>，共三类：互换 <span class="m">E(i,j)</span>、倍乘 <span class="m">E(i(k))</span>、倍加 <span class="m">E(i,j(k))</span>。</p>
<div class="note"><b>左行右列</b>用初等矩阵<strong>左</strong>乘 <span class="m">A</span>，相当于对 <span class="m">A</span> 做同类型的<strong>行</strong>变换；<strong>右</strong>乘相当于做<strong>列</strong>变换。这条定理（定理 4）是「给一串变换，问对应哪串初等矩阵相乘」的全部依据。</div>
<h4>初等矩阵都可逆，逆还是同类</h4>
<div class="formula left"><span class="m">E(i,j)<sup>−1</sup> = E(i,j)，E(i(k))<sup>−1</sup> = E(i(1/k))，E(i,j(k))<sup>−1</sup> = E(i,j(−k))</span></div>
<p>推论：<span class="m">A</span> 可逆 ⟺ <span class="m">A</span> 可写成若干初等矩阵的乘积 ⟺ <span class="m">A</span> 与 <span class="m">E</span> 等价。</p>
<h4>分块矩阵求逆</h4>
<div class="formula left">
<span class="mat par"><span class="mrow"><span><span class="m">A</span></span><span><span class="m">O</span></span></span><span class="mrow"><span><span class="m">O</span></span><span><span class="m">B</span></span></span></span><sup>−1</sup> = <span class="mat par"><span class="mrow"><span><span class="m">A</span><sup>−1</sup></span><span><span class="m">O</span></span></span><span class="mrow"><span><span class="m">O</span></span><span><span class="m">B</span><sup>−1</sup></span></span></span>，
<span class="mat par"><span class="mrow"><span><span class="m">O</span></span><span><span class="m">A</span></span></span><span class="mrow"><span><span class="m">B</span></span><span><span class="m">O</span></span></span></span><sup>−1</sup> = <span class="mat par"><span class="mrow"><span><span class="m">O</span></span><span><span class="m">B</span><sup>−1</sup></span></span><span class="mrow"><span><span class="m">A</span><sup>−1</sup></span><span><span class="m">O</span></span></span></span>
</div>
<p>下三角分块：<span class="m"><span class="mat par"><span class="mrow"><span><span class="m">A</span></span><span><span class="m">O</span></span></span><span class="mrow"><span><span class="m">C</span></span><span><span class="m">B</span></span></span></span><sup>−1</sup> = <span class="mat par"><span class="mrow"><span><span class="m">A</span><sup>−1</sup></span><span><span class="m">O</span></span></span><span class="mrow"><span><span class="m">−B</span><sup>−1</sup><span class="m">CA</span><sup>−1</sup></span><span><span class="m">B</span><sup>−1</sup></span></span></span></span>，注意副对角块是 <span class="m">−B<sup>−1</sup>CA<sup>−1</sup></span> 而不是 <span class="m">−C<sup>−1</sup></span>。</p>
<h4>分块矩阵的行列式</h4>
<div class="formula left"><span class="m">|<span class="mat det"><span class="mrow"><span><span class="m">A</span></span><span><span class="m">O</span></span></span><span class="mrow"><span><span class="m">C</span></span><span><span class="m">B</span></span></span></span>| = |A||B|</span>，而 <span class="m">|<span class="mat det"><span class="mrow"><span><span class="m">O</span></span><span><span class="m">A</span></span></span><span class="mrow"><span><span class="m">B</span></span><span><span class="m">O</span></span></span></span>| = (−1)<sup>mn</sup>|A||B|</span></div>
<div class="warn"><b>副对角要多一个符号</b>副对角分块的行列式带 <span class="m">(−1)<sup>mn</sup></span>，其中 <span class="m">m, n</span> 是两个块的阶数。直接写 <span class="m">−|A||B|</span> 只在两块都是奇数阶时才对。</div>`
      }
    ]
  }
]);
