/* 第 4 章 向量组的线性相关性 */
window.LA_CHAPTERS = (window.LA_CHAPTERS || []).concat([
  {
    id: 'ch4',
    no: '04',
    title: '向量组的线性相关性',
    summary: '线性表示、线性相关与无关、极大无关组、向量组的秩、基与坐标。',
    exam: '具体向量组的线性相关性 15/21，极大无关组 15/21',
    intro: `<div class="hook">
<p class="hook-q"><span class="hook-tag">从哪来</span>解方程组时最常问的一句话是「这个方程组到底有几个解」。把每个方程看成一个约束，把解看成向量，问题就变成：<b>手上这几个向量，能不能凑出目标向量？凑法唯一吗？</b></p>
<figure class="fig">
<svg viewBox="0 0 400 210" role="img" aria-label="三个向量共面则线性相关，不共面则线性无关">
<g transform="translate(105,150)">
<line class="ax" x1="-70" y1="0" x2="70" y2="0"/><line class="ax" x1="0" y1="-120" x2="0" y2="20"/>
<polygon class="warn-fill" points="-52,0 14,-8 52,-70 -14,-62"/>
<line class="warn" x1="0" y1="0" x2="58" y2="8"/><line class="acc" x1="0" y1="0" x2="10" y2="-58"/>
<line class="ink" x1="0" y1="0" x2="44" y2="-44" stroke-dasharray="4 3"/>
<text class="lbl" x="-56" y="-74">三者共面 → 相关</text>
</g>
<g transform="translate(300,150)">
<line class="ax" x1="-70" y1="0" x2="70" y2="0"/><line class="ax" x1="0" y1="-120" x2="0" y2="20"/>
<line class="acc" x1="0" y1="0" x2="58" y2="4"/>
<line class="acc" x1="0" y1="0" x2="10" y2="-58"/>
<line class="ink" x1="0" y1="0" x2="-30" y2="-46" stroke-dasharray="4 3"/>
<polygon class="acc-fill" points="0,0 58,4 40,-46 -30,-46"/>
<text class="lbl" x="-58" y="-74">不共面 → 无关</text>
</g>
</svg>
<figcaption>三个向量<b>共面</b>（其中一个能被另外两个凑出来），就是<b>线性相关</b>；<b>不共面</b>（谁也凑不出谁），就是<b>线性无关</b>。判定的硬指标是行列式：三个 3 维向量组成的行列式为 0 ⟺ 共面 ⟺ 线性相关。</figcaption>
</figure>
<p class="hook-a"><span class="hook-tag">记住这一句</span><b>线性相关 = 有冗余，线性无关 = 每个都不可替代。</b>于是「极大无关组」就是「去掉所有冗余后剩下的那一组」，「秩」就是「真正有用的向量个数」。方程组的解也就清楚了：<span class="m">r(A) = r(A|b) = n</span> 唯一解，<span class="m">r(A) = r(A|b) &lt; n</span> 无穷多解，<span class="m">r(A) &lt; r(A|b)</span> 无解。</p>
</div>`,
    topics: [
      {
        id: '4-1',
        no: '4.1',
        title: 'n 维向量与线性表示',
        tags: ['线性组合', '方程组'],
        html: `
<p><span class="m">n</span> 个实数组成的有序数组叫 <span class="m">n</span> 维向量。向量组的加法与数乘按分量进行。</p>
<p>若存在数 <span class="m">k<sub>1</sub>, …, k<sub>m</sub></span> 使</p>
<div class="formula"><span class="m">β = k<sub>1</sub>α<sub>1</sub> + k<sub>2</sub>α<sub>2</sub> + … + k<sub>m</sub>α<sub>m</sub></span></div>
<p>则称 <span class="m">β</span> 可由向量组 <span class="m">α<sub>1</sub>,…,α<sub>m</sub></span> <strong>线性表示</strong>，<span class="m">k<sub>i</sub></span> 叫表示系数。</p>
<h4>核心等价链</h4>
<div class="note"><b>一句话记住</b><span class="m">β</span> 可由 <span class="m">α<sub>1</sub>,…,α<sub>m</sub></span> 线性表示<br>
⟺ 方程组 <span class="m">x<sub>1</sub>α<sub>1</sub> + … + x<sub>m</sub>α<sub>m</sub> = β</span> 有解<br>
⟺ <span class="m">r(α<sub>1</sub>,…,α<sub>m</sub>) = r(α<sub>1</sub>,…,α<sub>m</sub>, β)</span></div>
<p>把所有向量<strong>按列</strong>摆成矩阵，做初等行变换，就是解方程组。这是整章所有计算的统一入口。</p>
<h4>向量组等价</h4>
<p>若两个向量组能互相线性表示，则称它们<strong>等价</strong>。等价的三条性质：反身、对称、传递；且等价的向量组<strong>秩相等</strong>。</p>
<div class="formula left"><span class="m">向量组 A 与 B 等价 ⟺ r(A) = r(B) = r(A, B)</span></div>
<div class="warn"><b>秩相等不等于等价</b>反例：<span class="m">A = {(1,0)}</span>，<span class="m">B = {(0,1)}</span>，秩都是 1，但互相表示不了。必须再加「能互相表示」或「<span class="m">r(A,B)</span> 也等于这个秩」。</div>
<div class="tip"><b>唯一表示的条件</b><span class="m">β</span> 能被 <span class="m">α<sub>1</sub>,…,α<sub>m</sub></span> <strong>唯一</strong>表示 ⟺ <span class="m">r(α<sub>1</sub>,…,α<sub>m</sub>) = r(α<sub>1</sub>,…,α<sub>m</sub>,β) = m</span>，即系数矩阵列满秩。</div>`
      },
      {
        id: '4-2',
        no: '4.2',
        title: '线性相关与线性无关',
        tags: ['定义', '性质'],
        html: `
<p>若存在<strong>不全为零</strong>的数 <span class="m">k<sub>1</sub>,…,k<sub>m</sub></span> 使</p>
<div class="formula"><span class="m">k<sub>1</sub>α<sub>1</sub> + … + k<sub>m</sub>α<sub>m</sub> = <b>0</b></span></div>
<p>则称向量组<strong>线性相关</strong>；若上式只有零解（即所有 <span class="m">k<sub>i</sub></span> 必须为 0），则称<strong>线性无关</strong>。</p>
<p>换成人话：相关就是「其中至少有一个向量能被其余的表示出来」，无关就是「谁也代表不了谁」。</p>
<h4>必须背下来的六条性质</h4>
<ol>
  <li>含零向量的向量组一定相关。</li>
  <li>单个向量 <span class="m">α</span> 相关 ⟺ <span class="m">α = <b>0</b></span>。</li>
  <li>两个向量相关 ⟺ 对应分量成比例（几何上共线）。</li>
  <li><span class="m">n+1</span> 个 <span class="m">n</span> 维向量一定相关（个数超过维数）。</li>
  <li><strong>部分相关 ⟹ 整体相关</strong>；逆否：<strong>整体无关 ⟹ 部分无关</strong>。</li>
  <li>无关组<strong>添加分量</strong>（每个向量同位置加坐标）仍无关；相关组<strong>减少分量</strong>可能变无关。</li>
</ol>
<h4>判定的两条主线</h4>
<ul>
  <li><strong>个数 = 维数</strong>：把向量按列摆成方阵，算行列式。非零则无关，为零则相关。</li>
  <li><strong>个数 ≠ 维数</strong>：只能用秩。<span class="m">r = 个数</span> 则无关，<span class="m">r &lt; 个数</span> 则相关。</li>
</ul>
<div class="warn"><b>「整体无关推部分无关」不能反用</b>部分无关推不出整体无关。例如 <span class="m">(1,0),(0,1),(1,1)</span> 任意两个都无关，三个放在一起就相关了。</div>
<div class="tip"><b>证明无关的标准套路</b>设 <span class="m">k<sub>1</sub>α<sub>1</sub> + … + k<sub>m</sub>α<sub>m</sub> = 0</span>，两边同乘某个向量做内积，或凑成矩阵形式 <span class="m">AK = O</span> 后用秩，最后推出所有 <span class="m">k<sub>i</sub> = 0</span>。写证明时<strong>必须从「设组合为零」开始</strong>，这是格式分。</div>`
      },
      {
        id: '4-3',
        no: '4.3',
        title: '判别定理与等价向量组',
        tags: ['以少表多', '参数'],
        html: `
<h4>三条判别定理</h4>
<div class="note"><b>定理 1（以少表多必相关）</b>若向量组 <span class="m">A: α<sub>1</sub>,…,α<sub>s</sub></span> 可由 <span class="m">B: β<sub>1</sub>,…,β<sub>t</sub></span> 线性表示，且 <span class="m">s &gt; t</span>，则 <span class="m">A</span> 线性相关。</div>
<div class="note"><b>定理 2（替换定理）</b>若 <span class="m">A</span> 线性无关且可由 <span class="m">B</span> 表示，则 <span class="m">s ≤ t</span>，并且可用 <span class="m">A</span> 中的向量替换 <span class="m">B</span> 中的 <span class="m">s</span> 个向量，使替换后的组与 <span class="m">B</span> 等价。</div>
<div class="note"><b>定理 3</b>等价的线性无关组所含向量个数相同。推论：<strong>两个等价的向量组秩相等</strong>。</div>
<h4>由相关条件求参数（15/21）</h4>
<p>题型：给一组含参向量，已知线性相关（或已知任意两个无关），求参数。</p>
<ol>
  <li>把向量按列摆成矩阵，做初等行变换化阶梯形；</li>
  <li>线性相关 ⟺ 秩小于向量个数 ⟺ 阶梯形非零行数不足；</li>
  <li>令某个主元为 0，解出参数；</li>
  <li>若题目还有「任意两个无关」的条件，用它排除使某两列成比例的根。</li>
</ol>
<h4>线性组合之间的相关性</h4>
<p>设 <span class="m">β<sub>i</sub> = Σ<sub>j</sub> c<sub>ji</sub>α<sub>j</sub></span>，记系数矩阵 <span class="m">C = (c<sub>ji</sub>)</span>，则</p>
<div class="formula left"><span class="m">β 组无关 ⟺ |C| ≠ 0（在 α 组无关的前提下）</span></div>
<p>所以「判断 <span class="m">α<sub>1</sub>+α<sub>2</sub>, α<sub>2</sub>+α<sub>3</sub>, …, α<sub>s</sub>+α<sub>1</sub></span> 的相关性」只要算这个循环矩阵的行列式：<span class="m">s</span> 为奇数时行列式为 2、非零，无关；<span class="m">s</span> 为偶数时为 0，相关。这是 <a class="qref"><span class="qref-y">2020–2021</span> 卷</a>的 12 分大题。</p>
<div class="warn"><b>行列式法的前提</b>只有当<strong>向量个数 = 维数</strong>时才能用行列式判相关。三个四维向量不能用三阶行列式，必须用秩。</div>`
      },
      {
        id: '4-4',
        no: '4.4',
        title: '极大无关组与向量组的秩',
        tags: ['大题', '15/21'],
        html: `
<p>向量组 <span class="m">T</span> 的一个部分组 <span class="m">α<sub>i<sub>1</sub></sub>,…,α<sub>i<sub>r</sub></sub></span> 若满足：① 线性无关；② 再添任一向量就相关（等价于 <span class="m">T</span> 中每个向量都能由它表示），则称其为<strong>极大线性无关组</strong>，所含向量个数 <span class="m">r</span> 就是<strong>向量组的秩</strong>。</p>
<h4>求法：列摆行变换</h4>
<ol>
  <li>把 <span class="m">α<sub>1</sub>,…,α<sub>m</sub></span> <strong>按列</strong>排成矩阵 <span class="m">A</span>；</li>
  <li>只做<strong>初等行变换</strong>，化成行阶梯形；</li>
  <li>非零行数 = 秩；主元所在的<strong>列号</strong>对应原向量，就是极大无关组。</li>
</ol>
<p>要继续把其余向量表示出来，就再化成<strong>行最简形</strong>：非主元列的各分量，恰好就是该向量用极大无关组表示的系数。</p>
<div class="note"><b>为什么只能做行变换</b>行变换对应方程组的同解变形，保持列向量之间的线性关系不变；一旦做了列变换，列与列的对应关系就被打乱，主元列就不再对应原来的 <span class="m">α<sub>i</sub></span> 了。</div>
<h4>标准大题流程（12 分）</h4>
<ol>
  <li>写矩阵 <span class="m">A = (α<sub>1</sub>, α<sub>2</sub>, α<sub>3</sub>, α<sub>4</sub>)</span>；</li>
  <li>化行阶梯形，读出秩 <span class="m">r</span>，写出一个极大无关组；</li>
  <li>继续化行最简形，把非主元列写成主元列的线性组合；</li>
  <li>把系数抄回去，写成 <span class="m">α<sub>3</sub> = c<sub>1</sub>α<sub>1</sub> + c<sub>2</sub>α<sub>2</sub></span> 的形式。</li>
</ol>
<div class="warn"><b>答案不唯一</b>极大无关组通常不唯一（只要取的是主元列就行，但不同的化简顺序可能得到不同的主元列）。考试中写<strong>一个</strong>即可，但表示系数必须与所选的组对应，不能张冠李戴。</div>
<div class="tip"><b>含参的秩</b>若秩已知（如「秩为 3」），先化阶梯形，令非零行数等于给定值，解出参数，再继续求极大无关组。参数往往出现在最后一行，令其整行为零即可。</div>`
      },
      {
        id: '4-5',
        no: '4.5',
        title: '向量空间、基与坐标',
        tags: ['基', '坐标'],
        html: `
<p>对加法与数乘封闭的非空向量集合叫<strong>向量空间</strong>。向量空间 <span class="m">V</span> 中一组线性无关、且能表示 <span class="m">V</span> 中所有向量的向量组叫<strong>基</strong>，基所含向量个数叫<strong>维数</strong> <span class="m">dim V</span>。</p>
<h4>坐标</h4>
<p>若 <span class="m">α<sub>1</sub>,…,α<sub>n</sub></span> 是基，则任意 <span class="m">β</span> 可唯一表示为</p>
<div class="formula"><span class="m">β = x<sub>1</sub>α<sub>1</sub> + … + x<sub>n</sub>α<sub>n</sub></span>，称 <span class="m">(x<sub>1</sub>,…,x<sub>n</sub>)<sup>T</sup></span> 为 <span class="m">β</span> 在该基下的坐标</div>
<p>求坐标就是解方程组 <span class="m">(α<sub>1</sub>,…,α<sub>n</sub>)x = β</span>，即对增广矩阵做行变换。</p>
<h4>过渡矩阵</h4>
<p>设两组基 <span class="m">α<sub>1</sub>,…,α<sub>n</sub></span> 与 <span class="m">β<sub>1</sub>,…,β<sub>n</sub></span>，若</p>
<div class="formula"><span class="m">(β<sub>1</sub>, β<sub>2</sub>, …, β<sub>n</sub>) = (α<sub>1</sub>, α<sub>2</sub>, …, α<sub>n</sub>) P</span></div>
<p>则 <span class="m">P</span> 叫从旧基到新基的<strong>过渡矩阵</strong>，且 <span class="m">P</span> 必可逆。求法：对 <span class="m">(α<sub>1</sub>…α<sub>n</sub> | β<sub>1</sub>…β<sub>n</sub>)</span> 做行变换，把左边化成 <span class="m">E</span>，右边就是 <span class="m">P</span>。</p>
<h4>坐标变换公式</h4>
<p>若向量在旧基下坐标为 <span class="m">x</span>、新基下坐标为 <span class="m">y</span>，则</p>
<div class="formula"><span class="m">x = P y</span>，即 <span class="m">y = P<sup>−1</sup>x</span></div>
<p>方向别记反：<strong>过渡矩阵把新坐标变成旧坐标</strong>。</p>
<div class="warn"><b>过渡矩阵的方向</b><span class="m">(β) = (α)P</span> 中 <span class="m">P</span> 是「从 <span class="m">α</span> 到 <span class="m">β</span>」的过渡矩阵，但坐标变换是 <span class="m">x = Py</span>（旧 = 新 × P）。题目若问「<span class="m">β</span> 基到 <span class="m">α</span> 基的过渡矩阵」，答案是 <span class="m">P<sup>−1</sup></span>。</div>
<div class="tip"><b>常见小题</b>「求 <span class="m">V = {(x<sub>1</sub>,x<sub>2</sub>,x<sub>3</sub>) | x<sub>1</sub>+x<sub>2</sub>+x<sub>3</sub>=0}</span> 的一组基」：解出一个自由变量关系，取 <span class="m">(−1,1,0)</span> 与 <span class="m">(−1,0,1)</span> 即可，维数为 2。这类题只要写出<strong>一组</strong>基，不必是标准正交基。</div>`
      }
    ]
  }
]);
