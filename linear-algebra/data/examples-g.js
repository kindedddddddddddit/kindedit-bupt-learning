/* 例题库（七）：第 6 章补全 —— 特征值的性质与「不求出矩阵也能算」 */
window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([
  {
    id: 'ex-130', no: '例 130', chapter: 'ch6', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（A）一、7',
    title: '已知三个特征值：用迹和行列式定两个参数',
    question: `<p>已知 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>x</span><span>0</span></span><span class="mrow"><span>2</span><span>y</span><span>0</span></span><span class="mrow"><span>3</span><span>z</span><span>1</span></span></span></span> 的 3 个特征值为 <span class="m">1, 2, 3</span>，则 <span class="m">x = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">x = −1</span></p>`,
    explain: `<p>用两条不变量：<span class="m">tr A = Σλ</span>，<span class="m">|A| = ∏λ</span>。</p>
<p><b>迹</b>：<span class="m">1 + y + 1 = 1 + 2 + 3 = 6</span>，得 <span class="m">y = 4</span>。</p>
<p><b>行列式</b>：按第 3 列展开（只有 <span class="m">a<sub>33</sub> = 1</span> 非零），<span class="m">|A| = 1·(1·4 − 2x) = 4 − 2x</span>。而 <span class="m">∏λ = 6</span>，故 <span class="m">4 − 2x = 6</span>，<span class="m">x = −1</span>。</p>
<p class="trap-fix"><b>为什么能这么算</b>：特征值之和等于迹、之积等于行列式，这是<b>相似不变量</b>。题目给了特征值就等于给了迹和行列式，两个方程解两个未知数。</p>`
  },
  {
    id: 'ex-131', no: '例 131', chapter: 'ch6', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（A）一、8',
    title: '相似矩阵的特征多项式相同：直接抄对角元',
    question: `<p>已知 <span class="m">A</span> 与 <span class="m"><span class="mat par"><span class="mrow"><span>1</span><span>0</span><span>0</span></span><span class="mrow"><span>1</span><span>−2</span><span>0</span></span><span class="mrow"><span>−3</span><span>4</span><span>5</span></span></span></span> 相似，则 <span class="m">|λE − A| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">(λ − 1)(λ + 2)(λ − 5)</span></p>`,
    explain: `<p>相似矩阵有相同的特征多项式。所给矩阵是<b>下三角</b>，特征值就是对角元：<span class="m">1, −2, 5</span>。</p>
<div class="formula"><span class="m">|λE − A| = (λ − 1)(λ + 2)(λ − 5)</span></div>
<p class="trap-fix"><b>不用展开</b>：题目问的是特征多项式，不是矩阵本身。三角矩阵的特征值一眼可见，这题 10 秒就能答完。若硬算 <span class="m">|λE − A|</span> 会浪费大量时间。</p>`
  },
  {
    id: 'ex-132', no: '例 132', chapter: 'ch6', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（A）一、10',
    title: '全 1 矩阵：唯一非零特征值是阶数',
    question: `<p>矩阵 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>1</span><span>1</span><span>1</span></span><span class="mrow"><span>1</span><span>1</span><span>1</span><span>1</span></span><span class="mrow"><span>1</span><span>1</span><span>1</span><span>1</span></span><span class="mrow"><span>1</span><span>1</span><span>1</span><span>1</span></span></span></span> 的非零特征值为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">4</span></p>`,
    explain: `<p><span class="m">A = 𝟙𝟙<sup>T</sup></span>（<span class="m">𝟙</span> 为全 1 列向量）。列乘行的秩为 1，故特征值中 <span class="m">0</span> 占 <span class="m">n−1 = 3</span> 重。</p>
<p>剩下一个非零特征值等于迹：<span class="m">tr A = 1+1+1+1 = 4</span>。</p>
<p>也可直接看：<span class="m">A𝟙 = 4𝟙</span>，故 <span class="m">4</span> 是特征值，<span class="m">𝟙</span> 是特征向量。</p>
<p class="trap-fix"><b>通用结论</b>：<span class="m">n</span> 阶全 1 矩阵的特征值为 <span class="m">n</span>（1 重）与 <span class="m">0</span>（<span class="m">n−1</span> 重）。<b>秩为 1 的矩阵，非零特征值只有一个，且等于迹</b>——这条在填空题里极常用。</p>`
  },
  {
    id: 'ex-133', no: '例 133', chapter: 'ch6', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、1',
    title: 'A²(α₁+α₂) = α₁+α₂：特征值只能是 ±1',
    question: `<p>设 2 阶方阵 <span class="m">A</span> 有两个不同的特征值，<span class="m">α<sub>1</sub>, α<sub>2</sub></span> 是 <span class="m">A</span> 的线性无关的特征向量，并且满足 <span class="m">A<sup>2</sup>(α<sub>1</sub> + α<sub>2</sub>) = α<sub>1</sub> + α<sub>2</sub></span>，求 <span class="m">|A|</span>。</p>`,
    answer: `<p><span class="m">|A| = −1</span></p>`,
    explain: `<p>设 <span class="m">Aα<sub>1</sub> = λ<sub>1</sub>α<sub>1</sub></span>，<span class="m">Aα<sub>2</sub> = λ<sub>2</sub>α<sub>2</sub></span>。则</p>
<div class="formula"><span class="m">A<sup>2</sup>(α<sub>1</sub>+α<sub>2</sub>) = λ<sub>1</sub><sup>2</sup>α<sub>1</sub> + λ<sub>2</sub><sup>2</sup>α<sub>2</sub> = α<sub>1</sub> + α<sub>2</sub></span></div>
<p>因 <span class="m">α<sub>1</sub>, α<sub>2</sub></span> 线性无关，比较系数得 <span class="m">λ<sub>1</sub><sup>2</sup> = 1</span>，<span class="m">λ<sub>2</sub><sup>2</sup> = 1</span>，即每个 <span class="m">λ<sub>i</sub> = ±1</span>。</p>
<p>又两个特征值<b>不同</b>，故必是一个 <span class="m">1</span>、一个 <span class="m">−1</span>。</p>
<div class="formula"><span class="m">|A| = λ<sub>1</sub>λ<sub>2</sub> = −1</span></div>
<p class="trap-fix"><b>关键</b>：「线性无关」保证可以<b>比较系数</b>；「特征值不同」排除 <span class="m">(1,1)</span> 与 <span class="m">(−1,−1)</span> 两种情形。两个条件缺一不可。</p>`
  },
  {
    id: 'ex-134', no: '例 134', chapter: 'ch6', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、3',
    title: 'H = E − 3uuᵀ：幂的迹看 (-2)ⁿ',
    question: `<p>设 <span class="m">H = E − 3uu<sup>T</sup></span>，其中 <span class="m">E</span> 为 3 阶单位矩阵，<span class="m">u</span> 为单位列向量，则 <span class="m">H<sup>n</sup></span> 的迹 <span class="m">tr(H<sup>n</sup>) = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">tr(H<sup>n</sup>) = (−2)<sup>n</sup> + 2</span></p>`,
    explain: `<p>先找 <span class="m">H</span> 的特征值。<span class="m">uu<sup>T</sup></span> 的特征值是 <span class="m">1</span>（沿 <span class="m">u</span> 方向，<span class="m">u<sup>T</sup>u = 1</span>）与 <span class="m">0</span>（<span class="m">2</span> 重，垂直于 <span class="m">u</span> 的方向）。</p>
<p>故 <span class="m">H = E − 3uu<sup>T</sup></span> 的特征值为 <span class="m">1 − 3 = −2</span> 与 <span class="m">1, 1</span>。</p>
<p><span class="m">H<sup>n</sup></span> 的特征值为 <span class="m">(−2)<sup>n</sup>, 1, 1</span>，迹为三者之和：</p>
<div class="formula"><span class="m">tr(H<sup>n</sup>) = (−2)<sup>n</sup> + 2</span></div>
<p class="trap-fix"><b>不需要求 <span class="m">H<sup>n</sup></span> 本身</b>。求迹就是求特征值之和，而特征值对幂运算只是各自取幂——这是本章最省时的套路。</p>`
  },
  {
    id: 'ex-135', no: '例 135', chapter: 'ch6', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（B）一、5',
    title: 'A² + 2A − 3E = O：特征值被锁死在 {1, −3}',
    question: `<p>设三阶矩阵 <span class="m">A</span> 满足 <span class="m">A<sup>2</sup> + 2A − 3E = O</span>，且 <span class="m">|A| &gt; 1</span>，<span class="m">A<sup>*</sup></span> 为 <span class="m">A</span> 的伴随矩阵，则 <span class="m">|A<sup>*</sup> − E| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">|A<sup>*</sup> − E| = 128</span></p>`,
    explain: `<p><b>第一步：定特征值。</b>设 <span class="m">λ</span> 是特征值，则 <span class="m">λ<sup>2</sup> + 2λ − 3 = 0</span>，即 <span class="m">(λ−1)(λ+3) = 0</span>，<span class="m">λ = 1</span> 或 <span class="m">−3</span>。</p>
<p><b>第二步：用 <span class="m">|A| &gt; 1</span> 定重数。</b>三阶，设 <span class="m">1</span> 出现 <span class="m">a</span> 次、<span class="m">−3</span> 出现 <span class="m">b</span> 次（<span class="m">a+b=3</span>），<span class="m">|A| = (−3)<sup>b</sup></span>。要 <span class="m">&gt; 1</span>，只能 <span class="m">b = 2</span>，故 <span class="m">|A| = 9</span>。</p>
<p><b>第三步：<span class="m">A<sup>*</sup></span> 的特征值。</b><span class="m">A<sup>*</sup> = |A|A<sup>−1</sup></span>，特征值为 <span class="m">9/λ</span>：<span class="m">9, −3, −3</span>。</p>
<p><b>第四步：</b><span class="m">A<sup>*</sup> − E</span> 的特征值为 <span class="m">8, −4, −4</span>，行列式 <span class="m">= 8×(−4)×(−4) = 128</span>。</p>
<p class="trap-fix"><b>这题串了四步</b>：矩阵方程定特征值 → 行列式定重数 → 伴随的特征值 → 平移后的行列式。<b>每一步都只用到「<span class="m">f(A)</span> 的特征值是 <span class="m">f(λ)</span>」</b>。</p>`
  },
  {
    id: 'ex-136', no: '例 136', chapter: 'ch6', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、9',
    title: '相似 + 倒数特征值：|B⁻¹ − E|',
    question: `<p>若 4 阶矩阵 <span class="m">B</span> 与 <span class="m">A</span> 相似，且 <span class="m">A</span> 的特征值为 <span class="m"><span class="frac"><span class="num">1</span><span class="den">2</span></span>, <span class="frac"><span class="num">1</span><span class="den">3</span></span>, <span class="frac"><span class="num">1</span><span class="den">4</span></span>, <span class="frac"><span class="num">1</span><span class="den">5</span></span></span>，则 <span class="m">|B<sup>−1</sup> − E| = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">24</span></p>`,
    explain: `<p>相似 ⟹ 特征值相同，故 <span class="m">B</span> 的特征值也是 <span class="m">1/2, 1/3, 1/4, 1/5</span>。</p>
<p><span class="m">B<sup>−1</sup></span> 的特征值为 <span class="m">2, 3, 4, 5</span>。</p>
<p><span class="m">B<sup>−1</sup> − E</span> 的特征值为 <span class="m">1, 2, 3, 4</span>，行列式 <span class="m">= 24</span>。</p>
<p class="trap-fix"><b>整条链</b>：相似 → 特征值相同 → 取逆变成倒数 → 减 <span class="m">E</span> 变成减 1 → 乘起来。<b>全程不碰矩阵</b>。</p>`
  },
  {
    id: 'ex-137', no: '例 137', chapter: 'ch6', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、8',
    title: '不可逆条件翻译成特征值',
    question: `<p>已知 <span class="m">A</span> 是 3 阶矩阵，<span class="m">|A| = 3</span>，若 <span class="m">2A − E</span>、<span class="m">A − 2E</span> 均不可逆，则 <span class="m">A<sup>−1</sup></span> 的 3 个特征值为 <b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">2, <span class="frac"><span class="num">1</span><span class="den">2</span></span>, <span class="frac"><span class="num">1</span><span class="den">3</span></span></span></p>`,
    explain: `<p><b>翻译条件</b>：<span class="m">2A − E</span> 不可逆 ⟺ <span class="m">|2A−E| = 0</span> ⟺ <span class="m">1/2</span> 是 <span class="m">A</span> 的特征值；同理 <span class="m">2</span> 是 <span class="m">A</span> 的特征值。</p>
<p>设第三个特征值为 <span class="m">λ<sub>3</sub></span>，由 <span class="m">|A| = λ<sub>1</sub>λ<sub>2</sub>λ<sub>3</sub></span>：</p>
<div class="formula"><span class="m"><span class="frac"><span class="num">1</span><span class="den">2</span></span>·2·λ<sub>3</sub> = 3 ⟹ λ<sub>3</sub> = 3</span></div>
<p><span class="m">A<sup>−1</sup></span> 的特征值是倒数：<span class="m">2, 1/2, 1/3</span>。</p>
<p class="trap-fix"><b>核心翻译表</b>：<span class="m">|A| = 0</span> ⟺ <span class="m">0</span> 是特征值；<span class="m">|A − kE| = 0</span> ⟺ <span class="m">k</span> 是特征值。<b>看到「某矩阵不可逆」，第一反应就是「某数是特征值」</b>。</p>`
  },
  {
    id: 'ex-138', no: '例 138', chapter: 'ch6', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、9',
    title: 'A + A*：两个特征值逐项相加',
    question: `<p>已知三阶矩阵 <span class="m">A</span> 相似于对角矩阵 <span class="m">Λ = diag(1, 2, 3)</span>，<span class="m">A<sup>*</sup></span> 为 <span class="m">A</span> 的伴随矩阵，则 <span class="m">|A + A<sup>*</sup>| = </span><b class="blank">____</b>。</p>`,
  answer: `<p><span class="m">|A + A<sup>*</sup>| = 175</span></p>`,
    explain: `<p><span class="m">A</span> 的特征值 <span class="m">1, 2, 3</span>，<span class="m">|A| = 6</span>。</p>
<p><span class="m">A<sup>*</sup> = 6A<sup>−1</sup></span> 的特征值为 <span class="m">6/1 = 6</span>，<span class="m">6/2 = 3</span>，<span class="m">6/3 = 2</span>。</p>
<p><span class="m">A + A<sup>*</sup></span> 的特征值（对应特征向量相同，可逐项相加）：<span class="m">1+6=7</span>，<span class="m">2+3=5</span>，<span class="m">3+2=5</span>。</p>
<div class="formula"><span class="m">|A + A<sup>*</sup>| = 7 × 5 × 5 = 175</span></div>
<p class="trap-fix"><b>能逐项相加的前提</b>：<span class="m">A</span> 与 <span class="m">A<sup>*</sup></span> 有<b>共同的</b>特征向量。因 <span class="m">A<sup>*</sup></span> 是 <span class="m">A</span> 的多项式（<span class="m">A<sup>*</sup> = |A|A<sup>−1</sup></span>），这个条件自动满足。</p>`
  },
  {
    id: 'ex-139', no: '例 139', chapter: 'ch6', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、7',
    title: 'det(2E + A)：把 2 加到每个特征值上',
    question: `<p>已知 3 阶矩阵 <span class="m">A</span> 相似于对角矩阵 <span class="m">diag(1, 2, −5)</span>，则 <span class="m">det(2E + A) = </span><b class="blank">____</b>。</p>`,
  answer: `<p><span class="m">−36</span></p>`,
    explain: `<p><span class="m">A</span> 的特征值为 <span class="m">1, 2, −5</span>。</p>
<p><span class="m">2E + A</span> 的特征值为 <span class="m">2+1=3</span>，<span class="m">2+2=4</span>，<span class="m">2−5=−3</span>。</p>
<div class="formula"><span class="m">det(2E + A) = 3 × 4 × (−3) = −36</span></div>
<p class="trap-fix"><b>易错</b>：不要写成 <span class="m">2 + det(A)</span>。<b><span class="m">f(A) = 2E + A</span> 时，特征值是 <span class="m">f(λ) = 2 + λ</span></b>，不是把 2 乘上去。</p>`
  },
  {
    id: 'ex-140', no: '例 140', chapter: 'ch6', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、10',
    title: 'A*A⁻¹ 的特征值：先化简再代入',
    question: `<p>设 3 阶方阵 <span class="m">A</span> 的特征值为 <span class="m">1, 2, 3</span>，则 <span class="m">A<sup>*</sup>A<sup>−1</sup></span> 的 3 个特征值为 <b class="blank">____</b>。</p>`,
  answer: `<p><span class="m">6, <span class="frac"><span class="num">3</span><span class="den">2</span></span>, <span class="frac"><span class="num">2</span><span class="den">3</span></span></span></p>`,
    explain: `<p>先化简：<span class="m">A<sup>*</sup> = |A|A<sup>−1</sup> = 6A<sup>−1</sup></span>，故</p>
<div class="formula"><span class="m">A<sup>*</sup>A<sup>−1</sup> = 6A<sup>−2</sup></span></div>
<p>特征值为 <span class="m">6/λ<sup>2</sup></span>：</p>
<div class="formula"><span class="m">6/1 = 6,　6/4 = <span class="frac"><span class="num">3</span><span class="den">2</span></span>,　6/9 = <span class="frac"><span class="num">2</span><span class="den">3</span></span></span></div>
<p class="trap-fix"><b>顺序很重要</b>：先算出 <span class="m">A<sup>*</sup>A<sup>−1</sup></span> 关于 <span class="m">A</span> 的表达式，再代特征值。若分别算 <span class="m">A<sup>*</sup></span> 和 <span class="m">A<sup>−1</sup></span> 的特征值再相乘，只有在<b>特征向量相同</b>时才成立——这里确实成立（都是 <span class="m">A</span> 的多项式），但先化简更保险。</p>`
  },
  {
    id: 'ex-141', no: '例 141', chapter: 'ch6', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、7',
    title: 'A* 的三个特征值：|A| 除以 λ',
    question: `<p>设 3 阶方阵 <span class="m">A</span> 的特征值为 <span class="m">1, 2, 3</span>，则 <span class="m">A<sup>*</sup></span> 的三个特征值分别为 <b class="blank">____</b>。</p>`,
  answer: `<p><span class="m">6, 3, 2</span></p>`,
    explain: `<p><span class="m">|A| = 1·2·3 = 6</span>，<span class="m">A<sup>*</sup> = 6A<sup>−1</sup></span>，故特征值为</p>
<div class="formula"><span class="m"><span class="frac"><span class="num">6</span><span class="den">1</span></span> = 6,　<span class="frac"><span class="num">6</span><span class="den">2</span></span> = 3,　<span class="frac"><span class="num">6</span><span class="den">3</span></span> = 2</span></div>
<p class="trap-fix"><b>通式</b>：<span class="m">A<sup>*</sup></span> 的特征值是 <span class="m">|A|/λ<sub>i</sub></span>。<b>顺序要对应</b>——<span class="m">λ=1</span> 对应 6，<span class="m">λ=3</span> 对应 2。题目若问「对应 <span class="m">λ=2</span> 的那个」，答案是 3。</p>`
  },
  {
    id: 'ex-142', no: '例 142', chapter: 'ch6', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（B）卷七（8 分）',
    title: '正交阵且 |A| = −1：证明 −1 必是特征值',
    question: `<p>已知 <span class="m">A</span> 为 <span class="m">n</span> 阶正交矩阵，<span class="m">|A| = −1</span>。求证：<span class="m">−1</span> 是矩阵 <span class="m">A</span> 的特征值。</p>`,
  answer: `<p>见证明。</p>`,
    explain: `<p><b>证法一（用特征值性质）。</b>正交阵的特征值模长都为 1。设实特征值为 <span class="m">λ<sub>1</sub>, …, λ<sub>k</sub></span>，则每个 <span class="m">λ<sub>i</sub> = ±1</span>；复特征值成共轭对出现，每对的乘积为 <span class="m">|λ|<sup>2</sup> = 1</span>。</p>
<p>于是 <span class="m">|A| = ∏λ<sub>i</sub> = (−1)<sup>m</sup></span>，其中 <span class="m">m</span> 是等于 <span class="m">−1</span> 的实特征值个数。</p>
<p>已知 <span class="m">|A| = −1</span>，故 <span class="m">m</span> 为奇数，至少为 1。即 <span class="m">−1</span> 必是特征值。</p>
<p><b>证法二（用行列式）。</b>正交阵满足 <span class="m">A<sup>T</sup>A = E</span>，故</p>
<div class="formula"><span class="m">|A + E| = |A + AA<sup>T</sup>A| = |A||E + A<sup>T</sup>| = |A||(E+A)<sup>T</sup>| = |A||E+A|</span></div>
<p>即 <span class="m">|A+E| = −|A+E|</span>，得 <span class="m">|A+E| = 0</span>，也就是 <span class="m">|A − (−1)E| = 0</span>。</p>
<p class="trap-fix"><b>证法二更漂亮</b>：只用了 <span class="m">A<sup>T</sup>A = E</span> 和 <span class="m">|A| = −1</span>，没有涉及特征值的深层性质。<b>证明题优先找「构造出 <span class="m">|A + kE| = 0</span>」的路子</b>。</p>`
  }
]);
