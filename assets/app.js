/* ============================================================
   线代复习簿 · 前端逻辑
   数据来自 data/*.js：LA_CHAPTERS / LA_EXAMPLES / LA_TRAPS / LA_QUIZ
   路由：#home | #topics | #c-<章> | #t-<节> | #examples | #x-<章> | #traps | #quiz
   ============================================================ */
(function () {
  'use strict';

  const CHAPTERS = window.LA_CHAPTERS || [];
  const EXAMPLES = window.LA_EXAMPLES || [];
  const TRAPS = window.LA_TRAPS || [];
  const QUIZ = window.LA_QUIZ || [];
  const LCODES = window.LA_LCODES || [];
  const META = window.LA_META || {};

  /* 已有例题的元数据（L 编号、前置知识、页码、同题另见）由 data/la-meta.js 提供，
     运行时合并进题目对象，不改动原题内容。 */
  EXAMPLES.forEach((e) => { if (META[e.id]) Object.assign(e, META[e.id]); });

  const main = document.getElementById('main');
  const chapterNav = document.getElementById('chapter-nav');
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menu-toggle');
  const searchDialog = document.getElementById('search-dialog');
  const searchInput = document.getElementById('search-query');
  const searchResults = document.getElementById('search-results');

  const state = {
    view: 'home',
    quiz: null,
    currentChapter: null,
    currentTopic: null
  };

  /* ---------------- 小工具 ---------------- */
  const esc = (s) => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const plain = (html) => {
    const d = document.createElement('div');
    d.innerHTML = html;
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  };

  const clip = (text, n) => (text.length > n ? text.slice(0, n) + '…' : text);

  /* KaTeX：把补充题库里的 $...$ / $$...$$ 渲染成公式。
     站点原创内容用手写 <span class="m">，不含 $，因此两种排版可以共存。 */
  function typeset(root) {
    if (!root || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(root, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false,
        strict: false,
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option']
      });
    } catch (err) {
      /* 单条公式出错不应阻断整页渲染 */
    }
  }

  const totalTopics = CHAPTERS.reduce((n, c) => n + c.topics.length, 0);
  const flatTopics = [];
  CHAPTERS.forEach((ch) => ch.topics.forEach((t) => flatTopics.push({ ch, t })));

  const findChapter = (id) => CHAPTERS.find((c) => c.id === id);
  const findTopic = (id) => {
    for (const ch of CHAPTERS) {
      const t = ch.topics.find((x) => x.id === id);
      if (t) return { ch, t };
    }
    return null;
  };
  const chapterOf = (id) => findChapter(id) || CHAPTERS[0];

  /* ---------------- 侧栏 ---------------- */
  function buildSidebar() {
    chapterNav.innerHTML = CHAPTERS.map((ch) => `
      <div class="ch-group" data-ch="${ch.id}">
        <a href="#c-${ch.id}"><span class="gno">${esc(ch.no)}</span>${esc(ch.title)}</a>
        <div class="ch-topics">
          ${ch.topics.map((t) => `<a href="#t-${t.id}" data-topic="${t.id}"><span class="tno">${esc(t.no)}</span>${esc(t.title)}</a>`).join('')}
        </div>
      </div>`).join('');

    document.getElementById('count-examples').textContent = EXAMPLES.length;
    document.getElementById('count-traps').textContent = TRAPS.length;
    document.getElementById('count-quiz').textContent = QUIZ.length;
  }

  function openGroup(chapterId) {
    chapterNav.querySelectorAll('.ch-group').forEach((g) => {
      g.classList.toggle('is-open', g.dataset.ch === chapterId);
      g.classList.toggle('is-active', g.dataset.ch === chapterId);
    });
  }

  function markChapter(chapterId) {
    openGroup(chapterId);
    state.currentChapter = chapterId;
  }

  function markTopic(topicId) {
    chapterNav.querySelectorAll('.ch-topics a').forEach((a) => {
      a.classList.toggle('is-current', a.dataset.topic === topicId);
    });
    state.currentTopic = topicId;
  }

  function crumb(parts) {
    return `<nav class="crumb" aria-label="位置">${parts.map((p, i) => {
      const node = p.href ? `<a href="${p.href}">${esc(p.label)}</a>` : `<span>${esc(p.label)}</span>`;
      return (i ? '<span class="sep">/</span>' : '') + node;
    }).join('')}</nav>`;
  }

  function pager(prev, next) {
    return `<div class="pager">
      ${prev ? `<a class="pg prev" href="${prev.href}"><span>上一节</span><b>${esc(prev.label)}</b></a>` : '<span class="pg is-empty"></span>'}
      ${next ? `<a class="pg next" href="${next.href}"><span>下一节</span><b>${esc(next.label)}</b></a>` : '<span class="pg is-empty"></span>'}
    </div>`;
  }

  /* ---------------- 首页 ---------------- */
  function renderHome() {
    const cards = CHAPTERS.map((ch) => `
      <a class="chapter-card" href="#c-${ch.id}">
        <div class="cc-top"><span class="cc-no">${esc(ch.no)}</span><h3>${esc(ch.title)}</h3></div>
        <p>${esc(ch.summary)}</p>
        <span class="cc-foot">${ch.topics.length} 个考点 · ${EXAMPLES.filter((e) => e.chapter === ch.id).length} 道例题</span>
      </a>`).join('');

    const examCount = EXAMPLES.filter((e) => e.kind === 'exam').length;

    main.innerHTML = `
      <section class="hero">
        <p class="hero-eyebrow">Linear Algebra &amp; Geometry / 期末复习</p>
        <h1>线性代数与几何 · 考点复习簿</h1>
        <p>把一学期的课件拆成 ${CHAPTERS.length} 章、${totalTopics} 个能单独消化的考点：一次只读一节，读完立刻用例题验收，再用易错点自查。全册按“行列式 → 矩阵 → 几何 → 向量组 → 方程组 → 特征值 → 二次型”的主线组织，与教材章节一一对应。</p>
        <div class="hero-stats">
          <div class="hero-stat"><b>${CHAPTERS.length}</b><span>章</span></div>
          <div class="hero-stat"><b>${totalTopics}</b><span>个考点</span></div>
          <div class="hero-stat"><b>${EXAMPLES.length}</b><span>道例题</span></div>
          <div class="hero-stat"><b>${TRAPS.length}</b><span>个易错点</span></div>
        </div>
        ${examCount ? `<p class="hero-note">其中 ${examCount} 道取自近十余年期末真题（按 21 套试卷统计），每题都标了年份、卷别与考点频次。</p>` : ''}
      </section>

      <div class="section-head"><h2>四种用法</h2><span class="section-note">按“缺什么补什么”选入口</span></div>
      <div class="route-grid">
        <a class="route-card" href="#topics">
          <span class="route-kicker">01 / NOTES</span>
          <b>从头过一遍考点</b>
          <p>一章一页、一节一页，每页只讲一个知识点，配公式与判别流程。</p>
        </a>
        <a class="route-card" href="#examples">
          <span class="route-kicker">02 / EXAMPLES</span>
          <b>看例题学写法</b>
          <p>课件典型题 + 历年真题，先自己算一遍再展开答案与解析。</p>
        </a>
        <a class="route-card" href="#traps">
          <span class="route-kicker">03 / TRAPS</span>
          <b>直接查易错点</b>
          <p>按真题出现频次排序：符号、秩、基础解系、惯性指数都在这里。</p>
        </a>
        <a class="route-card" href="#quiz">
          <span class="route-kicker">04 / QUIZ</span>
          <b>随机抽 20 题开测</b>
          <p>每轮题目不同，做完记成绩；选择、判断、填空三种题型混排。</p>
        </a>
      </div>

      <div class="section-head"><h2>章节索引</h2><span class="section-note">点进去是该章考点目录</span></div>
      <div class="chapter-board">${cards}</div>

      <div class="section-head"><h2>复习路线</h2><span class="section-note">按依赖关系推进，不要跳着看</span></div>
      <div class="topic">
        <div class="topic-body">
          <p>线代的特点是<em>前面塌了后面全塌</em>：行列式算不对，克拉默法则、特征多项式、正定性判断就全废；秩没弄明白，向量组、方程组、对角化都没法判断。建议按下面顺序推进：</p>
          <ol>
            <li><strong>先铺底（第 1–2 章）</strong>：行列式的性质与展开、矩阵运算与逆。把“倍加不变、提公因子、互换变号”三条练成条件反射，把 <span class="m">A<sup>*</sup>A = |A|E</span> 这条主线记牢。</li>
            <li><strong>补几何（第 3 章）</strong>：数量积、向量积、混合积的几何意义，以及平面、直线方程的建立。这一章题量小但送分，别丢。</li>
            <li><strong>攻核心（第 4–5 章）</strong>：线性相关性与秩、基础解系与通解结构。这是整张卷子的重心，占分最高，务必把“列摆行变换”练熟。</li>
            <li><strong>收口（第 6–7 章）</strong>：特征值、相似对角化、二次型与正定。按“求特征值 → 求特征向量 → 正交化 → 写正交阵”的固定流水线走。</li>
            <li><strong>扫尾（第 8–9 章）</strong>：曲面、投影、线性空间与过渡矩阵。多为小题，记住公式即可。</li>
          </ol>
          <div class="tip"><b>用法提示</b>按 <kbd>/</kbd> 可以搜“伴随”“基础解系”“惯性指数”这类关键词；<kbd>←</kbd> <kbd>→</kbd> 在考点之间翻页。</div>
        </div>
      </div>`;
  }

  /* ---------------- 考点：总览 ---------------- */
  function renderTopics() {
    const cards = CHAPTERS.map((ch) => `
      <a class="chapter-card" href="#c-${ch.id}">
        <div class="cc-top"><span class="cc-no">${esc(ch.no)}</span><h3>${esc(ch.title)}</h3></div>
        <p>${esc(ch.summary)}</p>
        <ol class="cc-list">
          ${ch.topics.slice(0, 3).map((t) => `<li>${esc(t.no)} ${esc(t.title)}</li>`).join('')}
          ${ch.topics.length > 3 ? `<li class="more">… 还有 ${ch.topics.length - 3} 个考点</li>` : ''}
        </ol>
        <span class="cc-foot">${ch.topics.length} 个考点</span>
      </a>`).join('');

    main.innerHTML = `
      <div class="chapter-head">
        <div class="ch-kicker">NOTES · ${CHAPTERS.length} 章 ${totalTopics} 节</div>
        <h1>考点笔记</h1>
        <p>每章按节拆分，点进任意一节就能看到完整讲解、对照表和常见错误。左侧目录可以随时跳转。</p>
      </div>
      <div class="chapter-board">${cards}</div>`;
  }

  /* ---------------- 考点：单章目录 ---------------- */
  function renderChapter(chId) {
    const idx = CHAPTERS.findIndex((c) => c.id === chId);
    const ch = CHAPTERS[idx];
    if (!ch) { renderTopics(); return; }
    const prevCh = CHAPTERS[idx - 1];
    const nextCh = CHAPTERS[idx + 1];

    const rows = ch.topics.map((t) => {
      const desc = clip(plain(t.html), 86);
      return `
        <a class="topic-row" href="#t-${t.id}">
          <span class="tr-no">${esc(t.no)}</span>
          <span class="tr-main"><b>${esc(t.title)}</b><em>${esc(desc)}</em></span>
          <span class="tr-tags">${(t.tags || []).map((x) => `<span class="tag">${esc(x)}</span>`).join('')}</span>
          <span class="tr-go" aria-hidden="true">→</span>
        </a>`;
    }).join('');

    main.innerHTML = `
      ${crumb([{ label: '考点笔记', href: '#topics' }, { label: `第 ${ch.no} 章 ${ch.title}` }])}
      <div class="chapter-head">
        <div class="ch-kicker">第 ${esc(ch.no)} 章 · ${ch.topics.length} 个考点${ch.exam ? ` · ${esc(ch.exam)}` : ''}</div>
        <h1>${esc(ch.title)}</h1>
        <p>${esc(ch.summary)}</p>
      </div>
      ${ch.intro ? `<div class="note">${ch.intro}</div>` : ''}
      <div class="topic-index">${rows}</div>
      <div class="pager">
        ${prevCh ? `<a class="pg prev" href="#c-${prevCh.id}"><span>上一章</span><b>${esc(prevCh.no)} ${esc(prevCh.title)}</b></a>` : '<span class="pg is-empty"></span>'}
        ${nextCh ? `<a class="pg next" href="#c-${nextCh.id}"><span>下一章</span><b>${esc(nextCh.no)} ${esc(nextCh.title)}</b></a>` : '<span class="pg is-empty"></span>'}
      </div>`;
    markChapter(ch.id);
    markTopic('');
  }

  /* ---------------- 考点：单节 ---------------- */
  function renderTopic(topicId) {
    const found = findTopic(topicId);
    if (!found) { renderTopics(); return; }
    const { ch, t } = found;
    const pos = flatTopics.findIndex((x) => x.t.id === topicId);
    const prev = flatTopics[pos - 1];
    const next = flatTopics[pos + 1];

    main.innerHTML = `
      ${crumb([
        { label: '考点笔记', href: '#topics' },
        { label: `第 ${ch.no} 章 ${ch.title}`, href: `#c-${ch.id}` },
        { label: t.no }
      ])}
      <article class="topic">
        <div class="topic-head">
          <span class="topic-no">${esc(t.no)}</span>
          <h1 style="font-size:1.24rem;margin:0">${esc(t.title)}</h1>
          <div class="topics-tags">${(t.tags || []).map((x) => `<span class="tag">${esc(x)}</span>`).join('')}</div>
        </div>
        <div class="topic-body">${t.html}</div>
      </article>
      ${pager(
        prev ? { href: `#t-${prev.t.id}`, label: `${prev.t.no} ${prev.t.title}` } : null,
        next ? { href: `#t-${next.t.id}`, label: `${next.t.no} ${next.t.title}` } : null
      )}
      <p class="back-chapter"><a href="#c-${ch.id}">← 返回第 ${esc(ch.no)} 章目录</a></p>`;
    markChapter(ch.id);
    markTopic(t.id);
  }

  /* ---------------- 例题 ---------------- */
  /* L 编号（考点分级编码）：主考点用实心标签，次考点用描边标签，点击进入该编号的题集 */
  function lchip(code, name, kind) {
    return `<a class="lchip ${kind}" href="#l-${code}" title="查看 ${esc(code)} ${esc(name)} 的全部题目">`
      + `<b>${esc(code)}</b><span>${esc(name)}</span></a>`;
  }

  function exampleCard(e) {
    const tags = [];
    if (e.lmain) tags.push(lchip(e.lmain.code, e.lmain.name, 'main'));
    (e.lsub || []).forEach((t) => tags.push(lchip(t.code, t.name, 'sub')));

    const notes = [];
    if (e.synth) notes.push('<span class="ex-flag synth">综合题</span>');
    if (e.prereq && e.prereq.length) {
      notes.push(`<span class="ex-flag">前置 §${esc(e.prereq.join('、'))}</span>`);
    }
    if (e.pages && e.pages.ex) {
      const sol = e.pages.sol ? ` · 解答 P${e.pages.sol}` : '';
      notes.push(`<span class="ex-flag">原书 P${e.pages.ex}${sol}</span>`);
    }
    if (e.alsoIn) notes.push(`<span class="ex-flag also">同题另见 ${esc(e.alsoIn)}</span>`);

    return `
      <article class="example">
        <div class="example-head">
          <span class="ex-no">${esc(e.no)}</span>
          <h3>${esc(e.title)}</h3>
        </div>
        ${e.source ? `<div class="ex-source">${esc(e.source)}</div>` : ''}
        ${tags.length ? `<div class="ex-tags">${tags.join('')}</div>` : ''}
        ${notes.length ? `<div class="ex-meta">${notes.join('')}</div>` : ''}
        <div class="example-body">
          <div class="example-q">${e.question}</div>
          <details>
            <summary>展开答案与解析</summary>
            <div class="answer">
              ${e.answer ? `<div class="ans-row"><span class="ans-tag">答案</span><div class="ans-text">${e.answer}</div></div>` : ''}
              ${e.explain ? `<div class="ans-row"><span class="ans-tag why">解析</span><div class="ans-text">${e.explain}</div></div>` : ''}
            </div>
          </details>
        </div>
      </article>`;
  }

  function renderExamples() {
    const cards = CHAPTERS.map((ch) => {
      const list = EXAMPLES.filter((e) => e.chapter === ch.id);
      const real = list.filter((e) => e.kind === 'exam').length;
      return `
        <a class="chapter-card" href="#x-${ch.id}">
          <div class="cc-top"><span class="cc-no">${esc(ch.no)}</span><h3>${esc(ch.title)}</h3></div>
          <p>${real ? `历年真题 ${real} 道，标明年份、卷别与题号` : '课件与教材典型题'}</p>
          <span class="cc-foot">${ch.topics.length} 个考点 · 共 ${list.length} 道</span>
        </a>`;
    }).join('');

    main.innerHTML = `
      <div class="chapter-head">
        <div class="ch-kicker">EXAMPLES · ${EXAMPLES.length} 道</div>
        <h1>例题库</h1>
        <p>按章分页。课件典型题与历年期末真题混排，题下标了出处与考点；每题都配简答与解析，先自己算一遍再展开核对。</p>
      </div>
      <div class="chapter-board">${cards}</div>`;
  }

  function renderChapterExamples(chId) {
    const idx = CHAPTERS.findIndex((c) => c.id === chId);
    const ch = CHAPTERS[idx];
    if (!ch) { renderExamples(); return; }
    const list = EXAMPLES.filter((e) => e.chapter === ch.id);
    const prevCh = CHAPTERS[idx - 1];
    const nextCh = CHAPTERS[idx + 1];

    const cards = list.map(exampleCard).join('');

    main.innerHTML = `
      ${crumb([{ label: '例题库', href: '#examples' }, { label: `第 ${ch.no} 章 ${ch.title}` }])}
      <div class="chapter-head">
        <div class="ch-kicker">第 ${esc(ch.no)} 章 · ${list.length} 道</div>
        <h1>${esc(ch.title)}</h1>
        <p>${esc(ch.summary)}</p>
      </div>
      ${cards || '<p class="search-empty">这一章还没有例题。</p>'}
      <div class="pager">
        ${prevCh ? `<a class="pg prev" href="#x-${prevCh.id}"><span>上一章</span><b>${esc(prevCh.no)} ${esc(prevCh.title)}</b></a>` : '<span class="pg is-empty"></span>'}
        ${nextCh ? `<a class="pg next" href="#x-${nextCh.id}"><span>下一章</span><b>${esc(nextCh.no)} ${esc(nextCh.title)}</b></a>` : '<span class="pg is-empty"></span>'}
      </div>`;
    markChapter(ch.id);
    markTopic('');
  }

  /* ---------------- 考点编号（L 编码） ----------------
     主题库给每道题标了「主考点 / 次考点」，用 L1–L60 这套编码。
     L 编号与教材主线对应，所以按章分组展示。                                   */
  const L_GROUPS = [
    { from: 1, to: 8, ch: 'ch1' },
    { from: 9, to: 20, ch: 'ch2' },
    { from: 21, to: 24, ch: 'ch3' },
    { from: 25, to: 32, ch: 'ch4' },
    { from: 33, to: 35, ch: 'ch5' },
    { from: 36, to: 44, ch: 'ch6' },
    { from: 45, to: 52, ch: 'ch7' },
    { from: 53, to: 56, ch: 'ch8' },
    { from: 57, to: 60, ch: 'ch9' }
  ];

  const lnum = (code) => parseInt(String(code).replace(/^L/, ''), 10) || 0;

  function lCounts() {
    const byMain = {};
    const bySub = {};
    EXAMPLES.forEach((e) => {
      if (e.lmain && e.lmain.code) byMain[e.lmain.code] = (byMain[e.lmain.code] || 0) + 1;
      (e.lsub || []).forEach((t) => { bySub[t.code] = (bySub[t.code] || 0) + 1; });
    });
    return { byMain, bySub };
  }

  function renderLIndex() {
    const { byMain, bySub } = lCounts();
    const tagged = EXAMPLES.filter((e) => e.lmain && e.lmain.code).length;
    const named = LCODES.filter((c) => byMain[c.code]).length;

    const groups = L_GROUPS.map((g) => {
      const items = LCODES.filter((c) => lnum(c.code) >= g.from && lnum(c.code) <= g.to);
      if (!items.length) return '';
      const ch = findChapter(g.ch);
      const rows = items.map((c) => {
        const m = byMain[c.code] || 0;
        const s = bySub[c.code] || 0;
        const stat = (m || s)
          ? `${m ? `<b>${m}</b> 主` : ''}${s ? `<i>${s} 次</i>` : ''}`
          : '—';
        return `<a class="l-row${m ? '' : ' is-quiet'}" href="#l-${c.code}">
          <span class="l-code">${esc(c.code)}</span>
          <span class="l-name">${esc(c.name)}</span>
          <span class="l-stat">${stat}</span>
        </a>`;
      }).join('');
      return `<section class="l-group">
        <div class="l-group-head">
          <span class="l-group-ch">${esc(ch ? ch.no : '')}</span>
          <h2>${esc(ch ? ch.title : '')}</h2>
          <span class="l-group-range">L${g.from}–L${g.to}</span>
        </div>
        <div class="l-rows">${rows}</div>
      </section>`;
    }).join('');

    main.innerHTML = `
      <div class="chapter-head">
        <div class="ch-kicker">INDEX · L1–L60</div>
        <h1>考点编号</h1>
        <p>每个考点都有一个固定编号（L 加序号），从行列式一直到线性变换。题目按「主考点 / 次考点」两档标注：主考点是这道题真正在考的东西，次考点是解它时顺带用到的工具。全书 ${tagged} 道题用到了其中 ${named} 个编号，点进去就是这个考点的全部题目。</p>
      </div>
      ${groups}
      <p class="l-foot">编号体系与章对应：L1–L8 行列式 · L9–L20 矩阵 · L21–L24 向量代数与几何 · L25–L32 向量组 · L33–L35 方程组 · L36–L44 特征值 · L45–L52 二次型 · L53–L56 空间曲面 · L57–L60 线性空间与线性变换。</p>`;
    markChapter('');
    markTopic('');
  }

  function renderLCode(code) {
    const item = LCODES.find((c) => c.code === code);
    if (!item) { renderLIndex(); return; }

    const mains = EXAMPLES.filter((e) => e.lmain && e.lmain.code === code);
    const subs = EXAMPLES.filter((e) =>
      (e.lsub || []).some((t) => t.code === code) && !(e.lmain && e.lmain.code === code));

    const idx = LCODES.findIndex((c) => c.code === code);
    const prev = LCODES[idx - 1];
    const next = LCODES[idx + 1];

    main.innerHTML = `
      ${crumb([{ label: '考点编号', href: '#l-index' }, { label: `${item.code} ${item.name}` }])}
      <div class="chapter-head">
        <div class="ch-kicker">${esc(item.code)} · 主考点 ${mains.length} 道 · 次考点 ${subs.length} 道</div>
        <h1>${esc(item.name)}</h1>
        <p>以 ${esc(item.code)} 为<b>主考点</b>的题有 ${mains.length} 道，这些是该考点的正面战场；另有 ${subs.length} 道把它当<b>次考点</b>，属于顺手用到的情形。</p>
      </div>
      ${mains.length
        ? `<div class="section-head"><h2>主考点题</h2><span class="section-note">${mains.length} 道</span></div>${mains.map(exampleCard).join('')}`
        : '<div class="tip"><b>暂无</b>这个编号目前没有题把它当主考点，先看下面的次考点题。</div>'}
      ${subs.length
        ? `<div class="section-head"><h2>次考点题</h2><span class="section-note">${subs.length} 道</span></div>${subs.map(exampleCard).join('')}`
        : ''}
      <div class="pager">
        ${prev ? `<a class="pg prev" href="#l-${prev.code}"><span>上一编号</span><b>${esc(prev.code)} ${esc(prev.name)}</b></a>` : '<span class="pg is-empty"></span>'}
        ${next ? `<a class="pg next" href="#l-${next.code}"><span>下一编号</span><b>${esc(next.code)} ${esc(next.name)}</b></a>` : '<span class="pg is-empty"></span>'}
      </div>`;
    markChapter('');
    markTopic('');
  }

  /* ---------------- 易错点 ---------------- */
  function renderTraps() {
    const groups = CHAPTERS.map((ch) => {
      const list = TRAPS.filter((t) => t.chapter === ch.id);
      if (!list.length) return '';
      const rows = list.map((t) => `
        <article class="trap">
          <div class="trap-head">
            <span class="trap-no">${esc(t.no)}</span>
            <h3>${esc(t.title)}</h3>
            ${t.freq ? `<span class="freq">${esc(t.freq)}</span>` : ''}
          </div>
          <div class="trap-body">${t.html}</div>
          ${t.src ? `<div class="trap-src">${esc(t.src)}</div>` : ''}
        </article>`).join('');
      return `
        <div class="section-head" id="trap-${ch.id}">
          <h2>${esc(ch.no)} ${esc(ch.title)}</h2>
          <span class="section-note">${list.length} 个易错点</span>
        </div>
        ${rows}`;
    }).join('');

    main.innerHTML = `
      <div class="chapter-head">
        <div class="ch-kicker">TRAPS · ${TRAPS.length} 个</div>
        <h1>易错点</h1>
        <p>全部来自历年期末卷的失分点：每一条都写清“错在哪 → 为什么错 → 正确做法”，并标注真题出处与出现频次（统计口径为 21 套期末卷）。</p>
      </div>
      <div class="note"><b>怎么看</b>标了<span class="freq">15/21</span>这类频次的，是几乎每两年就要考一次的高频陷阱，优先看；没有频次的属于“低频但一考就错”的细节。</div>
      ${groups}`;
    markChapter('');
    markTopic('');
  }

  /* ---------------- 测验 ---------------- */
  const QUIZ_SIZE = 20;
  const QUIZ_QUOTA = { mcq: 10, tf: 4, fill: 6 };
  const QUIZ_LABEL = { mcq: '选择题', tf: '判断题', fill: '填空题' };
  const QUIZ_KEY = 'la-review-quiz-history-v1';
  let poolCache = null;

  function quizPool() {
    if (poolCache) return poolCache;
    const seen = new Set();
    poolCache = QUIZ.filter((q) => {
      if (!q || seen.has(q.q)) return false;
      seen.add(q.q);
      return true;
    });
    return poolCache;
  }

  function randInt(n) {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % n;
    }
    return Math.floor(Math.random() * n);
  }

  function shuffled(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function drawQuiz() {
    const pool = quizPool();
    const picked = [];
    Object.keys(QUIZ_QUOTA).forEach((kind) => {
      const group = shuffled(pool.filter((q) => q.kind === kind));
      picked.push(...group.slice(0, QUIZ_QUOTA[kind]));
    });
    if (picked.length < QUIZ_SIZE) {
      const rest = shuffled(pool.filter((q) => !picked.includes(q)));
      picked.push(...rest.slice(0, QUIZ_SIZE - picked.length));
    }
    return shuffled(picked).slice(0, QUIZ_SIZE);
  }

  function startQuiz() {
    const items = drawQuiz();
    if (!items.length) return;
    state.quiz = { items, idx: 0, marks: {}, startedAt: Date.now(), finishedAt: 0 };
    renderQuiz();
  }

  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(QUIZ_KEY) || '[]'); } catch (e) { return []; }
  }
  function pushHistory(rec) {
    const list = loadHistory();
    list.unshift(rec);
    try { localStorage.setItem(QUIZ_KEY, JSON.stringify(list.slice(0, 8))); } catch (e) {}
  }
  function fmtClock(ms) {
    const s = Math.floor(ms / 1000);
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
  function fmtDate(ts) {
    const d = new Date(ts);
    return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function renderQuiz() {
    if (!state.quiz) return renderQuizHome();
    if (state.quiz.finishedAt) return renderQuizResult();
    return renderQuizQuestion();
  }

  function renderQuizHome() {
    const pool = quizPool();
    const hist = loadHistory();
    const counts = { mcq: 0, tf: 0, fill: 0 };
    pool.forEach((q) => { counts[q.kind] = (counts[q.kind] || 0) + 1; });
    main.innerHTML = `
      <div class="chapter-head">
        <div class="ch-kicker">QUIZ · ${pool.length} 道题库</div>
        <h1>随堂测验</h1>
        <p>每轮从题库里随机抽 ${QUIZ_SIZE} 道：${QUIZ_LABEL.mcq} ${counts.mcq} 道、${QUIZ_LABEL.tf} ${counts.tf} 道、${QUIZ_LABEL.fill} ${counts.fill} 道。做完立刻判分，错题会给解析。</p>
      </div>
      <div class="quiz-bar">
        <span class="label">题量</span>
        <span class="chip" aria-pressed="true">${QUIZ_SIZE} 题 / 轮</span>
        <span class="label">题型</span>
        <span class="chip">选择</span><span class="chip">判断</span><span class="chip">填空</span>
        <button class="button" type="button" id="quiz-start" style="margin-left:auto">开始测试</button>
      </div>
      <div class="note"><b>判分规则</b>选择题、判断题按选项判；填空题忽略空格与大小写，只比对关键结果，例如 <code>-2</code>、<code>3</code>、<code>线性相关</code>。填空请只填最终结果。</div>
      ${hist.length ? `<div class="history"><b>最近成绩</b><ul>${hist.map((h) => `<li>${fmtDate(h.at)} · ${h.score}/${h.total} · 用时 ${fmtClock(h.ms)}</li>`).join('')}</ul></div>` : ''}`;
    document.getElementById('quiz-start').addEventListener('click', startQuiz);
  }

  function renderQuizQuestion() {
    const s = state.quiz;
    const q = s.items[s.idx];
    const answered = s.marks[s.idx];
    const pct = Math.round((s.idx / s.items.length) * 100);
    const right = Object.values(s.marks).filter((m) => m.ok).length;

    let body = '';
    if (q.kind === 'mcq') {
      body = `<div class="opts">${q.options.map((o, i) => {
        let cls = 'opt';
        if (answered) {
          if (i === q.answer) cls += ' is-right';
          else if (i === answered.value) cls += ' is-wrong';
        }
        return `<button class="${cls}" type="button" data-opt="${i}" ${answered ? 'disabled' : ''}>
          <span class="key">${'ABCD'[i]}</span><span>${o}</span></button>`;
      }).join('')}</div>`;
    } else if (q.kind === 'tf') {
      body = `<div class="opts">
        ${[true, false].map((v, i) => {
          let cls = 'opt';
          if (answered) {
            if (v === q.answer) cls += ' is-right';
            else if (v === answered.value) cls += ' is-wrong';
          }
          return `<button class="${cls}" type="button" data-tf="${v}" ${answered ? 'disabled' : ''}>
            <span class="key">${i + 1}</span><span>${v ? '正确' : '错误'}</span></button>`;
        }).join('')}
      </div>`;
    } else {
      body = `<div class="q-fill">
        <input id="q-fill" type="text" placeholder="填最终结果，例如 -2 或 线性相关" ${answered ? 'disabled' : ''} value="${answered ? esc(answered.value) : ''}" autocomplete="off">
        <button class="button" type="button" id="q-submit" ${answered ? 'disabled' : ''}>提交</button>
      </div>`;
    }

    main.innerHTML = `
      <div class="quiz-bar">
        <span class="label">第 ${s.idx + 1} / ${s.items.length} 题</span>
        <span class="chip" aria-pressed="true">${QUIZ_LABEL[q.kind]}</span>
        <span class="quiz-score">已答对 <b>${right}</b></span>
        <span class="quiz-score" style="margin-left:0">⏱ <span id="q-timer">${fmtClock(Date.now() - s.startedAt)}</span></span>
        <button class="quiz-reset" type="button" id="quiz-quit">退出</button>
      </div>
      <div class="q-progress"><span style="width:${pct}%"></span></div>
      <div class="q-card">
        <div class="q-head"><span class="q-no">Q${s.idx + 1}</span><div class="q-text">${q.q}</div></div>
        ${body}
        ${answered ? `<div class="q-explain"><b>${answered.ok ? '✓ 正确' : '✗ 错误'}，答案：${esc(q.answerText || (q.kind === 'mcq' ? 'ABCD'[q.answer] : q.kind === 'tf' ? (q.answer ? '正确' : '错误') : q.answer))}</b>${q.explain ? `<div style="margin-top:.3rem">${q.explain}</div>` : ''}</div>` : ''}
        <div class="q-foot">
          <span class="q-hint">${q.kind === 'mcq' ? '按 A–D 或 1–4 选择' : q.kind === 'tf' ? '按 1 / 2 判断' : '填完按 Enter 提交'}</span>
          ${answered ? `<button class="button" type="button" id="q-next" style="margin-left:auto">${s.idx + 1 === s.items.length ? '看成绩' : '下一题'}</button>` : ''}
        </div>
      </div>`;

    if (q.kind === 'fill') {
      const inp = document.getElementById('q-fill');
      const submit = document.getElementById('q-submit');
      const go = () => {
        const v = inp.value.trim();
        if (!v) { inp.focus(); return; }
        answerQuiz(v);
      };
      submit.addEventListener('click', go);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
      if (!answered) inp.focus();
    }
    main.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => answerQuiz(Number(b.dataset.opt))));
    main.querySelectorAll('[data-tf]').forEach((b) => b.addEventListener('click', () => answerQuiz(b.dataset.tf === 'true')));
    const nextBtn = document.getElementById('q-next');
    if (nextBtn) nextBtn.addEventListener('click', nextQuiz);
    document.getElementById('quiz-quit').addEventListener('click', () => { state.quiz = null; renderQuizHome(); });
  }

  function normText(s) {
    return String(s).replace(/\s+/g, '').replace(/[，。；、,.;:：]/g, '').toLowerCase();
  }

  function judgeQuiz(q, value) {
    if (q.kind === 'mcq') return Number(value) === q.answer;
    if (q.kind === 'tf') return Boolean(value) === Boolean(q.answer);
    const accept = [q.answer].concat(q.accept || []);
    const v = normText(value);
    return accept.some((a) => normText(a) === v);
  }

  function answerQuiz(value) {
    const s = state.quiz;
    if (!s || s.marks[s.idx]) return;
    const q = s.items[s.idx];
    s.marks[s.idx] = { value, ok: judgeQuiz(q, value) };
    renderQuiz();
    typeset(main);
  }

  function nextQuiz() {
    const s = state.quiz;
    s.idx += 1;
    if (s.idx >= s.items.length) {
      s.finishedAt = Date.now();
      const right = Object.values(s.marks).filter((m) => m.ok).length;
      pushHistory({ at: s.finishedAt, score: right, total: s.items.length, ms: s.finishedAt - s.startedAt });
    }
    renderQuiz();
    typeset(main);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderQuizResult() {
    const s = state.quiz;
    const right = Object.values(s.marks).filter((m) => m.ok).length;
    const total = s.items.length;
    const pct = Math.round((right / total) * 100);
    const wrong = s.items.map((q, i) => ({ q, m: s.marks[i] })).filter((x) => x.m && !x.m.ok);
    const verdict = pct >= 90 ? '基本可以上考场了，剩下的是熟练度。' : pct >= 75 ? '框架没问题，把错题对应的考点再读一遍。' : pct >= 60 ? '基础不牢，建议回第 4、5 章重做一遍。' : '先别刷题，按复习路线把笔记过一遍再来。';

    main.innerHTML = `
      <div class="quiz-result">
        <div class="ch-kicker" style="font-family:var(--font-mono);font-size:.72rem;letter-spacing:.12em;color:var(--primary)">RESULT</div>
        <h1 style="margin:.2rem 0 .1rem">本轮成绩</h1>
        <div class="result-score"><b>${right}</b><span class="muted">/ ${total} 题正确 · ${pct}%</span></div>
        <p class="muted" style="font-size:.88rem">${verdict}</p>
        <div class="result-grid">
          <div class="result-cell"><b>${fmtClock(s.finishedAt - s.startedAt)}</b><span>用时</span></div>
          <div class="result-cell"><b>${right}</b><span>答对</span></div>
          <div class="result-cell"><b>${total - right}</b><span>答错</span></div>
          <div class="result-cell"><b>${Math.round((s.finishedAt - s.startedAt) / total / 1000)}s</b><span>平均每题</span></div>
        </div>
        ${wrong.length ? `<div class="section-head"><h2>错题回顾</h2></div>${wrong.map(({ q, m }) => `
          <div class="trap" style="border-left-color:var(--danger-border)">
            <div class="trap-head"><h3>${q.q}</h3></div>
            <div class="trap-body"><p>你的答案：<b>${esc(q.kind === 'mcq' ? 'ABCD'[m.value] : q.kind === 'tf' ? (m.value ? '正确' : '错误') : m.value)}</b>　正确答案：<b>${esc(q.answerText || (q.kind === 'mcq' ? 'ABCD'[q.answer] : q.kind === 'tf' ? (q.answer ? '正确' : '错误') : q.answer))}</b></p>${q.explain ? `<p>${q.explain}</p>` : ''}</div>
          </div>`).join('')}` : '<div class="tip"><b>全对</b>这一轮没有错题，可以直接换一轮再测。</div>'}
        <div class="q-foot" style="margin-top:18px">
          <button class="button" type="button" id="quiz-again">再测一轮</button>
          <a class="button quiet" href="#traps">去查易错点</a>
        </div>
      </div>`;
    document.getElementById('quiz-again').addEventListener('click', startQuiz);
  }

  /* ---------------- 搜索 ---------------- */
  function buildIndex() {
    const idx = [];
    CHAPTERS.forEach((ch) => {
      ch.topics.forEach((t) => {
        idx.push({
          kind: '考点', href: `#t-${t.id}`,
          title: `${t.no} ${t.title}`,
          text: plain(t.html)
        });
      });
    });
    EXAMPLES.forEach((e) => {
      idx.push({
        kind: '例题', href: `#x-${e.chapter}`,
        title: `${e.no} ${e.title}`,
        text: plain(e.question + ' ' + (e.answer || '') + ' ' + (e.explain || ''))
      });
    });
    TRAPS.forEach((t) => {
      idx.push({ kind: '易错', href: `#traps`, title: t.title, text: plain(t.html) });
    });
    QUIZ.forEach((q) => {
      idx.push({ kind: '题库', href: `#quiz`, title: plain(q.q), text: plain(q.q + ' ' + (q.explain || '')) });
    });
    return idx;
  }
  let searchIndex = null;

  function snippet(text, kw) {
    const i = text.toLowerCase().indexOf(kw.toLowerCase());
    if (i < 0) return text.slice(0, 60);
    const start = Math.max(0, i - 24);
    return (start ? '…' : '') + text.slice(start, i + kw.length + 46) + '…';
  }

  function runSearch(raw) {
    if (!searchIndex) searchIndex = buildIndex();
    const kw = raw.trim();
    if (!kw) {
      searchResults.innerHTML = '<p class="muted">输入关键词，比如「秩」「特征值」「正定」。</p>';
      return;
    }
    const hits = searchIndex.filter((x) => (x.title + ' ' + x.text).toLowerCase().includes(kw.toLowerCase())).slice(0, 40);
    if (!hits.length) {
      searchResults.innerHTML = `<p class="search-empty">没有找到「${esc(kw)}」，换个说法试试。</p>`;
      return;
    }
    searchResults.innerHTML = hits.map((h) => `
      <a href="${h.href}"><span class="sr-kind">${h.kind}</span>${esc(h.title)}
        <span class="sr-text">${esc(snippet(h.text, kw))}</span></a>`).join('');
  }

  function openSearch() {
    if (typeof searchDialog.showModal === 'function') searchDialog.showModal();
    else searchDialog.setAttribute('open', '');
    searchInput.value = '';
    runSearch('');
    searchInput.focus();
  }

  /* ---------------- 路由 ---------------- */
  function setTab(name) {
    document.querySelectorAll('.tabs a').forEach((a) => {
      if (a.dataset.tab === name) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function route() {
    const hash = decodeURIComponent(location.hash.replace(/^#/, ''));
    window.scrollTo({ top: 0 });
    if (hash === 'topics') { state.view = 'topics'; setTab('topics'); renderTopics(); }
    else if (/^c-(ch\d+)$/.test(hash)) { state.view = 'topics'; setTab('topics'); renderChapter(RegExp.$1); }
    else if (/^t-/.test(hash)) { state.view = 'topics'; setTab('topics'); renderTopic(hash.slice(2)); }
    else if (hash === 'examples') { state.view = 'examples'; setTab('examples'); renderExamples(); }
    else if (/^x-(ch\d+)$/.test(hash)) { state.view = 'examples'; setTab('examples'); renderChapterExamples(RegExp.$1); }
    else if (hash === 'traps') { state.view = 'traps'; setTab('traps'); renderTraps(); }
    else if (hash === 'l-index') { state.view = 'lcodes'; setTab('lcodes'); renderLIndex(); }
    else if (/^l-L\d+$/.test(hash)) { state.view = 'lcodes'; setTab('lcodes'); renderLCode(hash.slice(2)); }
    else if (hash === 'quiz' || /^q-/.test(hash)) { state.view = 'quiz'; setTab('quiz'); renderQuiz(); }
    else { state.view = 'home'; setTab('home'); renderHome(); }
    typeset(main);
    sidebar.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  /* ---------------- 主题 ---------------- */
  function syncThemeUi() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const icon = btn.querySelector('.theme-icon');
    const label = btn.querySelector('.theme-label');
    if (icon) icon.textContent = dark ? '☀' : '☾';
    if (label) label.textContent = dark ? '浅色' : '深色';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
    btn.title = dark ? '当前深色，点击切到浅色' : '当前浅色，点击切到深色';
  }

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    if (dark) delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = 'dark';
    try { localStorage.setItem('la-review-theme', dark ? 'light' : 'dark'); } catch (err) {}
    syncThemeUi();
  });

  /* ---------------- 事件 ---------------- */
  menuToggle.addEventListener('click', () => {
    const open = sidebar.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  document.querySelector('.search-open').addEventListener('click', openSearch);
  document.getElementById('search-close').addEventListener('click', () => searchDialog.close());
  searchInput.addEventListener('input', () => runSearch(searchInput.value));
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = searchResults.querySelector('a');
      if (first) { searchDialog.close(); location.hash = first.getAttribute('href'); }
    }
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
    if (e.key === '/' && !typing) {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape' && searchDialog.open) {
      searchDialog.close();
    } else if (state.view === 'quiz' && state.quiz && !state.quiz.finishedAt && !searchDialog.open) {
      const s = state.quiz;
      const answered = !!s.marks[s.idx];
      const q = s.items[s.idx];
      if (e.key === 'Enter') {
        e.preventDefault();
        if (typing) {
          const inp = document.getElementById('q-fill');
          if (inp && inp === e.target && !answered && inp.value.trim()) answerQuiz(inp.value.trim());
        } else if (answered) nextQuiz();
        return;
      }
      if (typing || answered) return;
      const key = e.key.toLowerCase();
      if (q.kind === 'mcq') {
        const i = '1234'.indexOf(key) >= 0 ? '1234'.indexOf(key) : 'abcd'.indexOf(key);
        if (i >= 0 && i < q.options.length) { e.preventDefault(); answerQuiz(i); }
      } else if (q.kind === 'tf') {
        if (key === '1' || key === 'a') { e.preventDefault(); answerQuiz(true); }
        else if (key === '2' || key === 'b') { e.preventDefault(); answerQuiz(false); }
      }
    } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !typing && !searchDialog.open) {
      if (state.view !== 'topics') return;
      const pg = main.querySelector(e.key === 'ArrowLeft' ? '.pager .pg.prev' : '.pager .pg.next');
      if (pg && pg.getAttribute('href')) location.hash = pg.getAttribute('href');
    }
  });

  setInterval(() => {
    const el = document.getElementById('q-timer');
    if (!el || !state.quiz || state.quiz.finishedAt) return;
    el.textContent = fmtClock(Date.now() - state.quiz.startedAt);
  }, 1000);

  window.addEventListener('hashchange', route);

  /* ---------------- 启动 ---------------- */
  buildSidebar();
  syncThemeUi();
  route();
})();
