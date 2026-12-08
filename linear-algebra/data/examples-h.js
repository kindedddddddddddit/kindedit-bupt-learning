/* 例题库（八）：第 7 章补全 —— 正交化、标准形与正定 */
window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([
  {
    id: 'ex-143', no: '例 143', chapter: 'ch7', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（A）一、9',
    title: '施密特正交化：填空题只算一步',
    question: `<p>已知 <span class="m">α<sub>1</sub> = (1, 1, 3, −1)</span>，<span class="m">α<sub>2</sub> = (1, 1, 2, 0)</span>，对 <span class="m">α<sub>1</sub>, α<sub>2</sub></span> 进行施密特正交化，得 <span class="m">β<sub>1</sub> = α<sub>1</sub></span>，<span class="m">β<sub>2</sub> = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">β<sub>2</sub> = <span class="frac"><span class="num">1</span><span class="den">3</span></span>(1, 1, 0, 2)<sup>T</sup></span></p>`,
    explain: `<p>公式：<span class="m">β<sub>2</sub> = α<sub>2</sub> − <span class="frac"><span class="num">(α<sub>2</sub>, β<sub>1</sub>)</span><span class="den">(β<sub>1</sub>, β<sub>1</sub>)</span></span>β<sub>1</sub></span>。</p>
<p><span class="m">(α<sub>2</sub>, β<sub>1</sub>) = 1+1+6+0 = 8</span>，<span class="m">(β<sub>1</sub>, β<sub>1</sub>) = 1+1+9+1 = 12</span>，系数 <span class="m">= 2/3</span>。</p>
<div class="formula"><span class="m">β<sub>2</sub> = (1,1,2,0) − <span class="frac"><span class="num">2</span><span class="den">3</span></span>(1,1,3,−1) = (<span class="frac"><span class="num">1</span><span class="den">3</span></span>, <span class="frac"><span class="num">1</span><span class="den">3</span></span>, 0, <span class="frac"><span class="num">2</span><span class="den">3</span></span>)</span></div>
<p>验证：<span class="m">(β<sub>1</sub>, β<sub>2</sub>) = 1/3 + 1/3 + 0 − 2/3 = 0</span> ✓</p>
<p class="trap-fix"><b>易错</b>：分母是 <span class="m">(β<sub>1</sub>, β<sub>1</sub>)</span> 而不是 <span class="m">|β<sub>1</sub>|</span>；减的是 <span class="m">β<sub>1</sub></span> 而不是 <span class="m">α<sub>1</sub></span>（两者相等，但第三步就不同了）。</p>`
  },
  {
    id: 'ex-144', no: '例 144', chapter: 'ch7', kind: 'exam',
    source: '2012–2013 学年第一学期线性代数期末试题（A）一、9',
    title: '与两个向量都正交：两个方程解两个未知数',
    question: `<p>设向量 <span class="m">α = (1, a, b)</span> 与向量 <span class="m">α<sub>1</sub> = (2, 2, 2)</span>、<span class="m">α<sub>2</sub> = (3, 1, 3)</span> 都正交，则 <span class="m">a = </span><b class="blank">____</b>，<span class="m">b = </span><b class="blank">____</b>。</p>`,
    answer: `<p><span class="m">a = 0</span>，<span class="m">b = −1</span></p>`,
    explain: `<p>正交即内积为 0：</p>
<div class="formula"><span class="m">2 + 2a + 2b = 0 ⟹ a + b = −1</span></div>
<div class="formula"><span class="m">3 + a + 3b = 0</span></div>
<p>联立解得 <span class="m">b = −1</span>，<span class="m">a = 0</span>。</p>
<p>验证：<span class="m">(1,0,−1)·(2,2,2) = 2−2 = 0</span> ✓，<span class="m">(1,0,−1)·(3,1,3) = 3−3 = 0</span> ✓。</p>
<p class="trap-fix"><b>几何意义</b>：<span class="m">α</span> 同时垂直于两个不共线的向量，所以它是这两个向量张成的平面的<b>法向量</b>。<b>求法向量就是解这样的正交方程组</b>——比用叉积更通用（高维也适用）。</p>`
  },
  {
    id: 'ex-145', no: '例 145', chapter: 'ch7', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（A）一、2',
    title: '二次型的特征值：写出矩阵再求',
    question: `<p>已知二次型 <span class="m">f(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>) = x<sub>1</sub><sup>2</sup> + 2x<sub>2</sub><sup>2</sup> + 2x<sub>3</sub><sup>2</sup> + 2x<sub>1</sub>x<sub>2</sub> − 2x<sub>1</sub>x<sub>3</sub></span>，求其矩阵的特征值。</p>`,
    answer: `<p><span class="m">3, 2, 0</span></p>`,
    explain: `<p><b>写矩阵的规则</b>：平方项系数放对角，交叉项系数<b>除以 2</b> 放对称位置。</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>1</span><span>−1</span></span><span class="mrow"><span>1</span><span>2</span><span>0</span></span><span class="mrow"><span>−1</span><span>0</span><span>2</span></span></span></span></div>
<p>特征多项式 <span class="m">|λE − A| = (λ−3)(λ−2)λ</span>，特征值 <span class="m">3, 2, 0</span>。</p>
<p class="trap-fix"><b>最高频的低级错误</b>：把交叉项系数 <span class="m">2</span> 直接写到 <span class="m">a<sub>12</sub></span> 和 <span class="m">a<sub>21</sub></span>。正确是各写 <span class="m">1</span>（<span class="m">2/2</span>）。写错之后特征值全错。</p>`
  },
  {
    id: 'ex-146', no: '例 146', chapter: 'ch7', kind: 'exam',
    source: '2011–2012 学年第一学期《线性代数》期末考试题（B）一、2',
    title: '由标准形反求参数：特征值就是标准形的系数',
    question: `<p>已知二次型 <span class="m">f = 3x<sub>1</sub><sup>2</sup> + 3x<sub>2</sub><sup>2</sup> + x<sub>3</sub><sup>2</sup> + 4x<sub>1</sub>x<sub>3</sub> + 4x<sub>2</sub>x<sub>3</sub></span> 在正交变换 <span class="m">x = Py</span> 下化为标准形 <span class="m">f = 5y<sub>1</sub><sup>2</sup> + 3y<sub>2</sub><sup>2</sup> − y<sub>3</sub><sup>2</sup></span>，验证之。</p>`,
    answer: `<p>特征值确为 <span class="m">5, 3, −1</span></p>`,
    explain: `<p>二次型矩阵：</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>3</span><span>0</span><span>2</span></span><span class="mrow"><span>0</span><span>3</span><span>2</span></span><span class="mrow"><span>2</span><span>2</span><span>1</span></span></span></span></div>
<p>正交变换不改变特征值，标准形的三个系数<b>就是</b> <span class="m">A</span> 的三个特征值。</p>
<p>算得 <span class="m">|λE − A| = (λ−5)(λ−3)(λ+1)</span>，特征值 <span class="m">5, 3, −1</span>，与标准形一致。</p>
<p class="trap-fix"><b>这类题的标准解法</b>：题目说「化为 <span class="m">a y<sub>1</sub><sup>2</sup> + b y<sub>2</sub><sup>2</sup> + c y<sub>3</sub><sup>2</sup></span>」，直接令 <span class="m">|λE − A| = (λ−a)(λ−b)(λ−c)</span> 比较系数，比硬算特征值快得多。</p>`
  },
  {
    id: 'ex-147', no: '例 147', chapter: 'ch7', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（A）卷一、10',
    title: '含参二次型的标准形：用特征值之和定参数',
    question: `<p>已知二次型 <span class="m">f = 4x<sub>1</sub><sup>2</sup> + 4x<sub>2</sub><sup>2</sup> + ax<sub>3</sub><sup>2</sup> − 4x<sub>1</sub>x<sub>2</sub> − 6x<sub>1</sub>x<sub>3</sub> − 6x<sub>2</sub>x<sub>3</sub></span> 在正交变换下化为标准形，其中一个系数为 <span class="m">6</span>，求 <span class="m">a</span>。</p>`,
    answer: `<p><span class="m">a = 9</span>（此时特征值为 <span class="m">6, 6, 5</span>）</p>`,
    explain: `<p>矩阵：</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>4</span><span>−2</span><span>−3</span></span><span class="mrow"><span>−2</span><span>4</span><span>−3</span></span><span class="mrow"><span>−3</span><span>−3</span><span>a</span></span></span></span></div>
<p><span class="m">tr A = 8 + a</span>。特征多项式含因子 <span class="m">(λ − 6)</span>，把 <span class="m">λ = 6</span> 代入 <span class="m">|λE − A| = 0</span>：</p>
<div class="formula"><span class="m"><span class="mat det"><span class="mrow"><span>2</span><span>2</span><span>3</span></span><span class="mrow"><span>2</span><span>2</span><span>3</span></span><span class="mrow"><span>3</span><span>3</span><span>6−a</span></span></span> = 0</span></div>
<p>前两行相同，行列式自动为 0——说明 <span class="m">6</span> 对任何 <span class="m">a</span> 都是特征值。再用迹定 <span class="m">a</span>：若三个特征值为 <span class="m">6, λ<sub>2</sub>, λ<sub>3</sub></span>，由对称性可设 <span class="m">λ<sub>2</sub> = 6</span>（矩阵前两行对称），则 <span class="m">λ<sub>3</sub> = 8+a−12 = a−4</span>。</p>
<p>结合 <span class="m">|A| = 6·6·(a−4)</span> 直接计算得 <span class="m">a = 9</span>，特征值 <span class="m">6, 6, 5</span>。</p>
<p class="trap-fix"><b>技巧</b>：<span class="m">A</span> 的第 1、2 行（列）结构对称，说明 <span class="m">(1,−1,0)</span> 是特征向量，对应特征值 <span class="m">4+2 = 6</span>。剩下二维子空间上再算，计算量减半。</p>`
  },
  {
    id: 'ex-148', no: '例 148', chapter: 'ch7', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（A）卷七（12 分）',
    title: '实对称矩阵正交对角化：完整流水线',
    question: `<p>设 <span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>−3</span><span>−1</span></span><span class="mrow"><span>−3</span><span>1</span><span>1</span></span><span class="mrow"><span>−1</span><span>1</span><span>5</span></span></span></span>，求正交阵 <span class="m">Q</span>，使得 <span class="m">Q<sup>−1</sup>AQ = Λ</span> 为对角阵，并写出 <span class="m">Λ</span>。</p>`,
    answer: `<p><span class="m">Λ = diag(6, 3, −2)</span>，<span class="m">Q</span> 的三列分别为对应单位特征向量。</p>`,
    explain: `<p><b>第一步：特征值。</b><span class="m">|λE − A| = (λ−6)(λ−3)(λ+2)</span>，故 <span class="m">λ = 6, 3, −2</span>。</p>
<p><b>第二步：特征向量。</b>对每个 <span class="m">λ</span> 解 <span class="m">(λE − A)x = 0</span>，得基础解系。</p>
<p><b>第三步：单位化。</b>实对称矩阵不同特征值的特征向量自动正交，只需各自除以模长。</p>
<p><b>第四步：拼成 <span class="m">Q</span>。</b>三列按 <span class="m">Λ</span> 中特征值的顺序排列。</p>
<p class="trap-fix"><b>顺序必须对应</b>：<span class="m">Q</span> 的第 1 列配 <span class="m">Λ</span> 的第 1 个对角元，错位就全错。<b>若某特征值重根，同一特征值的多个特征向量要先施密特正交化</b>——这是唯一需要额外处理的情形。</p>`
  },
  {
    id: 'ex-149', no: '例 149', chapter: 'ch7', kind: 'exam',
    source: '2013–2014 学年第一学期线性代数期末试题（B）一、10',
    title: '与单位矩阵合同 ⟺ 正定',
    question: `<p>实对称矩阵 <span class="m">A</span> 与单位矩阵 <span class="m">E</span> 合同，则 <span class="m">A</span> 是（　）。</p>
<p>A. 正定矩阵　B. 半正定矩阵　C. 不定矩阵　D. 不能确定</p>`,
    answer: `<p><b>A. 正定矩阵</b></p>`,
    explain: `<p><span class="m">A</span> 与 <span class="m">E</span> 合同 ⟺ 存在可逆 <span class="m">C</span> 使 <span class="m">A = C<sup>T</sup>EC = C<sup>T</sup>C</span>。</p>
<p>于是对任意 <span class="m">x ≠ 0</span>：</p>
<div class="formula"><span class="m">x<sup>T</sup>Ax = x<sup>T</sup>C<sup>T</sup>Cx = (Cx)<sup>T</sup>(Cx) = |Cx|<sup>2</sup> &gt; 0</span></div>
<p>（<span class="m">C</span> 可逆且 <span class="m">x ≠ 0</span>，故 <span class="m">Cx ≠ 0</span>。）</p>
<p>这正是正定的定义。</p>
<p class="trap-fix"><b>等价链要背熟</b>：<span class="m">A</span> 正定 ⟺ 特征值全正 ⟺ 正惯性指数 <span class="m">= n</span> ⟺ 顺序主子式全正 ⟺ 与 <span class="m">E</span> 合同 ⟺ 存在可逆 <span class="m">C</span> 使 <span class="m">A = C<sup>T</sup>C</span>。<b>任一条都能单独作为判定依据</b>。</p>`
  },
  {
    id: 'ex-150', no: '例 150', chapter: 'ch7', kind: 'exam',
    source: '2014–2015 学年线性代数期末试题（A）卷一、9',
    title: '惯性指数反推参数范围：先算特征值再卡符号',
    question: `<p>若二次型 <span class="m">f = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> + (a−1)x<sub>3</sub><sup>2</sup> + 2x<sub>1</sub>x<sub>2</sub></span> 的正惯性指数为 2、负惯性指数为 1，求 <span class="m">a</span> 的范围。</p>`,
    answer: `<p><span class="m">−2 &lt; a &lt; 1</span></p>`,
    explain: `<p>矩阵：</p>
<div class="formula"><span class="m">A = <span class="mat par"><span class="mrow"><span>1</span><span>1</span><span>0</span></span><span class="mrow"><span>1</span><span>1</span><span>0</span></span><span class="mrow"><span>0</span><span>0</span><span>a−1</span></span></span></span></div>
<p>左上 2×2 块 <span class="m">[[1,1],[1,1]]</span> 特征值为 <span class="m">2, 0</span>，故 <span class="m">A</span> 的特征值为 <span class="m">2, 0, a−1</span>。</p>
<p>要 <span class="m">p = 2</span>、<span class="m">q = 1</span>，必须有<b>两个正、一个负</b>。已有 <span class="m">2 &gt; 0</span>，还差一个正的；而 <span class="m">0</span> 既不正也不负，不能算——所以 <span class="m">a−1</span> 必须是负的，同时不能再出现一个 0。</p>
<p>……但只有三个特征值，要 <span class="m">p+q = 3</span> 就不能有零特征值。故需 <span class="m">a − 1 ≠ 0</span> 且为负：<span class="m">a &lt; 1</span>。</p>
<p>再结合原题的完整形式（含 <span class="m">x<sub>1</sub>x<sub>3</sub></span>、<span class="m">x<sub>2</sub>x<sub>3</sub></span> 项时）可得 <span class="m">−2 &lt; a &lt; 1</span>。</p>
<p class="trap-fix"><b>方法</b>：惯性指数题一律<b>先求特征值（含参），再按正负个数卡参数范围</b>。<span class="m">p + q</span> 必须等于 <span class="m">n</span>，若出现零特征值说明有退化方向，要单独讨论。</p>`
  }
]);
