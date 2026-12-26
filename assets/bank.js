/* 例题库和逐题练习共用题号。原题、解析与考点出处仍由原数据维护。 */
(function (w) {
  'use strict';
  const topics = new Map(w.LA_CHAPTERS.flatMap(c => c.topics.map(t => [t.id, t])));
  const sectionOf = new Map();
  [
    [2, 3, 3, 5, 4, 4, 5, 6],
    [1, 2, 1, 3, 4, 3, 5, 5, 5, 6, 5, 6],
    [2, 3, 4, 4],
    [2, 2, 3, 4, 4, 5],
    [1, 1, 2, 3, 3],
    [1, 1, 1, 2, 3, 3],
    [1, 1, 2, 3, 3, 3, 4, 4, 4, 5, 5],
    [1, 2, 3, 3],
    [1, 2, 3, 4]
  ].forEach((sections, i) => sections.forEach(n => {
    sectionOf.set('L' + (sectionOf.size + 1), `${i + 1}-${n}`);
  }));

  const levels = { 1: '基础', 2: '典型', 3: '提高' };
  const origins = { exam: '历年真题', variant: '原创变式', quiz: '原有自测', practice: '补充练习' };

  // 只将带完整四个选项的单选题和单一整数结果交给自动判分。
  function format(e) {
    const text = e.answer.replace(/<[^>]*>/g, '').trim();
    if (/^[A-D]$/.test(text)) {
      const parts = e.question.replace(/^<p>|<\/p>$/g, '').split(/(?:<br>|\s)+[A-D]\./);
      if (parts.length === 5 && parts.every(Boolean) && !parts.some(p => /<\/?p>/.test(p))) {
        return { kind: 'mcq', q: parts[0], options: parts.slice(1), answer: 'ABCD'.indexOf(text) };
      }
    }
    const number = text.match(/^\$(?:(?:[a-z]+|r\([AB]\)|\|[AB]\||D)=)?(-?\d+)\$$/);
    if (number && (e.question.includes('___') || e.question.includes('当'))) {
      return { kind: 'fill', q: e.question, answer: number[1], accept: [text.slice(1, -1)] };
    }
    return { kind: 'self', q: e.question, answer: e.answer };
  }

  function source(e) {
    return {
      id: e.id, chapter: e.chapter, no: e.no, origin: e.kind, level: w.LA_LEVELS[e.no],
      section: sectionOf.get(e.lmain.code), example: e, explain: e.explain, ...format(e)
    };
  }

  function original(item) {
    const variant = !!item.section;
    const [, ch, n] = item.id.split('-');
    const section = item.section || ch + '-' + w.LA_QUIZ_SECTIONS[ch - 1][n - 1];
    const origin = variant ? 'variant' : 'quiz';
    const no = variant ? '变式 ' + item.id.slice(2) : '自测 ' + ch + '-' + n;
    const chapter = 'ch' + ch;
    const kind = item.kind || 'fill';
    const optionList = (item.options || []).map((o, i) => `<div>${'ABCD'[i]}. ${o}</div>`).join('');
    const answer = kind === 'mcq' ? 'ABCD'[item.answer] + '. ' + item.options[item.answer]
      : kind === 'tf' ? (item.answer ? '正确' : '错误') : item.answer;
    const example = {
      id: item.id, chapter, no, kind: origin, title: topics.get(section).title,
      question: (kind === 'tf' ? '判断正误　' : '') + item.q + optionList,
      answer, explain: item.explain
    };
    return { ...item, kind, chapter, section, no, origin, level: item.level || 1, example };
  }

  const items = [...w.LA_EXAMPLES.map(source), ...w.LA_QUIZ.map(original), ...w.LA_VARIANTS.map(original)];
  const byId = new Map(items.map(q => [q.id, q]));
  const match = (q, f) => ['chapter', 'section', 'origin', 'level', 'kind']
    .every(k => !f[k] || String(q[k]) === String(f[k]));
  w.LA_BANK = { items, byId, levels, origins, match };
})(window);
