// 在仓库根目录执行 node tools/check_bank.cjs，无需安装 npm 包。
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const katex = require('../assets/vendor/katex/katex.min.js');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');

const window = {};
for (const [, file] of read('index.html').matchAll(/src="(data\/[^?"]+)/g)) {
  vm.runInNewContext(read(file), { window }, { filename: file });
}
const { LA_EXAMPLES: questions, LA_ALIASES: aliases, COURSE_GUIDE: guide } = window;
const byId = new Map(questions.map(e => [e.id, e]));
const resolve = id => byId.get(aliases[id] || id);
assert.equal(byId.size, questions.length);
assert.equal(questions.filter(q => q.kind === 'exam').length, 347);
assert.equal(questions.filter(q => q.kind === 'practice').length, 5);
for (const [id, target] of Object.entries(aliases)) {
  assert(!byId.has(id) && byId.has(target), id);
}
for (let n = 1; n <= 150; n++) assert(resolve('ex-' + n), 'ex-' + n);

const records = JSON.parse(read('tools/workbench_source/exercises_all.json'));
assert.equal(new Set(records.map(r => r.id)).size, 353);
for (const r of records) {
  const e = resolve('w-' + r.id.replaceAll('.', '-'));
  assert(e && e.kind === 'exam', r.id);
  assert.equal(e.chapter, 'ch' + r.id[0]);
  const source = r.origin_ref.split('·')[0];
  if (e.no === r.id) {
    assert(e.source.includes(source), r.id);
    assert.equal(e.pages.ex, r.page_ex);
    assert.equal(e.pages.sol, r.page_sol);
  } else {
    const ref = e.alsoIn.split('；').find(s => s.startsWith(r.id + ' · '));
    assert(ref?.includes(source) && ref.includes(r.page_ex + ' / ' + r.page_sol), r.id);
  }
}

let count = 0;
function formulas(id, value) {
  const text = value.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>');
  assert(!/[\x00\x08]|\\hline|\\leftarrow\s*\\leftarrow/.test(text), id);
  const rest = text.replace(/(\${1,2})([\s\S]*?)\1/g, (_, delimiter, math) => {
    assert(math.trim() && !math.includes('$'), id);
    katex.renderToString(math, { strict: false, throwOnError: true, displayMode: delimiter === '$$' });
    count++;
    return '';
  });
  assert(!rest.includes('$'), id);
}
const codes = new Set(window.LA_LCODES.map(c => c.code));
assert.equal(codes.size, 60);
for (const q of questions) {
  for (const tag of [q.lmain, ...(q.lsub || [])]) assert(codes.has(tag.code), q.id);
  for (const field of ['question', 'answer', 'explain']) {
    assert(q[field]?.trim(), q.id);
    formulas(q.id, q[field]);
  }
}
for (const ch of window.LA_CHAPTERS) {
  const { worked, example } = guide.chapters[ch.id];
  const sample = resolve(worked.id);
  assert.equal(sample.chapter, ch.id);
  assert.equal(resolve(example).chapter, ch.id);
  assert.notEqual(sample.id, resolve(example).id);
  for (const line of [worked.why, ...worked.steps.flat(), ...worked.extra]) formulas(ch.id, line);
  for (const t of ch.topics) {
    assert(guide.lessons[t.id], t.id);
    for (const [, id] of t.html.matchAll(/href="#(?:e-)?((?:ex|w)-[\d-]+)"/g)) assert(resolve(id), id);
  }
}
console.log(`通过检查的题源 ${records.length} 条，题卡 ${questions.length} 道，公式 ${count} 段。`);
