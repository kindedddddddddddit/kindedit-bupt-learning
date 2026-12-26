/* 大英复习簿 —— 路由、渲染、搜索与随堂测验（无第三方依赖） */
(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const UNITS = (window.EN_UNITS || []).slice();
  const EXAM = window.EN_EXAM || { sections: [], plan: [], tips: [] };
  const QUIZ = (window.EN_QUIZ || []).slice();
  addGlossaryQuestions();
  const CET4 = window.EN_CET4 || null;
  const R2 = window.EN_R2 || [];
  const STUDY = window.EN_STUDY;
  const GLOSS = window.EN_GLOSS || {};
  const main = $('#main');

  const unitById = (id) => UNITS.find((u) => u.id === id);
  const fmtTime = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

  /* ---------------- 主题 ---------------- */
  const THEME_KEY = 'en-review-theme';
  function syncThemeUi() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const btn = $('#theme-toggle');
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
    const label = $('.theme-label', btn);
    if (label) label.textContent = dark ? '浅色' : '深色';
    const icon = $('.theme-icon', btn);
    if (icon) icon.textContent = dark ? '☀' : '☾';
  }
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    if (next === 'dark') document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    syncThemeUi();
  }

  /* ---------------- 侧栏 ---------------- */
  function buildSidebar() {
    const nav = $('#chapter-nav');
    if (!nav) return;
    nav.innerHTML = UNITS.map((u) => `
      <a class="side-link" href="#u-${esc(u.id)}" data-side="${esc(u.id)}">
        <span class="side-mark" aria-hidden="true"></span>
        <span class="side-text"><b>${esc(u.no)}</b> ${esc(u.titleZh || u.title)}</span>
      </a>`).join('');
    const cq = $('#count-quiz'); if (cq) cq.textContent = QUIZ.length + ' 题';
    const cc = $('#count-cet4');
    if (cc && CET4) {
      const n = (CET4.listening ? countCET4Listening() : 0) + (CET4.reading ? countCET4Reading() : 0);
      cc.textContent = n + ' 题';
    }
  }
  function markSide(id) {
    $$('#chapter-nav a').forEach((a) => {
      a.classList.toggle('is-active', a.dataset.side === id);
      a.href = '#u-' + a.dataset.side + (id ? '/' + sectionFor(location.hash.split('/')[1]) : '');
    });
  }

  /* ---------------- 首页 ---------------- */
  function renderHome() {
    const totalWords = UNITS.reduce((n, u) => n + ((u.vocab || []).length), 0);
    const totalPhrases = UNITS.reduce((n, u) => n + ((u.phrases || []).length), 0);
    const cards = UNITS.map((u) => `
      <a class="chapter-card" href="#u-${esc(u.id)}">
        <div class="cc-top">
          <span class="cc-no">${esc(u.no)}</span>
          <h3>${esc(u.titleZh || u.title)}</h3>
        </div>
        <p>${esc(u.title)} · ${esc(u.summary || '')}</p>
        <span class="cc-foot">${(u.vocab || []).length} 词 · ${(u.phrases || []).length} 短语 · 精读 1 篇 · 翻译 1 段</span>
      </a>`).join('');

    main.innerHTML = `
      <section class="hero">
        <p class="hero-eyebrow">College English · New Engineering · Level A</p>
        <h1>新工科大学英语（A级）· 期末复习簿</h1>
        <p>全册共 ${UNITS.length} 个单元、${totalWords} 个词条、${totalPhrases} 条短语，加上按考试题型拆开的攻略、一份可打印的复习 PDF，以及四级真题与听力。课内 45 分是基本盘，先把它拿稳。</p>
        <div class="hero-stats">
          <div class="hero-stat"><b>${UNITS.length}</b><span>个单元</span></div>
          <div class="hero-stat"><b>${totalWords}</b><span>词条</span></div>
          <div class="hero-stat"><b>${(EXAM.sections || []).length}</b><span>大题型</span></div>
          <div class="hero-stat"><b>${QUIZ.length}</b><span>道自测</span></div>
        </div>
        <p class="hero-note">考试：120 分钟 · 100 分 · 77 题。<a href="assets/pdf/english-review.pdf" target="_blank" rel="noopener">下载复习 PDF ↗</a></p>
      </section>

      <div class="section-head">
        <h2>五种用法</h2>
        <span class="section-note">按「缺什么补什么」选入口</span>
      </div>
      <div class="route-grid">
        <a class="route-card" href="#exam">
          <span class="route-kicker">01 / EXAM</span>
          <b>先看题型攻略</b>
          <p>六大题型的分值、时间、范围与答题节奏，一眼看清课内 45 分在哪。</p>
        </a>
        <a class="route-card" href="#topics">
          <span class="route-kicker">02 / UNITS</span>
          <b>从单元课文读懂词义</b>
          <p>在「单词」看搭配，跳回原文看判断依据，再换个句子试一试。</p>
        </a>
        <a class="route-card" href="#cet4">
          <span class="route-kicker">03 / CET-4</span>
          <b>四级真题与听力</b>
          <p>近年真题一套：听力（带音频/原文）、阅读、翻译、写作与句式。</p>
        </a>
        <a class="route-card" href="#quiz">
          <span class="route-kicker">04 / QUIZ</span>
          <b>分单元练习与错题重练</b>
          <p>词汇结构、选词填空、短语搭配，点选项即判，成绩记在本机。</p>
        </a>
        <a class="route-card" href="assets/pdf/english-review.pdf" target="_blank" rel="noopener">
          <span class="route-kicker">05 / PDF</span>
          <b>打印/离线复习 PDF</b>
          <p>题型策略 + 八单元词汇/短语/16 篇课文概览 + 翻译 + 写作 + 四级速查 + Reading 2 精读原文与逐段译文，一册带走。</p>
        </a>
      </div>

      <div class="section-head">
        <h2>考试结构一览</h2>
        <span class="section-note">课内 45 分 · 课外 55 分</span>
      </div>
      <div class="topic">
        <div class="topic-body">
          ${examTableHtml()}
        </div>
      </div>

      <div class="section-head">
        <h2>单元索引</h2>
        <span class="section-note">进入单元后按栏目复习</span>
      </div>
      <div class="chapter-board">${cards}</div>

      <div class="section-head"><h2>复习顺序建议</h2></div>
      <div class="topic">
        <div class="topic-body">
          <p><b>第一步</b>：从单元课文了解话题，再用精读段落理解 Reading 2 的搭配，最后回词表补齐 Viewing 和 Reading 1。</p>
          <p><b>第二步</b>：逐单元过汉译英段落，先自己翻译再对照参考译文，重点记「中文→英文」的固定搭配，因为考试不给提示词。</p>
          <p><b>第三步</b>：用<a href="#quiz">随堂测验</a>按单元抽题验收，错题回到对应单元。</p>
          <p><b>第四步</b>：考前一周过一遍 <a href="assets/pdf/english-review.pdf" target="_blank" rel="noopener">复习 PDF</a> 里的四级答案速查与写作范文，再到<a href="#cet4">四级专区</a>听真题听力，练节奏。</p>
          <div class="tip"><b>用法提示</b>按 <kbd>/</kbd> 搜单词或中文释义，比如「可持续」「adhere」，会直接跳到所在单元。</div>
        </div>
      </div>`;
  }

  function examTableHtml() {
    const rows = (EXAM.sections || []).map((s) => `
      <tr>
        <td><b>${esc(s.no)}</b></td>
        <td>${esc(s.name)}<br><span class="muted" style="font-size:.78rem">${esc(s.en || '')}</span></td>
        <td>${esc(s.detail)}</td>
        <td>${esc(s.score)} 分</td>
        <td>${esc(s.minutes)} min</td>
        <td><span class="tag">${esc(s.scope)}</span></td>
      </tr>`).join('');
    return `<table class="tbl">
      <thead><tr><th>序号</th><th>题型</th><th>题号 / 内容</th><th>分值</th><th>时间</th><th>范围</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td colspan="3">合计：77 题，120 分钟</td><td>100 分</td><td>120 min</td><td></td></tr></tfoot>
    </table>`;
  }

  /* ---------------- 题型攻略 ---------------- */
  function renderExam() {
    const secs = (EXAM.sections || []).map((s) => `
      <div class="topic">
        <div class="topic-head">
          <span class="topic-no">${esc(s.no)}</span>
          <h3>${esc(s.name)} <span class="muted" style="font-weight:400;font-size:.82rem">${esc(s.en || '')}</span></h3>
          <div class="topics-tags">
            <span class="tag">${esc(s.score)} 分</span>
            <span class="tag">${esc(s.minutes)} 分钟</span>
            <span class="tag">${esc(s.scope)}</span>
          </div>
        </div>
        <div class="topic-body">
          <p><b>题号与构成：</b>${esc(s.detail)}</p>
          ${(s.points || []).map((p) => `<p>${p}</p>`).join('')}
          ${(s.tips || []).length ? `<ul>${s.tips.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
          ${s.warn ? `<div class="warn"><b>注意</b>${s.warn}</div>` : ''}
        </div>
      </div>`).join('');

    main.innerHTML = `
      <div class="crumb"><a href="#home">复习首页</a><span class="crumb-sep">/</span><span aria-current="page">题型攻略</span></div>
      <section class="hero">
        <p class="hero-eyebrow">Exam blueprint · ${esc((EXAM.meta || {}).title || '期末考试 A 级')}</p>
        <h1>先搞清楚：120 分钟，100 分，课内 45 分在哪</h1>
        <p>题型、分值、时间全部按学校发的题型表整理。复习时间有限时，优先拿满课内的词汇结构、选词填空、翻译、写作，再用技巧去保听力与阅读的基本分。</p>
        <div class="hero-stats">
          <div class="hero-stat"><b>45</b><span>课内分</span></div>
          <div class="hero-stat"><b>55</b><span>课外分</span></div>
          <div class="hero-stat"><b>120</b><span>分钟</span></div>
          <div class="hero-stat"><b>77</b><span>题</span></div>
        </div>
      </section>
      ${secs}
      <div class="section-head"><h2>120 分钟怎么分配</h2><span class="section-note">按卷面顺序的建议</span></div>
      <div class="topic"><div class="topic-body">
        ${(EXAM.plan || []).map((p) => `<p><b>${esc(p.time)}</b>　${esc(p.text)}</p>`).join('')}
      </div></div>
      <div class="section-head"><h2>三条得分原则</h2></div>
      <div class="topic"><div class="topic-body">
        ${(EXAM.tips || []).map((t, i) => `<p><b>${i + 1}.</b> ${t}</p>`).join('')}
        <div class="tip"><b>打印版</b>同样的内容已排进 <a href="assets/pdf/english-review.pdf" target="_blank" rel="noopener">复习 PDF</a>，可以离线看。</div>
      </div></div>`;
  }

  /* ---------------- 单元笔记 ---------------- */
  function readingPair(u) {
    const pair = STUDY[u.id].pair;
    const links = pair.words.map(w =>
      `<a href="#u-${u.id}/word-${u.vocab.findIndex(v => v.part === 'R1' && v.w === w)}">${esc(w)}</a>`);
    return `<div class="reading-pair">
      <b>${esc(pair.question)}</b>
      <p lang="en">${esc(pair.example)}</p>
      <div>${esc(pair.note)}</div>
      <div class="pair-links">主题例句 · 另编　${links.join(' / ')}</div>
    </div>`;
  }

  function studyIntro(u, mode) {
    const s = STUDY[u.id];
    const base = '#u-' + u.id + '/';
    if (mode === 'texts') return `<div class="study-bridge"><b>把两篇连起来读</b> ${esc(s.bridge)}</div>`;
    const links = mode === 'words'
      ? s.focus.map(f => `<a href="${base}para-${f.n}"><b lang="en">${esc(f.chunk)}</b><span>${esc(f.meaning)}</span><small>第 ${f.n} 段 →</small></a>`).join('')
      : s.route.map(r => `<a href="${base}para-${r.start}">${esc(r.label)}</a>`).join('');
    return `<section class="study-start">
      <div class="study-meta">Reading 2 · ${mode === 'words' ? '先读这三个搭配' : '带着问题读'}</div>
      <h3>${esc(s.question)}</h3>
      <div class="study-${mode}">${links}</div>
      <div class="study-actions">${mode === 'words' ? `<a href="${base}reading">从头读原文</a>` : ''}
        <a href="${base}drill">换个语境练 ${s.focus.length} 题 →</a></div>
    </section>`;
  }

  // 只为原文中能定位的词条提供跳转，优先定位到有讲解的段落。
  const textForms = {
    mold: 'molding', biosignature: 'biosignatures', amine: 'amine-based',
    ion: 'lithium-ion', aluminum: 'lithium-nickel-cobalt-aluminum',
    manganese: 'lithium-nickel-manganese-cobalt', phosphate: 'lithium-iron-phosphate'
  };
  const entryKey = v => v.w.toLowerCase().replace(/ \(.+?\)$/, '');

  function readingMatches(u) {
    const r = R2.find(x => Number(x.no) === Number(u.no));
    const first = new Map();
    for (const p of r.paras) {
      for (const form of p.text.match(R2_TOKEN) || []) {
        const key = r2Key(form);
        for (const w of [key, GLOSS[key]?.[2]]) {
          if (w && !first.has(w)) first.set(w, p.n);
        }
      }
    }
    for (const f of STUDY[u.id].focus) first.set(f.word, f.n);
    return u.vocab.map((v, i) => {
      const key = entryKey(v);
      const n = first.get(key) || first.get(textForms[key]) ||
        (key.includes(' ') && r.paras.find(p => p.text.toLowerCase().includes(key))?.n);
      return n ? `<a class="source-jump" href="#u-${u.id}/para-${n}-${i}">原文 ${n} ↗</a>` : '';
    });
  }

  function readingParagraph(u, r, p, target) {
    const f = STUDY[u.id].focus.find(item => item.n === p.n);
    const from = /^para-(\d+)-(\d+)$/.exec(target);
    const i = from && Number(from[1]) === p.n ? Number(from[2]) : -1;
    const v = u.vocab[i];
    const back = v ? `<a class="study-back" href="#u-${u.id}/word-${i}">← 回词表 · ${esc(v.w)}</a>` : '';
    const note = f ? `<aside class="study-note">
      <b lang="en">${esc(f.chunk)}</b>　${esc(f.meaning)}
      <div>${esc(f.note)}</div></aside>` : '';
    return `${p.h ? `<h4 class="r2-sub">${esc(p.h)}</h4>` : ''}
      <div class="passage" data-para="${p.n}">
        ${back}
        <p class="r2-p" lang="en"><span class="r2-n" aria-hidden="true">${p.n}</span>${r2Annotate(p.text, f, v)}<button type="button" class="r2-say r2-say-p" data-say-para="${esc(r.no)}:${p.n}" title="朗读本段" aria-label="朗读第 ${p.n} 段">🔊</button></p>
        ${note}
        ${p.zh ? `<button type="button" class="peek-zh" aria-expanded="false">看本段译文</button><p class="r2-zh">${esc(p.zh)}</p>` : ''}
      </div>`;
  }

  function drill(u, index = 0) {
    const focus = STUDY[u.id].focus;
    const q = focus[index].practice;
    return `<section class="topic drill" data-unit="${u.id}" data-index="${index}">
      <div class="topic-head"><h2 tabindex="-1">换个语境选词</h2><span class="tag">${index + 1} / ${focus.length}</span></div>
      <div class="topic-body">
        <p class="muted">根据本单元另编 · 先看空格前后，再选最贴切的词。</p>
        <p class="drill-sentence" lang="en">${esc(q.sentence)}</p>
        <div class="opts">${Object.keys(q.choices).map((word, i) => `<button type="button" class="opt" data-choice="${esc(word)}"><span class="opt-key">${'ABC'[i]}</span><span lang="en">${esc(word)}</span></button>`).join('')}</div>
        <details><summary>给我一点提示</summary>${esc(q.hint)}</details>
        <div class="drill-feedback" role="status"></div>
      </div></section>`;
  }

  function handleDrill(box, button) {
    const u = unitById(box.dataset.unit);
    const index = Number(box.dataset.index);
    const focus = STUDY[u.id].focus;
    const f = focus[index], q = f.practice;
    const last = index + 1 === focus.length;
    if (button.hasAttribute('data-advance')) {
      box.outerHTML = drill(u, last ? 0 : index + 1);
      $('.drill h2', main).focus({ preventScroll: true });
      $('.drill', main).scrollIntoView({ block: 'start' });
      return;
    }
    const choice = button.dataset.choice;
    const ok = choice === q.answer;
    const feedback = $('.drill-feedback', box);
    const keyboard = button.matches(':focus-visible');
    button.disabled = true;
    button.classList.add(ok ? 'is-correct' : 'is-wrong');
    if (!ok) {
      feedback.innerHTML = `<b>再想想 · ${esc(choice)}</b>　${esc(q.choices[choice])}`;
    } else {
      $$('.opt', box).forEach(b => { b.disabled = true; });
      $('details', box).hidden = true;
      $('.drill-sentence', box).innerHTML = esc(q.sentence).replace('____', `<strong>${esc(choice)}</strong>`);
      feedback.innerHTML = `<b>选对了</b>　${esc(q.choices[choice])}
        <div class="study-actions"><a href="#u-${u.id}/para-${f.n}">原文第 ${f.n} 段 · ${esc(f.chunk)}</a>
        <button class="btn-start sm" type="button" data-advance>${last ? '再练一轮' : '下一题 →'}</button></div>`;
    }
    if (keyboard) $('button:not(:disabled)', box)?.focus({ preventScroll: true });
    feedback.scrollIntoView({ block: 'nearest' });
  }

  main.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.matches('.peek-zh')) {
      const show = button.closest('.passage').classList.toggle('peek');
      button.textContent = show ? '收起本段译文' : '看本段译文';
      button.setAttribute('aria-expanded', String(show));
    }
    if (button.matches('.drill [data-choice], .drill [data-advance]')) handleDrill(button.closest('.drill'), button);
  });


  function vocabTable(list, vocab, matches) {
    if (!list || !list.length) return '<p class="muted">（本页照片未包含该部分词汇）</p>';
    return `<table class="tbl">
      <thead><tr><th>单词</th><th>词性</th><th>释义</th></tr></thead>
      <tbody>${list.map((v) => `
        <tr data-entry="word-${vocab.indexOf(v)}">
          <td><b class="vocab-w">${esc(v.w)}</b>${v.lv ? ` <span class="lv-tag">${esc(v.lv)}</span>` : ''}</td>
          <td>${esc(v.pos || '')}</td>
          <td>${esc(v.zh || '')} ${matches[vocab.indexOf(v)]}</td>
        </tr>`).join('')}</tbody>
    </table>`;
  }
  function phraseTable(list, examples) {
    if (!list || !list.length) return '<p class="muted">（本单元照片未见短语表）</p>';
    return `<table class="tbl">
      <thead><tr><th>短语</th><th>中文</th></tr></thead>
      <tbody>${list.map((p, i) => `<tr data-entry="phrase-${i}"><td><b>${esc(p.en)}</b></td><td>${esc(p.zh || '')}
        <details class="usage"><summary>例句与用法</summary>
          <div lang="en">${esc(examples[p.en].en)}</div>${esc(examples[p.en].tip)}
        </details></td></tr>`).join('')}</tbody>
    </table>`;
  }

  const sections = { words: '单词', phrases: '短语', texts: '课文', reading: '精读', translation: '翻译', writing: '写作' };
  function sectionFor(target = '') {
    if (target.startsWith('phrase-')) return 'phrases';
    if (target.startsWith('r2-') || target.startsWith('para-') || target === 'drill') return 'reading';
    return Object.hasOwn(sections, target) ? target : 'words';
  }

  function unitNav(u, active) {
    return `<nav class="unit-nav" aria-label="Unit ${u.no} 学习目录">
      ${Object.entries(sections).map(([key, label]) =>
        `<a href="#u-${u.id}/${key}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>`;
  }

  function renderWriting(u) {
    const guide = window.EN_WRITING[u.id];
    const w = u.writing || guide;
    const links = guide.terms.map(word => {
      const i = u.vocab.findIndex(v => v.w === word);
      const j = u.phrases.findIndex(p => p.en === word);
      const item = i >= 0 ? u.vocab[i] : u.phrases[j];
      return `<a href="#u-${u.id}/${i >= 0 ? 'word-' + i : 'phrase-' + j}">${esc(word)} <span>${esc(item.zh)}</span></a>`;
    }).join('');
    return `<div class="section-head"><h2>单元写作</h2>
      <span class="section-note">${u.writing ? '原有单元练习' : '依据课文与词表拟题'} · 120–150 词 · 25 分钟</span></div>
      <article class="topic writing-task"><div class="topic-body">
        <h3>${esc(w.topic)}</h3>
        <p>${esc(guide.bridge)} <a href="#u-${u.id}/texts">回看两篇课文概览</a></p>
        <div class="word-bank">${links}</div>
        <details><summary>写作思路</summary><ol>${w.frame.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>
        <details><summary>参考范文 · ${w.sample.trim().split(/\s+/).length} 词</summary>
          ${w.sample.trim().split(/\n+/).map(x => `<p lang="en">${esc(x)}</p>`).join('')}
        </details>
      </div></article>`;
  }


  function renderTopics() {
    main.innerHTML = `
      <div class="crumb"><a href="#home">复习首页</a><span class="crumb-sep">/</span><span aria-current="page">单元笔记</span></div>
      <div class="section-head"><h2>八个单元 · 课内范围</h2><span class="section-note">选择单元下的栏目直接开始</span></div>
      <div class="chapter-board">
        ${UNITS.map((u) => `
          <article class="chapter-card"><a href="#u-${esc(u.id)}">
            <div class="cc-top"><span class="cc-no">${esc(u.no)}</span><h3>${esc(u.titleZh || u.title)}</h3></div></a>
            <p>${esc(u.title)}</p>
            <ul class="cc-list">
              ${(u.readings || []).slice(0, 2).map((r) => `<li>${esc(r.title)}</li>`).join('')}
            </ul>
            <span class="cc-foot">${(u.vocab || []).length} 词 · ${(u.phrases || []).length} 短语</span>
          ${unitNav(u)}
          </article>`).join('')}
      </div>`;
  }

  /* ---------------- Reading 2 精读 ---------------- */
  const R2_TOKEN = /(CO₂|(?:[A-Za-z]\.){2,}|[A-Za-z][A-Za-z'’\-]*)/g;
  const r2Key = (raw) => String(raw || '').toLowerCase().replace(/’/g, "'").replace(/[-'’]+$/, '');

  function r2Annotate(text, focus, lookup) {
    const parts = String(text || '').split(R2_TOKEN);
    const word = lookup && entryKey(lookup);
    const start = word?.includes(' ') ? text.toLowerCase().indexOf(word) : -1;
    let offset = 0;
    return parts.map((seg, i) => {
      const inPhrase = start >= 0 && offset >= start && offset < start + word.length;
      offset += seg.length;
      if (i % 2 === 0) return esc(seg);
      const key = r2Key(seg);
      const highlight = inPhrase || (word && (word === key || GLOSS[key]?.[2] === word ||
        textForms[word] === key || (focus?.word === word && focus.form === key)));
      if (key && GLOSS[key]) {
        const match = focus?.form === key;
        return `<button type="button" class="r2w${match ? ' focus-word' : ''}${highlight ? ' found-word' : ''}" data-w="${esc(key)}"${match ? ` data-context="${esc(focus.chunk + ' · ' + focus.meaning)}"` : ''}>${esc(seg)}</button>`;
      }
      return highlight ? `<span class="found-word">${esc(seg)}</span>` : esc(seg);
    }).join('');
  }

  let r2Pop = null;
  function ensureR2Pop() {
    if (r2Pop) return r2Pop;
    r2Pop = document.createElement('div');
    r2Pop.className = 'r2-pop';
    r2Pop.setAttribute('role', 'dialog');
    r2Pop.setAttribute('aria-label', '单词音标与释义');
    r2Pop.hidden = true;
    document.body.appendChild(r2Pop);
    return r2Pop;
  }
  function positionR2Pop(anchor) {
    if (!r2Pop || !anchor) return;
    const r = anchor.getBoundingClientRect();
    const pw = r2Pop.offsetWidth, ph = r2Pop.offsetHeight;
    const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
    let left = r.left + r.width / 2 - pw / 2;
    left = Math.max(8, Math.min(vw - pw - 8, left));
    let top = r.bottom + 8;
    if (top + ph > vh - 8) top = Math.max(8, r.top - ph - 8);
    r2Pop.style.left = Math.round(left) + 'px';
    r2Pop.style.top = Math.round(top) + 'px';
  }
  function closeR2Pop() {
    if (!r2Pop || r2Pop.hidden) return;
    r2Pop.hidden = true;
    $$('.r2w.is-active, .r2-list-item.is-active').forEach((x) => x.classList.remove('is-active'));
    r2Pop._anchor = null;
  }
  function openR2Pop(btn) {
    const key = btn.dataset.w;
    const g = GLOSS[key];
    if (!g) return;
    const pop = ensureR2Pop();
    const [ipa, zh, base] = g;
    const context = btn.dataset.context;
    const surface = btn.classList.contains('r2-list-item') ? key : btn.textContent;
    const baseLine = base && base !== key ? `<div class="r2-pop-base">原型：<b>${esc(base)}</b>${GLOSS[base] && GLOSS[base][1] && GLOSS[base][1] !== zh ? '（' + esc(clip(GLOSS[base][1], 26)) + '）' : ''}</div>` : '';
    pop.innerHTML = `
      <div class="r2-pop-head">
        <b class="r2-pop-word">${esc(surface)}</b>
        ${ipa ? `<span class="r2-pop-ipa">/${esc(ipa)}/</span>` : '<span class="r2-pop-ipa is-empty">（暂无音标）</span>'}
        <button type="button" class="r2-say r2-pop-say" data-say="${esc(key)}" title="朗读单词" aria-label="朗读 ${esc(surface)}">🔊</button>
        <button type="button" class="r2-pop-close" aria-label="关闭">×</button>
      </div>
      ${context ? `<div class="r2-pop-zh"><b>文中</b>　${esc(context)}</div>` : `${baseLine}<div class="r2-pop-zh">${esc(zh || '（暂无释义）')}</div>`}`;
    pop.hidden = false;
    pop._anchor = btn;
    $$('.r2w.is-active, .r2-list-item.is-active').forEach((x) => x.classList.remove('is-active'));
    btn.classList.add('is-active');
    positionR2Pop(btn);
  }

  let r2VoicePicked = false;
  function pickR2Voice() {
    if (!('speechSynthesis' in window)) return null;
    const vs = window.speechSynthesis.getVoices() || [];
    const en = vs.filter((v) => /^en([-_]|$)/i.test(v.lang || ''));
    if (!en.length) return null;
    return en.find((v) => /en-US/i.test(v.lang) && /Google|Microsoft|Samantha|Zira|Aria|Jenny/i.test(v.name))
      || en.find((v) => /en-US/i.test(v.lang)) || en.find((v) => /en-GB/i.test(v.lang)) || en[0];
  }
  function speakEn(text, rate) {
    const clean = String(text || '').replace(/[¶]/g, '').replace(/\s+/g, ' ').trim();
    if (!clean) return;
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = 'en-US';
        u.rate = rate || 0.92;
        const v = pickR2Voice();
        if (v) u.voice = v;
        window.speechSynthesis.speak(u);
        return;
      } catch (e) { /* 回退到在线发音 */ }
    }
    try {
      const a = new Audio('https://dict.youdao.com/dictvoice?type=1&audio=' + encodeURIComponent(clean));
      a.play();
    } catch (e) {}
  }
  function speakPara(uid, n) {
    const r = R2.find((x) => x.id === uid || Number(x.no) === Number(uid));
    if (!r) return;
    const p = (r.paras || []).find((x) => x.n === Number(n));
    if (p) speakEn(p.text, 0.95);
  }

  function r2ZhHidden() {
    try { return localStorage.getItem('en_r2_zh') === '1'; } catch (e) { return false; }
  }
  function toggleR2Zh(btn) {
    const wrap = btn.closest('.r2-topic');
    const box = wrap && wrap.querySelector('.r2-text');
    if (!box) return;
    const hide = !box.classList.contains('hide-zh');
    box.classList.toggle('hide-zh', hide);
    $$('.peek .peek-zh', box).forEach(b => {
      b.closest('.passage').classList.remove('peek');
      b.textContent = '看本段译文';
      b.setAttribute('aria-expanded', 'false');
    });
    btn.textContent = hide ? '显示译文' : '隐藏译文';
    btn.setAttribute('aria-pressed', hide ? 'true' : 'false');
    try { localStorage.setItem('en_r2_zh', hide ? '1' : '0'); } catch (e) {}
  }

  function renderR2Section(u, target) {
    const r = R2.find((x) => Number(x.no) === Number(u.no));
    if (!r) return '';
    const keys = new Set();
    r.paras.forEach((p) => {
      (p.text.match(R2_TOKEN) || []).forEach((t) => {
        const k = r2Key(t);
        if (GLOSS[k]) keys.add(k);
      });
    });
    const wordList = Array.from(keys).sort().map((k) => {
      const g = GLOSS[k];
      const item = STUDY[u.id].focus.find(f => f.form === k);
      const context = item ? item.chunk + ' · ' + item.meaning : '';
      return `<button type="button" class="r2-list-item" data-w="${esc(k)}" data-context="${esc(context)}"><b>${esc(k)}</b><span class="r2-li-ipa">${g[0] ? '/' + esc(g[0]) + '/' : ''}</span><span class="r2-li-zh">${esc(context || g[1])}</span></button>`;
    }).join('');
    const zhHide = r2ZhHidden();
    return `
      <div class="topic r2-topic">
        <div class="topic-head"><span class="topic-no">精读</span><h2 lang="en">${esc(r.title)}</h2></div>
        <div class="topic-body">
          ${studyIntro(u, 'reading')}
          <div class="r2-bar"><span class="r2-bar-tip">点词查义、听发音 · 加粗词有讲解</span><button type="button" class="r2-zh-toggle" data-r2-zh-toggle aria-pressed="${zhHide ? 'true' : 'false'}">${zhHide ? '显示译文' : '隐藏译文'}</button></div>
          <div class="r2-text${zhHide ? ' hide-zh' : ''}">
            ${r.paras.map(p => readingParagraph(u, r, p, target)).join('')}
          </div>
          <a class="reading-link" href="#u-${u.id}/drill">读完了？换个语境练选词 →</a>
          <details class="r2-list-wrap">
            <summary>全文查词表（${keys.size} 词，点词看音标、听发音）</summary>
            <div class="r2-list">${wordList}</div>
          </details>
        </div>
      </div>`;
  }

  function renderUnit(id, target) {
    const u = unitById(id);
    if (!u) { main.innerHTML = '<p class="muted">没有找到该单元。</p>'; return; }
    const idx = UNITS.indexOf(u);
    const prev = UNITS[idx - 1], next = UNITS[idx + 1];
    const groups = u.vocabGroups || [
      { name: 'Viewing through the lens', items: (u.vocab || []).filter((v) => v.part === 'V') },
      { name: 'Exploring the frontier / Reading 1', items: (u.vocab || []).filter((v) => v.part === 'R1') },
      { name: 'Reading 2', items: (u.vocab || []).filter((v) => v.part === 'R2') }
    ];

    const section = sectionFor(target);
    const matches = section === 'words' ? readingMatches(u) : [];
    const pages = {
      words: () => `
        <div class="topic"><div class="topic-body">${studyIntro(u, 'words')}</div></div>
        <div class="section-head"><h2>完整词表</h2><span class="section-note">★ 四级词 · ▲ 六级词</span></div>
        ${groups.map((g) => `
          <div class="topic">
            <div class="topic-head"><span class="topic-no">词</span><h3>${esc(g.name)}</h3><div class="topics-tags"><span class="tag">${(g.items || []).length} 词</span></div></div>
            <div class="topic-body">
              ${g.items?.[0]?.part === 'R1' ? readingPair(u) : ''}
              ${vocabTable(g.items || [], u.vocab, matches)}
            </div>
          </div>`).join('')}`,
      phrases: () => `
        <div class="section-head"><h2>短语与搭配</h2><span class="section-note">先试着造句，再展开看单元主题例句（另编）</span></div>
        <div class="topic"><div class="topic-body">${phraseTable(u.phrases || [], STUDY[u.id].examples)}</div></div>`,
      texts: () => `
        <div class="section-head"><h2>课文概览</h2><span class="section-note">每单元 Reading 1 / Reading 2 各一篇，共 16 篇</span></div>
        ${studyIntro(u, 'texts')}
        <div class="note"><p>${esc(u.summary)}</p>${u.theme ? `<p>${esc(u.theme)}</p>` : ''}</div>
        ${(u.readings || []).map((r) => `
          <div class="topic">
            <div class="topic-head"><span class="topic-no">${esc(r.kind || '读')}</span><h3>${esc(r.title)}</h3></div>
            <div class="topic-body">
              ${r.kind === 'R1' ? readingPair(u) : ''}
              <p>${esc(r.zh || '')}</p>
            </div>
          </div>`).join('')}
        <a class="reading-link" href="#u-${u.id}/reading">进入 Reading 2 逐段精读 →</a>`,
      reading: () => target === 'drill' ? drill(u) : renderR2Section(u, target),
      translation: () => `
        <div class="section-head"><h2>汉译英段落</h2><span class="section-note">先独立翻译，再核对表达</span></div>
        <div class="topic">
          <div class="topic-head"><span class="topic-no">译</span><h3>${esc(u.translation.title || 'Translating technical materials')}</h3></div>
          <div class="topic-body">
            <div class="note"><b>中文原文</b><p>${esc(u.translation.zh)}</p></div>
            ${(u.translation.points || []).length ? `<details><summary>查看重点词组</summary><p>${u.translation.points.map(esc).join('；')}</p></details>` : ''}
            <details class="example" style="border:none;padding:0;background:transparent;box-shadow:none">
              <summary>展开英文参考译文</summary>
              <div class="answer"><p>${esc(u.translation.en || '')}</p></div>
            </details>
          </div>
        </div>`,
      writing: () => renderWriting(u)
    };
    main.innerHTML = `
      <div class="crumb"><a href="#home">复习首页</a><span class="crumb-sep">/</span><a href="#topics">单元笔记</a><span class="crumb-sep">/</span><span aria-current="page">Unit ${esc(u.no)}</span></div>
      <article class="topic topic-solo">
        <div class="topic-head">
          <span class="topic-no">${esc(u.no)}</span>
          <h1>${esc(u.titleZh ? u.titleZh + ' · ' : '')}${esc(u.title)}</h1>
          <div class="topics-tags">${(u.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        </div>
        ${unitNav(u, section)}
      </article>
      ${pages[section]()}

      <nav class="pager">
        ${prev ? `<a class="pg prev" href="#u-${esc(prev.id)}/${section}"><span>← 上一单元</span><b>${esc(prev.no)} ${esc(prev.titleZh || prev.title)}</b></a>` : '<span class="pg is-empty"></span>'}
        ${next ? `<a class="pg next" href="#u-${esc(next.id)}/${section}"><span>下一单元 →</span><b>${esc(next.no)} ${esc(next.titleZh || next.title)}</b></a>` : '<span class="pg is-empty"></span>'}
      </nav>
      <p class="back-chapter"><a href="#topics">返回单元列表</a> · <a href="assets/pdf/english-review.pdf" target="_blank" rel="noopener">下载复习 PDF</a></p>`;
    markSide(id);
    if (target?.startsWith('para-')) {
      const passage = $$('.passage', main).find(el => el.dataset.para === target.split('-')[1]);
      if (passage) {
        passage.classList.add('is-located');
        passage.scrollIntoView({ block: 'start' });
      }
    } else if (target === 'drill') {
      $('.drill', main).scrollIntoView({ block: 'start' });
    } else if (target) {
      const row = target.startsWith('r2-')
        ? $$('.r2w', main).find(btn => encodeURIComponent(btn.dataset.w) === target.slice(3))
        : $$('tr', main).find(tr => tr.dataset.entry === target);
      if (row) {
        row.classList.add('search-match');
        row.scrollIntoView({ block: 'center' });
      }
    }
  }

  /* ---------------- 四级专区 ---------------- */
  function countCET4Listening() {
    if (!CET4 || !CET4.listening) return 0;
    let n = 0;
    ['news', 'conversation', 'passage'].forEach((k) => (CET4.listening[k] || []).forEach((s) => { n += (s.questions || []).length; }));
    return n;
  }
  function countCET4Reading() {
    if (!CET4 || !CET4.reading) return 0;
    let n = 0;
    if (CET4.reading.bankedCloze) n += (CET4.reading.bankedCloze.blanks || 10);
    if (CET4.reading.matching) n += (CET4.reading.matching.questions || []).length;
    (CET4.reading.careful || []).forEach((p) => { n += (p.questions || []).length; });
    return n;
  }

  function listeningCard(s, i) {
    const qs = (s.questions || []).map((q) => `
      <div class="q-card" data-ans="${esc(q.answer)}">
        <div class="q-head"><span class="q-no">${esc(q.no || (i + 1))}</span><p class="q-text">${esc(q.q)}</p></div>
        <div class="opts">
          ${(q.options || []).map((o, oi) => `<button class="opt" type="button" data-key="${'ABCD'[oi]}" data-q><span class="opt-key">${'ABCD'[oi]}</span><span class="opt-body">${esc(o)}</span></button>`).join('')}
        </div>
        <div class="q-explain" hidden><b>答案：${esc(q.answer)}</b><span class="q-why">${esc(q.explain || '')}</span></div>
      </div>`).join('');
    return `<div class="topic">
      <div class="topic-head">
        <span class="topic-no">${esc(s.kind || '听力')}</span>
        <h3>${esc(s.title || '')}</h3>
      </div>
      <div class="topic-body">
        ${s.audio ? `<audio controls preload="none" src="${esc(s.audio)}" style="width:100%;margin-bottom:.6rem"></audio>` : ''}
        ${s.intro ? `<p>${esc(s.intro)}</p>` : ''}
        ${qs}
        ${s.transcript ? `<details class="example" style="border:none;padding:0;background:transparent;box-shadow:none"><summary>展开听力原文</summary><div class="answer"><p>${esc(s.transcript).replace(/\n+/g, '</p><p>')}</p></div></details>` : ''}
      </div>
    </div>`;
  }

  function readingBlank(question, choices) {
    const no = esc(question.no);
    return `<div class="cet-blank q-card" data-ans="${esc(question.answer)}">
      <label>${no}　${esc(question.q || question.statement || '')}
        <select aria-label="第 ${no} 题答案">
          <option value="">请选择</option>
          ${choices.map(choice => `<option value="${esc(choice[0])}">${esc(choice)}</option>`).join('')}
        </select>
      </label>
      <button type="button" class="button" disabled>核对</button>
      <div class="q-explain" hidden><b>答案：${esc(question.answer)}</b>　${esc(question.explain)}</div>
    </div>`;
  }

  function updateCetScore() {
    const total = $$('.q-card[data-ans]', main).length;
    const done = $$('.q-card.is-answered', main).length;
    const right = $$('.q-card.is-answered[data-correct="true"]', main).length;
    $('#cet-score').textContent = `已答 ${done} / ${total}　答对 ${right}　答错 ${done - right}`;
  }

  function renderCET4() {
    if (!CET4) {
      main.innerHTML = '<div class="crumb"><a href="#home">复习首页</a><span class="crumb-sep">/</span><span aria-current="page">四级专区</span></div><p class="muted">四级资料尚未载入。</p>';
      return;
    }
    const meta = CET4.meta || {};
    const L = CET4.listening || {};
    const R = CET4.reading || {};
    let html = `
      <div class="crumb"><a href="#home">复习首页</a><span class="crumb-sep">/</span><span aria-current="page">四级专区</span></div>
      <section class="hero">
        <p class="hero-eyebrow">CET-4 · Past Paper &amp; Listening</p>
        <h1>${esc(meta.title || '大学英语四级真题')}</h1>
        <p>真题一套完整拆开：听力带音频与原文，阅读按题型分块，翻译和写作附参考。期末的听力、阅读是课外题，用四级材料练节奏最合适。</p>
        <div class="hero-stats">
          <div class="hero-stat"><b>${countCET4Listening()}</b><span>听力题</span></div>
          <div class="hero-stat"><b>${countCET4Reading()}</b><span>阅读题</span></div>
          <div class="hero-stat"><b>1</b><span>翻译</span></div>
          <div class="hero-stat"><b>1</b><span>写作</span></div>
        </div>
        ${(meta.sources || []).length ? `<p class="hero-note">来源：${meta.sources.slice(0, 3).map((s) => `<a href="${esc(s.url || '#')}" target="_blank" rel="noopener">${esc(s.name || s.url || 'source')}</a>`).join(' · ')}</p>` : ''}
      </section>`;

    html += `<div class="quiz-bar"><span id="cet-score" aria-live="polite"></span>
      <button type="button" class="button" id="cet-retry" disabled>重做错题</button></div>`;
    html += `<div class="section-head"><h2>一、听力理解</h2><span class="section-note">先盲听，再对答案，最后看原文</span></div>`;
    ['news', 'conversation', 'passage'].forEach((k) => {
      (L[k] || []).forEach((s, i) => { html += listeningCard(s, i); });
    });

    if (R.bankedCloze) {
      const bc = R.bankedCloze;
      html += `<div class="section-head"><h2>二、选词填空</h2><span class="section-note">10 空 · 15 选 10</span></div>
      <div class="topic"><div class="topic-body">
        <div class="note"><b>词库</b><p>${esc(bc.wordbank || '')}</p></div>
        ${bc.passage ? `<p>${esc(bc.passage).replace(/\n+/g, '</p><p>')}</p>` : ''}
        ${bc.items.map(q => readingBlank(q, bc.wordbank.split(' · '))).join('')}
      </div></div>`;
    }

    if (R.matching) {
      const m = R.matching;
      html += `<div class="section-head"><h2>三、长篇阅读（段落匹配）</h2><span class="section-note">10 题</span></div>
      <div class="topic"><div class="topic-body">
        <p><b>${esc(m.title || '')}</b></p>
        ${(m.paragraphs || []).map((p) => `<p><b>${esc(p.label || '')}</b>　${esc(p.text || '')}</p>`).join('')}
        ${m.questions.map(q => readingBlank(q, m.paragraphs.map(p => p.label))).join('')}
      </div></div>`;
    }

    (R.careful || []).forEach((p, pi) => {
      html += `<div class="section-head"><h2>${pi === 0 ? '四、' : ''}仔细阅读 ${pi + 1}</h2><span class="section-note">${esc(p.title || '')}</span></div>
      <div class="topic"><div class="topic-body">
        ${p.passage ? `<p>${esc(p.passage).replace(/\n+/g, '</p><p>')}</p>` : ''}
        ${(p.questions || []).map((q) => `
          <div class="q-card" data-ans="${esc(q.answer)}">
            <div class="q-head"><span class="q-no">${esc(q.no || '')}</span><p class="q-text">${esc(q.q || '')}</p></div>
            <div class="opts">${(q.options || []).map((o, oi) => `<button class="opt" type="button" data-key="${'ABCD'[oi]}" data-q><span class="opt-key">${'ABCD'[oi]}</span><span class="opt-body">${esc(o)}</span></button>`).join('')}</div>
            <div class="q-explain" hidden><b>答案：${esc(q.answer)}</b><span class="q-why">${esc(q.explain || '')}</span></div>
          </div>`).join('')}
      </div></div>`;
    });

    if (CET4.translation) {
      html += `<div class="section-head"><h2>五、翻译</h2><span class="section-note">汉译英段落</span></div>
      <div class="topic"><div class="topic-body">
        <div class="note"><b>题目</b><p>${esc(CET4.translation.prompt || '')}</p></div>
        <details class="example" style="border:none;padding:0;background:transparent;box-shadow:none"><summary>展开参考译文</summary><div class="answer"><p>${esc(CET4.translation.reference || '')}</p></div></details>
      </div></div>`;
    }

    if (CET4.writing) {
      const w = CET4.writing;
      html += `<div class="section-head"><h2>六、写作</h2><span class="section-note">题目 + 范文 + 句式</span></div>
      <div class="topic"><div class="topic-body">
        <div class="note"><b>题目</b><p>${esc(w.prompt || '')}</p></div>
        ${w.sample ? `<details class="example" style="border:none;padding:0;background:transparent;box-shadow:none"><summary>展开参考范文</summary><div class="answer"><p>${esc(w.sample).replace(/\n+/g, '</p><p>')}</p></div></details>` : ''}
        ${(w.sentencePatterns || []).length ? `<h3 style="margin-top:1rem">可套用的句式</h3>${w.sentencePatterns.map((s) => `<div class="ans-row"><span class="ans-tag">句式</span><div class="ans-text"><p><b>${esc(s.pattern || s.en || '')}</b>${s.zh ? `<br>${esc(s.zh)}` : ''}${s.example ? `<br><span class="muted">例：${esc(s.example)}</span>` : ''}</p></div></div>`).join('')}` : ''}
      </div></div>`;
    }

    main.innerHTML = html;
    updateCetScore();
    for (const card of $$('.cet-blank', main)) {
      const select = $('select', card);
      const submit = $('button', card);
      select.onchange = () => { submit.disabled = !select.value; };
      submit.onclick = () => {
        if (!select.value || select.disabled) return;
        select.disabled = submit.disabled = true;
        gradeCet(card, select.value);
      };
    }
    $('#cet-retry').onclick = () => {
      const errors = $$('.q-card[data-correct="false"]', main);
      for (const card of errors) {
        delete card.dataset.correct;
        card.classList.remove('is-answered');
        $('.q-explain', card).hidden = true;
        for (const btn of $$('[data-q]', card)) {
          btn.disabled = false;
          btn.classList.remove('is-correct', 'is-wrong');
        }
        const select = $('select', card);
        if (select) { select.disabled = false; select.value = ''; }
      }
      $('#cet-retry').disabled = true;
      updateCetScore();
      errors[0]?.scrollIntoView({ block: 'center' });
    };
  }

  function gradeCet(card, key) {
    const ok = key === card.dataset.ans;
    card.dataset.correct = String(ok);
    card.classList.add('is-answered');
    const explanation = $('.q-explain', card);
    $('b', explanation).textContent = (ok ? '正确' : '答错了') + ' · 答案 ' + card.dataset.ans;
    explanation.hidden = false;
    if (!ok) $('#cet-retry').disabled = false;
    updateCetScore();
  }

  /* 四级题选项点击即时判分 */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest ? e.target.closest('.opt') : null;
    if (!btn || !btn.hasAttribute('data-q')) return;
    const card = btn.closest('.q-card');
    if (!card || card.classList.contains('is-answered')) return;
    const ans = card.dataset.ans || '';
    const key = btn.dataset.key || (btn.querySelector('.opt-key') ? btn.querySelector('.opt-key').textContent.trim() : '');
    $$('.opt', card).forEach((b) => {
      b.disabled = true;
      const k = b.dataset.key || '';
      if (k && k === ans) b.classList.add('is-correct');
    });
    if (key && key !== ans) btn.classList.add('is-wrong');
    gradeCet(card, key);
  });

  /* ---------------- 随堂测验 ---------------- */
  // 每个单元补齐尚未出题的课内词条和搭配，题号与选项次序分离。
  function addGlossaryQuestions() {
    for (const unit of UNITS) {
      const base = QUIZ.filter(q => q.chapter === unit.id);
      const words = new Set(base.filter(q => q.kind === '词汇').map(q => q.q.split('」')[0].slice(1)));
      const phrases = new Set(base.filter(q => q.kind === '短语').map(q => q.answer));
      const entries = [
        ...unit.vocab.filter(v => !words.has(v.w)).map(v => ({ text: v.w, zh: v.zh, kind: '词汇' })),
        ...unit.phrases.filter(p => !phrases.has(p.en)).map(p => ({ text: p.en, zh: p.zh, kind: '短语' }))
      ];
      const options = unit.vocab.map(v => ({ text: v.w, zh: v.zh }));
      const collocations = UNITS.flatMap(u => u.phrases.map(p => ({ text: p.en, zh: p.zh })));
      for (const item of entries) {
        const bank = item.kind === '词汇' ? options : collocations;
        const choices = [item];
        for (const other of shuffled(bank)) {
          if (choices.some(c => c.text === other.text || c.zh === other.zh)) continue;
          choices.push(other);
          if (choices.length === 4) break;
        }
        const mix = shuffled(choices);
        QUIZ.push({
          id: unit.id + '-' + item.kind + '-' + item.text, chapter: unit.id, type: 'choice', kind: item.kind,
          q: `Unit ${unit.no} 词表中，「${item.text}」对应的释义是？`,
          options: mix.map(c => c.zh), answer: 'ABCD'[mix.indexOf(item)],
          explain: `${item.text}：${item.zh}。其余选项对应 ${mix.map((c, i) => c === item ? '' : 'ABCD'[i] + '. ' + c.text).filter(Boolean).join('、')}。`
        });
      }
    }
  }

  const practice = createPractice({
    key: 'en-review-wrong-v1', chapters: UNITS, shuffle: shuffled, quota: { '词汇': 8, '拼写': 5, '短语': 3, '语境': 4 },
    kinds: Object.fromEntries([...new Set(QUIZ.map(q => q.kind))].map(k => [k, k]))
  });
  const QUIZ_KEY = 'en-review-quiz-history';
  let quiz = null;

  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function loadHistory() {
    try {
      const list = JSON.parse(localStorage.getItem(QUIZ_KEY) || '[]');
      return Array.isArray(list) ? list.filter(h => h && Number.isFinite(h.correct) && h.total > 0) : [];
    } catch (e) { return []; }
  }
  function saveHistory(rec) {
    const list = loadHistory(); list.unshift(rec);
    try { localStorage.setItem(QUIZ_KEY, JSON.stringify(list.slice(0, 20))); } catch (e) {}
  }

  function renderQuizHome() {
    const hist = loadHistory();
    const pool = QUIZ;
    main.innerHTML = `
      <div class="crumb"><a href="#home">复习首页</a><span class="crumb-sep">/</span><span aria-current="page">随堂测验</span></div>
      <section class="quiz-hero">
        <p class="hero-eyebrow">Quiz · Unit practice</p>
        <h1>随堂测验</h1>
        <p>按单元练习词义、拼写、短语和语境选词。拼写题不区分大小写，短语可省略表示宾语的 sth. 或 sb.。</p>
        <div class="qh-stats">
          <div class="qh-stat"><b>${pool.length}</b><span>题库</span></div>
          <div class="qh-stat"><b>20</b><span>默认题量</span></div>
          <div class="qh-stat"><b>${new Set(pool.map(q => q.kind)).size}</b><span>题型</span></div>
          <div class="qh-stat"><b>${hist.length ? Math.max(...hist.map(h => Math.round(h.correct / h.total * 100))) + '%' : '—'}</b><span>最高正确率</span></div>
        </div>
        <div class="qh-actions">
          <button class="button" type="button" id="quiz-start" style="background:var(--primary);color:var(--paper);border-color:var(--primary)">开始抽题</button>
          <span class="muted" style="font-size:.82rem">键盘：1–4 / A–D 选选项，Enter 下一题</span>
        </div>
      </section>
      <div id="practice-controls"></div>
      ${hist.length ? `<div class="section-head"><h2>最近成绩</h2><span class="section-note">存在本机浏览器里</span></div>
      <table class="tbl"><thead><tr><th>时间</th><th>得分</th><th>正确率</th><th>用时</th></tr></thead><tbody>
      ${hist.slice(0, 8).map((h) => `<tr><td>${esc(new Date(h.at).toLocaleString('zh-CN'))}</td><td><b>${h.correct}/${h.total}</b></td><td>${Math.round(h.correct / h.total * 100)}%</td><td>${fmtTime(Math.round(h.seconds || 0))}</td></tr>`).join('')}
      </tbody></table>` : ''}`;
    practice.mount(pool);
    const btn = $('#quiz-start');
    if (btn) btn.addEventListener('click', startQuiz);
  }

  function startQuiz(retry) {
    const items = Array.isArray(retry) ? retry : practice.draw(QUIZ);
    if (!items.length) { quiz = null; renderQuizHome(); return; }
    window.scrollTo(0, 0);
    quiz = { items, i: 0, correct: 0, wrong: [], startedAt: Date.now(), answered: false };
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = quiz.items[quiz.i];
    const previous = quiz.response;
    quiz.answered = false;
    const pct = Math.round(quiz.i / quiz.items.length * 100);
    let body = '';
    if (q.type === 'fill') {
      body = `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:.5rem">
        <input id="quiz-fill" type="text" autocomplete="off" placeholder="输入英文答案" style="flex:1;min-width:200px;padding:.45rem .6rem;border:1px solid var(--line);border-radius:var(--radius-sm);background:var(--paper-subtle);color:var(--ink)">
        <button class="button" type="button" id="quiz-submit">提交</button>
      </div>`;
    } else {
      body = `<div class="opts">${q.options.map((o, oi) => `<button class="opt" type="button" data-opt="${'ABCD'[oi]}"><span class="opt-key">${'ABCD'[oi]}</span><span class="opt-body">${esc(o)}</span></button>`).join('')}</div>`;
    }
    main.innerHTML = `
      <div class="quiz-bar">
        <span class="label">第 ${quiz.i + 1} / ${quiz.items.length} 题</span>
        <span class="tag">Unit ${q.chapter.slice(1)} · ${esc(q.kind || '')}</span>
        <span class="quiz-score">已答对 <b>${quiz.correct}</b></span>
        <button class="quiz-reset" type="button" id="quiz-quit">退出</button>
      </div>
      <div class="q-card" id="quiz-card">
        <div class="q-head"><span class="q-no">${quiz.i + 1}</span><p class="q-text">${esc(q.q)}</p></div>
        ${body}
        <div class="q-explain" id="quiz-explain" hidden></div>
        <div style="margin-top:.8rem;display:flex;gap:8px"><button class="button" type="button" id="quiz-next" hidden>下一题</button></div>
      </div>
      <div class="quiz-bar" style="justify-content:space-between"><span class="label" id="quiz-progress">进度 ${pct}%</span><span class="label">${quiz.items.length - quiz.i - 1} 题待答</span></div>`;
    if (q.type === 'fill') {
      const input = $('#quiz-fill');
      if (input) { input.focus(); input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); submitFill(); } }); }
      const sb = $('#quiz-submit'); if (sb) sb.addEventListener('click', submitFill);
    } else {
      $$('#quiz-card .opt').forEach((b) => b.addEventListener('click', () => chooseOpt(b)));
    }
    if (previous) {
      if (q.type === 'fill') {
        $('#quiz-fill').value = previous.given;
        submitFill();
      } else {
        chooseOpt($('[data-opt="' + previous.given + '"]'));
      }
    }
    const qb = $('#quiz-quit'); if (qb) qb.addEventListener('click', () => { quiz = null; location.hash = '#quiz'; renderQuizHome(); });
    const nb = $('#quiz-next'); if (nb) nb.addEventListener('click', nextQuiz);
  }

  function judge(q, given) {
    if (q.type === 'fill') {
      const norm = s => String(s || '').normalize('NFKC').toLowerCase().replace(/’/g, "'")
        .replace(/[.()]/g, '').replace(/\s+/g, ' ').trim();
      const ok = [q.answer, ...(q.accept || [])].some((a) => norm(a) === norm(given));
      return ok;
    }
    return String(given).toUpperCase() === String(q.answer).toUpperCase();
  }
  function reveal(given, ok) {
    const q = quiz.items[quiz.i];
    if (!quiz.response) {
      quiz.response = { given };
      practice.mark(q, ok);
      if (ok) quiz.correct++; else quiz.wrong.push({ q, given });
    }
    quiz.answered = true;
    $('.quiz-score b').textContent = quiz.correct;
    $('#quiz-progress').textContent = '进度 ' + Math.round(100 * (quiz.i + 1) / quiz.items.length) + '%';
    const ex = $('#quiz-explain');
    if (ex) {
      ex.hidden = false;
      ex.innerHTML = `<b>${ok ? '回答正确' : '正确答案：' + esc(q.answer)}</b><span class="q-why">${esc(q.explain || '')}</span>`;
    }
    const nb = $('#quiz-next');
    if (nb) { nb.hidden = false; nb.textContent = quiz.i === quiz.items.length - 1 ? '查看成绩' : '下一题（Enter）'; nb.focus(); }
  }
  function chooseOpt(btn) {
    if (quiz.answered) return;
    const q = quiz.items[quiz.i];
    const key = btn.dataset.opt;
    const ok = judge(q, key);
    $$('#quiz-card .opt').forEach((b) => {
      b.disabled = true;
      if (b.dataset.opt === q.answer) b.classList.add('is-correct');
    });
    if (!ok) btn.classList.add('is-wrong');
    reveal(key, ok);
  }
  function submitFill() {
    if (quiz.answered) return;
    const input = $('#quiz-fill');
    if (!input || !input.value.trim()) { if (input) input.focus(); return; }
    const ok = judge(quiz.items[quiz.i], input.value);
    input.disabled = true;
    reveal(input.value, ok);
  }
  function nextQuiz() {
    if (!quiz.answered) return;
    if (quiz.i === quiz.items.length - 1) return finishQuiz();
    quiz.i++;
    quiz.response = null;
    quiz.answered = false;
    renderQuizQuestion();
    window.scrollTo(0, 0);
  }
  function finishQuiz() {
    const seconds = Math.round((Date.now() - quiz.startedAt) / 1000);
    const rec = { at: Date.now(), correct: quiz.correct, total: quiz.items.length, seconds };
    saveHistory(rec);
    const wrong = quiz.wrong;
    window.scrollTo(0, 0);
    main.innerHTML = `
      <section class="quiz-hero">
        <p class="hero-eyebrow">Result</p>
        <h1>本轮成绩：${quiz.correct} / ${quiz.items.length}</h1>
        <p>正确率 <b>${Math.round(quiz.correct / quiz.items.length * 100)}%</b> · 用时 <b>${fmtTime(seconds)}</b></p>
        <div class="qh-actions">
          <button class="button" type="button" id="quiz-again" style="background:var(--primary);color:var(--paper);border-color:var(--primary)">再抽一轮</button>
          <a href="#quiz" class="button" id="quiz-back">返回测验首页</a>
        </div>
      </section>
      <div class="section-head"><h2>错题回看</h2><span class="section-note">${wrong.length ? wrong.length + ' 题' : '全对'}</span></div>
      ${wrong.length ? wrong.map((w) => `
        <div class="q-card">
          <div class="q-head"><span class="q-no">${esc(w.q.kind || '')}</span><p class="q-text">${esc(w.q.q)}</p></div>
          <div class="q-explain" style="display:block"><b>你的答案：${esc(w.given || '（未答）')}　正确答案：${esc(w.q.answer)} ${esc(w.q.options?.["ABCD".indexOf(w.q.answer)] || "")}</b> · <a href="#u-${w.q.chapter}/${w.q.kind === '短语' ? 'phrases' : 'words'}">复习本单元</a><span class="q-why">${esc(w.q.explain || '')}</span></div>
        </div>`).join('') : '<div class="topic"><div class="topic-body"><p>这一轮全部答对，可以直接去 <a href="#cet4">四级专区</a> 练听力了。</p></div></div>'}`;
    practice.review(wrong.map(w => w.q), startQuiz);
    const again = $('#quiz-again');
    if (again) again.addEventListener('click', startQuiz);
    const back = $('#quiz-back');
    if (back) back.addEventListener('click', (e) => { e.preventDefault(); quiz = null; location.hash = '#quiz'; renderQuizHome(); });
    quiz = null;
  }

  /* ---------------- 搜索 ---------------- */
  const searchIndex = [];
  function buildIndex() {
    UNITS.forEach((u) => {
      (u.vocab || []).forEach((v, i) => searchIndex.push({ kind: '词汇', title: v.w, sub: (v.pos ? v.pos + ' · ' : '') + (v.zh || ''), text: v.w + ' ' + (v.zh || ''), href: '#u-' + u.id + '/word-' + i, where: 'Unit ' + u.no + ' ' + (u.titleZh || u.title) }));
      (u.phrases || []).forEach((p, i) => searchIndex.push({ kind: '短语', title: p.en, sub: p.zh || '', text: p.en + ' ' + (p.zh || ''), href: '#u-' + u.id + '/phrase-' + i, where: 'Unit ' + u.no + ' ' + (u.titleZh || u.title) }));
      for (const r of u.readings) {
        searchIndex.push({ kind: '课文', title: r.title, sub: r.zh.slice(0, 48), text: r.title + ' ' + r.zh, href: '#u-' + u.id + '/texts', where: 'Unit ' + u.no });
      }
      const guide = window.EN_WRITING[u.id];
      const topic = (u.writing || guide).topic;
      searchIndex.push({ kind: '写作', title: topic, sub: guide.bridge, text: '写作 ' + [topic, guide.bridge, ...guide.terms].join(' '), href: '#u-' + u.id + '/writing', where: 'Unit ' + u.no });
      if (u.translation) searchIndex.push({ kind: '翻译', title: '汉译英 · ' + (u.translation.title || u.title), sub: (u.translation.zh || '').slice(0, 40) + '…', text: (u.translation.zh || '') + ' ' + (u.translation.en || ''), href: '#u-' + u.id + '/translation', where: 'Unit ' + u.no });
      const r = R2.find((x) => Number(x.no) === Number(u.no));
      if (r) {
        const seen = new Set();
        r.paras.forEach((p) => (p.text.match(R2_TOKEN) || []).forEach((t) => {
          const k = r2Key(t);
          if (!seen.has(k) && GLOSS[k]) {
            seen.add(k);
            const f = STUDY[u.id].focus.find(item => item.form === k);
            if (f) {
              searchIndex.push({
                kind: '文中用法', title: f.chunk, sub: f.meaning + ' · ' + f.note,
                text: [f.word, f.chunk, f.meaning, f.note].join(' '),
                href: `#u-${u.id}/para-${f.n}`, where: `Unit ${u.no} 第 ${f.n} 段`
              });
            } else {
              searchIndex.push({ kind: '精读词', title: k, sub: (GLOSS[k][0] ? '/' + GLOSS[k][0] + '/ ' : '') + GLOSS[k][1], text: k + ' ' + GLOSS[k][1], href: '#u-' + u.id + '/r2-' + encodeURIComponent(k), where: 'Unit ' + u.no + ' 精读' });
            }
          }
        }));
      }
    });
    (EXAM.sections || []).forEach((s) => searchIndex.push({ kind: '题型', title: s.name, sub: s.score + ' 分 · ' + s.minutes + ' 分钟 · ' + s.scope, text: s.name + ' ' + s.en + ' ' + s.detail + ' ' + (s.tips || []).join(' '), href: '#exam', where: '题型攻略' }));
  }
  function openSearch() {
    const dlg = $('#search-dialog');
    if (!dlg) return;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    const q = $('#search-query'); if (q) { q.value = ''; q.focus(); }
    runSearch('');
  }
  function closeSearch() {
    const dlg = $('#search-dialog');
    if (!dlg) return;
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
  }
  function runSearch(raw) {
    const box = $('#search-results');
    if (!box) return;
    const q = String(raw || '').trim().toLowerCase();
    if (!q) { box.innerHTML = '<p class="muted">输入英文单词或中文释义，比如「sustainable」「可持续」「翻译」。</p>'; return; }
    const hits = searchIndex.filter((it) => it.text.toLowerCase().includes(q)).slice(0, 30);
    if (!hits.length) { box.innerHTML = '<p class="search-empty">没有找到。换个更短的关键词试试。</p>'; return; }
    box.innerHTML = hits.map((h) => `<a href="${esc(h.href)}" data-close-search><span class="sr-title">${esc(h.title)}</span><span class="sr-meta">　${esc(h.where)} · ${esc(h.kind)}</span><div class="sr-snippet">${esc(clip(h.sub, 90))}</div></a>`).join('');
    $$('a[data-close-search]', box).forEach((a) => a.addEventListener('click', () => { closeSearch(); if (location.hash === a.hash) route(); }));
  }
  const clip = (s, n) => (String(s).length > n ? String(s).slice(0, n) + '…' : String(s));

  /* ---------------- 路由 ---------------- */
  function setTab(name) {
    $$('.tabs a').forEach((a) => a.classList.toggle('is-active', a.dataset.tab === name));
  }
  function route() {
    closeR2Pop();
    const hash = (location.hash || '#home').slice(1);
    const [head, arg] = hash.split('/');
    const sidebar = $('#sidebar');
    if (sidebar) sidebar.classList.remove('is-open');
    $('#menu-toggle')?.setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
    if (head === 'exam') { setTab('exam'); markSide(''); renderExam(); return; }
    if (head === 'topics') { setTab('topics'); markSide(''); renderTopics(); return; }
    if (head.startsWith('u-')) { setTab('topics'); renderUnit(head.slice(2), arg); return; }
    if (head === 'cet4') { setTab('cet4'); markSide(''); renderCET4(); return; }
    if (head === 'quiz') { setTab('quiz'); markSide(''); if (!quiz) renderQuizHome(); else renderQuizQuestion(); return; }
    setTab('home'); markSide(''); renderHome();
  }

  /* ---------------- 全局事件 ---------------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest ? e.target : null;
    if (!t) return;
    if (t.closest('#theme-toggle')) toggleTheme();
    if (t.closest('.search-open')) openSearch();
    if (t.closest('#search-close')) closeSearch();
    if (t.closest('#menu-toggle')) { const s = $('#sidebar'); if (s) { s.classList.toggle('is-open'); const b = $('#menu-toggle'); if (b) b.setAttribute('aria-expanded', String(s.classList.contains('is-open'))); } }
    const sayBtn = t.closest('.r2-say');
    if (sayBtn) {
      e.preventDefault();
      if (sayBtn.dataset.say) { speakEn(sayBtn.dataset.say, 0.9); return; }
      if (sayBtn.dataset.sayPara) { const parts = sayBtn.dataset.sayPara.split(':'); speakPara(parts[0], parts[1]); return; }
    }
    const wBtn = t.closest('.r2w, .r2-list-item');
    if (wBtn) { e.preventDefault(); openR2Pop(wBtn); return; }
    const zhBtn = t.closest('.r2-zh-toggle');
    if (zhBtn) { e.preventDefault(); toggleR2Zh(zhBtn); return; }
    if (t.closest('.r2-pop-close')) { closeR2Pop(); return; }
    if (r2Pop && !r2Pop.hidden && !t.closest('.r2-pop')) closeR2Pop();
  });
  window.addEventListener('scroll', () => closeR2Pop(), true);
  window.addEventListener('resize', () => closeR2Pop());
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => { r2VoicePicked = true; };
  }
  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'search-query') runSearch(e.target.value);
  });
  document.addEventListener('keydown', (e) => {
    if (e.isComposing) return;
    const dlg = $('#search-dialog');
    if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test((e.target.tagName || ''))) { e.preventDefault(); openSearch(); return; }
    if (e.key === 'Escape') { if (r2Pop && !r2Pop.hidden) closeR2Pop(); if (dlg && dlg.hasAttribute('open')) closeSearch(); return; }
    if (dlg && dlg.open) {
      if (e.key === 'Enter' && !e.isComposing && e.target.id === 'search-query') {
        e.preventDefault();
        $('#search-results a')?.click();
      }
      return;
    }
    if (location.hash === '#quiz' && quiz) {
      const q = quiz.items[quiz.i];
      if (!quiz.answered && q && q.type !== 'fill') {
        const idx = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
        if (idx != null) { const b = $$('#quiz-card .opt')[idx]; if (b) chooseOpt(b); }
      }
      if (e.key === 'Enter' && quiz.answered && !e.target.closest('button, a')) { e.preventDefault(); nextQuiz(); }
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      if (/^(INPUT|TEXTAREA)$/.test((e.target.tagName || ''))) return;
      const m = /^#u-([^/]+)/.exec(location.hash);
      if (m) {
        const idx = UNITS.findIndex((u) => u.id === m[1]);
        const nxt = UNITS[idx + (e.key === 'ArrowRight' ? 1 : -1)];
        if (nxt) location.hash = '#u-' + nxt.id + '/' + sectionFor(location.hash.split('/')[1]);
      }
    }
  });
  window.addEventListener('hashchange', route);

  function boot() {
    buildSidebar();
    buildIndex();
    syncThemeUi();
    route();

  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
