/* 易错点：按章排列，freq 为 21 套期末卷中的出现频次 */
window.LA_TRAPS = (window.LA_TRAPS || []).concat([
  /* ---------------- 第 1 章 ---------------- */
  {
    id: 't-1-1', no: 'T01', chapter: 'ch1', freq: '15/21',
    title: '四阶及以上硬套对角线法则',
    src: '2019–2020 A 卷一、2；2023–2024 A 卷一、1',
    html: `<p><b>错在哪</b>把三阶的「六条斜线」扩成四阶的「八条斜线」，直接写出 8 项相加。</p>
<p><b>为什么错</b>对角线法则只是三阶行列式定义的巧合，四阶行列式有 <span class="m">4! = 24</span> 项，八条斜线漏掉了 16 项。</p>
<p class="trap-fix"><b>正确做法</b>四阶以上一律「性质化简 + 按行展开」。看到 <span class="m">1,2,3,4</span> 这种循环结构，先把各行加到第一行提出公因子，再逐列相减，两步就能降成三阶。</p>`
  },
  {
    id: 't-1-2', no: 'T02', chapter: 'ch1', freq: '6/21',
    title: '代数余子式漏掉 (−1)^(i+j)',
    src: '2014–2015 B 卷一、1；2011–2012 A 卷二、5',
    html: `<p><b>错在哪</b>题目说「余子式」，就直接拿余子式去用展开定理或异乘变零。</p>
<p><b>为什么错</b>展开定理用的是<strong>代数余子式</strong> <span class="m">A<sub>ij</sub> = (−1)<sup>i+j</sup>M<sub>ij</sub></span>，余子式 <span class="m">M<sub>ij</sub></span> 没有符号。</p>
<p class="trap-fix"><b>正确做法</b>先圈出题目的关键词：写「余子式」就要自己乘 <span class="m">(−1)<sup>i+j</sup></span>，写「代数余子式」才能直接用。第二行、第三行的符号是 <span class="m">−,+,−,+</span>，别按第一行的 <span class="m">+,−,+,−</span> 套。</p>`
  },
  {
    id: 't-1-3', no: 'T03', chapter: 'ch1', freq: '9/21',
    title: '提公因子时把 |kA| 写成 k|A|',
    src: '2020–2021 A 卷一、4；2008–2009 A 卷一、4',
    html: `<p><b>错在哪</b>看到 <span class="m">|2A|</span> 就写 <span class="m">2|A|</span>，或看到某一行有公因子却每行都提。</p>
<p><b>为什么错</b><span class="m">|kA|</span> 是每一行都乘了 <span class="m">k</span>，<span class="m">n</span> 阶方阵要提出 <span class="m">n</span> 个 <span class="m">k</span>，所以 <span class="m">|kA| = k<sup>n</sup>|A|</span>。</p>
<p class="trap-fix"><b>正确做法</b>记两条：<strong>整体乘 <span class="m">k</span> 提 <span class="m">k<sup>n</sup></span>，单行乘 <span class="m">k</span> 提 <span class="m">k</span></strong>。做列线性性拆分时，先数清楚有几列被乘了系数，一次提出。</p>`
  },
  {
    id: 't-1-4', no: 'T04', chapter: 'ch1', freq: '9/21',
    title: '互换两行忘记变号',
    src: '2008–2009 A 卷一、4；2010–2011 A 卷一、4',
    html: `<p><b>错在哪</b>连续做七八步行变换，中间交换过两行，最后结果符号反了。</p>
<p><b>为什么错</b>「互换」与「倍加」是两种性质：互换变号，倍加不变。混在一起做就容易漏。</p>
<p class="trap-fix"><b>正确做法</b>尽量避免互换：需要把某行换到主元位置时，改用「把主元行加到目标行再处理」。实在要换，在草稿上写 <span class="m">(−1)</span> 计数，最后统一乘。</p>`
  },
  {
    id: 't-1-5', no: 'T05', chapter: 'ch1', freq: '4/21',
    title: '范德蒙德行列式的符号与顺序搞反',
    src: '2019–2020 A 卷一、2；2013–2014 一、2',
    html: `<p><b>错在哪</b>写成 <span class="m">(x<sub>1</sub>−x<sub>2</sub>)(x<sub>1</sub>−x<sub>3</sub>)(x<sub>2</sub>−x<sub>3</sub>)</span>，或者把行列式的行顺序颠倒后没补符号。</p>
<p><b>为什么错</b>标准范德蒙德是「大下标减小下标」：<span class="m">∏<sub>i&gt;j</sub>(x<sub>i</sub>−x<sub>j</sub>)</span>。行顺序颠倒相当于做了若干次互换，要乘 <span class="m">(−1)</span> 的相应次幂。</p>
<p class="trap-fix"><b>正确做法</b>先判断行列式的行是「按 <span class="m">x</span> 的 0,1,2 次幂递增」还是递减。递增直接套公式；递减要先数互换次数（<span class="m">n(n−1)/2</span> 次），符号为 <span class="m">(−1)<sup>n(n−1)/2</sup></span>。</p>`
  },
  {
    id: 't-1-6', no: 'T06', chapter: 'ch1', freq: '2/21',
    title: '克拉默法则在 D = 0 时照用',
    src: '2013–2014 一、2；2009–2010 A 卷一、8',
    html: `<p><b>错在哪</b>算完 <span class="m">D = 0</span> 仍写 <span class="m">x<sub>j</sub> = D<sub>j</sub>/D</span>，或直接说「无解」。</p>
<p><b>为什么错</b><span class="m">D = 0</span> 时克拉默法则完全失效，此时可能无解也可能无穷多解，必须看秩。</p>
<p class="trap-fix"><b>正确做法</b>含参方程组先算 <span class="m">D(λ)</span>：<span class="m">D ≠ 0</span> 给唯一解；对 <span class="m">D = 0</span> 的每个根，把 <span class="m">λ</span> 代回增广矩阵做行变换，比较 <span class="m">r(A)</span> 与 <span class="m">r(\bar{A})</span>。</p>`
  },

  /* ---------------- 第 2 章 ---------------- */
  {
    id: 't-2-1', no: 'T07', chapter: 'ch2', freq: '2/21',
    title: '(AB)^T 写成 A^T B^T',
    src: '2008–2009 A 卷一、1；B 卷一、1',
    html: `<p><b>错在哪</b>转置时忘记颠倒顺序，<span class="m">(AB)<sup>T</sup> = A<sup>T</sup>B<sup>T</sup></span>。</p>
<p><b>为什么错</b>维度就不对：<span class="m">A<sup>T</sup>B<sup>T</sup></span> 往往连乘法都没定义。</p>
<p class="trap-fix"><b>正确做法</b><span class="m">(AB)<sup>T</sup> = B<sup>T</sup>A<sup>T</sup></span>，三个以上就整个倒过来：<span class="m">(ABC)<sup>T</sup> = C<sup>T</sup>B<sup>T</sup>A<sup>T</sup></span>。逆矩阵同理。</p>`
  },
  {
    id: 't-2-2', no: 'T08', chapter: 'ch2', freq: '15/21',
    title: '把 (A+B)^(−1) 拆成 A^(−1)+B^(−1)',
    src: '2023–2024 A 卷一、5；2018–2019 B 卷一、3',
    html: `<p><b>错在哪</b>看到 <span class="m">A+B</span> 的逆或行列式，按数的运算法则直接拆开。</p>
<p><b>为什么错</b>矩阵的逆与行列式都不是线性的：<span class="m">|A+B| ≠ |A|+|B|</span>，<span class="m">(A+B)<sup>−1</sup> ≠ A<sup>−1</sup>+B<sup>−1</sup></span>。</p>
<p class="trap-fix"><b>正确做法</b>处理 <span class="m">(A<sup>−1</sup>+B)</span> 这类式子，先提公因子：<span class="m">A<sup>−1</sup>+B = A<sup>−1</sup>(E+AB)</span>，于是 <span class="m">|A<sup>−1</sup>+B| = |E+AB|/|A|</span>。这是「已知 <span class="m">|A<sup>−1</sup>+B|</span> 求 <span class="m">|B<sup>−1</sup>+A|</span>」的标准解法。</p>`
  },
  {
    id: 't-2-3', no: 'T09', chapter: 'ch2', freq: '12/21',
    title: '|A*| 与 |kA| 的指数串用',
    src: '2023–2024 A 卷一、5；2008–2009 A 卷一、3',
    html: `<p><b>错在哪</b>写 <span class="m">|A<sup>*</sup>| = |A|<sup>n</sup></span> 或 <span class="m">|3A| = 3|A|</span>。</p>
<p><b>为什么错</b>两个公式的指数来源不同：<span class="m">|A<sup>*</sup>| = |A|<sup>n−1</sup></span> 来自 <span class="m">A<sup>*</sup>A = |A|E</span> 取行列式；<span class="m">|kA| = k<sup>n</sup>|A|</span> 来自每行提一个 <span class="m">k</span>。</p>
<p class="trap-fix"><b>正确做法</b>把两条并排写在草稿上：<strong>伴随降一阶，数乘升 <span class="m">n</span> 阶</strong>。遇到 <span class="m">|(3A)<sup>−1</sup> − 2A<sup>*</sup>|</span> 这种题，先统一成 <span class="m">A</span> 的多项式再提公因子。</p>`
  },
  {
    id: 't-2-4', no: 'T10', chapter: 'ch2', freq: '19/21',
    title: '矩阵方程左乘右乘搞反',
    src: '2025–2026 A 卷三；2023–2024 A 卷五、1',
    html: `<p><b>错在哪</b>由 <span class="m">AX = B</span> 得 <span class="m">X = BA<sup>−1</sup></span>，或把 <span class="m">AX − X</span> 提成 <span class="m">X(A−E)</span>。</p>
<p><b>为什么错</b>矩阵乘法不交换，<span class="m">AX − X = (A−E)X</span>，<span class="m">X</span> 在右边。</p>
<p class="trap-fix"><b>正确做法</b>口诀：<strong>未知矩阵在左，逆矩阵左乘；在右，逆矩阵右乘</strong>。<span class="m">AX−X = (A−E)X</span>；<span class="m">XA−X = X(A−E)</span>。求完代回验算一次。</p>`
  },
  {
    id: 't-2-5', no: 'T11', chapter: 'ch2', freq: '5/21',
    title: '由 AB = O 推出 A = O 或 B = O',
    src: '2020–2021 A 卷一、5；2018–2019 A 卷二、4',
    html: `<p><b>错在哪</b>把矩阵当数，认为乘积为零必有一个因子为零，进而推出可逆或满秩。</p>
<p><b>为什么错</b>矩阵有零因子，例如 <span class="m">[[1,0],[0,0]]·[[0,0],[1,0]] = O</span>，两个因子都非零。</p>
<p class="trap-fix"><b>正确做法</b>由 <span class="m">AB = O</span> 只能得 <span class="m">r(A) + r(B) ≤ n</span>（<span class="m">B</span> 的列都是 <span class="m">Ax=0</span> 的解）。要得「必有一个为零」，需要额外的可逆或满秩条件。</p>`
  },
  {
    id: 't-2-6', no: 'T12', chapter: 'ch2', freq: '12/21',
    title: '伴随矩阵的秩判据记错',
    src: '2020–2021 A 卷一、9；2014–2015 A 卷一、6',
    html: `<p><b>错在哪</b>已知 <span class="m">r(A) = n−1</span>，仍写 <span class="m">r(A<sup>*</sup>) = n−1</span>。</p>
<p><b>为什么错</b>此时 <span class="m">AA<sup>*</sup> = |A|E = O</span>，且 <span class="m">A<sup>*</sup> ≠ O</span>，只能有 <span class="m">r(A<sup>*</sup>) = 1</span>。</p>
<p class="trap-fix"><b>正确做法</b>三段式记牢：<span class="m">r(A)=n → r(A<sup>*</sup>)=n</span>；<span class="m">r(A)=n−1 → 1</span>；<span class="m">r(A)&lt;n−1 → 0</span>。中间那段的 1 是关键。</p>`
  },

  /* ---------------- 第 3 章 ---------------- */
  {
    id: 't-3-1', no: 'T13', chapter: 'ch3', freq: '4/21',
    title: '线面夹角用了 cos',
    src: '2017–2018 A 卷一、5；2012–2013 A 卷一、5',
    html: `<p><b>错在哪</b>求直线与平面夹角时写 <span class="m">cos θ = |s·n|/(|s||n|)</span>。</p>
<p><b>为什么错</b>直线与法向量的夹角是 <span class="m">90° − θ</span>，所以 <span class="m">cos(90°−θ) = sin θ</span>。</p>
<p class="trap-fix"><b>正确做法</b><strong>线线用 cos，线面用 sin</strong>，面面用 cos。三者都是取绝对值后的锐角。</p>`
  },
  {
    id: 't-3-2', no: 'T14', chapter: 'ch3', freq: '3/21',
    title: '叉乘展开时 j 项符号丢失',
    src: '2013–2014 一、5；2018–2019 B 卷一、5',
    html: `<p><b>错在哪</b>按第一行展开 <span class="m">i, j, k</span> 时三项都写正号。</p>
<p><b>为什么错</b>按第一行展开的符号是 <span class="m">+, −, +</span>，中间 <span class="m">j</span> 那一项要变号。</p>
<p class="trap-fix"><b>正确做法</b>写成 <span class="m">(y<sub>1</sub>z<sub>2</sub>−z<sub>1</sub>y<sub>2</sub>)i − (x<sub>1</sub>z<sub>2</sub>−z<sub>1</sub>x<sub>2</sub>)j + (x<sub>1</sub>y<sub>2</sub>−y<sub>1</sub>x<sub>2</sub>)k</span>，或者直接用行列式记号算，别凭记忆写。</p>`
  },

  /* ---------------- 第 4 章 ---------------- */
  {
    id: 't-4-1', no: 'T15', chapter: 'ch4', freq: '6/21',
    title: '秩相等就判等价',
    src: '2014–2015 B 卷一、6；2011–2012 A 卷二、4',
    html: `<p><b>错在哪</b>两个向量组秩都是 2，就说它们等价。</p>
<p><b>为什么错</b><span class="m">{(1,0)}</span> 与 <span class="m">{(0,1)}</span> 秩相同却互相表示不了。</p>
<p class="trap-fix"><b>正确做法</b>等价要同时满足「能互相表示」。判据用 <span class="m">r(A) = r(B) = r(A, B)</span>，三者相等才等价。</p>`
  },
  {
    id: 't-4-2', no: 'T16', chapter: 'ch4', freq: '15/21',
    title: '部分无关推出整体无关',
    src: '2010–2011 A 卷一、3；2009–2010 A 卷一、5',
    html: `<p><b>错在哪</b>看到任意两个向量都无关，就断定整个向量组无关。</p>
<p><b>为什么错</b>相关性是整体性质：<span class="m">(1,0),(0,1),(1,1)</span> 两两无关，三个却相关。</p>
<p class="trap-fix"><b>正确做法</b>只能反向用：<strong>整体无关 ⟹ 部分无关</strong>。要判整体，必须算秩或行列式。</p>`
  },
  {
    id: 't-4-3', no: 'T17', chapter: 'ch4', freq: '15/21',
    title: '求极大无关组时做了列变换',
    src: '2023–2024 A 卷三；2020–2021 A 卷二',
    html: `<p><b>错在哪</b>化阶梯形时顺手做了列交换或列倍加，然后拿主元列号去对应原向量。</p>
<p><b>为什么错</b>列变换会打乱列与列之间的对应关系，主元列不再对应原来的 <span class="m">α<sub>i</sub></span>。</p>
<p class="trap-fix"><b>正确做法</b>只做<strong>初等行变换</strong>。把向量按列摆成矩阵后，行变换保持列间的线性关系，主元列号才能直接对应原向量。</p>`
  },

  /* ---------------- 第 5 章 ---------------- */
  {
    id: 't-5-1', no: 'T18', chapter: 'ch5', freq: '9/21',
    title: '基础解系个数写成 r',
    src: '2025–2026 A 卷一、6；2019–2020 A 卷一、8',
    html: `<p><b>错在哪</b>把基础解系所含向量个数记成秩 <span class="m">r</span>。</p>
<p><b>为什么错</b>解空间的维数是 <span class="m">n − r</span>，秩越大自由变量越少。</p>
<p class="trap-fix"><b>正确做法</b>先数未知数 <span class="m">n</span>，再算 <span class="m">r</span>，基础解系含 <span class="m">n−r</span> 个。通解里任意常数的个数必须等于 <span class="m">n−r</span>，写完立刻核对。</p>`
  },
  {
    id: 't-5-2', no: 'T19', chapter: 'ch5', freq: '19/21',
    title: '非齐次通解的特解取了零向量',
    src: '2017–2018 A 卷一、6；2008–2009 A 卷一、9',
    html: `<p><b>错在哪</b>通解写成 <span class="m">k<sub>1</sub>ξ<sub>1</sub> + k<sub>2</sub>ξ<sub>2</sub></span>，漏了特解；或把零向量当特解。</p>
<p><b>为什么错</b>零向量只满足齐次组 <span class="m">Ax=0</span>，不满足 <span class="m">Ax=b</span>（<span class="m">b≠0</span>）。</p>
<p class="trap-fix"><b>正确做法</b>通解 = 特解 + 齐次通解。特解从行最简形里令自由变量全取 0 直接读出，代回验算一行再写答案。</p>`
  },
  {
    id: 't-5-3', no: 'T20', chapter: 'ch5', freq: '15/21',
    title: '含参行变换直接用 (a−1) 作除数',
    src: '2025–2026 A 卷五；2019–2020 A 卷五',
    html: `<p><b>错在哪</b>行变换时写「第 2 行除以 <span class="m">a−1</span>」，没讨论 <span class="m">a = 1</span>。</p>
<p><b>为什么错</b><span class="m">a = 1</span> 时除数为零，这一步无意义，而这种情况往往正好对应「无解」或「无穷多解」。</p>
<p class="trap-fix"><b>正确做法</b>尽量用「倍加」把参数赶到最后一行的常数位置，避免含参除法。必须除时，先写「当 <span class="m">a ≠ 1</span> 时……」，再单独讨论 <span class="m">a = 1</span>。</p>`
  },
  {
    id: 't-5-4', no: 'T21', chapter: 'ch5', freq: '3/21',
    title: '两个齐次组的公共解当成并集',
    src: '2010–2011 A 卷五；2025–2026 B 卷一、3',
    html: `<p><b>错在哪</b>把两个基础解系直接拼在一起当公共解。</p>
<p><b>为什么错</b>公共解必须同时满足两组方程，是把两组方程<strong>联立</strong>后的解空间，维数只会更小。</p>
<p class="trap-fix"><b>正确做法</b>把两组方程的系数矩阵上下叠成一个大矩阵，解这个大齐次组，得到的就是公共解。若已知其中一组的通解，就把它代入另一组解出参数。</p>`
  },

  /* ---------------- 第 6 章 ---------------- */
  {
    id: 't-6-1', no: 'T22', chapter: 'ch6', freq: '6/21',
    title: '相似矩阵的特征向量也相同',
    src: '2025–2026 A 卷一、8；2014–2015 A 卷一、9',
    html: `<p><b>错在哪</b>认为 <span class="m">A ~ B</span> 则两者的特征向量一样。</p>
<p><b>为什么错</b>相似只保证特征值相同。若 <span class="m">B = P<sup>−1</sup>AP</span>，<span class="m">A</span> 的特征向量 <span class="m">x</span> 对应 <span class="m">B</span> 的特征向量是 <span class="m">P<sup>−1</sup>x</span>。</p>
<p class="trap-fix"><b>正确做法</b>相似不变量只有：特征多项式、特征值、行列式、迹、秩。<strong>特征向量不是不变量</strong>。</p>`
  },
  {
    id: 't-6-2', no: 'T23', chapter: 'ch6', freq: '7/21',
    title: '有重根就判不可对角化',
    src: '2017–2018 A 卷六；2012–2013 A 卷六',
    html: `<p><b>错在哪</b>特征多项式有重根，直接写「不可对角化」。</p>
<p><b>为什么错</b>重根也可能可对角化，关键是几何重数是否等于代数重数。</p>
<p class="trap-fix"><b>正确做法</b>对每个重根 <span class="m">λ<sub>i</sub></span> 算 <span class="m">n − r(λ<sub>i</sub>E − A)</span>，等于重数才可对角化。<span class="m">n</span> 个特征值互异是可对角化的<strong>充分</strong>条件，不是必要条件。</p>`
  },
  {
    id: 't-6-3', no: 'T24', chapter: 'ch6', freq: '15/21',
    title: '|A+kE| 当成 |A|+k',
    src: '2023–2024 B 卷一、2；2020–2021 A 卷一、7',
    html: `<p><b>错在哪</b>把 <span class="m">|A+E|</span> 算成 <span class="m">|A|+1</span>。</p>
<p><b>为什么错</b>行列式对矩阵加法没有线性性。</p>
<p class="trap-fix"><b>正确做法</b><span class="m">A+kE</span> 的特征值是 <span class="m">λ<sub>i</sub>+k</span>，所以 <span class="m">|A+kE| = ∏(λ<sub>i</sub>+k)</span>。同理 <span class="m">|f(A)| = ∏f(λ<sub>i</sub>)</span>。知道特征值就能秒算，不用求矩阵。</p>`
  },

  /* ---------------- 第 7 章 ---------------- */
  {
    id: 't-7-1', no: 'T25', chapter: 'ch7', freq: '18/21',
    title: '二次型矩阵的交叉项不除以 2',
    src: '2008–2009 A 卷一、10；2010–2011 A 卷一、9',
    html: `<p><b>错在哪</b><span class="m">f = x<sub>1</sub><sup>2</sup> + 2x<sub>2</sub><sup>2</sup> + 2x<sub>1</sub>x<sub>2</sub></span> 写成矩阵 <span class="m">[[1,2],[2,2]]</span>。</p>
<p><b>为什么错</b>展开式里交叉项是 <span class="m">2a<sub>12</sub>x<sub>1</sub>x<sub>2</sub></span>，已经含了因子 2，所以 <span class="m">a<sub>12</sub></span> 只能是系数的一半。</p>
<p class="trap-fix"><b>正确做法</b>看到 <span class="m">2x<sub>i</sub>x<sub>j</sub></span> 就填 1，看到 <span class="m">6x<sub>i</sub>x<sub>j</sub></span> 就填 3。写完把矩阵展开验算一遍。</p>`
  },
  {
    id: 't-7-2', no: 'T26', chapter: 'ch7', freq: '3/21',
    title: '惯性指数与特征值个数对不上',
    src: '2025–2026 A 卷一、9；2023–2024 B 卷一、9',
    html: `<p><b>错在哪</b>用配方法得到标准形后，直接把系数个数当惯性指数，或把零特征值算进负惯性指数。</p>
<p><b>为什么错</b>惯性指数只看符号，零不算；<span class="m">p+q = r(A) ≤ n</span>，零特征值不计入任何一边。</p>
<p class="trap-fix"><b>正确做法</b>数正特征值个数为 <span class="m">p</span>、负特征值个数为 <span class="m">q</span>，零特征值只影响秩。规范形写成 <span class="m">y<sub>1</sub><sup>2</sup>+…+y<sub>p</sub><sup>2</sup>−y<sub>p+1</sub><sup>2</sup>−…−y<sub>p+q</sub><sup>2</sup></span>。</p>`
  },
  {
    id: 't-7-3', no: 'T27', chapter: 'ch7', freq: '6/21',
    title: '正定性只看 |A| > 0',
    src: '2020–2021 A 卷一、8；2014–2015 B 卷一、10',
    html: `<p><b>错在哪</b>算出 <span class="m">|A| &gt; 0</span> 就判正定。</p>
<p><b>为什么错</b><span class="m">|A| &gt; 0</span> 只是必要条件。二阶矩阵 <span class="m">[[−1,0],[0,−2]]</span> 的行列式为 2，却是负定的。</p>
<p class="trap-fix"><b>正确做法</b>用<strong>各阶顺序主子式全大于 0</strong>，或全部特征值大于 0。求参数范围时优先用顺序主子式，因为它给出的是关于参数的逐阶不等式。</p>`
  },
  {
    id: 't-7-4', no: 'T28', chapter: 'ch7', freq: '15/21',
    title: '正交对角化时对互异特征向量也做施密特',
    src: '2020–2021 A 卷四；2019–2020 A 卷七',
    html: `<p><b>错在哪</b>三个特征值互不相同，仍把三个特征向量拿去正交化，算得又长又错。</p>
<p><b>为什么错</b>实对称矩阵不同特征值的特征向量<strong>自动正交</strong>，不需要再正交化。</p>
<p class="trap-fix"><b>正确做法</b>只有<strong>同一特征值</strong>对应多个特征向量（重根）时才做施密特正交化。互异情形只需单位化。</p>`
  },

  /* ---------------- 第 8 章 ---------------- */
  {
    id: 't-8-1', no: 'T29', chapter: 'ch8', freq: '2/21',
    title: '旋转曲面绕错轴',
    src: '2018–2019 B 卷一、10；2012–2013 B 卷一、9',
    html: `<p><b>错在哪</b>题目说绕 <span class="m">y</span> 轴旋转，却把 <span class="m">y</span> 换成了 <span class="m">√(x<sup>2</sup>+z<sup>2</sup>)</span>。</p>
<p><b>为什么错</b>绕哪根轴转，那根轴的坐标就不变，被替换的是另一个变量。</p>
<p class="trap-fix"><b>正确做法</b>绕 <span class="m">y</span> 轴：<span class="m">y</span> 保留，<span class="m">x → ±√(x<sup>2</sup>+z<sup>2</sup>)</span>。写完检查：方程里应该出现 <span class="m">x<sup>2</sup>+z<sup>2</sup></span> 这个组合，而不该出现单独的 <span class="m">x</span> 或 <span class="m">z</span>。</p>`
  },
  {
    id: 't-8-2', no: 'T30', chapter: 'ch8', freq: '3/21',
    title: '投影曲线漏写 z = 0',
    src: '2018–2019 A 卷一、10；2012–2013 A 卷一、9',
    html: `<p><b>错在哪</b>只写出消元后的 <span class="m">H(x,y) = 0</span> 就当作投影曲线。</p>
<p><b>为什么错</b><span class="m">H(x,y)=0</span> 是柱面，沿 <span class="m">z</span> 轴无限延伸，不是平面曲线。</p>
<p class="trap-fix"><b>正确做法</b>投影曲线必须写成方程组 <span class="m">{ H(x,y) = 0, z = 0 }</span>。投影<strong>区域</strong>才是不等式 <span class="m">H(x,y) ≤ 0</span>，注意区分「曲线」与「区域」。</p>`
  },

  /* ---------------- 第 9 章 ---------------- */
  {
    id: 't-9-1', no: 'T31', chapter: 'ch9', freq: '1/21',
    title: '过渡矩阵方向搞反',
    src: '2025–2026 B 卷三；2012–2013 A 卷一、10',
    html: `<p><b>错在哪</b>由 <span class="m">(β) = (α)P</span> 得坐标变换 <span class="m">y = Px</span>。</p>
<p><b>为什么错</b>把「基的变换」和「坐标的变换」当成同一个方向了。</p>
<p class="trap-fix"><b>正确做法</b>记住 <span class="m">x = Py</span>（旧坐标 = 过渡矩阵 × 新坐标）。验算方法：取 <span class="m">ξ = β<sub>1</sub></span>，它在新基下坐标是 <span class="m">(1,0,…,0)</span>，代入 <span class="m">Py</span> 应得 <span class="m">P</span> 的第一列，也就是 <span class="m">β<sub>1</sub></span> 在旧基下的坐标。</p>`
  },
  {
    id: 't-9-2', no: 'T32', chapter: 'ch9', freq: '2/21',
    title: '把「次数等于 n 的多项式」当线性空间',
    src: '2012–2013 B 卷一、10；2012–2013 A 卷一、10',
    html: `<p><b>错在哪</b>看到「多项式的集合」就判「是线性空间」。</p>
<p><b>为什么错</b>次数<strong>等于</strong> <span class="m">n</span> 的多项式不含零多项式，且两个 <span class="m">n</span> 次多项式相加可能降次，对加法不封闭。</p>
<p class="trap-fix"><b>正确做法</b>先查零元在不在集合里。次数「小于 <span class="m">n</span>」含零多项式，是 <span class="m">n</span> 维空间；次数「等于 <span class="m">n</span>」不是。</p>`
  }
]);
