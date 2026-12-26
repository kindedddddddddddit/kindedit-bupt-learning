/* Each course keeps its own queue. Only question IDs are persisted. */
function createPractice({ key, chapters, kinds, shuffle, quota }) {
  const filter = { chapter: '', kind: '', size: '20', mode: 'all' };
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
    return pool.filter(q => (!filter.chapter || q.chapter === filter.chapter) &&
      (!filter.kind || q.kind === filter.kind));
  }

  function draw(pool) {
    const selected = matching(pool).filter(q => filter.mode !== 'wrong' || wrong.has(q.id));
    const size = Math.min(selected.length, Number(filter.size) || selected.length);
    // Give unseen questions priority while keeping the original 20-question mix.
    const fresh = shuffle(selected.filter(q => !previous.has(q.id)));
    const repeat = shuffle(selected.filter(q => previous.has(q.id)));
    const ordered = fresh.concat(repeat);
    let items = [];
    if (quota && size === 20 && !filter.kind) {
      for (const [kind, n] of Object.entries(quota)) {
        items.push(...ordered.filter(q => q.kind === kind).slice(0, n));
      }
    }
    const used = new Set(items.map(q => q.id));
    items.push(...ordered.filter(q => !used.has(q.id)).slice(0, size - items.length));
    previous = new Set(items.map(q => q.id));
    return shuffle(items);
  }

  function mount(pool) {
    if (saved) wrong = read();
    const box = document.getElementById('practice-controls');
    const start = document.getElementById('quiz-start');
    box.innerHTML = `
      <div class="practice-filters">
        <label>范围<select name="chapter"></select></label>
        <label>题型<select name="kind"></select></label>
        <label>题量<select name="size"></select></label>
      </div>
      <div class="practice-actions">
        <button type="button" class="practice-wrong" aria-pressed="false"></button>
        <span aria-live="polite" class="practice-count"></span>
      </div>
      <small></small>`;
    const actions = box.querySelector('.practice-actions');
    const retry = box.querySelector('button');
    const count = box.querySelector('.practice-count');
    actions.prepend(start);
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
      kind: [['', '全部题型'], ...Object.entries(kinds)],
      size: [['5', '5 题'], ['10', '10 题'], ['20', '20 题'], ['0', '全部']]
    };
    for (const select of box.querySelectorAll('select')) {
      for (const [value, text] of options[select.name]) select.add(new Option(text, value));
      select.value = filter[select.name];
      select.onchange = () => { filter[select.name] = select.value; refresh(); };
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
  function chooseChapter(chapter) {
    Object.assign(filter, { chapter, kind: '', size: '5', mode: 'all' });
  }
  return { mark, mount, draw, review, chooseChapter };
}
