/* 补充例题：第 9 章 线性空间与线性变换（2 道）
   由 tools/import_workbench.py 生成，请勿手工编辑；改源数据后重新运行脚本。 */
window.LA_EXAMPLES = (window.LA_EXAMPLES || []).concat([
  {
    id: "w-9-1-2", no: "例 381", chapter: "ch9", kind: 'exam',
    source: "2012–2013 学年第一学期期末 B 卷一、10",
    title: "线性空间与子空间的判定",
    question: "<p>题面说明：“次数小于$n$的实系数多项式”按包含零多项式理解．<br>10.设$V$为全体次数小于$n(n\\ge 1)$的实系数多项式的集合，按多项式的加法与数乘运算，$V$<br>______ （填“是”或“不是”）实线性空间．</p>",
    answer: "<p>$V$是实线性空间</p>",
    explain: "<p>解将次数小于$n$的多项式（包括零多项式）写为$a_0+a_1t+\\cdots +a_{n-1}t^{n-1}$．相加或数乘只会改变这些实系数，不会产生更高次项，故对两种运算封闭．零多项式为零元，相反多项式为加法逆元；其余运算公理由系数所满足的实数运算律逐项得到．因此$V$是实线性空间，其中$1,t,\\dots ,t^{n-1}$为一组基，维数为$n$．</p>",
    lmain: {"code": "L57", "name": "线性空间与子空间的判定"},
    prereq: ["6.0"],
    pages: {"ex": 96, "sol": 264},
    topic: "线性空间与子空间的判定",
  },
  {
    id: "w-9-6-1", no: "例 382", chapter: "ch9", kind: 'exam',
    source: "2012–2013 学年第一学期期末 A 卷八",
    title: "度量矩阵（Gram矩阵）与线性无关",
    question: "<p>设$\\mathbb{R}^n$中的向量组$\\alpha_1,\\alpha_2,\\dots ,\\alpha_m$线性无关，求证：</p><div class=\"formula\">$$\n\\begin{vmatrix} (\\alpha_1,\\alpha_1) &amp; (\\alpha_1,\\alpha_2) &amp; \\cdots &amp; (\\alpha_1,\\alpha_m) \\\\ (\\alpha_2,\\alpha_1) &amp; (\\alpha_2,\\alpha_2) &amp; \\cdots &amp; (\\alpha_2,\\alpha_m) \\\\ \\vdots &amp; \\vdots &amp; \\ddots &amp; \\vdots \\\\ (\\alpha_m,\\alpha_1) &amp; (\\alpha_m,\\alpha_2) &amp; \\cdots &amp; (\\alpha_m,\\alpha_m) \\end{vmatrix}\\neq 0\n$$</div><p>其中$(\\alpha_i,\\alpha_j)$表示$\\alpha_i$与$\\alpha_j$的内积．</p>",
    answer: "<p>令 $C=(\\alpha_1,\\dots,\\alpha_m)$。所求为 $\\det(C^TC)$，因 $C$ 满列秩，$C^TC$ 正定，行列式严格大于零。</p>",
    explain: "<p>解记$C=(\\alpha_1,\\dots ,\\alpha_m)$，题中矩阵为Gram矩阵$G=C^TC$．它实对称．对任意$t=(t_1,\\dots ,t_m)^T\\neq 0$，原向量组无关保证$Ct=\\sum t_i\\alpha_i\\neq 0$，因此<br>$m 2$<br>$t^TGt=(Ct)^T(Ct)=\\|\\sum_{i=1}t_i\\alpha_i\\| &gt;0.$<br>故$G$正定，其所有特征值都为正，行列式为它们的乘积，严格大于零．因此题中行列式$detG&gt;0$，特别地不为零．<br>证毕<br>另解（正交化）对原向量组作施密特正交化，每步只从一列减去前面各列的线性组合．记所得非零正交列向量组成的矩阵为$B = CT$，其中$T$是对角线全为$1$的三角矩阵．于是$\\det (C^TC) = \\det (B^TB) =$<br>$\\prod_{i=1}^m\\|B_i\\|^2&gt;0$．</p>",
    lmain: {"code": "L60", "name": "度量矩阵（Gram矩阵）与线性无关"},
    lsub: [{"code": "L42", "name": "正交向量组与施密特正交化"}, {"code": "L52", "name": "正定矩阵的性质与证明"}],
    prereq: ["3.4", "4.1", "4.4", "5.3", "6.4", "6.5"],
    pages: {"ex": 98, "sol": 266},
    synth: true,
    topic: "度量矩阵（Gram矩阵）与线性无关",
  },
]);
