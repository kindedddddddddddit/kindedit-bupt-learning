/* 原题和测验只有一个 ID。来源、难度、判分方式彼此独立。 */
(function (w) {
  'use strict';
  const levels = { 1: '基础', 2: '典型', 3: '提高' };
  const origins = { exam: '历年真题', mock: '原创模拟', book: '课件例题', quiz: '随堂练习', training: '编程训练', review: '章节与推演练习' };
  const items = [];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const para = s => `<p>${esc(s)}</p>`;
  const code = s => `<pre class="code" data-lang="cpp"><code>${esc(s)}</code></pre>`;
  const raw = new Map(w.CPP_EXAMPLES.map(e => [e.id, e]));
  const topics = new Map(w.CPP_CHAPTERS.flatMap(c => c.topics.map(t => [t.id, t.title])));
  const choices = options => `<ol class="opt-list">${options.map((o,i) => `<li><b>${"ABCD"[i]}.</b> ${o}</li>`).join('')}</ol>`;

  function add(example, origin, level, ids, quiz) {
    const { id, chapter, no } = example;
    const e = { ...example, topics: ids, origin, level };
    items.push({
      id, chapter, no, origin, level, topics: ids, section: ids[0], example: e,
      source: [origins[origin], no, example.source].filter(Boolean).join(' · '),
      html: e.question, answer: e.answer, kind: 'self', explain: e.explain || '', accept: [],
      ...quiz
    });
  }

  // 题集里分开编号的小问也必须能单独作答。
  function context(e) {
    const shared = {
      'ex-250': '类 a1 的两个 int 成员是 x、y。要求默认构造时将它们同时置零。请补全一条语句。',
      'ex-252': 'ob2 是已经构造好的 b1 对象，b1 公有继承 a1。两类都没有自定义复制构造函数，数据成员均为 int。普通构造函数和析构函数会打印消息。只判断这条语句执行时的输出。',
      'ex-105': '沿用试题的简化模型，c1 是函数内的普通局部对象，int 占 4 字节，类不含额外填充，自动存储对象放在栈上。',
      'ex-73': '按原卷所用的 Windows 数据模型作答。',
      'ex-167': '题面沿用了其他语言的访问修饰符写法。这里仅判断成员函数的重载签名，按 C++ 的 public: 和 private: 分区理解，省略函数体。',
      'ex-99': '按原题意手推。假设已将入口改为 int main()，补上必要头文件、标准命名空间及函数声明。'
    };
    if (e.id === 'ex-271' || e.id === 'ex-272') {
      return raw.get('ex-270').question.match(/<pre[\s\S]*?<\/pre>/)[0] + e.question;
    }
    if (e.id === 'ex-228') return e.question.replace('int f1(int x, int y);', '');
    return (shared[e.id] ? para(shared[e.id]) : '') + e.question;
  }

  const training = {
    'practice-loop': ['3-6', '3-4', '3-5'],
    'practice-array-index': ['4-1', '4-1', '4-1'],
    'practice-parameters': ['6-8', '6-5', '6-8'],
    'practice-template': ['5-13', '5-13', '5-13'],
    'practice-objects': ['7-6', '7-10', '7-10'],
    'practice-dispatch': ['8-3', '8-8', '8-8']
  };
  for (const e of raw.values()) {
    if (e.kind === 'practice') {
      const tasks = [...e.question.matchAll(/<h4>(.*?)<\/h4>([\s\S]*?)<details><summary>.*?<\/summary><div class="answer">([\s\S]*?)<\/div><\/details>/g)];
      tasks.forEach(([, title, stem, answer], i) => {
        const section = training[e.id][i];
        const intro = i === 1 && e.id === 'practice-loop' ? tasks[0][2] : '';
        add({ id: i ? e.id + '-' + (i+1) : e.id, chapter: e.chapter, no: '训练 ' + (i+1) + '/3',
          title, question: intro + stem, answer, group: e.id }, 'training',
          i === 2 ? 3 : 2, [...new Set([section, ...e.topics])]);
      });
      continue;
    }
    const [level, ...ids] = w.CPP_CLASSIFY[e.id];
    const question = context(e);
    const z = e.quiz;
    add({ ...e, question }, e.kind === 'exam' ? 'exam' : 'book', level, ids, z && {
      kind: z.type, answer: z.answer, accept: z.accept || [], options: z.options?.map(esc),
      html: z.stem ? para(z.stem) : question.replace(/<ol class="opt-list">[\s\S]*?<\/ol>/g, ''),
      explain: z.stem ? para('本次只核对第一个空，完整程序和其余小问见原题。') : e.explain
    });
  }
  for (const q of w.CPP_QUIZ) {
    const [level, ...ids] = w.CPP_CLASSIFY[q.id];
    const html = /<(p|pre|div|ul|ol)\b/i.test(q.q) ? q.q : `<p>${q.q}</p>`;
    const no = q.id.replace('cpp-extra-', '补充 ').replace(/^q/, '自测 ');
    add({ ...q, no, title: topics.get(ids[0]), question: html + choices(q.options),
      answer: `${'ABCD'[q.answer]}. ${q.options[q.answer]}` }, 'quiz', level, ids,
      { kind: 'mcq', html, options: q.options, answer: q.answer });
  }

  for (const item of w.CPP_MOCK) {
    const { id, section, level, title, answer } = item;
    const options = item.options?.map(esc);
    const html = item.code
      ? para('写出运行输出。按 C++17 计算，已包含所需标准头文件并使用标准命名空间。多个结果用空格分隔。') + code(item.code)
      : para(item.stem);
    add({ id, no: '模拟 ' + id.slice(5), chapter: 'ch' + section[0], title,
      question: html + (options ? choices(options) : ''),
      answer: options ? 'ABCD'[answer] + '. ' + options[answer] : `<samp>${esc(answer)}</samp>`,
      explain: para(item.explain) }, 'mock', level, [section],
      { kind: options ? 'mcq' : 'fill', html, options, answer });
  }

  const tasks = ['1-3', '2-4', '3-6', '4-3', '5-8', '6-2', '7-7', '8-6'];
  for (const [chapter, g] of Object.entries(w.COURSE_GUIDE.chapters)) {
    const n = Number(chapter.slice(2));
    add({ id: 'end-' + chapter, chapter, title: g.focus, no: '章末 ' + n,
      question: para(g.task), answer: para(g.solution) }, 'review', [5,6].includes(n) ? 3 : 2, [tasks[n-1]]);
  }
  for (const [section, t] of Object.entries(w.CPP_TRACES)) {
    add({ id: 'change-' + section, chapter: 'ch' + section[0], no: '推演 ' + section,
      title: t.title, question: para(t.context) + code(t.code) + para(t.task),
      answer: para(t.answer), trace: section }, 'review',
    ['5-8','5-9','7-5','7-6','8-4','8-8'].includes(section) ? 3 : 2, [section]);
  }

  const byId = new Map(items.map(q => [q.id, q]));
  const match = (q, f) => ['chapter', 'section', 'origin', 'level', 'kind']
    .every(k => !f[k] || String(q[k]) === String(f[k]));
  w.CPP_BANK = { items, byId, levels, origins, match };
})(window);
