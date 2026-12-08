/* 第 8 章 空间曲面与曲线 */
window.LA_CHAPTERS = (window.LA_CHAPTERS || []).concat([
  {
    id: 'ch8',
    no: '08',
    title: '空间曲面与曲线',
    summary: '旋转曲面、二次曲面的识别、空间曲线在坐标面上的投影。',
    exam: '二次曲面识别 3/21，投影 3/21，旋转曲面 2/21',
    intro: '这一章题量小、题型死，基本是一道填空。抓住两条：<b>旋转曲面换变量</b>、<b>投影就消元</b>。',
    topics: [
      {
        id: '8-1',
        no: '8.1',
        title: '曲面方程与旋转曲面',
        tags: ['旋转曲面', '公式'],
        html: `
<p>曲面的一般方程是 <span class="m">F(x, y, z) = 0</span>。若方程中缺某个变量（如缺 <span class="m">z</span>），则曲面是<strong>柱面</strong>，母线平行于该变量对应的轴。</p>
<h4>旋转曲面的构造规则</h4>
<p>设曲线 <span class="m">C</span> 在 <span class="m">yOz</span> 平面内，方程为 <span class="m">f(y, z) = 0</span>，让它绕 <span class="m">z</span> 轴旋转。旋转时 <span class="m">z</span> 不变，而原来的 <span class="m">y</span> 被「到轴的距离」<span class="m"><span class="sqrt">x<sup>2</sup>+y<sup>2</sup></span></span> 取代：</p>
<div class="formula"><span class="m">f(±<span class="sqrt">x<sup>2</sup>+y<sup>2</sup></span>, z) = 0</span></div>
<div class="note"><b>一句话口诀</b>绕谁转，谁不动；把另一个变量换成「剩下两个变量的平方和开根」。因为出现平方，正负号自动消失，所以通常直接写 <span class="m">f(<span class="sqrt">x<sup>2</sup>+y<sup>2</sup></span>, z) = 0</span>。</div>
<h4>两个典型例子</h4>
<ul>
  <li><span class="m">xOy</span> 面上的抛物线 <span class="m">y = 4x<sup>2</sup></span> 绕 <span class="m">y</span> 轴旋转：<span class="m">y</span> 不动，<span class="m">x</span> 换成 <span class="m"><span class="sqrt">x<sup>2</sup>+z<sup>2</sup></span></span>，得 <span class="m">y = 4(x<sup>2</sup>+z<sup>2</sup>)</span>（旋转抛物面）。</li>
  <li><span class="m">xOz</span> 面上的曲线 <span class="m">z = 6 − x<sup>2</sup></span> 绕 <span class="m">z</span> 轴旋转：<span class="m">z</span> 不动，<span class="m">x</span> 换成 <span class="m"><span class="sqrt">x<sup>2</sup>+y<sup>2</sup></span></span>，得 <span class="m">z = 6 − (x<sup>2</sup>+y<sup>2</sup>)</span>。</li>
</ul>
<div class="warn"><b>先看清绕哪根轴</b>绕 <span class="m">z</span> 轴转，被替换的是 <span class="m">x</span> 或 <span class="m">y</span>，绝不能把 <span class="m">z</span> 换掉。题目里「绕 <span class="m">y</span> 轴旋转」却按 <span class="m">z</span> 轴处理，是这一章唯一的失分点，但一旦错了整题没分。</div>
<div class="tip"><b>识别旋转曲面</b>方程里某两个变量以 <span class="m">x<sup>2</sup>+y<sup>2</sup></span> 的组合形式出现（系数相同），就是绕第三个变量对应的轴旋转得到的。</div>`
      },
      {
        id: '8-2',
        no: '8.2',
        title: '二次曲面及其分类',
        tags: ['识别', '3/21'],
        html: `
<p>三元二次方程表示的曲面叫二次曲面。识别方法：写出二次型的矩阵，求特征值，看正负惯性指数与常数项。</p>
<table class="tbl">
  <thead><tr><th>标准方程</th><th>名称</th><th>特征</th></tr></thead>
  <tbody>
    <tr><td><span class="m">x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> + z<sup>2</sup>/c<sup>2</sup> = 1</span></td><td>椭球面</td><td>三项全正</td></tr>
    <tr><td><span class="m">x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = z</span></td><td>椭圆抛物面</td><td>两个正项 + 一个一次项</td></tr>
    <tr><td><span class="m">x<sup>2</sup>/a<sup>2</sup> − y<sup>2</sup>/b<sup>2</sup> = z</span></td><td>双曲抛物面（马鞍面）</td><td>一正一负 + 一次项</td></tr>
    <tr><td><span class="m">x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> − z<sup>2</sup>/c<sup>2</sup> = 1</span></td><td>单叶双曲面</td><td>两正一负，常数 1</td></tr>
    <tr><td><span class="m">x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> − z<sup>2</sup>/c<sup>2</sup> = −1</span></td><td>双叶双曲面</td><td>两正一负，常数 −1</td></tr>
    <tr><td><span class="m">x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> − z<sup>2</sup>/c<sup>2</sup> = 0</span></td><td>锥面</td><td>两正一负，常数 0</td></tr>
    <tr><td>只含两个变量</td><td>柱面</td><td>缺一个变量</td></tr>
  </tbody>
</table>
<h4>用二次型判断类型</h4>
<p>把 <span class="m">f(x,y,z) = 1</span> 化成标准形 <span class="m">λ<sub>1</sub>u<sup>2</sup> + λ<sub>2</sub>v<sup>2</sup> + λ<sub>3</sub>w<sup>2</sup> = 1</span>，再看系数符号：</p>
<ul>
  <li>三个同号 → 椭球面（若某系数为 0，则是柱面）；</li>
  <li>两正一负 → 单叶双曲面；</li>
  <li>一正两负 → 双叶双曲面；</li>
  <li>某个系数为 0 → 柱面（退化为二维图形沿第三轴平移）。</li>
</ul>
<div class="note"><b>「圆柱面」的判据</b>若标准形里出现 0 系数且另外两个同号，方程形如 <span class="m">λ<sub>1</sub>u<sup>2</sup> + λ<sub>2</sub>v<sup>2</sup> = c</span>，就是椭圆柱（或圆柱）面。2025–2026 卷 B 卷就考了「<span class="m">f = −1</span> 表示圆柱面，求 <span class="m">a</span> 与规范形」。</div>
<div class="warn"><b>先看常数项</b>同样的二次型，右端是 <span class="m">1</span> 还是 <span class="m">−1</span> 决定单叶还是双叶；右端是 <span class="m">0</span> 则是锥面。别只盯着系数。</div>`
      },
      {
        id: '8-3',
        no: '8.3',
        title: '空间曲线与坐标面投影',
        tags: ['投影', '3/21'],
        html: `
<p>空间曲线常用两个曲面的交线表示（一般方程），或用参数方程 <span class="m">x = x(t), y = y(t), z = z(t)</span>。</p>
<h4>投影曲线的求法</h4>
<p>求曲线 <span class="m">C</span> 在 <span class="m">xOy</span> 面上的投影：</p>
<ol>
  <li>从两个方程中<strong>消去 <span class="m">z</span></strong>，得到只含 <span class="m">x, y</span> 的方程 <span class="m">H(x,y) = 0</span>——这是投影柱面；</li>
  <li>投影曲线写成 <span class="m">{ H(x,y) = 0, z = 0 }</span>。</li>
</ol>
<div class="note"><b>为什么必须加 <span class="m">z = 0</span></b><span class="m">H(x,y)=0</span> 本身是柱面（无限延伸），只有再限制在 <span class="m">z=0</span> 平面上才是投影曲线。漏掉 <span class="m">z=0</span> 是标准失分点。</div>
<h4>立体的投影区域</h4>
<p>求由两个曲面围成的立体在 <span class="m">xOy</span> 面上的投影：把两个曲面方程联立，消去 <span class="m">z</span>，得到边界曲线，其围成的区域就是投影。</p>
<p>例：锥面 <span class="m">z = <span class="sqrt">x<sup>2</sup>+y<sup>2</sup></span></span> 与柱面 <span class="m">z<sup>2</sup> = 2x</span> 所围立体。联立得 <span class="m">x<sup>2</sup>+y<sup>2</sup> = 2x</span>，即 <span class="m">(x−1)<sup>2</sup> + y<sup>2</sup> = 1</span>，投影是圆盘 <span class="m">(x−1)<sup>2</sup>+y<sup>2</sup> ≤ 1</span>。</p>
<div class="warn"><b>消元方向别弄错</b>投影到 <span class="m">xOy</span> 面就消 <span class="m">z</span>；投影到 <span class="m">yOz</span> 面就消 <span class="m">x</span>。题目说「在 <span class="m">xOy</span> 面上的投影」而你消了 <span class="m">x</span>，得到的是一张完全不同的曲线。</div>
<div class="tip"><b>投影是个「影子」</b>把曲线想成空间中的一根铁丝，正上方打光，落在桌面上的影子就是投影。这个图像能帮你判断该消哪个变量、该不该加平面限制。</div>`
      }
    ]
  }
]);
