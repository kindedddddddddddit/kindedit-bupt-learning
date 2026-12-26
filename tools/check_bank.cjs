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
