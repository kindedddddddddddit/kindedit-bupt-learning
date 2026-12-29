// 在项目目录执行 node tools/check_bank.cjs，无需安装依赖。
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const window = {};
for (const [, file] of read('index.html').matchAll(/src="((?:data\/[^?"]+|assets\/bank\.js))[^"]*"/g)) {
  vm.runInNewContext(read(file), { window }, { filename: file });
}
const { items, byId, levels, origins, match } = window.CPP_BANK;
const topics = new Set(window.CPP_CHAPTERS.flatMap(c => c.topics.map(t => t.id)));
const count = (key, value) => items.filter(q => q[key] === value).length;
assert.equal(topics.size, 71);
assert.equal(items.length, byId.size);
assert.equal(count('origin', 'exam'), 262);
assert.equal(count('origin', 'training'), 3 * window.CPP_EXAMPLES.filter(x => x.kind === 'practice').length);
assert.equal(count('origin', 'review'), Object.keys(window.CPP_TRACES).length + window.CPP_CHAPTERS.length);
assert.equal(count('origin', 'mock'), window.CPP_MOCK.length);
assert.equal(count('origin', 'quiz'), window.CPP_QUIZ.length);
for (const id of Object.keys(window.CPP_BOOK_NUMBERS)) assert(byId.has(id), id);
for (const item of [...window.CPP_EXAMPLES, ...window.CPP_QUIZ, ...window.CPP_MOCK]) {
  assert(byId.has(item.id), item.id);
}
for (const q of items) {
  const { id, chapter, section, origin, level, kind } = q;
  assert(levels[level] && origins[origin], id);
  assert.equal(chapter, 'ch' + section.split('-')[0], id);
  assert(q.topics.length && q.topics.every(t => topics.has(t)), id);
  assert(q.html.trim() && q.example.answer?.trim() && !/<details|class="answer"/.test(q.html), id);
  assert(match(q, { chapter, section, origin, level: String(level), kind }), id);
  assert(!match(q, { origin: 'unknown' }), id);
  if (kind === 'mcq') {
    assert(q.options.length && Number.isInteger(q.answer) && q.options[q.answer], id);
    assert(!q.html.includes('opt-list'), id);
  } else if (kind === 'tf') assert.equal(typeof q.answer, 'boolean', id);
  else if (kind === 'fill') assert(String(q.answer).trim().length, id);
  else assert.equal(kind, 'self', id);
}
for (const section of topics) assert(items.some(q => match(q, { section })), section);
console.log(`${items.length} 道，覆盖 ${topics.size} 节，含 ${count('origin','mock')} 道模拟，${count('kind','self')} 道自核。`);

// 目录节号不等于教材节号。范围只作标注，原来的筛选条件仍能命中该题。
const { topics: marked, questions, deep } = window.CPP_SCOPE;
for (const key of Object.keys(marked)) assert(topics.has(key), key);
for (const [id, note] of Object.entries(questions)) {
  assert(byId.has(id) && note.reason && ['本次不考','部分不考'].includes(note.label), id);
  assert(items.filter(q => match(q, {})).includes(byId.get(id)), id);
}
for (const id of ['ex-240','q608','q609','q708','q807','ex-268','mock-24','mock-27','mock-31',
  'mock-33','mock-41','change-7-6','practice-template-2','end-ch8']) {
  assert.equal(questions[id]?.label, '本次不考', id);
}
for (const id of ['q602','ex-71','ex-106','ex-124','ex-264','mock-32','end-ch7']) {
  assert.equal(questions[id]?.label, '部分不考', id);
}
for (const id of ['ex-19','ex-29','ex-51','ex-179','mock-18','mock-22','mock-23','mock-51',
  'q610','change-6-4','change-6-9','practice-parameters','practice-parameters-2','practice-parameters-3']) {
  assert(byId.has(id) && !questions[id], id);
}
for (const section of ['6-4','6-5','6-7','7-8','8-5']) assert.equal(marked[section].label, '部分不考');
for (const section of ['5-13','6-10','7-5','7-9','7-10','8-3','8-6','8-8']) {
  assert.equal(marked[section].label, '本次不考');
}
assert.equal(new Set(deep.map(m => m.id)).size, 13);
assert.equal(new Set(deep.map(m => m.deep)).size, 13);
assert.deepEqual(Array.from(deep, m => m.page), [9,11,47,50,80,82,117,118,119,120,150,153,156]);
for (const m of deep) {
  const q = byId.get(m.id);
  assert(!questions[m.id] && m.method && q.origin === 'mock' && ['mcq','fill'].includes(q.kind), m.id);
}
assert.deepEqual([1,2,3,4,5].map(n => deep.filter(m => m.section[0] === String(n)).length), [2,2,2,4,3]);
assert.equal(byId.get('ex-102').answer, 3);
assert.equal(byId.get('ex-109').answer, 1);
console.log(`范围标注 ${Object.keys(questions).length} 道，前五章专题 ${deep.length} 道。`);
