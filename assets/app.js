/* ============================================================
   C++ 复习簿 · 前端逻辑
   数据来自 data/*.js：CPP_CHAPTERS / CPP_EXAMPLES / CPP_QUIZ
                      CPP_ALGO / CPP_STL / CPP_GLOSSARY
   路由：#home | #topics | #c-<章> | #t-<节> | #examples | #x-<章> | #e-<例>
         | #quiz | #extend | #algo | #algo-<id> | #stl | #stl-<id>
         | #glossary | #kw-<关键字>
   ============================================================ */
(function () {
  'use strict';

  const CHAPTERS = window.CPP_CHAPTERS || [];
  const bank = window.CPP_BANK;
  const EXAMPLES = bank.items.map(q => q.example);
  const PRACTICE = window.CPP_EXAMPLES.filter(e => e.kind === 'practice');
  const bankSummary = () => Object.entries(bank.origins).map(([k, label]) =>
    `${label} ${bank.items.filter(q => q.origin === k).length}`).join(' · ');
  const ALGO = window.CPP_ALGO || [];
  const STL = window.CPP_STL || [];
  const GLOSSARY = window.CPP_GLOSSARY || [];

  const KW_MAP = new Map(GLOSSARY.map((g) => [g.key, g]));
  const AUTO_KEYS = GLOSSARY
    .filter((g) => g.auto !== false && /^[A-Za-z_][A-Za-z0-9_]*$/.test(g.key))
    .map((g) => g.key)
    .sort((a, b) => b.length - a.length);

  const main = document.getElementById('main');
  const chapterNav = document.getElementById('chapter-nav');
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menu-toggle');
  const searchDialog = document.getElementById('search-dialog');
  const searchInput = document.getElementById('search-query');
  const searchResults = document.getElementById('search-results');

  const state = {
    view: 'home',
    quiz: null,           // 当前这一轮测试：{ items, idx, marks, startedAt, finishedAt }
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
  const chapterOfExample = (e) => findChapter(e.chapter) || CHAPTERS[0];
  const exampleTopics = e => e.topics;

  const scope = window.CPP_SCOPE;
  const special = new Map(scope.deep.map(m => [m.id, m]));
  const scopeLink = '<a class="scope-link" href="#scope">考试范围与刨根问底专项 →</a>';
  const outlineNote = id => scope.topics[id]?.aside ? null : scope.topics[id];
  const topicSuffix = id => outlineNote(id) ? ' · ' + outlineNote(id).label : '';
  const flag = note => note ? `<span class="scope-flag">${esc(note.label)}</span>` : '';
  const scopeNote = note => note ? `<div class="scope-note">${flag(note)}${esc(note.reason)}</div>` : '';
  const questionFlag = id => special.has(id)
    ? '<span class="scope-flag deep">刨根问底</span>' : flag(scope.questions[id]);
  const deepLink = m => `<a href="#e-${m.id}">${bank.levels[m.level]} · ${esc(bank.byId.get(m.id).no)} →</a>`;

  function topicScope(id) {
    const links = scope.deep.filter(m => m.section === id);
    if (!links.length) return scopeNote(scope.topics[id]);
    return `<div class="topic-deep">${links.map(m => `
      <div><strong>刨根问底 · ${esc(m.deep)}</strong> <small>教材第 ${m.page} 页</small>
      <p>${esc(m.method)}</p>${deepLink(m)}
      ${m.id === 'mock-58' ? '<a href="#t-1-4">编译和链接详解 →</a>' : ''}</div>`).join('')}</div>`;
  }

  function renderScope() {
    const groups = CHAPTERS.slice(0, 5).map(ch => {
      const rows = scope.deep.filter(m => bank.byId.get(m.id).chapter === ch.id);
      return `<section class="scope-group">
        <h2><a href="#c-${ch.id}">第 ${Number(ch.no)} 章　${esc(ch.title)}</a></h2>
        ${rows.map(m => `<div class="scope-row">
          <div><a class="scope-topic" href="#t-${m.section}">${esc(m.deep)}</a>
            <small>教材第 ${m.page} 页</small></div>
          <p>${esc(m.method)}</p>${deepLink(m)}
        </div>`).join('')}
      </section>`;
    }).join('');
    main.innerHTML = `
      ${crumb([{ label: '考点笔记', href: '#topics' }, { label: '考试范围' }])}
      <div class="chapter-head scope-head">
        <div class="ch-kicker">课堂范围说明 · 教材第 1–8 章</div>
        <h1>这次期末考什么？</h1>
        <p>第 1–5 章的「刨根问底」要考。第 6–8 章的「刨根问底」不考，常规知识与编程技能继续复习。</p>
        <div class="scope-exclusions">
          <strong>老师另列的不考内容</strong>
          <p>指针函数、函数指针、指针数组、指针数组作 main 的形参、虚基类。</p>
          <p><a href="#t-6-4">int *a[5]</a> 是指针数组。<a href="#trace-6-4">int (*p)[5]</a> 是数组指针，仍要会按行移动。普通指针传参也要会。</p>
        </div>
        <details><summary>第 6–8 章具体跳过哪些内容？</summary>
          <ul>
            <li>第 6 章（185–187 页）　<a href="#t-6-5">void* 指针</a>、<a href="#t-6-10">内存泄漏和指针悬挂</a>。保留动态内存的申请和释放。</li>
            <li>第 7 章（219–222 页）　<a href="#t-7-8">this 指针</a>、<a href="#t-7-5">复制构造函数</a>、<a href="#t-7-9">内部类和命名空间</a>。保留对象数组、对象传参和堆对象。</li>
            <li>第 8 章（245–246 页）　<a href="#t-8-3">同名覆盖与重载</a>、<a href="#t-8-6">转换与继承</a>。第 5 章的普通函数重载仍要复习。</li>
          </ul>
          <p>站内按课件编号。<a href="#t-7-10">类的特殊成员</a>、<a href="#t-5-13">模板</a>、<a href="#t-8-8">运行时多态</a>和 STL 容器等在教材第 9 章及以后，按目录标为拓展。</p>
        </details>
        <p class="scope-source">依据课堂「考试范围」第 50 页和教材目录整理。所有笔记都可查看，标注不考的题仍参与抽题。</p>
      </div>
      <div class="scope-action"><h2>刨根问底 · 13 个专题</h2>
        <button type="button" class="btn-mini" data-deep-start>逐题练习 · 13 题 →</button></div>
      <p class="scope-caption">点专题名回看笔记，点题号打开对应的原创模拟题。整组练习从基础到提高，一次一题。</p>
      ${groups}`;
  }



  function reviewLinks(ids) {
    const topics = ids.map(findTopic).filter(Boolean);
    if (!topics.length) return '';
    return `<p>相关考点 · ${topics.map(({ t }) =>
      `<a href="#t-${t.id}">${esc(t.no)} ${esc(t.title)}</a>`).join(' · ')}</p>`;
  }


  /* ---------------- 代码高亮（VS Code Dark+ 配色） ---------------- */
  const KW = new Set(['if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break',
    'continue', 'return', 'goto', 'try', 'catch', 'throw', 'new', 'delete', 'sizeof',
    'operator', 'using', 'namespace', 'template', 'typename', 'this', 'true', 'false',
    'nullptr', 'NULL', 'and', 'or', 'not']);
  const TYPE = new Set(['int', 'char', 'float', 'double', 'void', 'bool', 'long', 'short',
    'signed', 'unsigned', 'const', 'static', 'extern', 'register', 'volatile', 'inline',
    'class', 'struct', 'union', 'enum', 'public', 'private', 'protected', 'virtual',
    'friend', 'explicit', 'auto', 'typedef', 'mutable', 'constexpr', 'wchar_t', 'size_t']);

  function highlightCode(src) {
    let out = '';
    let i = 0;
    const n = src.length;
    const push = (cls, text) => {
      out += cls ? `<span class="${cls}">${esc(text)}</span>` : esc(text);
    };

    while (i < n) {
      const ch = src[i];
      const next = src[i + 1];

      // 行注释
      if (ch === '/' && next === '/') {
        let j = src.indexOf('\n', i);
        if (j < 0) j = n;
        push('t-cmt', src.slice(i, j));
        i = j;
        continue;
      }
      // 块注释
      if (ch === '/' && next === '*') {
        let j = src.indexOf('*/', i + 2);
        j = j < 0 ? n : j + 2;
        push('t-cmt', src.slice(i, j));
        i = j;
        continue;
      }
      // 预处理指令（行首 #）
      if (ch === '#') {
        const lineStart = src.lastIndexOf('\n', i - 1) + 1;
        if (/^\s*$/.test(src.slice(lineStart, i))) {
          let j = src.indexOf('\n', i);
          if (j < 0) j = n;
          const line = src.slice(i, j);
          // #include <...> 里的尖括号内容不算标签
          push('t-pre', line);
          i = j;
          continue;
        }
      }
      // 字符串 / 字符
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < n) {
          if (src[j] === '\\') { j += 2; continue; }
          if (src[j] === ch) { j++; break; }
          if (src[j] === '\n') break;
          j++;
        }
        push('t-str', src.slice(i, j));
        i = j;
        continue;
      }
      // 数字
      if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(next || ''))) {
        let j = i;
        while (j < n && /[0-9a-fA-FxX.]/.test(src[j])) {
          // 允许 0x1F、1e5、1.5f
          if ((src[j] === 'e' || src[j] === 'E') && /[+-]/.test(src[j + 1] || '')) j++;
          j++;
        }
        push('t-num', src.slice(i, j));
        i = j;
        continue;
      }
      // 标识符
      if (/[A-Za-z_]/.test(ch)) {
        let j = i;
        while (j < n && /[A-Za-z0-9_]/.test(src[j])) j++;
        const word = src.slice(i, j);
        let k = j;
        while (k < n && (src[k] === ' ' || src[k] === '\t')) k++;
        let cls = 't-var';
        if (KW.has(word)) cls = 't-kw';
        else if (TYPE.has(word)) cls = 't-type';
        else if (src[k] === '(') cls = 't-fn';
        if (KW_MAP.has(word)) {
          // 关键字做成可点的，点开看用法与示例
          out += `<span class="${cls} kw" data-kw="${esc(word)}" role="button" title="${esc(KW_MAP.get(word).brief)}">${esc(word)}</span>`;
        } else {
          push(cls, word);
        }
        i = j;
        continue;
      }
      // 其它字符原样输出（合并连续空白与符号，减少 span 数量）
      let j = i + 1;
      while (j < n && !/[A-Za-z0-9_"'#]/.test(src[j]) && src[j] !== '/' ) j++;
      push(null, src.slice(i, j));
      i = j;
    }
    return out;
  }

  function applyHighlight(root) {
    root.querySelectorAll('pre.code > code').forEach((code) => {
      if (code.dataset.hl === '1') return;
      const src = code.textContent.replace(/\t/g, '    ');
      code.innerHTML = highlightCode(src);
      code.dataset.hl = '1';
    });
    markProseKeywords(root);
  }

  /* 正文里每个关键字只在首次出现时标成可点，避免满屏下划线 */
  const KW_SKIP = 'select, option, .bank-tools, .scope-note, .scope-flag, summary, a, code, pre, button, kbd, h1, h2, h3, .tag, .crumb, .ch-kicker, .ans-tag, .tr-no, .q-no';
  function markProseKeywords(root) {
    if (!AUTO_KEYS.length) return;

    // 行内代码块如果恰好就是一个关键字，直接做成可点的
    root.querySelectorAll('code').forEach((el) => {
      if (el.closest('pre, a, button, summary') || el.dataset.kw) return;
      const t = (el.textContent || '').trim();
      if (!KW_MAP.has(t) || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(t)) return;
      el.dataset.kw = t;
      el.classList.add('kw-code');
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.title = KW_MAP.get(t).brief;
    });

    const seen = new Set();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) nodes.push(node);

    nodes.forEach((n) => {
      const parent = n.parentElement;
      if (!parent || parent.closest(KW_SKIP)) return;
      const text = n.nodeValue;
      if (!text || text.length < 2) return;

      const hits = [];
      for (let i = 0; i < text.length; i++) {
        if (!/[A-Za-z_]/.test(text[i])) continue;
        if (i > 0 && /[A-Za-z0-9_]/.test(text[i - 1])) continue;
        let j = i;
        while (j < text.length && /[A-Za-z0-9_]/.test(text[j])) j++;
        const word = text.slice(i, j);
        if (KW_MAP.has(word) && !seen.has(word)) {
          seen.add(word);
          hits.push({ start: i, end: j, word });
        }
        i = j - 1;
      }
      if (!hits.length) return;

      const frag = document.createDocumentFragment();
      let pos = 0;
      hits.forEach((h) => {
        if (h.start > pos) frag.appendChild(document.createTextNode(text.slice(pos, h.start)));
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kw';
        btn.dataset.kw = h.word;
        btn.textContent = h.word;
        btn.title = KW_MAP.get(h.word).brief;
        frag.appendChild(btn);
        pos = h.end;
      });
      if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
      n.parentNode.replaceChild(frag, n);
    });
  }

  /* ---------------- 侧栏目录 ---------------- */
  function buildSidebar() {
    chapterNav.innerHTML = CHAPTERS.map((ch) => `
      <div class="nav-group" data-chapter="${ch.id}">
        <a class="ch" href="#c-${ch.id}" data-chapter-link="${ch.id}">
          <span class="ch-no">${esc(ch.no)}</span><span>${esc(ch.title)}</span>
        </a>
        <div class="topics">
          ${ch.topics.map((t) => `<a href="#t-${t.id}" data-topic-link="${t.id}">${esc(t.no)} ${esc(t.title)}${flag(outlineNote(t.id))}</a>`).join('')}
        </div>
      </div>`).join('');

    const ce = document.getElementById('count-examples');
    const cq = document.getElementById('count-quiz');
    const ca = document.getElementById('count-algo');
    const cs = document.getElementById('count-stl');
    const cg = document.getElementById('count-glossary');
    if (ce) ce.textContent = EXAMPLES.length;
    if (cq) cq.textContent = quizPool().length;
    if (ca) ca.textContent = ALGO.length;
    if (cs) cs.textContent = STL.length;
    if (cg) cg.textContent = GLOSSARY.length;
  }

  function openGroup(chapterId) {
    chapterNav.querySelectorAll('.nav-group').forEach((g) => {
      g.classList.toggle('is-open', g.dataset.chapter === chapterId);
    });
  }

  function markChapter(chapterId) {
    chapterNav.querySelectorAll('[data-chapter-link]').forEach((a) => {
      if (a.dataset.chapterLink === chapterId) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (chapterId) openGroup(chapterId);
    state.currentChapter = chapterId;
  }

  function markTopic(topicId) {
    chapterNav.querySelectorAll('[data-topic-link]').forEach((a) => {
      if (a.dataset.topicLink === topicId) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    state.currentTopic = topicId;
  }

  /* ---------------- 面包屑 / 翻页 ---------------- */
  function crumb(parts) {
    return `<nav class="crumb" aria-label="位置">${parts.map((p, i) => {
      const sep = i ? '<span class="crumb-sep">/</span>' : '';
      return sep + (p.href
        ? `<a href="${p.href}">${esc(p.label)}</a>`
        : `<span aria-current="page">${esc(p.label)}</span>`);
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
    const chapterCards = CHAPTERS.map((ch) => `
      <a class="chapter-card" href="#c-${ch.id}">
        <div class="cc-top">
          <span class="cc-no">${esc(ch.no)}</span>
          <h3>${esc(ch.title)}</h3>
        </div>
        <p>${esc(ch.summary)}</p>
        <span class="cc-foot">${ch.topics.length} 个考点 · ${esc(ch.topics[0].title)} 起</span>
      </a>`).join('');

    const examCount = EXAMPLES.filter((e) => e.kind === 'exam').length;

    main.innerHTML = `
      <section class="hero">
        <p class="hero-eyebrow">Programming Language Basics / C++</p>
        <h1>C++ 程序设计语言基础 · 考点复习簿</h1>
        <p>本次期末覆盖教材第 1–8 章。前五章的「刨根问底」要考，每个专题都配了一道原创模拟题。</p>
        <div class="hero-stats">
          <div class="hero-stat"><b>${CHAPTERS.length}</b><span>章</span></div>
          <div class="hero-stat"><b>${totalTopics}</b><span>个考点</span></div>
          <div class="hero-stat"><b>${EXAMPLES.length}</b><span>道例题</span></div>
          <div class="hero-stat"><b>${window.CPP_MOCK.length}</b><span>道原创模拟</span></div>
        </div>
        <p class="hero-note">含 ${examCount} 道历年真题。例题库与逐题练习共用同一批题目，可按考点、来源和难度组合筛选。</p>
      </section>

      <a class="scope-entry" href="#scope">
        <span><strong>考试范围与专项练习</strong>
        <span>第 6–8 章的「刨根问底」不考。指针数组、函数指针、虚基类等也已标注。</span></span>
        <b>查看范围 · 练 13 题 →</b>
      </a>
      <div class="section-head">
        <h2>五种用法</h2>
        <span class="section-note">按“缺什么补什么”选入口</span>
      </div>
      <div class="route-grid">
        <a class="route-card" href="#topics">
          <span class="route-kicker">01 / NOTES</span>
          <b>从头过一遍考点</b>
          <p>一章一页、一节一页，每页只讲一个知识点。</p>
        </a>
        <a class="route-card" href="#examples">
          <span class="route-kicker">02 / EXAMPLES</span>
          <b>看例题学写法</b>
          <p>从课件例题读方法，按知识点选真题或原创模拟。</p>
        </a>
        <a class="route-card" href="#quiz">
          <span class="route-kicker">03 / QUIZ</span>
          <b>分章练习与错题重练</b>
          <p>按章节筛选题型，逐题核对结果和原因。</p>
        </a>
        <a class="route-card" href="#practice">
          <span class="route-kicker">04 / PRACTICE</span>
          <b>按题型练代码</b>
          <p>推演结果，补全或改错，再独立写一个变式。</p>
        </a>
        <a class="route-card" href="#extend">
          <span class="route-kicker">05 / EXTEND</span>
          <b>往洛谷方向拓展</b>
          <p>${ALGO.length} 讲算法 + ${STL.length} 条 STL + ${GLOSSARY.length} 个关键字，考试之外也够用。</p>
        </a>
      </div>

      <div class="section-head">
        <h2>章节索引</h2>
        <span class="section-note">从场景、代码推演到章末自测</span>
      </div>
      <div class="chapter-board">${chapterCards}</div>

      <div class="section-head"><h2>复习建议</h2></div>
      <div class="topic">
        <div class="topic-body">
          <p>读程序时先判断能否编译，再按顺序记录变量变化或函数调用。做编程题时先写清输入、输出和边界，再用小样例验证。</p>
          <p><a href="#practice">打开编程训练</a>，选一组完成推演、补全和独立编写。做完还可以回到对应考点，或继续做章末真题。</p>
          <div class="tip"><b>用法提示</b>按 <kbd>/</kbd> 可以直接搜“补码”“深拷贝”“行指针”这类关键词，搜索结果会跳到对应考点。</div>
        </div>
      </div>`;
  }

  /* ---------------- 考点：总览 ---------------- */
  const guide = window.COURSE_GUIDE;

  const traces = window.CPP_TRACES;
  const bookNumbers = window.CPP_BOOK_NUMBERS;
  const byId = new Map(EXAMPLES.map(e => [e.id, e]));
  const bookLabel = e => bookNumbers[e.id]
    ? `第${e.chapter.slice(2)}章第${bookNumbers[e.id]}题` : '';

  function traceLinks(e) {
    return Object.entries(traces).filter(([, demo]) => demo.refs.includes(e.id))
      .map(([id, demo]) => `<a class="trace-link" href="#trace-${id}">看同类推演 · ${esc(demo.title)}</a>`).join('');
  }

  function trace(id) {
    const demo = traces[id];
    if (!demo) return '';
    const refs = demo.refs.map(key => byId.get(key));
    return `<section class="trace" id="trace-${id}" aria-labelledby="trace-title-${id}">
      <div class="lesson-no">场景推演 · C++17 ${id === '7-6' ? '' : flag(scope.questions['change-' + id])}</div>
      <h3 id="trace-title-${id}">${esc(demo.title)}</h3>
      <p>${esc(demo.context)}</p>
      <p>${esc(demo.rule)}</p>
      <pre class="code" data-lang="cpp"><code>${esc(demo.code)}</code></pre>
      <table aria-label="程序执行过程">
        <thead><tr><th scope="col">执行到</th><th scope="col">这一刻</th><th scope="col">为什么</th></tr></thead>
        <tbody>${demo.rows.map(([step, value, why]) => `<tr>
          <th scope="row">${esc(step)}</th><td>${esc(value)}</td><td>${esc(why)}</td>
        </tr>`).join('')}</tbody>
      </table>
      <div class="trace-result">运行输出 <samp>${esc(demo.output)}</samp></div>
      <p>${esc(demo.conclusion)}</p>
      <div class="trace-change">
        <strong>改一处，自己推</strong>${id === '7-6' ? flag(scope.questions['change-7-6']) : ''}
        <p>${esc(demo.task)}</p>
        <details><summary>核对这一步</summary><p>${esc(demo.answer)}</p></details>
      </div>
      <div class="trace-refs">同类练习 ${refs.map(e =>
        `<a href="#e-${e.id}" title="${esc(e.title)}">${esc(e.no)} · ${bookLabel(e)}${questionFlag(e.id)}</a>`).join('')}</div>
    </section>`;
  }

  function lesson(t, standalone = false) {
    const g = guide.lessons[t.id];
    const body = g.steps.map(step => typeof step === 'string'
      ? `<p>${esc(step)}</p>`
      : `<pre class="code" data-lang="cpp"><code>${esc(step.code)}</code></pre>`).join('');
    const heading = `<h2>${esc(g.title)}</h2>`;
    if (standalone) return `<section class="walkthrough">${heading}${body}</section>${trace(t.id)}`;
    const ref = `<a class="read-more" href="#t-${t.id}/notes">${esc(t.title)} · 完整笔记 →</a>`;
    if (!g.core && !scope.deep.some(m => m.section === t.id)) return `<details class="aside-lesson">
      <summary><span>${esc(t.no)}</span> ${esc(g.title)}${flag(outlineNote(t.id))}</summary>${topicScope(t.id)}${body}${ref}</details>`;
    return `<section class="walkthrough">
      <div class="lesson-no">${esc(t.no)}　${esc(t.title)}</div>${heading}${topicScope(t.id)}${body}
      <a class="read-more" href="#t-${t.id}/notes">查看完整笔记 →</a></section>${trace(t.id)}`;
  }

  function reading(ch) {
    const g = guide.chapters[ch.id];
    const exam = EXAMPLES.find(e => e.id === g.example);
    return `<div class="reading">
      ${scope.chapters[ch.id] ? `<div class="chapter-range"><strong>本章范围</strong> ${esc(scope.chapters[ch.id])} ${scopeLink}</div>` : ''}
      <div class="lesson-intro"><h2>${esc(g.title)}</h2><p>${esc(g.start)}</p></div>
      <nav class="trace-menu" aria-label="本章场景推演">
        <strong>本章推演</strong>
        ${ch.topics.filter(t => traces[t.id]).map(t =>
          `<a href="#trace-${t.id}">${esc(traces[t.id].title)}${t.id === '7-6' ? '' : flag(scope.questions['change-' + t.id])}</a>`).join('')}
      </nav>
      ${ch.topics.map(t => lesson(t)).join('')}
      ${ch.intro?.includes('<svg') ? `<details class="aside-lesson">
        <summary>图解补充 · ${esc(ch.title)}</summary>${ch.intro}</details>` : ''}
      <section class="check-work">
        <div class="lesson-no">章末自测 · ${esc(g.focus)}</div>
        ${scopeNote(scope.questions['end-' + ch.id])}
        <h2>先独立做一遍</h2><p>${esc(g.task)}</p>
        <details><summary>卡住了，看一步提示</summary><p>${esc(g.hint)}</p></details>
        <details><summary>核对解题过程</summary><p>${esc(g.solution)}</p></details>
        <div class="lesson-links">
          <a href="#quiz" data-chapter-quiz="${ch.id}">练本章题目 →</a>
          <a href="#e-${exam.id}">${esc(exam.source.slice(0,9))} 真题 · ${esc(g.focus)}${questionFlag(exam.id)} →</a>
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
        <div class="cc-top">
          <span class="cc-no">${esc(ch.no)}</span>
          <h3>${esc(ch.title)}</h3>
        </div>
        <p>${esc(guide.chapters[ch.id].lead)}</p>
        <ol class="cc-list">
          ${ch.topics.slice(0, 3).map((t) => `<li>${esc(t.no)} ${esc(t.title)}${flag(outlineNote(t.id))}</li>`).join('')}
          ${ch.topics.length > 3 ? `<li class="more">… 还有 ${ch.topics.length - 3} 个考点</li>` : ''}
        </ol>
        <span class="cc-foot">${ch.topics.length} 个考点</span>
      </a>`).join('');

    main.innerHTML = `
      <div class="chapter-head">
        <div class="ch-kicker">NOTES · ${CHAPTERS.length} 章 ${totalTopics} 节</div>
        <h1>考点笔记</h1>
        <p>主线直接读，熟悉的补充内容可跳过。每章最后先独立做一道题，再对照真题。</p><p>知识顺序以课件为主。现有真题来自 2019–20 至 2022–23 学年，用来熟悉题型，未推断近三年考频。代码片段默认按 C++17 阅读。</p>${scopeLink}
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
    applyHighlight(main);
  }

  /* ---------------- 考点：单节 ---------------- */
  function renderTopic(topicId, notesOnly = false) {
    const found = findTopic(topicId);
    if (!found) { renderTopics(); return; }
    const { ch, t } = found;
    const pos = flatTopics.findIndex((x) => x.t.id === topicId);
    const prev = flatTopics[pos - 1];
    const next = flatTopics[pos + 1];
    const related = EXAMPLES.filter(e => exampleTopics(e).includes(topicId));
    const f = { chapter: ch.id, section: topicId };
    const primary = bank.items.filter(q => bank.match(q, f));

    main.innerHTML = `
      ${crumb([
        { label: '考点笔记', href: '#topics' },
        { label: `第 ${ch.no} 章 ${ch.title}`, href: `#c-${ch.id}` },
        { label: t.no }
      ])}
      <article class="topic topic-solo" id="t-${t.id}">
        <div class="topic-head">
          <span class="topic-no">${esc(t.no)}</span>
          <h1>${esc(t.title)}</h1>
          <div class="topics-tags">${(t.tags || []).filter(x => !x.startsWith('必考')).map((x) => `<span class="tag">${esc(x)}</span>`).join('')}</div>
        </div>
        <div class="topic-body">${topicScope(t.id)}${notesOnly ? `<a class="read-more" href="#t-${t.id}">← 回看引导例题</a>` : lesson(t, true)}
          ${t.html}
          <h4>练这一节</h4>
          <div class="lesson-links">${drillLink(f, '逐题练习')}
            <a href="${esc(bankAddress(ch.id, f))}">查看本节 ${primary.length} 道题 →</a></div>
          <details><summary>相关题目（含跨节考点）</summary><ul>${related.map(e =>
            `<li><a href="#e-${e.id}">${bank.levels[e.level]} · ${esc(e.no)} · ${esc(e.title)}${questionFlag(e.id)}</a></li>`).join('')}</ul></details>
        </div>
      </article>
      ${pager(
        prev ? { href: `#t-${prev.t.id}`, label: `${prev.t.no} ${prev.t.title}` } : null,
        next ? { href: `#t-${next.t.id}`, label: `${next.t.no} ${next.t.title}` } : null
      )}
      <p class="back-chapter"><a href="#c-${ch.id}">← 返回第 ${esc(ch.no)} 章目录</a></p>`;
    applyHighlight(main);
    markChapter(ch.id);
    markTopic(t.id);
  }

  function renderPractice() {
    main.innerHTML = `
      <div class="chapter-head">
        <h1>编程训练</h1>
        <p>每组先手推一段程序，再补全或改错，最后为新的要求独立写代码。做完一步打开对应解析，再开始下一步。</p>
      </div>
      <div class="chapter-board">${PRACTICE.map((e) => `
        <a class="chapter-card" href="#e-${e.id}">
          <h3>${esc(e.title)}${questionFlag(e.id)}</h3>
          <p>${esc(e.summary)}</p>
        </a>`).join('')}</div>`;
  }

  /* ---------------- 例题：总览 ---------------- */
  const levelTip = '基础题认语法和单条语句，典型题追踪几步状态变化，提高题综合多处调用、对象生存期或完整编写。难度由本站按解题过程评定。';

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
        ${ch ? `<select aria-label="考点小节" data-bank="section"><option value="">全部小节</option>${options(Object.fromEntries(ch.topics.map(t => [t.id, t.no + ' ' + t.title + topicSuffix(t.id)])), 'section')}</select>` : ''}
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
        <p>${bankSummary()}。可搜「第7章第2题」「真44」「模拟16」。</p>
        <div class="lesson-links"><a href="#examples?origin=mock">只看模拟题</a><a href="#practice">按组练编程</a>${scopeLink}</div>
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
        <p>按主考点筛选，每道题只计一次。题卡下方可回看关联知识点。</p>${scopeLink}
      </div>
      ${html}
      ${list.map(q => exampleCard(q.example)).join('')}
      <div class="pager">
        ${prev ? `<a class="pg prev" href="${esc(bankAddress(prev.id, across))}"><span>上一章</span><b>${esc(prev.title)}</b></a>` : '<span></span>'}
        ${next ? `<a class="pg next" href="${esc(bankAddress(next.id, across))}"><span>下一章</span><b>${esc(next.title)}</b></a>` : '<span></span>'}
      </div>`;
    markChapter(ch.id);
    applyHighlight(main);
  }

  function exampleCard(e) {
    const q = bank.byId.get(e.id);
    const src = [bank.origins[e.origin], bookLabel(e), e.source].filter(Boolean).join(' · ');
    return `<article class="example" id="e-${esc(e.id)}">
      <div class="example-head">
        <span class="grade" data-level="${e.level}">${bank.levels[e.level]}</span>
        <span class="ex-no">${esc(e.no)}</span><h3>${esc(e.title)}</h3>
      </div>
      <div class="ex-source">${esc(src)} · ${QUIZ_LABEL[q.kind]} ${questionFlag(e.id)}
        ${special.has(e.id) ? `<a href="#scope">${esc(special.get(e.id).deep)} · 教材第 ${special.get(e.id).page} 页</a>` : ''}</div>
      <div class="example-body">
        <div class="example-q">${e.question}</div>
        <details><summary>展开答案与解析</summary>
          <div class="answer">${scopeNote(scope.questions[e.id])}${e.answer}${e.explain ? `<div class="ex-why">${e.explain}</div>` : ''}</div>
        </details>
        ${e.trace ? `<a class="trace-link" href="#trace-${e.trace}">回看原场景</a>` : traceLinks(e)}
        ${reviewLinks(exampleTopics(e))}
      </div>
    </article>`;
  }

  const QUIZ_LABEL = { mcq: '选择题', tf: '判断题', fill: '填空题', self: '解答自核' };
  const QUIZ_KEY = 'cpp-review-quiz-history-v1';
  const quizPool = () => bank.items;

  function randInt(n) {
    const c = window.crypto;
    if (c && c.getRandomValues && n > 0) {
      const buf = new Uint32Array(1);
      const span = Math.floor(4294967296 / n) * n;
      let x = 0;
      do { c.getRandomValues(buf); x = buf[0]; } while (x >= span);
      return x % n;
    }
    return Math.floor(Math.random() * n);
  }

  function shuffled(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = randInt(i + 1);
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  const practice = createPractice({
    key: 'cpp-review-wrong-v1', chapters: CHAPTERS, kinds: QUIZ_LABEL, shuffle: shuffled, bank, topicSuffix
  });

  function startDeepQuiz() {
    const items = scope.deep.map(m => bank.byId.get(m.id)).sort((a, b) => a.level - b.level);
    startQuiz(items, true);
  }

  function startQuiz(retry, deep = false) {
    const items = Array.isArray(retry) ? retry : practice.draw(quizPool());
    if (!items.length) { state.quiz = null; renderQuizHome(); return; }
    state.quiz = {
      items, deep,
      idx: 0,
      marks: items.map(() => null),
      startedAt: Date.now(),
      finishedAt: 0
    };
    renderQuiz();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // 保留数字小数点、数组下标、比较符和标识符大小写，只放宽排版空白和末尾分号。
  function normText(value) {
    return String(value).normalize('NFKC').trim().replace(/[;。]$/, '').trim()
      .replace(/\s+/g, ' ').replace(/\s*([()[\]{}:=<>&*+|,\-])\s*/g, '$1');
  }

  function judgeQuiz(q, value) {
    if (q.kind === 'self') return value === true;
    if (q.kind === 'fill') {
      const given = normText(value);
      return !!given && [q.answer, ...q.accept].some(ans => normText(ans) === given);
    }
    if (q.kind === 'tf') return value === q.answer;
    return Number(value) === q.answer;
  }

  function loadHistory() {
    try {
      const arr = JSON.parse(localStorage.getItem(QUIZ_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (err) { return []; }
  }

  function pushHistory(rec) {
    const list = loadHistory();
    list.unshift(rec);
    try { localStorage.setItem(QUIZ_KEY, JSON.stringify(list.slice(0, 40))); } catch (err) {}
  }

  function fmtSpan(ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    const m = Math.floor(s / 60);
    return m ? `${m} 分 ${String(s % 60).padStart(2, '0')} 秒` : `${s} 秒`;
  }

  function fmtClock(ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function fmtDate(ts) {
    const d = new Date(ts);
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function renderQuiz() {
    if (!state.quiz) return renderQuizHome();
    if (state.quiz.finishedAt) return renderQuizResult();
    return renderQuizQuestion();
  }

  /* ---- 起始页 ---- */
  function renderQuizHome() {
    const pool = quizPool();
    const selfCount = pool.filter(q => q.kind === 'self').length;
    const hist = loadHistory();
    const rounds = hist.length;

    const rows = hist.slice(0, 10).map((h, i) => {
      const rate = Math.round((h.score / h.total) * 100);
      const tone = rate >= 85 ? 'ok' : rate >= 60 ? 'mid' : 'low';
      return `<li class="hist-row">
        <span class="hr-no">第 ${rounds - i} 轮${h.reviewed ? ` · 自核 ${h.reviewed}` : ''}</span>
        <span class="hr-score">${h.score}<i>/${h.total}</i></span>
        <span class="hr-bar"><i class="tone-${tone}" style="width:${rate}%"></i></span>
        <span class="hr-rate">${rate}%</span>
        <span class="hr-time">${fmtSpan(h.ms)}</span>
        <span class="hr-at">${fmtDate(h.at)}</span>
      </li>`;
    }).join('');

    main.innerHTML = `
      <section class="chapter-head quiz-intro">
        <div class="ch-kicker">QUIZ · ${pool.length} 道可练</div>
        <h1>随堂测验</h1>
        <p>选择章节，再选知识点。混合难度从简单题开始，想专练新题可选「原创模拟」。标注不考的题仍参与抽题。</p>${scopeLink}
      </section>
      <div id="practice-controls"><button class="btn-start" type="button" id="quiz-start">开始练习</button></div>
      <p class="quiz-rules">选择、判断和填空自动判分（${pool.length-selfCount} 道）。解答题（${selfCount} 道）先独立完成，再对照步骤自核。</p>
      <div class="section-head">
        <h2>历史成绩</h2>
        <span class="section-note">本机保存，最多留 40 轮</span>
      </div>
      ${rounds
        ? `<ol class="hist">${rows}</ol>
           <p class="hist-foot"><button class="btn-mini ghost" type="button" id="quiz-clear">清空历史记录</button></p>`
        : '<p class="quiz-empty">还没有测过。点上面的「开始练习」，第一轮成绩会出现在这里。</p>'}
    `;
    practice.mount(pool);
  }

  /* ---- 答题页 ---- */
  function renderQuizQuestion() {
    const s = state.quiz;
    const q = s.items[s.idx];
    const m = s.marks[s.idx];
    const total = s.items.length;
    const right = s.marks.filter((x) => x && x.ok).length;
    const done = m ? s.idx + 1 : s.idx;
    const pct = Math.round((done / total) * 100);

    let inputs = '';
    if (q.kind === 'self') {
      inputs = m ? '' : `<div class="self-prompt"><p>先写下输出、思路或代码，完成后再核对。</p>
        <button class="btn-mini" id="q-reveal" type="button">查看答案与步骤</button></div>`;
    } else if (q.kind === 'mcq') {
      inputs = `<div class="opts">${q.options.map((op, k) => `
        <button class="opt" type="button" data-qpick="${k}">
          <span class="opt-key">${'ABCD'[k]}</span>
          <span class="opt-body">${op}</span>
        </button>`).join('')}</div>`;
    } else if (q.kind === 'tf') {
      inputs = `<div class="opts opts-tf">
        <button class="opt" type="button" data-qpick="1"><span class="opt-key">√</span><span class="opt-body">正确</span></button>
        <button class="opt" type="button" data-qpick="0"><span class="opt-key">×</span><span class="opt-body">错误</span></button>
      </div>`;
    } else {
      inputs = `<div class="fill-row">
        <input id="q-fill" class="fill-input" type="text" autocomplete="off" spellcheck="false" aria-label="你的答案" placeholder="把要填的内容写在这里，回车提交">
        <button class="btn-mini" type="button" id="q-submit">提交</button>
      </div>`;
    }

    main.innerHTML = `
      <div class="quiz-top">
        <div class="qt-bar"><i id="q-bar" style="width:${pct}%"></i></div>
        <div class="qt-meta">
          <span class="qt-step">第 <b>${s.idx + 1}</b> / ${total} 题</span>
          <span class="qt-right" id="q-right">通过 ${right}</span>
          <span class="qt-timer" id="q-timer">${fmtClock(Date.now() - s.startedAt)}</span>
          <button class="quiz-quit" type="button" id="q-quit">退出</button>
        </div>
      </div>

      <article class="q-card q-live" data-question="${q.id}">
        <div class="q-tags">
          <span class="grade" data-level="${q.level}">${bank.levels[q.level]}</span>
          <span class="q-type">${QUIZ_LABEL[q.kind]}</span>
          <span class="q-src">${esc(q.source)}</span>${questionFlag(q.id)}
        </div>
        <div class="q-body">${q.html}</div>
        ${inputs}
        <div class="q-explain" id="q-explain" hidden></div>
        <div class="q-foot">
          <span class="q-hint">${q.kind === 'self' ? '对照关键步骤自行判断' : q.kind === 'mcq' ? '点选项即判分，也可按 1–4 作答' : q.kind === 'tf' ? '按 1 判对、2 判错' : '回车提交，注意大小写和运算符'}</span>
          <button class="btn-next" type="button" id="q-next" disabled>${m ? (s.idx + 1 >= total ? '看成绩' : '下一题') : '先答题'}</button>
        </div>
      </article>`;

    applyHighlight(main);
    if (m) {
      paintQuizAnswer();
    } else if (q.kind === 'fill') {
      const inp = document.getElementById('q-fill');
      if (inp) setTimeout(() => inp.focus(), 40);
    }
  }

  function explainHtml(q, m) {
    if (q.kind === 'self') {
      const note = m ? (m.ok ? '自核 · 独立做对' : '自核 · 需要订正') : '参考答案';
      return `<div class="self-answer"><b>${note}</b>${q.answer}
        ${q.explain ? `<div class="ex-why">${q.explain}</div>` : ''}</div>`;
    }
    const parts = [];
    if (q.kind === 'fill') parts.push(`<b>${m.ok ? '答对了。' : '参考答案：' + esc(q.answer)}</b>`);
    else if (q.kind === 'tf') parts.push(`<b>${m.ok ? '答对了。' : '答案：' + (q.answer ? '正确' : '错误')}</b>`);
    else {
      const key = 'ABCD'[q.answer];
      const txt = q.options && q.options[q.answer] ? clip(plain(q.options[q.answer]), 56) : '';
      parts.push(`<b>${m.ok ? '答对了。' : '答案：' + key + '。' + (txt ? ' ' + esc(txt) : '')}</b>`);
    }
    if (q.explain) parts.push(`<span class="q-why"><b class="q-why-tag">解析</b>${q.explain}</span>`);
    if (!m.ok && q.kind === 'fill' && !m.manual) {
      parts.push('<button class="btn-mini ghost" type="button" id="q-override">我答的也算对</button>');
    }
    return parts.join('');
  }

  function paintQuizAnswer() {
    const s = state.quiz;
    const q = s.items[s.idx];
    const m = s.marks[s.idx];
    if (!m) return;

    if (q.kind === 'fill') {
      const inp = document.getElementById('q-fill');
      if (inp) { inp.value = m.value; inp.disabled = true; }
      const sub = document.getElementById('q-submit');
      if (sub) sub.disabled = true;
    } else {
      main.querySelectorAll('[data-qpick]').forEach((btn) => {
        const k = Number(btn.dataset.qpick);
        const val = q.kind === 'tf' ? k === 1 : k;
        btn.disabled = true;
        if (val === q.answer) btn.classList.add('is-correct');
        else if (val === m.value) btn.classList.add('is-wrong');
      });
    }

    const box = document.getElementById('q-explain');
    if (box) {
      box.hidden = false;
      box.innerHTML = explainHtml(q, m) + scopeNote(scope.questions[q.id]) + reviewLinks(q.topics);
      applyHighlight(box);
      main.querySelector('.self-prompt')?.remove();
    }
    const next = document.getElementById('q-next');
    if (next) {
      next.disabled = false;
      next.textContent = s.idx + 1 >= s.items.length ? '看成绩' : '下一题';
    }
    const right = s.marks.filter((x) => x && x.ok).length;
    const meta = document.getElementById('q-right');
    if (meta) meta.textContent = `通过 ${right}`;
    const bar = document.getElementById('q-bar');
    if (bar) bar.style.width = `${Math.round(((s.idx + 1) / s.items.length) * 100)}%`;
    const hint = main.querySelector('.q-hint');
    if (hint) hint.textContent = q.kind === 'fill' ? '判错了？答案框里有「我答的也算对」' : '回车或点右下角进入下一题';
  }

  function answerQuiz(value) {
    const s = state.quiz;
    if (!s || s.marks[s.idx]) return;
    const q = s.items[s.idx];
    s.marks[s.idx] = { value, ok: judgeQuiz(q, value) };
    practice.mark(q, s.marks[s.idx].ok);
    paintQuizAnswer();
  }

  function nextQuiz() {
    const s = state.quiz;
    if (!s || !s.marks[s.idx]) return;
    if (s.idx + 1 >= s.items.length) return finishQuiz();
    s.idx += 1;
    renderQuiz();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function finishQuiz() {
    const s = state.quiz;
    if (!s || s.finishedAt) return;
    s.finishedAt = Date.now();
    const right = s.marks.filter((m) => m && m.ok).length;
    pushHistory({
      at: s.finishedAt,
      ms: s.finishedAt - s.startedAt,
      score: right,
      total: s.items.length,
      reviewed: s.items.filter(q => q.kind === 'self').length,
      ids: s.items.map((q) => q.id)
    });
    renderQuiz();
  }

  /* ---- 成绩页 ---- */
  function answerText(q, value) {
    if (q.kind === 'tf') return value === true ? '正确' : value === false ? '错误' : '未答';
    if (q.kind === 'fill') return value == null ? '未答' : String(value);
    return value == null ? '未答' : 'ABCD'[Number(value)];
  }

  function renderQuizResult() {
    const s = state.quiz;
    const total = s.items.length;
    const right = s.marks.filter((m) => m && m.ok).length;
    const rate = Math.round((right / total) * 100);
    const self = s.items.filter(q => q.kind === 'self').length;
    const independent = s.items.filter((q,i) => q.kind === 'self' && s.marks[i].ok).length;
    const verdict = [total > self ? `客观题通过 ${right - independent}/${total - self}` : '',
      self ? `自核独立做对 ${independent}/${self}` : '', `待订正 ${total-right} 道`].filter(Boolean).join(' · ');

    const rows = s.items.map((q, i) => {
      const m = s.marks[i] || { value: null, ok: false };
      const correct = q.kind === 'self' ? '' : q.kind === 'fill' ? q.answer
        : q.kind === 'tf' ? (q.answer ? '正确' : '错误')
        : `${'ABCD'[q.answer]}${q.options ? '. ' + plain(q.options[q.answer]) : ''}`;
      return `<li class="rv ${m.ok ? 'is-ok' : 'is-no'}">
        <span class="rv-mark" aria-hidden="true">${m.ok ? '✓' : '✗'}</span>
        <div class="rv-body">
          <p class="rv-q">${esc(clip(plain(q.html), 76))}</p>
          ${q.kind === 'self' ? `<p class="rv-a">自核 · ${m.ok ? '独立做对' : '需要订正'}</p>` : `<p class="rv-a">
            <span class="rv-mine">你：${esc(clip(answerText(q, m.value), 40))}</span>
            <span class="rv-key">对：${esc(clip(correct, 60))}</span>
          </p>`}
          <p class="rv-tags">
            <span>${QUIZ_LABEL[q.kind]}</span>
            <span>${esc(q.source)}</span>${questionFlag(q.id)}
            <a href="#e-${q.id}">看原题</a>
          </p>
          <details><summary>完整题目与解析</summary>${q.html}${explainHtml(q, { ...m, manual: true })}</details>
          ${reviewLinks(q.topics || [])}
        </div>
      </li>`;
    }).join('');

    main.innerHTML = `
      <section class="result">
        <div class="res-score"><b>${right}</b><span>/${total}</span></div>
        <div class="res-bar"><i style="width:${rate}%"></i></div>
        <p class="res-meta">通过率 ${rate}% · 用时 ${fmtSpan(s.finishedAt - s.startedAt)} · ${fmtDate(s.finishedAt)}</p>
        <p class="res-word">${verdict}</p>
        <div class="res-acts">
          <button class="btn-start sm" type="button" id="quiz-again">再来一轮</button>
          <button class="btn-mini ghost" type="button" id="quiz-home">回到测验首页</button>
        </div>
      </section>

      <div class="section-head">
        <h2>逐题回顾</h2>
        <span class="section-note">标「看原文」的可以跳到例题库对应位置</span>
      </div>
      <ol class="review">${rows}</ol>
      <p class="res-again"><button class="btn-start sm" type="button" id="quiz-again-2">按原条件再练</button></p>`;
    applyHighlight(main);
    practice.review(s.items.filter((q, i) => !s.marks[i].ok), items => startQuiz(items, s.deep));
  }

  /* ---------------- 拓展：洛谷算法 / STL / 关键字 ---------------- */
  const ALGO_GROUPS = [];
  ALGO.forEach((a) => {
    let g = ALGO_GROUPS.find((x) => x.name === a.group);
    if (!g) { g = { name: a.group, items: [] }; ALGO_GROUPS.push(g); }
    g.items.push(a);
  });
  const STL_GROUPS = [];
  STL.forEach((s) => {
    let g = STL_GROUPS.find((x) => x.name === s.group);
    if (!g) { g = { name: s.group, items: [] }; STL_GROUPS.push(g); }
    g.items.push(s);
  });

  const levelClass = (lv) => (lv === '入门' ? 'lv-a' : lv === '普及' ? 'lv-b' : lv === '普及+' ? 'lv-c' : 'lv-d');
  const luogu = (id) => `https://www.luogu.com.cn/problem/${encodeURIComponent(id)}`;

  function problemCard(p) {
    return `<a class="prob" href="${luogu(p.id)}" target="_blank" rel="noopener">
      <span class="prob-id">${esc(p.id)}</span>
      <b>${esc(p.name)}</b>
      <em>${esc(p.idea)}</em>
      <span class="prob-go" aria-hidden="true">洛谷 ↗</span>
    </a>`;
  }

  function renderExtend() {
    main.innerHTML = `
      <div class="chapter-head">
        <div class="ch-kicker">EXTEND · ${ALGO.length} 讲算法 · ${STL.length} 条 STL · ${GLOSSARY.length} 个关键字</div>
        <h1>拓展</h1>
        <p>考试之外、但写题一定会用到的东西：洛谷上从入门到提高的算法套路，STL 的常用写法与坑，以及全站每个关键字的用法速查。三块可以单独看，也可以按刷题路线顺着走。</p>
      </div>

      <div class="ext-grid">
        <a class="ext-card" href="#algo">
          <span class="ec-kicker">01 / LUOGU</span>
          <b>洛谷算法手册</b>
          <p>${ALGO.length} 讲：从看数据范围、二分、背包，到最短路、线段树、KMP。每讲配可直接编译的模板和洛谷原题。</p>
          <span class="ec-foot">${ALGO_GROUPS.length} 个模块 · ${ALGO.reduce((n, a) => n + a.problems.length, 0)} 道例题</span>
        </a>
        <a class="ext-card" href="#stl">
          <span class="ec-kicker">02 / STL</span>
          <b>STL 速查</b>
          <p>${STL.length} 条：容器怎么选、算法怎么调、迭代器与比较器怎么写，每条都给语法表和能跑的示例。</p>
          <span class="ec-foot">${STL_GROUPS.length} 个分类 · 每个示例都编译过</span>
        </a>
        <a class="ext-card" href="#glossary">
          <span class="ec-kicker">03 / KEYWORDS</span>
          <b>关键字表</b>
          <p>${GLOSSARY.length} 个 C++ 关键字与符号：一句话说明、语法、可运行示例、常见坑。全站代码里的关键字点一下就能看。</p>
          <span class="ec-foot">正文首现自动标注 · 可搜索</span>
        </a>
      </div>

      <div class="section-head">
        <h2>洛谷刷题路线</h2>
        <span class="section-note">五个阶段，每阶段都能在本站的算法页里找到对应模板</span>
      </div>
      <ol class="roadmap">
        ${[
          {
            t: '阶段一 · 把工具用顺', d: '会排序、会二分、会贪心，能独立写出 30 行以内的程序',
            ps: [['P1177', '快速排序'], ['P2249', '查找'], ['P1090', '合并果子'], ['P1223', '排队接水']]
          },
          {
            t: '阶段二 · 会处理区间', d: '前缀和、差分、滑动窗口，看到“区间查询/区间修改”不再慌',
            ps: [['P1115', '最大子段和'], ['P2367', '语文成绩'], ['P1886', '滑动窗口'], ['P1216', '数字三角形']]
          },
          {
            t: '阶段三 · 会做决策', d: '贪心与背包：能想清楚“选或不选”的转移',
            ps: [['P1048', '采药'], ['P1616', '疯狂的采药'], ['P1803', '线段覆盖'], ['P1873', '砍树']]
          },
          {
            t: '阶段四 · 会建图建模', d: '把题目抽象成点和边，跑 BFS / 最短路 / 最小生成树',
            ps: [['P5318', '图的遍历'], ['P3366', '最小生成树'], ['P4779', '单源最短路'], ['P1113', '杂务']]
          },
          {
            t: '阶段五 · 会写数据结构', d: '树状数组、线段树、KMP、哈希，进入普及+/提高',
            ps: [['P3374', '树状数组 1'], ['P3372', '线段树 1'], ['P3375', 'KMP'], ['P3370', '字符串哈希']]
          }
        ].map((s, i) => `
          <li class="rm-item">
            <span class="rm-no">${String(i + 1).padStart(2, '0')}</span>
            <div class="rm-main">
              <b>${esc(s.t)}</b>
              <p>${esc(s.d)}</p>
              <div class="rm-probs">${s.ps.map(([id, name]) => `<a href="${luogu(id)}" target="_blank" rel="noopener">${esc(id)} ${esc(name)}</a>`).join('')}</div>
            </div>
          </li>`).join('')}
      </ol>

      <div class="ext-tip">
        <b>怎么用这三块</b>
        <p>先按“考点笔记”过一遍课件内容，考试够用；想继续刷题就按上面的路线走，遇到不会的模板回“洛谷算法手册”查；写代码时忘了某个容器怎么初始化，直接按 <kbd>/</kbd> 搜，或者点代码里带下划线的关键字。</p>
      </div>`;
  }

  function renderAlgoIndex() {
    const sections = ALGO_GROUPS.map((g) => `
      <section class="algo-group">
        <h2 class="ag-title">${esc(g.name)}<span>${g.items.length} 讲</span></h2>
        <div class="algo-grid">
          ${g.items.map((a) => `
            <a class="algo-card" href="#${a.id}">
              <div class="ac-top">
                <span class="lvl ${levelClass(a.level)}">${esc(a.level)}</span>
                <b>${esc(a.title)}</b>
              </div>
              <p>${esc(clip(a.summary, 64))}</p>
              <span class="ac-foot">${a.problems.length} 道例题 · ${esc(a.complexity)}</span>
            </a>`).join('')}
        </div>
      </section>`).join('');

    main.innerHTML = `
      ${crumb([{ label: '拓展', href: '#extend' }, { label: '洛谷算法' }])}
      <div class="chapter-head">
        <div class="ch-kicker">LUOGU · ${ALGO.length} 讲 · ${ALGO_GROUPS.length} 个模块</div>
        <h1>洛谷算法手册</h1>
        <p>每一讲都按“什么时候用 → 怎么想 → 模板代码 → 洛谷原题 → 易错点”组织。代码全部是完整程序，复制到本地就能编译运行。</p>
      </div>
      ${sections}
      <p class="back-chapter"><a href="#extend">← 返回拓展</a></p>`;
    applyHighlight(main);
  }

  function renderAlgo(id) {
    const idx = ALGO.findIndex((a) => a.id === id);
    const a = ALGO[idx];
    if (!a) { renderAlgoIndex(); return; }
    const prev = ALGO[idx - 1];
    const next = ALGO[idx + 1];

    const tableHtml = a.table ? `
      <div class="ap-sec">
        <h2>对照表</h2>
        <table class="tbl">
          <thead><tr>${a.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${a.table.rows.map((r) => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="td-key"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>` : '';

    main.innerHTML = `
      ${crumb([{ label: '拓展', href: '#extend' }, { label: '洛谷算法', href: '#algo' }, { label: a.title }])}
      <article class="algo-page" id="${a.id}">
        <div class="ap-head">
          <div class="ap-meta">
            <span class="lvl ${levelClass(a.level)}">${esc(a.level)}</span>
            <span class="ap-group">${esc(a.group)}</span>
          </div>
          <h1>${esc(a.title)}</h1>
          <p class="ap-sum">${esc(a.summary)}</p>
        </div>

        <div class="ap-sec">
          <h2>什么时候用、怎么想</h2>
          <ul class="ap-list">${(a.points || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
        ${tableHtml}

        <div class="ap-sec">
          <h2>模板代码</h2>
          <pre class="code" data-lang="cpp"><code>${esc(a.code)}</code></pre>
          <p class="ap-cx">复杂度：<b>${esc(a.complexity)}</b></p>
        </div>

        <div class="ap-sec">
          <h2>洛谷例题</h2>
          <div class="prob-list">${(a.problems || []).map(problemCard).join('')}</div>
        </div>

        ${(a.traps || []).length ? `
        <div class="ap-sec">
          <h2>易错点</h2>
          <ul class="trap-list">${a.traps.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>` : ''}
      </article>
      ${pager(
        prev ? { href: `#${prev.id}`, label: prev.title } : null,
        next ? { href: `#${next.id}`, label: next.title } : null
      )}
      <p class="back-chapter"><a href="#algo">← 返回算法目录</a> · <a href="#extend">拓展首页</a></p>`;
    applyHighlight(main);
  }

  function renderStlIndex() {
    const sections = STL_GROUPS.map((g) => `
      <section class="algo-group">
        <h2 class="ag-title">${esc(g.name)}<span>${g.items.length} 条</span></h2>
        <div class="algo-grid">
          ${g.items.map((s) => `
            <a class="algo-card" href="#${s.id}">
              <div class="ac-top">
                <span class="lvl ${levelClass(s.level === '必会' ? '普及' : s.level === '常用' ? '普及+' : '提高')}">${esc(s.level)}</span>
                <b>${esc(s.title)}</b>
              </div>
              <p>${esc(clip(s.summary, 64))}</p>
              <span class="ac-foot">${s.syntax.length} 种写法 · ${esc(s.complexity)}</span>
            </a>`).join('')}
        </div>
      </section>`).join('');

    main.innerHTML = `
      ${crumb([{ label: '拓展', href: '#extend' }, { label: 'STL' }])}
      <div class="chapter-head">
        <div class="ch-kicker">STL · ${STL.length} 条 · ${STL_GROUPS.length} 个分类</div>
        <h1>STL 速查</h1>
        <p>标准模板库是 C++ 最划算的部分：容器替你管内存，算法替你写循环。每条都给了语法表、完整示例和容易踩的坑。</p>
      </div>
      ${sections}
      <p class="back-chapter"><a href="#extend">← 返回拓展</a></p>`;
    applyHighlight(main);
  }

  function renderStl(id) {
    const idx = STL.findIndex((s) => s.id === id);
    const s = STL[idx];
    if (!s) { renderStlIndex(); return; }
    const prev = STL[idx - 1];
    const next = STL[idx + 1];

    main.innerHTML = `
      ${crumb([{ label: '拓展', href: '#extend' }, { label: 'STL', href: '#stl' }, { label: s.title }])}
      <article class="algo-page" id="${s.id}">
        <div class="ap-head">
          <div class="ap-meta">
            <span class="lvl ${levelClass(s.level === '必会' ? '普及' : s.level === '常用' ? '普及+' : '提高')}">${esc(s.level)}</span>
            <span class="ap-group">${esc(s.group)}</span>
          </div>
          <h1>${esc(s.title)}</h1>
          <p class="ap-sum">${esc(s.summary)}</p>
        </div>

        <div class="ap-sec">
          <h2>常用写法</h2>
          <table class="tbl">
            <thead><tr><th>写法</th><th>说明</th></tr></thead>
            <tbody>${s.syntax.map((x) => `<tr><td class="td-code"><code>${esc(x.sig)}</code></td><td>${esc(x.note)}</td></tr>`).join('')}</tbody>
          </table>
        </div>

        <div class="ap-sec">
          <h2>完整示例</h2>
          <pre class="code" data-lang="cpp"><code>${esc(s.code)}</code></pre>
          <p class="ap-cx">复杂度：<b>${esc(s.complexity)}</b></p>
        </div>

        <div class="ap-sec">
          <h2>常见坑</h2>
          <ul class="trap-list">${s.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
      </article>
      ${pager(
        prev ? { href: `#${prev.id}`, label: prev.title } : null,
        next ? { href: `#${next.id}`, label: next.title } : null
      )}
      <p class="back-chapter"><a href="#stl">← 返回 STL 目录</a> · <a href="#extend">拓展首页</a></p>`;
    applyHighlight(main);
  }

  function renderGlossary() {
    const kinds = [];
    GLOSSARY.forEach((g) => {
      let k = kinds.find((x) => x.name === g.kind);
      if (!k) { k = { name: g.kind, items: [] }; kinds.push(k); }
      k.items.push(g);
    });

    main.innerHTML = `
      ${crumb([{ label: '拓展', href: '#extend' }, { label: '关键字表' }])}
      <div class="chapter-head">
        <div class="ch-kicker">KEYWORDS · ${GLOSSARY.length} 个</div>
        <h1>关键字表</h1>
        <p>C++ 关键字、常用运算符和标准库名字。正文里每个关键字只在第一次出现时标一次，标出来长这样：<button class="kw" type="button" data-kw="const">const</button>，点一下就能看用法与示例。</p>
      </div>
      <div class="gl-bar">
        <input id="gl-filter" type="search" placeholder="筛选关键字，比如 const、new、return" autocomplete="off" aria-label="筛选关键字">
        <span class="gl-count" id="gl-count">${GLOSSARY.length} 个</span>
      </div>
      <div id="gl-list">
        ${kinds.map((k) => `
          <section class="gl-group" data-kind="${esc(k.name)}">
            <h2 class="ag-title">${esc(k.name)}<span>${k.items.length} 个</span></h2>
            <div class="gl-grid">
              ${k.items.map((g) => `
                <button class="gl-item" type="button" data-kw="${esc(g.key)}" data-search="${esc((g.key + ' ' + g.brief).toLowerCase())}">
                  <code class="gl-key">${esc(g.key)}</code>
                  <span class="gl-brief">${esc(g.brief)}</span>
                </button>`).join('')}
            </div>
          </section>`).join('')}
      </div>
      <p class="back-chapter"><a href="#extend">← 返回拓展</a></p>`;
  }

  function openKeyword(key) {
    const g = KW_MAP.get(key);
    const dlg = document.getElementById('kw-dialog');
    const body = document.getElementById('kw-body');
    const title = document.getElementById('kw-title');
    if (!g || !dlg || !body) return false;
    title.textContent = g.key;
    body.innerHTML = `
      <div class="kw-meta">
        <span class="kw-kind">${esc(g.kind)}</span>
        ${g.link ? `<a class="kw-more" href="${g.link}">看相关 STL 页 →</a>` : ''}
      </div>
      <p class="kw-brief">${esc(g.brief)}</p>
      <h4 class="kw-h">语法</h4>
      <pre class="code" data-lang="cpp"><code>${esc(g.syntax)}</code></pre>
      <h4 class="kw-h">示例</h4>
      <pre class="code" data-lang="cpp"><code>${esc(g.example)}</code></pre>
      ${g.note ? `<div class="kw-note"><b>注意</b>${esc(g.note)}</div>` : ''}
      <p class="kw-foot"><a href="#glossary" data-kw-close>在关键字表里看全部 →</a></p>`;
    applyHighlight(body);
    if (!dlg.open) dlg.showModal();
    body.scrollTop = 0;
    return true;
  }

  /* ---------------- 搜索 ---------------- */
  let searchIndex = null;
  function buildIndex() {
    if (searchIndex) return searchIndex;
    const items = [{
      kind: '复习范围', title: '考试范围与刨根问底专项', href: '#scope', meta: '第 1–8 章',
      text: '本次不考 部分不考 ' + scope.deep.map(m => m.deep).join(' ')
    }];
    CHAPTERS.forEach((ch) => {
      items.push({
        kind: '章节', title: `第 ${ch.no} 章 ${ch.title}`, href: `#c-${ch.id}`,
        meta: `${ch.topics.length} 个考点`, text: ch.summary
      });
      ch.topics.forEach((t) => items.push({
        kind: '考点', title: `${t.no} ${t.title}`, href: `#t-${t.id}`,
        meta: `第 ${ch.no} 章${topicSuffix(t.id)}`, text: `${(t.tags || []).filter(x => !x.startsWith('必考')).join(' ')} ${plain(t.html) + ' ' + guide.lessons[t.id].title + ' ' + guide.lessons[t.id].steps.map(s => s.code || s).join(' ')}`
      }));
    });
    Object.entries(traces).forEach(([id, demo]) => items.push({
      kind: '推演', title: demo.title, href: '#trace-' + id,
      meta: `${id} · 场景推演${scope.questions['change-' + id] ? ' · ' + (id === '7-6' ? '变式不考' : scope.questions['change-' + id].label) : ''}`, text: [demo.context, demo.rule, demo.code, demo.task].join(' ')
    }));
    EXAMPLES.forEach((e) => items.push({
      kind: bank.origins[e.origin], title: `${e.no} ${e.title}`,
      href: `#e-${e.id}`,
      meta: [bookLabel(e), e.source, scope.questions[e.id]?.label, special.get(e.id)?.deep].filter(Boolean).join(' · ') || '例题库',
      no: e.no.replace(/\s+/g, ''), book: bookLabel(e), text: plain(e.question)
    }));
    ALGO.forEach((a) => items.push({
      kind: '算法', title: a.title, href: `#${a.id}`,
      meta: `洛谷 · ${a.group}`,
      text: `${a.summary} ${(a.points || []).join(' ')} ${(a.problems || []).map((p) => `${p.id} ${p.name} ${p.idea}`).join(' ')} ${(a.traps || []).join(' ')} ${a.code}`
    }));
    STL.forEach((s) => items.push({
      kind: 'STL', title: s.title, href: `#${s.id}`,
      meta: s.group,
      text: `${s.summary} ${s.syntax.map((x) => `${x.sig} ${x.note}`).join(' ')} ${s.tips.join(' ')}`
    }));
    GLOSSARY.forEach((g) => items.push({
      kind: '关键字', title: g.key, href: `#kw-${g.key}`,
      meta: g.kind, text: `${g.brief} ${g.note || ''} ${g.syntax} ${g.example}`
    }));
    searchIndex = items;
    return items;
  }

  function snippet(text, kw) {
    const i = text.toLowerCase().indexOf(kw.toLowerCase());
    if (i < 0) return esc(text.slice(0, 70)) + (text.length > 70 ? '…' : '');
    const start = Math.max(0, i - 26);
    const raw = (start > 0 ? '…' : '') + text.slice(start, start + 90) + (text.length > start + 90 ? '…' : '');
    return esc(raw);
  }

  function highlight(html, kw) {
    if (!kw) return html;
    const re = new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    return html.replace(re, (m) => `<mark>${m}</mark>`);
  }

  function runSearch(raw) {
    const kw = raw.trim();
    if (!kw) {
      searchResults.innerHTML = '<p class="search-empty">搜索考点、场景或题号，如「指针」「积分转账」「第7章第2题」「真44」。</p>';
      return;
    }
    const low = kw.toLowerCase();
    const compact = kw.replace(/\s+/g, '');
    const number = compact.match(/^第?([1-8])章第?(\d+)题?$/);
    const exact = number ? `第${number[1]}章第${Number(number[2])}题` : compact;
    const hits = buildIndex()
      .filter(it => number ? it.book === exact : !/^(真|例)\d+$/.test(exact) || it.no === exact)
      .map((it) => {
        let score = 0;
        if (it.no === exact || it.book === exact) score += 50;
        else if (it.title.toLowerCase() === low) score += 30;
        else if (it.title.toLowerCase().includes(low)) score += 14;
        if (it.meta.toLowerCase().includes(low)) score += 1;
        const body = it.text.toLowerCase();
        let idx = body.indexOf(low);
        let count = 0;
        while (idx >= 0 && count < 12) { count++; idx = body.indexOf(low, idx + low.length); }
        score += count;
        return { it, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 24);

    if (!hits.length) {
      searchResults.innerHTML = `<p class="search-empty">没有找到「${esc(kw)}」，换个说法试试，例如「引用」「继承方式」。</p>`;
      return;
    }
    searchResults.innerHTML = hits.map(({ it }) => `
      <a href="${it.href}" data-search-hit>
        <div class="sr-meta">${esc(it.kind)} · ${esc(it.meta)}</div>
        <div class="sr-title">${highlight(esc(it.title), kw)}</div>
        <div class="sr-snippet">${highlight(snippet(it.text, kw), kw)}</div>
      </a>`).join('');
  }

  function openSearch() {
    if (!searchDialog.open) searchDialog.showModal();
    searchInput.value = '';
    runSearch('');
    setTimeout(() => searchInput.focus(), 20);
  }

  /* ---------------- 路由 ---------------- */
  function setTab(name) {
    document.querySelectorAll('.tabs a').forEach((a) => {
      if (a.dataset.tab === name) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function route() {
    let hash = location.hash.slice(1);
    try { hash = decodeURIComponent(hash); } catch { hash = 'home'; }
    let scrollTarget = null;

    // 浏览器的前进/后退可能在弹窗还开着的时候换页，先把关键字弹窗收掉
    if (!/^kw-/.test(hash)) {
      const kd = document.getElementById('kw-dialog');
      if (kd && kd.open) kd.close();
    }

    if (/^kw-/.test(hash)) {
      if (!main.firstElementChild) { state.view = 'extend'; renderGlossary(); }
      openKeyword(hash.slice(3));
      setTab(state.view);
      return;
    }

    if (hash === 'scope') { state.view = 'topics'; renderScope(); }
    else if (hash === 'topics') { state.view = 'topics'; renderTopics(); }
    else if (/^c-(ch\d+)$/.test(hash)) { state.view = 'topics'; renderChapter(RegExp.$1); }
    else if (hash.startsWith('trace-') && Object.hasOwn(traces, hash.slice(6))) {
      const { ch } = findTopic(hash.slice(6));
      state.view = 'topics';
      if (!main.querySelector(`.reading #${hash}`)) renderChapter(ch.id);
      scrollTarget = hash;
    }
    else if (/^t-/.test(hash)) { state.view = 'topics'; renderTopic(hash.slice(2).split('/')[0], hash.endsWith('/notes')); }
    else if (hash === 'practice') { state.view = 'examples'; renderPractice(); }
    else if (hash.split('?')[0] === 'examples') { state.view = 'examples'; renderExamples(); }
    else if (/^x-(ch\d+)$/.test(hash.split('?')[0])) { state.view = 'examples'; renderChapterExamples(RegExp.$1); }
    else if (/^e-/.test(hash)) {
      state.view = 'examples';
      const ex = EXAMPLES.find((x) => x.id === hash.slice(2));
      renderChapterExamples(ex ? ex.chapter : CHAPTERS[0].id);
      scrollTarget = hash;
    }
    else if (hash === 'quiz' || /^q-/.test(hash)) { state.view = 'quiz'; renderQuiz(); }
    else if (hash === 'extend') { state.view = 'extend'; renderExtend(); }
    else if (hash === 'algo') { state.view = 'extend'; renderAlgoIndex(); }
    else if (/^algo-/.test(hash)) { state.view = 'extend'; renderAlgo(hash); }
    else if (hash === 'stl') { state.view = 'extend'; renderStlIndex(); }
    else if (/^stl-/.test(hash)) { state.view = 'extend'; renderStl(hash); }
    else if (hash === 'glossary') { state.view = 'extend'; renderGlossary(); }
    else { state.view = 'home'; renderHome(); }

    setTab(state.view);

    if (scrollTarget) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const el = document.getElementById(scrollTarget);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - document.querySelector('.topbar').offsetHeight - 12;
        window.scrollTo({ top, behavior: 'auto' });
        el.classList.add('is-flash');
        setTimeout(() => el.classList.remove('is-flash'), 1400);
      }));
    } else {
      // 浏览器自带的“滚动到锚点”发生在 hashchange 之后，用双 rAF 把它压回去
      requestAnimationFrame(() => requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }));
    }

    if (state.view === 'topics' && !/^(?:c|t|trace)-/.test(hash)) {
      // 总览页不高亮具体章
      chapterNav.querySelectorAll('[data-chapter-link]').forEach((a) => a.removeAttribute('aria-current'));
      markTopic(null);
    }
    if (state.view === 'examples' && !/^[xe]-/.test(hash)) {
      chapterNav.querySelectorAll('[data-chapter-link]').forEach((a) => a.removeAttribute('aria-current'));
      markTopic(null);
    }

    sidebar.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  /* ---------------- 事件 ---------------- */
  document.addEventListener('click', (e) => {
    const kwEl = e.target.closest('[data-kw]');
    if (kwEl) {
      e.preventDefault();
      openKeyword(kwEl.dataset.kw);
      return;
    }

    if (e.target.closest('#kw-close') || e.target.closest('[data-kw-close]')) {
      const dlg = document.getElementById('kw-dialog');
      if (dlg && dlg.open) dlg.close();
      return;
    }

    if (e.target.closest('[data-deep-start]')) {
      if (state.quiz && !state.quiz.finishedAt && !window.confirm('还有一轮未完成，退出并开始刨根问底专项？')) return;
      location.hash = 'quiz';
      startDeepQuiz();
      return;
    }
    if (e.target.closest('#quiz-start, #quiz-again, #quiz-again-2')) {
      if (state.quiz?.deep) startDeepQuiz();
      else startQuiz();
      return;
    }

    if (e.target.closest('#quiz-home')) {
      state.quiz = null;
      renderQuiz();
      return;
    }

    if (e.target.closest('#q-quit')) {
      if (window.confirm('退出这一轮？已经答过的题不会计分。')) {
        state.quiz = null;
        renderQuiz();
      }
      return;
    }

    if (e.target.closest('#q-next')) {
      nextQuiz();
      return;
    }

    if (e.target.closest('#q-reveal')) {
      const s = state.quiz;
      const q = s.items[s.idx];
      if (q.kind !== 'self' || s.marks[s.idx]) return;
      main.querySelector('.self-prompt').remove();
      const box = document.getElementById('q-explain');
      box.hidden = false;
      box.innerHTML = explainHtml(q) + `<p>检查结果与关键步骤。看了解析才会做，选「需要订正」。</p>
        <div class="self-buttons"><button class="btn-mini ghost" data-check="retry">需要订正</button>
        <button class="btn-mini" data-check="done">独立做对</button></div>`;
      applyHighlight(box);
      box.tabIndex = -1;
      box.focus({ preventScroll: true });
      box.scrollIntoView({ block: 'start' });
      return;
    }
    const check = e.target.closest('.self-buttons [data-check]');
    if (check) {
      answerQuiz(check.dataset.check === 'done');
      document.getElementById('q-next').focus();
      return;
    }
    const pick = e.target.closest('[data-qpick]');
    if (pick && !pick.disabled) {
      const s = state.quiz;
      if (!s || s.marks[s.idx]) return;
      const k = Number(pick.dataset.qpick);
      answerQuiz(s.items[s.idx].kind === 'tf' ? k === 1 : k);
      return;
    }

    if (e.target.closest('#q-submit')) {
      const inp = document.getElementById('q-fill');
      if (!inp) return;
      if (!inp.value.trim()) { inp.focus(); return; }
      answerQuiz(inp.value.trim());
      return;
    }

    if (e.target.closest('#q-override')) {
      const s = state.quiz;
      if (!s || !s.marks[s.idx] || s.marks[s.idx].ok) return;
      s.marks[s.idx].ok = true;
      s.marks[s.idx].manual = true;
      practice.mark(s.items[s.idx], true);
      paintQuizAnswer();
      return;
    }

    if (e.target.closest('#quiz-clear')) {
      if (window.confirm('清空本机的所有测验记录？')) {
        try { localStorage.removeItem(QUIZ_KEY); } catch (err) {}
        renderQuiz();
      }
      return;
    }

    const hit = e.target.closest('[data-search-hit]');
    if (hit) {
      searchDialog.close();
      setTimeout(() => {
        if (location.hash === hit.getAttribute('href')) route();
      }, 0);
      return;
    }

    const chLink = e.target.closest('[data-chapter-link]');
    if (chLink) openGroup(chLink.dataset.chapterLink);

    const topicLink = e.target.closest('[data-topic-link]');
    if (topicLink) {
      const grp = topicLink.closest('.nav-group');
      if (grp) openGroup(grp.dataset.chapter);
    }
  });

  window.addEventListener('hashchange', route);

  document.querySelector('.search-open').addEventListener('click', openSearch);
  document.getElementById('search-close').addEventListener('click', () => searchDialog.close());

  const kwDialog = document.getElementById('kw-dialog');
  if (kwDialog) {
    kwDialog.addEventListener('click', (ev) => { if (ev.target === kwDialog) kwDialog.close(); });
  }
  document.addEventListener('input', (ev) => {
    if (ev.target.id !== 'gl-filter') return;
    const q = ev.target.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('#gl-list .gl-item').forEach((el) => {
      const hit = !q || (el.dataset.search || '').indexOf(q) >= 0;
      el.classList.toggle('is-hidden', !hit);
      if (hit) shown++;
    });
    document.querySelectorAll('#gl-list .gl-group').forEach((g) => {
      const vis = g.querySelectorAll('.gl-item:not(.is-hidden)').length;
      g.classList.toggle('is-hidden', vis === 0);
    });
    const c = document.getElementById('gl-count');
    if (c) c.textContent = shown + ' 个';
  });

  searchInput.addEventListener('input', (e) => runSearch(e.target.value));
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing) {
      const first = searchResults.querySelector('a');
      if (first) { searchDialog.close(); location.hash = first.getAttribute('href'); }
    }
  });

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
    try { localStorage.setItem('cpp-review-theme', dark ? 'light' : 'dark'); } catch (err) {}
    syncThemeUi();
  });

  menuToggle.addEventListener('click', () => {
    const open = sidebar.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('keydown', (e) => {
    if (e.isComposing) return;
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
    const focused = document.activeElement;
    if (focused && focused.dataset && focused.dataset.kw && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      openKeyword(focused.dataset.kw);
      return;
    }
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
        } else {
          nextQuiz();
        }
        return;
      }
      if (typing || answered) return;
      const key = e.key.toLowerCase();
      if (q.kind === 'mcq') {
        const idx = '1234'.indexOf(key) >= 0 ? '1234'.indexOf(key) : 'abcd'.indexOf(key);
        if (idx >= 0 && idx < q.options.length) { e.preventDefault(); answerQuiz(idx); }
      } else if (q.kind === 'tf') {
        if (key === '1' || key === 'a') { e.preventDefault(); answerQuiz(true); }
        else if (key === '2' || key === 'b') { e.preventDefault(); answerQuiz(false); }
      }
    } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !typing && !searchDialog.open) {
      const pg = main.querySelector(e.key === 'ArrowLeft' ? '.pager .pg.prev' : '.pager .pg.next');
      if (pg && pg.href) location.hash = pg.getAttribute('href');
    }
  });

  /* 答题计时：只在答题页存在 #q-timer 时更新，避免整页重绘 */
  setInterval(() => {
    const el = document.getElementById('q-timer');
    if (!el || !state.quiz || state.quiz.finishedAt) return;
    el.textContent = fmtClock(Date.now() - state.quiz.startedAt);
  }, 1000);

  /* ---------------- 启动 ---------------- */
  buildSidebar();
  syncThemeUi();
  route();
})();
