/* Each course keeps its own queue. Only question IDs are persisted. */
function createPractice({ key, chapters, kinds, shuffle, bank, topicSuffix }) {
  const filter = { chapter: '', section: '', level: '', origin: '', kind: '', size: '20', mode: 'all' };
  let previous = new Set();
  let saved = true;
  function read() {
    try {
      const entries = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(entries) ? entries : []);
    } catch { saved = false; return new Set(); }
  }
  let wrong = read();

  function mark(q, ok) {
    if (saved) wrong = read();
    if (ok) wrong.delete(q.id);
    else wrong.add(q.id);
    try { localStorage.setItem(key, JSON.stringify([...wrong])); }
    catch { saved = false; }
  }

  function matching(pool) {
    return pool.filter(q => bank.match(q, filter));
  }

  function draw(pool) {
    const selected = matching(pool).filter(q => filter.mode !== 'wrong' || wrong.has(q.id));
    const size = Math.min(selected.length, Number(filter.size) || selected.length);
    // 每种难度先抽上一轮没做过的题，优先让一组题覆盖不同来源。
    const order = list => [
      ...shuffle(list.filter(q => !previous.has(q.id))),
      ...shuffle(list.filter(q => previous.has(q.id)))
    ];
    const stages = [1, 2, 3].map(level => {
      const list = order(selected.filter(q => q.level === level));
      const first = list.findIndex(q => q.origin === (level === 2 ? 'exam' : 'mock') && !previous.has(q.id));
      if (first > 0) list.unshift(...list.splice(first, 1));
      return list;
    });
    const items = [];
    const cycle = [0, 1, 2, 0, 1];
    for (let i = 0; items.length < size; i++) {
      const q = stages[cycle[i % cycle.length]].shift();
      if (q) items.push(q);
    }
    previous = new Set(items.map(q => q.id));
    return items.sort((a, b) => a.level - b.level);
  }

  function mount(pool) {
    if (saved) wrong = read();
    const box = document.getElementById('practice-controls');
    const start = document.getElementById('quiz-start');
    box.innerHTML = `
      <div class="practice-filters">
        <label>范围<select name="chapter"></select></label>
        <label>小节<select name="section"></select></label>
        <label>来源<select name="origin"></select></label>
        <label>难度<select name="level"></select></label>
        <label>题型<select name="kind"></select></label>
        <label>题量<select name="size"></select></label>
      </div>
      <div class="practice-actions">
        <button type="button" class="practice-wrong" aria-pressed="false"></button>
        <span aria-live="polite" class="practice-count"></span>
      </div>
      <small></small>`;
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.textContent = '清空筛选';
    reset.className = 'practice-reset';
    reset.onclick = () => { chooseChapter(''); mount(pool); };
    const actions = box.querySelector('.practice-actions');
    const retry = box.querySelector('button');
    const count = box.querySelector('.practice-count');
    actions.prepend(start);
    actions.append(reset);
    function refresh() {
      const list = matching(pool);
      const errors = list.filter(q => wrong.has(q.id)).length;
      const reviewing = filter.mode === 'wrong';
      const n = reviewing ? errors : list.length;
      retry.textContent = `错题重练（${errors}）`;
      retry.setAttribute('aria-pressed', String(reviewing));
      retry.disabled = !errors && !reviewing;
      start.textContent = reviewing ? '开始重练' : '开始练习';
      start.disabled = n === 0;
      count.textContent = n ? `共 ${n} 题 · 本轮 ${Math.min(n, Number(filter.size) || n)} 题` :
        reviewing ? '当前范围没有错题，取消错题重练即可正常抽题。' : '该范围没有此类题目，请更换筛选条件。';
      box.querySelector('small').textContent = '答错自动加入错题，答对自动移出。' +
        (saved ? '错题仅保存在本机浏览器。' : '当前浏览器无法保存，错题仅在本页有效。');
    }
    const options = {
      chapter: [['', '全部章节'], ...chapters.map(c => [c.id, c.no + ' · ' + (c.titleZh || c.title)])],
      origin: [['', '全部来源'], ...Object.entries(bank.origins)],
      level: [['', '由浅入深'], ...Object.entries(bank.levels)],
      kind: [['', '全部题型'], ...Object.entries(kinds)],
      size: [['5', '5 题'], ['10', '10 题'], ['20', '20 题'], ['0', '全部']]
    };
    function updateSections() {
      const section = box.querySelector('[name=section]');
      section.replaceChildren(new Option('全部小节', ''));
      const chapter = chapters.find(c => c.id === filter.chapter);
      section.disabled = !chapter;
      for (const t of chapter?.topics || []) section.add(new Option(t.no + ' ' + t.title + topicSuffix(t.id), t.id));
      section.value = filter.section;
    }
    updateSections();
    for (const select of box.querySelectorAll('select')) {
      for (const [value, text] of options[select.name] || []) select.add(new Option(text, value));
      select.value = filter[select.name];
      select.onchange = () => {
        filter[select.name] = select.value;
        if (select.name === 'chapter') { filter.section = ''; updateSections(); }
        refresh();
      };
    }
    retry.onclick = () => {
      filter.mode = filter.mode === 'wrong' ? 'all' : 'wrong';
      refresh();
    };
    refresh();
  }

  function review(items, start) {
    const again = document.getElementById('quiz-again');
    if (!items.length || !again) return;
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = again.className;
    retry.textContent = `重做本轮错题（${items.length}）`;
    retry.onclick = () => start(shuffle(items));
    again.before(retry);
  }
  function chooseChapter(chapter, section = '', origin = '', level = '') {
    Object.assign(filter, { chapter, section, origin, level, kind: '', size: chapter ? '5' : '20', mode: 'all' });
  }
  return { mark, mount, draw, review, chooseChapter };
}
