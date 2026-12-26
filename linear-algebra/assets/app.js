/* ============================================================
   线代复习簿 · 前端逻辑
   数据来自 data/*.js：LA_CHAPTERS / LA_EXAMPLES / LA_TRAPS / LA_QUIZ
   路由：#home | #topics | #c-<章> | #t-<节> | #examples | #x-<章> | #traps | #quiz
   ============================================================ */
(function () {
  'use strict';

  const CHAPTERS = window.LA_CHAPTERS || [];
  const bank = window.LA_BANK;
  const EXAMPLES = bank.items.map(q => q.example);
  const bankSummary = () => Object.entries(bank.origins).map(([k, label]) =>
    `${label} ${bank.items.filter(q => q.origin === k).length} 道`).join(' · ');
  const TRAPS = window.LA_TRAPS || [];
  const LCODES = window.LA_LCODES || [];
  const aliases = window.LA_ALIASES || {};
  const byId = new Map(EXAMPLES.map(e => [e.id, e]));
  const exampleById = id => byId.get(aliases[id] || id);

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

  /* KaTeX：把题目和示范里的 $...$ / $$...$$ 渲染成公式。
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
    document.getElementById('count-quiz').textContent = bank.items.length;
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
        <p class="hero-note">${bankSummary()}。例题库和随堂测验共用这些题目。</p>
      </section>

      <div class="section-head"><h2>四种用法</h2><span class="section-note">按“缺什么补什么”选入口</span></div>
      <div class="route-grid">
        <a class="route-card" href="#topics">
          <span class="route-kicker">01 / NOTES</span>
          <b>从头过一遍考点</b>
          <p>先看为什么这样算，再对照例题检查每一步成立的条件。</p>
        </a>
        <a class="route-card" href="#examples">
          <span class="route-kicker">02 / EXAMPLES</span>
          <b>看例题学写法</b>
          <p>按章节、来源和难度选题，算完再展开解析。</p>
        </a>
        <a class="route-card" href="#traps">
          <span class="route-kicker">03 / TRAPS</span>
          <b>直接查易错点</b>
          <p>按真题出现频次排序：符号、秩、基础解系、惯性指数都在这里。</p>
        </a>
        <a class="route-card" href="#quiz">
          <span class="route-kicker">04 / QUIZ</span>
          <b>分章练习与错题重练</b>
          <p>同一题库，一次一题。客观题直接判分，解答题对照步骤自核。</p>
        </a>
      </div>

      <div class="section-head"><h2>章节索引</h2><span class="section-note">从概念、推导到章末自测</span></div>
      <div class="chapter-board">${cards}</div>

      <div class="section-head"><h2>复习路线</h2><span class="section-note">按依赖关系推进，不要跳着看</span></div>
      <div class="topic">
        <div class="topic-body">
          <p>解方程组先要会消元，求特征向量又会用到齐次方程组。遇到卡住的步骤，沿着这条关系回到前面补一小节，再接着算。</p>
          <ol>
            <li><strong>先铺底（第 1–2 章）</strong>：行列式的性质与展开、矩阵运算与逆。把“倍加不变、提公因子、互换变号”三条练成条件反射，把 <span class="m">A<sup>*</sup>A = |A|E</span> 这条主线记牢。</li>
            <li><strong>补几何（第 3 章）</strong>：数量积、向量积、混合积的几何意义，以及平面、直线方程的建立。先区分方向向量和法向量。</li>
            <li><strong>攻核心（第 4–5 章）</strong>：线性相关性与秩、基础解系与通解结构。把向量排成列做行变换，找到主元后回原矩阵取列。</li>
            <li><strong>收口（第 6–7 章）</strong>：特征值、相似对角化、二次型与正定。实对称矩阵可选正交单位特征向量，一般矩阵则先判断能否对角化。</li>
            <li><strong>扫尾（第 8–9 章）</strong>：曲面、投影、线性空间与过渡矩阵。求投影留意取值范围，换基先检查坐标转换方向。</li>
          </ol>
          <div class="tip"><b>用法提示</b>按 <kbd>/</kbd> 可以搜“伴随”“基础解系”“惯性指数”这类关键词；<kbd>←</kbd> <kbd>→</kbd> 在考点之间翻页。</div>
        </div>
      </div>`;
  }

  /* ---------------- 考点：总览 ---------------- */
  const guide = window.COURSE_GUIDE;

  function lesson(t, standalone = false) {
    const g = guide.lessons[t.id];
    const body = g.steps.map(step => typeof step === 'string'
      ? `<p>${esc(step)}</p>`
      : `<pre class="code" data-lang="cpp"><code>${esc(step.code)}</code></pre>`).join('');
    const heading = `<h2>${esc(g.title)}</h2>`;
    if (standalone) return `<section class="walkthrough">${heading}${body}</section>`;
    const ref = `<a class="read-more" href="#t-${t.id}/notes">${esc(t.title)} · 完整笔记 →</a>`;
    if (!g.core) return `<details class="aside-lesson">
      <summary><span>${esc(t.no)}</span> ${esc(g.title)}</summary>${body}${ref}</details>`;
    return `<section class="walkthrough">
      <div class="lesson-no">${esc(t.no)}　${esc(t.title)}</div>${heading}${body}
      <a class="read-more" href="#t-${t.id}/notes">查看完整笔记 →</a></section>`;
  }

  function workedExample(g) {
    const e = exampleById(g.id);
    const [question, detail] = g.extra;
    return `<section class="worked">
      <div class="lesson-no">真题示范 · <a href="#e-${e.id}">${esc(e.no)}</a> · ${esc(e.source)}</div>
      <h2>${esc(g.title)}</h2>
      <div class="given">${e.question}</div>
      <p>${esc(g.why)}</p>
      ${g.steps.map(([name, body], i) => `<h3>${i + 1}. ${esc(name)}</h3>
        <p>${esc(body)}</p>`).join('')}
      <details><summary>${esc(question)}</summary><p>${esc(detail)}</p></details>
    </section>`;
  }

  function reading(ch) {
    const g = guide.chapters[ch.id];
    const exam = exampleById(g.example);
    return `<div class="reading">
      <div class="lesson-intro"><h2>${esc(g.title)}</h2><p>${esc(g.start)}</p></div>
      ${ch.topics.map(t => lesson(t)).join('')}
      ${ch.intro?.includes('<svg') ? `<details class="aside-lesson">
        <summary>图解补充 · ${esc(ch.title)}</summary>${ch.intro}</details>` : ''}
      ${workedExample(g.worked)}
      <section class="check-work">
        <div class="lesson-no">章末自测 · ${esc(g.focus)}</div>
        <h2>先独立做一遍</h2><p>${esc(g.task)}</p>
        <details><summary>卡住了，看一步提示</summary><p>${esc(g.hint)}</p></details>
        <details><summary>核对解题过程</summary><p>${esc(g.solution)}</p></details>
        <div class="lesson-links">
          <a href="#quiz" data-chapter-quiz="${ch.id}">练本章题目 →</a>
          <a href="#e-${exam.id}">再练一道 · ${esc(exam.no)} ${esc(exam.title)} →</a>
        </div>
        ${g.evidence ? `<small>${esc(g.evidence)}</small>` : ''}
      </section>
    </div>`;
  }

  main.addEventListener('click', e => {
    const link = e.target.closest('[data-chapter-quiz]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (state.quiz && !state.quiz.finishedAt &&
        !window.confirm('还有一轮未完成，退出并切换到本章练习？')) {
      e.preventDefault();
      return;
    }
    state.quiz = null;
    const { chapterQuiz, section, origin, level } = link.dataset;
    practice.chooseChapter(chapterQuiz, section, origin, level);
  });



  function renderTopics() {
    const cards = CHAPTERS.map((ch) => `
      <a class="chapter-card" href="#c-${ch.id}">
        <div class="cc-top"><span class="cc-no">${esc(ch.no)}</span><h3>${esc(ch.title)}</h3></div>
        <p>${esc(guide.chapters[ch.id].lead)}</p>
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
        <p>主线直接读，熟悉的补充内容可跳过。每章最后先独立做一道题，再对照真题。</p><p>按课程顺序组织。近三个完整学年中仅收录 2023–24 和 2025–26 两个学年，反复出现的相邻方法放在一起练。</p>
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

    main.innerHTML = `
      ${crumb([{ label: '考点笔记', href: '#topics' }, { label: `第 ${ch.no} 章 ${ch.title}` }])}
      <div class="chapter-head">
        <div class="ch-kicker">第 ${esc(ch.no)} 章 · ${ch.topics.length} 个考点</div>
        <h1>${esc(ch.title)}</h1>
        <p>${esc(guide.chapters[ch.id].lead)}</p>
      </div>
      ${reading(ch)}
      <div class="pager">
        ${prevCh ? `<a class="pg prev" href="#c-${prevCh.id}"><span>上一章</span><b>${esc(prevCh.no)} ${esc(prevCh.title)}</b></a>` : '<span class="pg is-empty"></span>'}
        ${nextCh ? `<a class="pg next" href="#c-${nextCh.id}"><span>下一章</span><b>${esc(nextCh.no)} ${esc(nextCh.title)}</b></a>` : '<span class="pg is-empty"></span>'}
      </div>`;
    markChapter(ch.id);
    markTopic('');
  }

  /* ---------------- 考点：单节 ---------------- */
  function renderTopic(topicId, notesOnly = false) {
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
        <div class="topic-body">${notesOnly ? `<a class="read-more" href="#t-${t.id}">← 回看引导例题</a>` : lesson(t, true)}${t.html}</div>
        <div class="lesson-links">
          ${drillLink({ chapter: ch.id, section: t.id }, '练这一节')}
          <a href="${bankAddress(ch.id, { section: t.id })}">浏览本节全部题目 →</a>
        </div>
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
    const q = bank.byId.get(e.id);
    const lessonId = q.section;
    const tags = [];
    if (e.lmain) tags.push(lchip(e.lmain.code, e.lmain.name, 'main'));
    (e.lsub || []).forEach((t) => tags.push(lchip(t.code, t.name, 'sub')));

    const notes = [`<span class="grade" data-level="${q.level}">${bank.levels[q.level]}</span>`,
      `<span class="ex-flag">${bank.origins[q.origin]} · ${QUIZ_LABEL[q.kind]}</span>`];
    if (e.synth) notes.push('<span class="ex-flag synth">综合题</span>');
    if (e.prereq && e.prereq.length) {
      notes.push(`<span class="ex-flag">分类集前置 §${esc(e.prereq.join('、'))}</span>`);
    }
    if (e.pages && e.pages.ex) {
      const sol = e.pages.sol ? ` · 详解 P${e.pages.sol}` : '';
      notes.push(`<span class="ex-flag">分类集 PDF P${e.pages.ex}${sol}</span>`);
    }
    if (e.alsoIn) notes.push(`<span class="ex-flag also">同题另见 ${esc(e.alsoIn)}</span>`);

    return `
      <article class="example" data-example="${esc(e.id)}">
        <div class="example-head">
          <a class="ex-no" href="#e-${e.id}">${esc(e.no)}</a>
          <h3>${esc(e.title)}</h3>
        </div>
        ${e.source ? `<div class="ex-source">${esc(e.source)}</div>` : ''}
        ${tags.length ? `<div class="ex-tags">${tags.join('')}</div>` : ''}
        ${notes.length ? `<div class="ex-meta">${notes.join('')}</div>` : ''}
        <div class="example-body">
          <div class="example-q">${e.question}</div>
          <a class="to-lesson" href="#t-${lessonId}">回看方法 · ${esc(guide.lessons[lessonId].title)}</a>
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

  const levelTip = '基础题练单个概念或一步运算，典型题练常用解法，提高题侧重综合推导、分类讨论和证明。难度按解法评估。';

  function drillLink(f, label) {
    return `<a class="bank-go" href="#quiz" data-chapter-quiz="${esc(f.chapter || '')}"
      data-section="${esc(f.section || '')}" data-origin="${esc(f.origin || '')}" data-level="${esc(f.level || '')}">${esc(label)} →</a>`;
  }

  function bankAddress(chapter, f = {}) {
    const query = new URLSearchParams();
    for (const key of ['origin', 'level', 'section']) if (f[key]) query.set(key, f[key]);
    return (chapter ? '#x-' + chapter : '#examples') + (query.size ? '?' + query : '');
  }

  function bankFilters(ch) {
    const params = new URLSearchParams(location.hash.split('?')[1]);
    const f = {
      chapter: ch?.id || '',
      section: ch?.topics.find(t => t.id === params.get('section'))?.id || '',
      origin: Object.hasOwn(bank.origins, params.get('origin')) ? params.get('origin') : '',
      level: Object.hasOwn(bank.levels, params.get('level')) ? params.get('level') : ''
    };
    const list = bank.items.filter(q => bank.match(q, f));
    const options = (items, key) => Object.entries(items).map(([id, name]) =>
      `<option value="${id}" ${id === f[key] ? 'selected' : ''}>${esc(name)}</option>`).join('');
    const tabs = [['', '全部难度'], ...Object.entries(bank.levels)];
    const html = `<div class="bank-tools">
      <nav class="bank-levels" aria-label="难度">${tabs.map(([level, label]) => {
        const next = { ...f, level };
        const count = bank.items.filter(q => bank.match(q, next)).length;
        return `<a href="${esc(bankAddress(ch?.id, next))}" ${f.level === level ? 'aria-current="true"' : ''}>${label} <b>${count}</b></a>`;
      }).join('')}</nav>
      <div class="bank-row">
        <select aria-label="题目来源" data-bank="origin"><option value="">全部来源</option>${options(bank.origins, 'origin')}</select>
        ${ch ? `<select aria-label="考点小节" data-bank="section"><option value="">全部小节</option>${options(Object.fromEntries(ch.topics.map(t => [t.id, t.no + ' ' + t.title])), 'section')}</select>` : ''}
        ${list.length ? drillLink(f, '逐题练习') : ''}
      </div>
      ${!list.length ? `<p>当前组合没有收录题目。<a href="${bankAddress(ch?.id)}">查看全部来源和难度</a></p>` : ''}
    </div>`;
    return { f, list, html };
  }

  main.addEventListener('change', e => {
    if (!e.target.matches('[data-bank]')) return;
    const query = new URLSearchParams(location.hash.split('?')[1]);
    if (e.target.value) query.set(e.target.dataset.bank, e.target.value);
    else query.delete(e.target.dataset.bank);
    location.hash = location.hash.split('?')[0] + (query.size ? '?' + query : '');
  });

  function renderExamples() {
    const { f, list, html } = bankFilters();
    const cards = CHAPTERS.map(ch => {
      const group = list.filter(q => q.chapter === ch.id);
      if (!group.length) return '';
      const real = group.filter(q => q.origin === 'exam').length;
      return `<a class="chapter-card" href="${esc(bankAddress(ch.id, f))}">
        <div class="cc-top"><span class="cc-no">${esc(ch.no)}</span><h3>${esc(ch.title)}</h3></div>
        <p>${Object.entries(bank.levels).map(([k, name]) => name + ' ' + group.filter(q => String(q.level) === k).length).join('　')}</p>
        <span class="cc-foot">共 ${group.length} 道 · 其中真题 ${real} 道</span>
      </a>`;
    }).join('');
    main.innerHTML = `
      <div class="chapter-head">
        <div class="ch-kicker">EXAMPLES · ${bank.items.length} 道</div>
        <h1>例题库</h1>
        <p>${bankSummary()}。真题保留分类集题号与出处，跨卷重题只展示一次。</p>
        <details class="rating-tip"><summary>难度怎么分？</summary>${levelTip}</details>
      </div>
      ${html}<div class="chapter-board">${cards}</div>`;
  }

  function renderChapterExamples(chId) {
    const idx = CHAPTERS.findIndex(c => c.id === chId);
    const ch = CHAPTERS[idx];
    if (!ch) { renderExamples(); return; }
    const { f, list, html } = bankFilters(ch);
    const prev = CHAPTERS[idx - 1], next = CHAPTERS[idx + 1];
    const across = { origin: f.origin, level: f.level };
    main.innerHTML = `
      ${crumb([{ label: '例题库', href: bankAddress('', across) }, { label: `第 ${ch.no} 章 ${ch.title}` }])}
      <div class="chapter-head">
        <div class="ch-kicker">第 ${esc(ch.no)} 章 · 当前 ${list.length} 道</div>
        <h1>${esc(ch.title)}</h1>
        <p>${esc(ch.summary)}</p>
      </div>
      ${html}
      ${list.map(q => exampleCard(q.example)).join('')}
      <div class="pager">
        ${prev ? `<a class="pg prev" href="${esc(bankAddress(prev.id, across))}"><span>上一章</span><b>${esc(prev.title)}</b></a>` : '<span></span>'}
        ${next ? `<a class="pg next" href="${esc(bankAddress(next.id, across))}"><span>下一章</span><b>${esc(next.title)}</b></a>` : '<span></span>'}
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
    { from: 25, to: 30, ch: 'ch4' },
    { from: 31, to: 35, ch: 'ch5' },
    { from: 36, to: 41, ch: 'ch6' },
    { from: 42, to: 52, ch: 'ch7' },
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
      ${groups}`;
    markChapter('');
    markTopic('');
  }

  function renderLCode(code) {
    const item = LCODES.find((c) => c.code === code);
    if (!item) { renderLIndex(); return; }

    const mains = EXAMPLES.filter((e) => e.lmain && e.lmain.code === code);
    const subs = EXAMPLES.filter((e) =>
      (e.lsub || []).some((t) => t.code === code) && !(e.lmain && e.lmain.code === code));

    const group = L_GROUPS.find(g => lnum(code) >= g.from && lnum(code) <= g.to);
    const chapter = findChapter(group.ch);
    const idx = LCODES.findIndex((c) => c.code === code);
    const prev = LCODES[idx - 1];
    const next = LCODES[idx + 1];

    main.innerHTML = `
      ${crumb([{ label: '考点编号', href: '#l-index' }, { label: `${item.code} ${item.name}` }])}
      <div class="chapter-head">
        <div class="ch-kicker">${esc(item.code)} · 主考点 ${mains.length} 道 · 次考点 ${subs.length} 道</div>
        <h1>${esc(item.name)}</h1>
        <p><a href="#c-${chapter.id}">回到第 ${esc(chapter.no)} 章 · ${esc(chapter.title)}</a>　先复习方法，再做下方以本考点为主的题目。</p>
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
        <article class="trap" data-trap="${esc(t.id)}">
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
  const QUIZ_LABEL = { mcq: '选择题', tf: '判断题', fill: '填空题', self: '解答自核' };
  const QUIZ_KEY = 'la-review-quiz-history-v1';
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

  const practice = createPractice({
    key: 'la-review-wrong-v1', chapters: CHAPTERS, kinds: QUIZ_LABEL, shuffle: shuffled, bank
  });

  function startQuiz(retry) {
    const items = Array.isArray(retry) ? retry : practice.draw(bank.items);
    if (!items.length) { state.quiz = null; renderQuizHome(); return; }
    state.quiz = { items, idx: 0, marks: {}, startedAt: Date.now(), finishedAt: 0 };
    renderQuiz();
    typeset(main);
    window.scrollTo(0, 0);
  }

  function loadHistory() {
    try {
      const list = JSON.parse(localStorage.getItem(QUIZ_KEY) || '[]');
      return Array.isArray(list) ? list.filter(h => h && Number.isFinite(h.score) && h.total > 0) : [];
    } catch (e) { return []; }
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
    const pool = bank.items;
    const hist = loadHistory();
    main.innerHTML = `
      <div class="chapter-head">
        <div class="ch-kicker">QUIZ · ${pool.length} 道可练</div>
        <h1>随堂测验</h1>
        <p>${bankSummary()}。选定章节可以细分到小节，混合难度按由浅入深排列。</p>
        <details class="rating-tip"><summary>难度怎么分？</summary>${levelTip}</details>
      </div>
      <div id="practice-controls"><button type="button" id="quiz-start">开始练习</button></div>
      <div class="note">选择、判断和填空自动判分，填空只填最终结果。解答题请在纸上独立完成，再按步骤自核。自核结果和自动判分分开列出。</div>
      ${hist.length ? `<div class="history"><b>最近成绩</b><ul>${hist.map((h) => `<li>${fmtDate(h.at)} · ${h.score}/${h.total}${h.reviewed ? `（含自核 ${h.reviewed} 题）` : ''} · 用时 ${fmtClock(h.ms)}</li>`).join('')}</ul></div>` : ''}`;
    practice.mount(pool);
    document.getElementById('quiz-start').addEventListener('click', startQuiz);
  }

  function renderQuizQuestion() {
    const s = state.quiz;
    const q = s.items[s.idx];
    const answered = s.marks[s.idx];
    const pct = Math.round(((s.idx + (answered ? 1 : 0)) / s.items.length) * 100);
    const right = Object.values(s.marks).filter((m) => m.ok).length;

    const revealed = s.openIndex === s.idx;
    let body = '';
    if (q.kind === 'self') {
      body = revealed ? `<div class="q-explain self-work" tabindex="-1">
        <b>参考答案</b>${q.answer}
        <b>解题过程</b>${q.explain}
        ${answered ? `<p class="self-status">${answered.ok ? '自核 · 独立做对' : '自核 · 已加入订正'}</p>` : `
          <p>核对条件、关键步骤和结果。看过解析后才会做，选「需要订正」。</p>
          <div class="self-buttons"><button class="button quiet" data-check="retry">需要订正</button>
          <button class="button" data-check="done">独立做对</button></div>`}
        </div>` : `<div class="self-intro">
          <p>先在纸上写全步骤，做完再对照解析。</p>
          <button class="button" id="q-reveal">查看答案与步骤</button></div>`;
    } else if (q.kind === 'mcq') {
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
        <span class="chip" aria-pressed="true">第 ${q.chapter.slice(2)} 章 · ${QUIZ_LABEL[q.kind]}</span>
        <span class="quiz-score">通过 <b>${right}</b></span>
        <span class="quiz-score" style="margin-left:0">⏱ <span id="q-timer">${fmtClock(Date.now() - s.startedAt)}</span></span>
        <button class="quiz-reset" type="button" id="quiz-quit">退出</button>
      </div>
      <div class="q-progress"><span style="width:${pct}%"></span></div>
      <div class="q-card" data-question="${esc(q.id)}">
        <div class="q-source"><span class="grade" data-level="${q.level}">${bank.levels[q.level]}</span>
          ${bank.origins[q.origin]} · ${esc(q.no)} ${q.example.source ? ' · ' + esc(q.example.source) : ''}</div>
        <div class="q-head"><span class="q-no">Q${s.idx + 1}</span><div class="q-text">${q.q}</div></div>
        ${body}
        ${answered && q.kind !== 'self' ? `<div class="q-explain"><b>${answered.ok ? '✓ 正确' : '✗ 错误'}，答案：${esc(q.answerText || (q.kind === 'mcq' ? 'ABCD'[q.answer] : q.kind === 'tf' ? (q.answer ? '正确' : '错误') : q.answer))}</b>${q.explain ? `<div style="margin-top:.3rem">${q.explain}</div>` : ''}</div>` : ''}
        <div class="q-foot">
          ${answered ? `<a class="q-hint" href="#t-${q.section}">回看本节方法</a>` : ''}
          <span class="q-hint">${q.kind === 'self' ? '' : q.kind === 'mcq' ? '按 A–D 或 1–4 选择' : q.kind === 'tf' ? '按 1 / 2 判断' : '填完按 Enter 提交'}</span>
          ${answered ? `<button class="button" type="button" id="q-next" style="margin-left:auto">${s.idx + 1 === s.items.length ? '看成绩' : '下一题'}</button>` : ''}
        </div>
      </div>`;

    document.getElementById('q-reveal')?.addEventListener('click', () => {
      s.openIndex = s.idx;
      renderQuiz();
      typeset(main);
      main.querySelector('.self-work').focus({ preventScroll: true });
      main.querySelector('.self-work').scrollIntoView({ block: 'start' });
    });
    main.querySelectorAll('[data-check]').forEach(b => b.addEventListener('click', () => {
      answerQuiz(b.dataset.check === 'done');
      document.getElementById('q-next').focus();
    }));
    if (q.kind === 'fill') {
      const inp = document.getElementById('q-fill');
      const submit = document.getElementById('q-submit');
      const go = () => {
        const v = inp.value.trim();
        if (!v) { inp.focus(); return; }
        answerQuiz(v);
      };
      submit.addEventListener('click', go);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); go(); } });
      if (!answered) inp.focus();
    }
    main.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => answerQuiz(Number(b.dataset.opt))));
    main.querySelectorAll('[data-tf]').forEach((b) => b.addEventListener('click', () => answerQuiz(b.dataset.tf === 'true')));
    const nextBtn = document.getElementById('q-next');
    if (nextBtn) nextBtn.addEventListener('click', nextQuiz);
    document.getElementById('quiz-quit').addEventListener('click', () => { state.quiz = null; renderQuizHome(); });
  }

  function normText(s) {
    const text = String(s).normalize('NFKC').replace(/−/g, '-').trim().replace(/。$/, '');
    if (/^[+-]?\d+(?:\.0+)?$/.test(text)) return String(Number(text));
    return text.replace(/\s+/g, '').toLowerCase();
  }

  function judgeQuiz(q, value) {
    if (q.kind === 'self') return value === true;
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
    practice.mark(q, s.marks[s.idx].ok);
    renderQuiz();
    typeset(main);
  }

  function nextQuiz() {
    const s = state.quiz;
    if (!s || s.finishedAt || !s.marks[s.idx]) return;
    s.idx += 1;
    if (s.idx >= s.items.length) {
      s.finishedAt = Date.now();
      const right = Object.values(s.marks).filter((m) => m.ok).length;
      pushHistory({ at: s.finishedAt, score: right, total: s.items.length, reviewed: s.items.filter(q => q.kind === 'self').length, ms: s.finishedAt - s.startedAt });
    }
    renderQuiz();
    typeset(main);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderQuizResult() {
    const s = state.quiz;
    const right = Object.values(s.marks).filter((m) => m.ok).length;
    const total = s.items.length;
    const reviewed = s.items.filter(q => q.kind === 'self').length;
    const independent = s.items.filter((q, i) => q.kind === 'self' && s.marks[i]?.ok).length;
    const wrong = s.items.map((q, i) => ({ q, m: s.marks[i] })).filter((x) => x.m && !x.m.ok);
    const verdict = wrong.length ? `还有 ${wrong.length} 道待订正，可以直接重做或回看方法。` : '本轮全部通过。';

    main.innerHTML = `
      <div class="quiz-result">
        <div class="ch-kicker" style="font-family:var(--font-mono);font-size:.72rem;letter-spacing:.12em;color:var(--primary)">RESULT</div>
        <h1 style="margin:.2rem 0 .1rem">本轮成绩</h1>
        <div class="result-score"><b>${right}</b><span class="muted">/ ${total} 题通过</span></div>
        <p class="muted" style="font-size:.88rem">${verdict}</p>
        <div class="result-grid">
          <div class="result-cell"><b>${fmtClock(s.finishedAt - s.startedAt)}</b><span>用时</span></div>
          ${total > reviewed ? `<div class="result-cell"><b>${right-independent}/${total-reviewed}</b><span>自动判对</span></div>` : ''}
          ${reviewed ? `<div class="result-cell"><b>${independent}/${reviewed}</b><span>自核独立做对</span></div>` : ''}
          <div class="result-cell"><b>${total - right}</b><span>待订正</span></div>
        </div>
        ${wrong.length ? `<div class="section-head"><h2>错题回顾</h2></div>${wrong.map(({ q, m }) => `
          <div class="trap" style="border-left-color:var(--danger-border)">
            <div class="trap-head"><h3>${esc(q.no)} · ${bank.levels[q.level]}</h3><a href="#t-${q.section}">回看方法</a></div>
            <div class="trap-body">${q.example.question}
              ${q.kind !== 'self' ? `<p>你的答案　<b>${esc(q.kind === 'mcq' ? 'ABCD'[m.value] : q.kind === 'tf' ? (m.value ? '正确' : '错误') : m.value)}</b></p>` : ''}
              <details><summary>核对答案与步骤</summary>${q.example.answer}${q.explain || ''}</details>
            </div>
          </div>`).join('')}` : '<div class="tip"><b>全对</b>这一轮已完成，可以换一组练习。</div>'}
        <div class="q-foot" style="margin-top:18px">
          <button class="button" type="button" id="quiz-again">再测一轮</button>
          <button type="button" class="button quiet" id="quiz-home">返回测验首页</button>
        </div>
      </div>`;
    practice.review(wrong.map(x => x.q), startQuiz);
    document.getElementById('quiz-home').onclick = () => { state.quiz = null; renderQuizHome(); window.scrollTo(0, 0); };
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
          text: plain(t.html) + ' ' + guide.lessons[t.id].title + ' ' + guide.lessons[t.id].steps.map(s => s.code || s).join(' ')
        });
      });
    });
    LCODES.forEach(c => idx.push({ kind: '编号', href: '#l-' + c.code, title: c.code + ' ' + c.name, text: c.name }));
    EXAMPLES.forEach((e) => {
      idx.push({
        kind: '例题', href: `#e-${e.id}`,
        title: `${e.no} ${e.title}`,
        text: [e.source, e.alsoIn, plain(e.question)].filter(Boolean).join(' ')
      });
    });
    TRAPS.forEach((t) => {
      idx.push({ kind: '易错', href: `#trap-${t.id}`, title: t.title, text: plain(t.html) });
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
      searchResults.innerHTML = '<p class="muted">可输入题号或关键词，如「5.2.24」「特征值」「正定」。</p>';
      return;
    }
    // 精确题号优先，避免 1.4.1 同时命中 1.4.10 至 1.4.19。
    const exact = /^\d+\.\d+\.\d+$/.test(kw) && exampleById('w-' + kw.replaceAll('.', '-'));
    const hits = exact ? [{
      kind: '例题', href: `#e-${exact.id}`, title: `${exact.no} ${exact.title}`,
      text: exact.no === kw ? exact.source : exact.alsoIn
    }] : searchIndex.filter((x) => (x.title + ' ' + x.text).toLowerCase().includes(kw.toLowerCase())).slice(0, 40);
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
    const hash = location.hash.slice(1);
    let target;
    window.scrollTo({ top: 0 });
    if (hash === 'topics') { state.view = 'topics'; setTab('topics'); renderTopics(); }
    else if (/^c-(ch\d+)$/.test(hash)) { state.view = 'topics'; setTab('topics'); renderChapter(RegExp.$1); }
    else if (/^t-/.test(hash)) { state.view = 'topics'; setTab('topics'); renderTopic(hash.slice(2).split('/')[0], hash.endsWith('/notes')); }
    else if (hash.split('?')[0] === 'examples') { state.view = 'examples'; setTab('examples'); renderExamples(); }
    else if (/^x-(ch\d+)$/.test(hash.split('?')[0])) { state.view = 'examples'; setTab('examples'); renderChapterExamples(RegExp.$1); }
    else if (hash.startsWith('e-') || /^ex-\d+$/.test(hash)) {
      const example = exampleById(hash.replace(/^e-/, ""));
      state.view = 'examples'; setTab('examples');
      if (example) {
        renderChapterExamples(example.chapter);
        target = Array.from(main.querySelectorAll('[data-example]')).find(el => el.dataset.example === example.id);
      } else renderExamples();
    }
    else if (hash.startsWith('trap-')) {
      state.view = 'traps'; setTab('traps'); renderTraps();
      target = Array.from(main.querySelectorAll('[data-trap]')).find(el => el.dataset.trap === hash.slice(5));
    }
    else if (hash === 'traps') { state.view = 'traps'; setTab('traps'); renderTraps(); }
    else if (hash === 'l-index') { state.view = 'lcodes'; setTab('lcodes'); renderLIndex(); }
    else if (/^l-L\d+$/.test(hash)) { state.view = 'lcodes'; setTab('lcodes'); renderLCode(hash.slice(2)); }
    else if (hash === 'quiz' || /^q-/.test(hash)) { state.view = 'quiz'; setTab('quiz'); renderQuiz(); }
    else { state.view = 'home'; setTab('home'); renderHome(); }
    typeset(main);
    if (target) {
      target.style.scrollMarginTop = (document.querySelector('.topbar').offsetHeight + 14) + 'px';
      target.scrollIntoView();
      target.style.outline = '2px solid var(--primary)';
    }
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
  searchResults.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    searchDialog.close();
    if (link.hash === location.hash) route();
  });
  searchInput.addEventListener('input', () => runSearch(searchInput.value));
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      searchResults.querySelector('a')?.click();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.isComposing) return;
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
        if (e.target.closest('button, a')) return;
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
