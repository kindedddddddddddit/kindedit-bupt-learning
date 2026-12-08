/* 第 1 章 行列式 */
window.LA_CHAPTERS = (window.LA_CHAPTERS || []).concat([
  {
    id: 'ch1',
    no: '01',
    title: '行列式',
    summary: '从二三阶的硬算，到 n 阶的性质化简、按行展开、特殊结构与克拉默法则。',
    exam: '21 套期末卷中 21 套出现，特殊结构与含参行列式 15/21',
    intro: `<div class="hook">
<p class="hook-q"><span class="hook-tag">从哪来</span>解二元一次方程组 <span class="m">a<sub>11</sub>x<sub>1</sub> + a<sub>12</sub>x<sub>2</sub> = b<sub>1</sub></span>，<span class="m">a<sub>21</sub>x<sub>1</sub> + a<sub>22</sub>x<sub>2</sub> = b<sub>2</sub></span>。两式消元，得到</p>
<div class="formula"><span class="m">x<sub>1</sub> = <span class="frac"><span class="num">b<sub>1</sub>a<sub>22</sub> − a<sub>12</sub>b<sub>2</sub></span><span class="den">a<sub>11</sub>a<sub>22</sub> − a<sub>12</sub>a<sub>21</sub></span></span>,　x<sub>2</sub> = <span class="frac"><span class="num">a<sub>11</sub>b<sub>2</sub> − b<sub>1</sub>a<sub>21</sub></span><span class="den">a<sub>11</sub>a<sub>22</sub> − a<sub>12</sub>a<sub>21</sub></span></span></span></div>
<p>分母一模一样，分子只是把某一列换成了常数项。这个结构出现得太频繁，写起来又长又容易错，于是干脆给它一个记号：一对竖线，四个数一围，交叉相乘相减。</p>
<figure class="fig">
<svg viewBox="0 0 380 250" role="img" aria-label="二阶行列式等于两向量张成的平行四边形面积">
<line class="grid" x1="40" y1="40" x2="40" y2="215"/><line class="grid" x1="40" y1="215" x2="330" y2="215"/>
<line class="ax" x1="30" y1="215" x2="345" y2="215"/><line class="ax" x1="40" y1="230" x2="40" y2="30"/>
<polygon class="acc-fill" points="40,215 160,175 220,95 100,135"/>
<line class="acc" x1="40" y1="215" x2="160" y2="175"/><line class="acc" x1="40" y1="215" x2="100" y2="135"/>
<line class="ink" x1="160" y1="175" x2="220" y2="95" stroke-dasharray="4 3"/>
<line class="ink" x1="100" y1="135" x2="220" y2="95" stroke-dasharray="4 3"/>
<circle class="dot" cx="40" cy="215" r="3"/>
<text class="lbl-ink" x="166" y="172">a</text><text class="lbl-ink" x="96" y="128">b</text>
<text class="lbl" x="248" y="58">面积 = |ad − bc|</text>
<text class="lbl" x="292" y="232">x</text><text class="lbl" x="20" y="44">y</text>
</svg>
<figcaption>二阶行列式 <span class="m">|ad − bc|</span> 就是以 <span class="m">(a,c)</span> 与 <span class="m">(b,d)</span> 为邻边的平行四边形的面积；符号则记录两个向量的「左右手关系」——逆时针为正，顺时针为负。三阶行列式同理，是三个向量张成的平行六面体体积。</figcaption>
</figure>
<p class="hook-a"><span class="hook-tag">记住这一句</span><b>行列式 = 带符号的「体积」</b>。这一句话能解释后面几乎所有性质：交换两行变号（镜像翻转）、某行乘 <span class="m">k</span> 则行列式乘 <span class="m">k</span>（一个方向拉长 <span class="m">k</span> 倍）、两行成比例则为 0（体积被压扁）。期末在这一章的固定考法是「给一个含参或特殊结构的行列式，算出来或解方程」，而化简全靠这些性质。</p>
</div>`,
    topics: [
      {
        id: '1-1',
        no: '1.1',
        title: '二、三阶行列式与对角线法则',
        tags: ['定义', '必考计算'],
        html: `
<p>二阶行列式就是一个交叉相乘再相减的数：</p>
<div class="formula"><span class="mat det"><span class="mrow"><span><span class="m">a</span></span><span><span class="m">b</span></span></span><span class="mrow"><span><span class="m">c</span></span><span><span class="m">d</span></span></span></span> <span class="m">= ad − bc</span></div>
<p>三阶行列式用<strong>对角线法则</strong>（沙路法则）：把主对角线方向的三条「斜线」上的三个元素相乘，取正号；副对角线方向的三条取负号，六项相加。</p>
<div class="formula"><span class="mat det"><span class="mrow"><span><span class="m">a</span><sub>11</sub></span><span><span class="m">a</span><sub>12</sub></span><span><span class="m">a</span><sub>13</sub></span></span><span class="mrow"><span><span class="m">a</span><sub>21</sub></span><span><span class="m">a</span><sub>22</sub></span><span><span class="m">a</span><sub>23</sub></span></span><span class="mrow"><span><span class="m">a</span><sub>31</sub></span><span><span class="m">a</span><sub>32</sub></span><span><span class="m">a</span><sub>33</sub></span></span></span></div>
<div class="formula left"><span class="m">= a<sub>11</sub>a<sub>22</sub>a<sub>33</sub> + a<sub>12</sub>a<sub>23</sub>a<sub>31</sub> + a<sub>13</sub>a<sub>21</sub>a<sub>32</sub> − a<sub>13</sub>a<sub>22</sub>a<sub>31</sub> − a<sub>11</sub>a<sub>23</sub>a<sub>32</sub> − a<sub>12</sub>a<sub>21</sub>a<sub>33</sub></span></div>
<p>记法上只要抓住一点：<strong>六项里每一项都取自不同行、不同列</strong>，这正是 n 阶行列式定义的雏形。</p>
<h4>一眼能看出的三个结论</h4>
<ul>
  <li>某行（列）全为 0，行列式为 0。</li>
  <li>两行（列）相同或成比例，行列式为 0。</li>
  <li>上（下）三角行列式等于主对角线元素之积。</li>
</ul>
<div class="warn"><b>只对二、三阶有效</b>对角线法则<strong>不能</strong>推广到四阶及以上。四阶硬套「八条斜线」会得到完全错误的结果——这是第一章最常见的低级失分。四阶以上一律走「性质化简 + 按行展开」。</div>
<div class="tip"><b>速算习惯</b>看到三阶行列式，先扫一眼有没有零、有没有两行成比例；有就直接判 0，比展开快得多。</div>`
      },
      {
        id: '1-2',
        no: '1.2',
        title: '全排列、逆序数与 n 阶行列式的定义',
        tags: ['逆序数', '符号判定'],
        html: `
<p>把 <span class="m">1, 2, …, n</span> 排成一列叫一个<strong>全排列</strong>，共有 <span class="m">n!</span> 个。在一个排列 <span class="m">p<sub>1</sub>p<sub>2</sub>…p<sub>n</sub></span> 中，若前面的数大于后面的数，就称这两个数构成一个<strong>逆序</strong>；逆序的总数记作 <span class="m">τ(p<sub>1</sub>p<sub>2</sub>…p<sub>n</sub>)</span>。</p>
<p><span class="m">τ</span> 为偶数叫偶排列，为奇数叫奇排列。对换任意两个数，排列的奇偶性一定改变。</p>
<h4>n 阶行列式的定义</h4>
<div class="formula left"><span class="m">D = |a<sub>ij</sub>|<sub>n</sub> = Σ (−1)<sup>τ(j<sub>1</sub>j<sub>2</sub>…j<sub>n</sub>)</sup> a<sub>1j<sub>1</sub></sub>a<sub>2j<sub>2</sub></sub>…a<sub>nj<sub>n</sub></sub></span></div>
<p>求和跑遍所有 <span class="m">n!</span> 个列标排列。一句话概括：<strong>每行取一个、每列取一个，乘起来，按列标排列的奇偶定正负，再全部相加</strong>。</p>
<h4>怎么数逆序数</h4>
<p>从左往右，对每个数数「它右边比它小的有几个」，累加即可。</p>
<div class="formula left"><span class="m">τ(4,3,1,2) = 3 + 2 + 0 + 0 = 5</span>，奇排列，对应项取负号。</div>
<div class="note"><b>两个等价写法</b>符号也可以写成 <span class="m">(−1)<sup>τ(i<sub>1</sub>…i<sub>n</sub>) + τ(j<sub>1</sub>…j<sub>n</sub>)</sup></span>：行标和列标都乱序时，把两个逆序数都算上。做题时固定按行标自然序、只算列标逆序数，最不容易错。</div>
<div class="warn"><b>典型题</b>「<span class="m">D</span> 中含有因子 <span class="m">a<sub>14</sub>a<sub>42</sub></span> 的正项是哪个？」——先把剩下的行（第 2、3 行）和列（第 1、3 列）配对：只有 <span class="m">a<sub>14</sub>a<sub>21</sub>a<sub>33</sub>a<sub>42</sub></span> 与 <span class="m">a<sub>14</sub>a<sub>23</sub>a<sub>31</sub>a<sub>42</sub></span> 两种可能，再分别算列排列 <span class="m">(4,1,3,2)</span> 与 <span class="m">(4,3,1,2)</span> 的逆序数定符号。这是 <a class="qref" href="#ex-2"><span class="qref-y">2013–2014</span> 卷 一、1</a> 的原题，考的就是「不重不漏地配完所有行列」。</div>`
      },
      {
        id: '1-3',
        no: '1.3',
        title: '行列式的性质与化简套路',
        tags: ['性质', '高频'],
        html: `
<p>n 阶行列式硬算不可行，全靠下面六条性质把它化成三角形。</p>
<table class="tbl">
  <thead><tr><th>性质</th><th>操作</th><th>结果</th></tr></thead>
  <tbody>
    <tr><td>转置不变</td><td><span class="m">D<sup>T</sup></span></td><td><span class="m">|A<sup>T</sup>| = |A|</span>，行与列的地位完全对称</td></tr>
    <tr><td>互换</td><td>交换两行（列）</td><td>行列式<strong>变号</strong></td></tr>
    <tr><td>倍乘</td><td>某行（列）乘 <span class="m">k</span></td><td>行列式乘 <span class="m">k</span>；反过来 <span class="m">k</span> 可以提到外面</td></tr>
    <tr><td>成比例</td><td>两行（列）相同或成比例</td><td>行列式为 <strong>0</strong></td></tr>
    <tr><td>可加性</td><td>某行拆成两组数之和</td><td>拆成两个行列式之和（<strong>一次只能拆一行</strong>）</td></tr>
    <tr><td>倍加</td><td>某行加上另一行的 <span class="m">k</span> 倍</td><td>行列式<strong>不变</strong>（最常用）</td></tr>
  </tbody>
</table>
<h4>标准套路：化三角形</h4>
<ol>
  <li>选一个「主元」，用倍加把这一列（行）其余元素全消成 0；</li>
  <li>沿这一列（行）展开，阶数降一；</li>
  <li>重复到二阶，直接算。</li>
</ol>
<div class="note"><b>提公因子的方向别弄反</b><span class="m">|kA| = k<sup>n</sup>|A|</span>（<span class="m">n</span> 阶方阵，每行都提出一个 <span class="m">k</span>）。而「某一行有公因子 <span class="m">k</span>」才只提一个 <span class="m">k</span>。这是选择题的常客。</div>
<div class="warn"><b>两种操作最容易混</b>「互换两行」要变号，「某行加另一行的倍数」不变号。考场上连着做五六步变换，符号一丢就全错。建议每做一次互换就在草稿上画个记号，最后统一数有几个负号。</div>
<h4>列线性性的经典用法</h4>
<p>若 <span class="m">A = (α, β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub>)</span>、<span class="m">B = (γ, β<sub>1</sub>, β<sub>2</sub>, β<sub>3</sub>)</span>，则</p>
<div class="formula left"><span class="m">|A + B| = |α + γ, 2β<sub>1</sub>, 2β<sub>2</sub>, 2β<sub>3</sub>| = 2<sup>3</sup>(|A| + |B|)</span></div>
<p>后三列各提出一个 2，再把第一列拆开。这类「已知 <span class="m">|A|, |B|</span> 求 <span class="m">|A+B|</span>」的题，三套卷都考过，做法完全一样：<strong>先按列拆，再把成比例的项判 0</strong>。</p>
<p><a class="qref" href="#ex-3"><span class="qref-y">2020–2021</span> 卷 一、4</a>　<a class="qref" href="#ex-51"><span class="qref-y">2010–2011</span> 卷 B 一、1</a>　<a class="qref" href="#ex-53"><span class="qref-y">2008–2009</span> 卷 A 一、4</a></p>`
      },
      {
        id: '1-4',
        no: '1.4',
        title: '按行（列）展开与代数余子式',
        tags: ['展开定理', '必考'],
        html: `
<p>在 <span class="m">n</span> 阶行列式中划去 <span class="m">a<sub>ij</sub></span> 所在的第 <span class="m">i</span> 行与第 <span class="m">j</span> 列，剩下的 <span class="m">n−1</span> 阶行列式叫<strong>余子式</strong> <span class="m">M<sub>ij</sub></span>；再配上符号就得到<strong>代数余子式</strong></p>
<div class="formula"><span class="m">A<sub>ij</sub> = (−1)<sup>i+j</sup> M<sub>ij</sub></span></div>
<h4>展开定理</h4>
<div class="formula left"><span class="m">D = a<sub>i1</sub>A<sub>i1</sub> + a<sub>i2</sub>A<sub>i2</sub> + … + a<sub>in</sub>A<sub>in</sub></span>（按第 <span class="m">i</span> 行展开）</div>
<p>按列展开同理。实用价值在于：<strong>先制造一行（列）里尽可能多的 0，再沿这一行展开</strong>，计算量骤降。</p>
<h4>异乘变零定理</h4>
<p>用第 <span class="m">j</span> 行的元素去乘第 <span class="m">i</span> 行的代数余子式（<span class="m">i ≠ j</span>），结果恒为 0：</p>
<div class="formula"><span class="m">a<sub>j1</sub>A<sub>i1</sub> + a<sub>j2</sub>A<sub>i2</sub> + … + a<sub>jn</sub>A<sub>in</sub> = 0 (i ≠ j)</span></div>
<div class="note"><b>「求代数余子式之和」的通法</b>要求 <span class="m">A<sub>21</sub> + A<sub>22</sub> + A<sub>23</sub> + A<sub>24</sub></span>，就把原行列式第 2 行整行换成 <span class="m">(1,1,1,1)</span> 再算行列式——因为代数余子式与该行元素无关。要求 <span class="m">A<sub>21</sub> + 2A<sub>22</sub></span>，就换成 <span class="m">(1,2,0,0)</span>。这一步能把「算四个三阶行列式」变成「算一个四阶行列式」。</div>
<div class="warn"><b>符号是最大的坑</b><span class="m">A<sub>ij</sub></span> 前面有 <span class="m">(−1)<sup>i+j</sup></span>，而 <span class="m">M<sub>ij</sub></span> 没有。题目一旦写「余子式」而不是「代数余子式」，符号就要自己补。
<a class="qcard" href="#ex-67"><span class="qcard-k">真题</span><span class="qcard-h"><span class="qref-y">2014–2015</span> 学年 B 卷一、1</span><span class="qcard-t">第三行各元素的余子式依次为 <span class="m">5, −3, a, −1</span>，求 <span class="m">a</span>——必须先把余子式乘上 <span class="m">(−1)<sup>3+j</sup></span> 变成代数余子式，再用异乘变零。</span></a></div>
<div class="tip"><b>展开前先看零</b>哪一行（列）的 0 最多就沿哪一行展开；如果 0 不够多，先用倍加造 0。这是所有行列式计算题的共同第一步。</div>`
      },
      {
        id: '1-5',
        no: '1.5',
        title: '特殊结构与高阶行列式',
        tags: ['范德蒙德', '递推', '15/21'],
        html: `
<p>期末的大题基本都落在这里：结构一眼可辨，方法固定。按结构对号入座即可。</p>
<table class="tbl">
  <thead><tr><th>结构特征</th><th>处理方法</th></tr></thead>
  <tbody>
    <tr><td>各行（列）元素之和相等</td><td>把其余各行（列）加到第一行（列），提出公因子，再消成三角</td></tr>
    <tr><td>两行（列）只差一个元素，形如 <span class="m">a<sub>i</sub> + λ</span></td><td>同上，和 = <span class="m">λ + Σa<sub>i</sub></span>；结果 <span class="m">λ<sup>n−1</sup>(λ + Σa<sub>i</sub>)</span></td></tr>
    <tr><td>范德蒙德型（各行是同一个数的 0,1,2,… 次幂）</td><td>直接套公式 <span class="m">∏<sub>i&gt;j</sub>(x<sub>i</sub> − x<sub>j</sub>)</span>，注意行、列顺序</td></tr>
    <tr><td>爪型（箭形）：只有第一行、第一列、主对角线非零</td><td>用主对角元素把第一行（列）消成只剩一个非零，再展开</td></tr>
    <tr><td>三对角：主对角 <span class="m">a</span>，上下次对角 <span class="m">b, c</span></td><td>按第一行展开得递推 <span class="m">D<sub>n</sub> = aD<sub>n−1</sub> − bcD<sub>n−2</sub></span></td></tr>
    <tr><td>某行（列）只有一个非零元，但阶数很高</td><td>直接沿该行展开，降阶后重复</td></tr>
  </tbody>
</table>
<h4>范德蒙德行列式</h4>
<div class="formula"><span class="mat det"><span class="mrow"><span>1</span><span>1</span><span>…</span><span>1</span></span><span class="mrow"><span><span class="m">x</span><sub>1</sub></span><span><span class="m">x</span><sub>2</sub></span><span>…</span><span><span class="m">x</span><sub>n</sub></span></span><span class="mrow"><span>⋮</span><span>⋮</span><span>⋱</span><span>⋮</span></span><span class="mrow"><span><span class="m">x</span><sub>1</sub><sup>n−1</sup></span><span><span class="m">x</span><sub>2</sub><sup>n−1</sup></span><span>…</span><span><span class="m">x</span><sub>n</sub><sup>n−1</sup></span></span></span> <span class="m">= ∏<sub>1≤j&lt;i≤n</sub>(x<sub>i</sub> − x<sub>j</sub>)</span></div>
<p>记忆要点：<strong>大下标减小下标，全部乘起来</strong>。三个数就是 <span class="m">(x<sub>2</sub>−x<sub>1</sub>)(x<sub>3</sub>−x<sub>1</sub>)(x<sub>3</sub>−x<sub>2</sub>)</span>。</p>
<h4>三对角递推的实操</h4>
<p>以 <span class="m">D<sub>4</sub> = |2,1,0,0; 1,2,1,0; 0,1,2,1; 0,0,1,2|</span> 为例，按第一行展开：</p>
<div class="formula left"><span class="m">D<sub>n</sub> = 2D<sub>n−1</sub> − D<sub>n−2</sub>，D<sub>1</sub> = 2，D<sub>2</sub> = 3</span></div>
<p>于是 <span class="m">D<sub>3</sub> = 2·3 − 2 = 4</span>，<span class="m">D<sub>4</sub> = 2·4 − 3 = 5</span>。这类题必须<strong>先写出递推式再代初值</strong>，直接硬算四阶既慢又容易错。</p>
<div class="warn"><b>「和相等」要先验证</b>不是所有 <span class="m">a<sub>i</sub>+λ</span> 型都能直接加行：只有当每行元素之和确实相同（本题为 <span class="m">λ + Σa<sub>i</sub></span>）时才能加到第一行提出。含参行列式先代特殊值试算（如 <span class="m">λ = 0</span>）能快速验证你的答案对不对。</div>`
      },
      {
        id: '1-6',
        no: '1.6',
        title: '克拉默法则',
        tags: ['方程组', '参数'],
        html: `
<p>设 <span class="m">n</span> 个未知数、<span class="m">n</span> 个方程的线性方程组 <span class="m">Ax = b</span>，系数行列式 <span class="m">D = |A|</span>。</p>
<div class="note"><b>克拉默法则</b>若 <span class="m">D ≠ 0</span>，方程组有<strong>唯一解</strong>，且 <span class="m">x<sub>j</sub> = D<sub>j</sub> / D</span>，其中 <span class="m">D<sub>j</sub></span> 是把 <span class="m">D</span> 的第 <span class="m">j</span> 列换成右端向量 <span class="m">b</span> 得到的行列式。</div>
<h4>齐次方程组的判别</h4>
<p>对 <span class="m">Ax = 0</span>（一定有零解）：</p>
<ul>
  <li><span class="m">D ≠ 0</span> ⟺ 只有零解；</li>
  <li><span class="m">D = 0</span> ⟺ 有非零解。</li>
</ul>
<p>这条在第 4、5 章会升级成 <span class="m">r(A) &lt; n</span>，但考试里遇到「<span class="m">n</span> 个方程 <span class="m">n</span> 个未知数」的齐次组，直接用行列式最快。</p>
<h4>用克拉默法则求指定未知量</h4>
<p>当系数矩阵是范德蒙德型时，两个行列式都能套公式，比值里的公共因子大量约掉：</p>
<div class="formula left"><span class="m">x<sub>1</sub> = <span class="frac"><span class="num">(a<sub>4</sub> − a<sub>2</sub>)(a<sub>4</sub> − a<sub>3</sub>)</span><span class="den">(a<sub>1</sub> − a<sub>2</sub>)(a<sub>1</sub> − a<sub>3</sub>)</span></span></span></div>
<p>这是 2013–2014 卷的填空题：方程组 <span class="m">x<sub>1</sub>+x<sub>2</sub>+x<sub>3</sub>=1</span>、<span class="m">a<sub>1</sub>x<sub>1</sub>+a<sub>2</sub>x<sub>2</sub>+a<sub>3</sub>x<sub>3</sub>=a<sub>4</sub></span>、<span class="m">a<sub>1</sub><sup>2</sup>x<sub>1</sub>+a<sub>2</sub><sup>2</sup>x<sub>2</sub>+a<sub>3</sub><sup>2</sup>x<sub>3</sub>=a<sub>4</sub><sup>2</sup></span>。系数行列式是节点 <span class="m">a<sub>1</sub>,a<sub>2</sub>,a<sub>3</sub></span> 的范德蒙德行列式，把第一列换成右端后又变成节点 <span class="m">a<sub>4</sub>,a<sub>2</sub>,a<sub>3</sub></span> 的范德蒙德行列式，相除即可。</p>
<div class="warn"><b>两个使用前提</b>① 方程个数必须等于未知数个数；② 必须 <span class="m">D ≠ 0</span>。缺一个就不能用。若 <span class="m">D = 0</span>，方程组可能无解也可能无穷多解，必须回到第 5 章的秩判别。</div>
<div class="tip"><b>含参题的另一条路</b>「<span class="m">λ</span> 取何值时方程组有唯一解 / 有无穷多解」这类题，先算 <span class="m">D(λ)</span>，令 <span class="m">D ≠ 0</span> 得唯一解的范围；再对 <span class="m">D = 0</span> 的每个 <span class="m">λ</span> 单独代入用秩判断。这是第 5 章含参讨论的标准两步。</div>`
      }
    ]
  }
]);
