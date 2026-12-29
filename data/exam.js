/* 历年期末真题（来源：扫描件转录，仅收录辨认清晰、题目完整的题目；每道题均附简答与解析） */
window.CPP_EXAMPLES = (window.CPP_EXAMPLES || []).concat([
  {
    id: 'ex-25', no: '真 1', chapter: 'ch2', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题",
    title: "假设 int a=1, b=2;则表达式 (++…",
    quiz: {"type": "fill", "answer": "未定义行为", "qtype": "填空"},
    question: "<p>假设 int a=1, b=2;则表达式 (++a/b)*b-- 的值为<b class=\"blank\">____</b>。</p>",
    answer: "<p>标准 C++ 中是未定义行为。</p>",
    explain: "<p>乘法没有规定两个操作数的求值顺序。左侧除法读取 b，右侧 b-- 修改同一个 b，这两项之间没有定序关系。若题目本意是先做除法，需要将除法单独写在前一条语句中，再在下一条语句里乘以 b--，该改写的结果才是 2。</p>"
  },
  {
    id: 'ex-26', no: '真 2', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题",
    title: "复制构造函数使用____作为形式参数",
    quiz: {"type": "fill", "answer": "对象的引用", "qtype": "填空"},
    question: "<p>复制构造函数使用<b class=\"blank\">____</b>作为形式参数。</p>",
    answer: "<p>同类型对象的引用（写作 const X&amp;）</p>",
    explain: "<p>复制构造函数的原型是 X(const X&amp;)，形参是本类对象的引用。用引用是为了避免传参时再复制一次；加 const 才能接收常对象和临时对象。</p>"
  },
  {
    id: 'ex-27', no: '真 3', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题",
    title: "通过C++语言中的____机制",
    quiz: {"type": "fill", "answer": "继承", "qtype": "填空"},
    question: "<p>通过C++语言中的<b class=\"blank\">____</b>机制，可以从现存类中构建其子类。</p>",
    answer: "<p>继承</p>",
    explain: "<p>继承让新类在已有类的基础上扩充：被继承的类叫基类，新类叫派生类。它是代码复用和「is-a」关系的基础。</p>"
  },
  {
    id: 'ex-28', no: '真 4', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题",
    title: "静态成员函数、友元函数、构造函数和析构函数中",
    quiz: {"type": "fill", "answer": "友元函数", "qtype": "填空"},
    question: "<p>静态成员函数、友元函数、构造函数和析构函数中，不属于成员函数的是<b class=\"blank\">____</b>。</p>",
    answer: "<p>友元函数</p>",
    explain: "<p>友元函数在类外定义，只是被授予访问私有成员的权限，并不是类的成员，调用它也不需要对象；静态成员函数、构造函数、析构函数都是成员函数。</p>"
  },
  {
    id: 'ex-29', no: '真 5', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题",
    title: "在C++程序设计中",
    quiz: {"type": "fill", "answer": "单", "qtype": "填空"},
    question: "<p>在C++程序设计中，建立继承关系倒挂的树应使用<b class=\"blank\">____</b>继承。</p>",
    answer: "<p>单</p>",
    explain: "<p>每个派生类只有一个直接基类时，类层次是一棵「倒挂的树」；如果一个类有多个直接基类（多重继承），层次就成了有向图，不是树。所以对应单继承。</p>"
  },
  {
    id: 'ex-30', no: '真 6', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题 · 题干校订",
    title: "形参作为实参的别名",
    quiz: {"type": "fill", "answer": "引用", "qtype": "填空", "accept": ["引用传递", "按引用"]},
    question: "<p>在 C++ 中，若形参直接作为实参的别名，这种传递方式称为____传递。</p>",
    answer: "<p>引用</p>",
    explain: "<p>例如 void f(int&amp; x) 中的 x 引用实参。若形参写成 int* p，传入的是指针值的副本，虽然能通过 *p 改对象，但指针自身仍按值传递。</p>"
  },
  {
    id: 'ex-31', no: '真 7', chapter: 'ch1', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "编写C++程序一般需经过的几个步骤依次是（ ）",
    quiz: {"type": "mcq", "options": ["编辑、调试、编译、连接", "编辑、编译、连接、运行", "编译、调试、编辑、连接", "编译、编辑、连接、运行"], "answer": 1, "qtype": "选择"},
    question: "<p>编写C++程序一般需经过的几个步骤依次是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 编辑、调试、编译、连接</li><li><b>B.</b> 编辑、编译、连接、运行</li><li><b>C.</b> 编译、调试、编辑、连接</li><li><b>D.</b> 编译、编辑、连接、运行</li></ol>",
    answer: "<p>B．编辑、编译、连接、运行</p>",
    explain: "<p>先在编辑器里写源代码（编辑），编译器把它翻译成目标文件（编译），链接器再把目标文件与库连成可执行文件（连接），最后运行。调试是穿插其间的排错手段，不是固定步骤。</p>"
  },
  {
    id: 'ex-32', no: '真 8', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题",
    title: "采用私有派生方式",
    quiz: {"type": "fill", "answer": "私有", "qtype": "填空"},
    question: "<p>采用私有派生方式，基类的public成员在私有派生类中是<b class=\"blank\">____</b>成员。</p>",
    answer: "<p>私有</p>",
    explain: "<p>私有派生（class B : private A）会把基类 public 和 protected 成员在派生类中都降为 private，基类 private 成员本来就不可访问。</p>"
  },
  {
    id: 'ex-33', no: '真 9', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题",
    title: "对赋值运算符进行重载时",
    quiz: {"type": "fill", "answer": "类成员", "qtype": "填空"},
    question: "<p>对赋值运算符进行重载时，应声明为<b class=\"blank\">____</b>函数。</p>",
    answer: "<p>类成员</p>",
    explain: "<p>赋值运算符 = 只能重载为类的成员函数，不能重载为友元。这样它才有 this 指针，并能返回 *this 支持 a=b=c 这样的连续赋值。</p>"
  },
  {
    id: 'ex-34', no: '真 10', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "决定C++语言中函数的返回值类型的是（ ）",
    quiz: {"type": "mcq", "options": ["return语句中的表达式类型", "调用该函数时系统随机产生的类型", "调用该函数时的主调用函数类型", "在定义该函数时所指定的数据类型"], "answer": 3, "qtype": "选择"},
    question: "<p>决定C++语言中函数的返回值类型的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> return语句中的表达式类型</li><li><b>B.</b> 调用该函数时系统随机产生的类型</li><li><b>C.</b> 调用该函数时的主调用函数类型</li><li><b>D.</b> 在定义该函数时所指定的数据类型</li></ol>",
    answer: "<p>D．在定义该函数时所指定的数据类型</p>",
    explain: "<p>返回类型由函数定义时写在函数名前的类型决定，return 的表达式会被转换成该类型；调用处的上下文不会改变返回类型。</p>"
  },
  {
    id: 'ex-35', no: '真 11', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "下面叙述不正确的是（ ）",
    quiz: {"type": "mcq", "options": ["派生类一般都用公有派生", "对基类成员的访问必须是无二义性的", "赋值兼容规则也适用于多重继承的组合", "基类的公有成员在派生类中仍然是公有的"], "answer": 3, "qtype": "选择"},
    question: "<p>下面叙述不正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 派生类一般都用公有派生</li><li><b>B.</b> 对基类成员的访问必须是无二义性的</li><li><b>C.</b> 赋值兼容规则也适用于多重继承的组合</li><li><b>D.</b> 基类的公有成员在派生类中仍然是公有的</li></ol>",
    answer: "<p>D．基类的公有成员在派生类中仍然是公有的</p>",
    explain: "<p>这句话少了「公有派生」这个前提：私有派生会把 public 成员降为 private，保护派生会降为 protected。A、B、C 都是正确说法。</p>"
  },
  {
    id: 'ex-36', no: '真 12', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题",
    title: "C++支持的两种多态性分别是____多态性和运行…",
    quiz: {"type": "fill", "answer": "静态", "qtype": "填空", "accept": ["编译", "编译时", "编译期", "静态多态", "编译时多态"]},
    question: "<p>C++支持的两种多态性分别是<b class=\"blank\">____</b>多态性和运行多态性。</p>",
    answer: "<p>静态（编译时）</p>",
    explain: "<p>C++ 的多态分两种：编译时多态（函数重载、运算符重载、模板）和运行时多态（虚函数配合基类指针或引用）。</p>"
  },
  {
    id: 'ex-37', no: '真 13', chapter: 'ch6', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题",
    title: "C++中语句 const char * cons…",
    quiz: {"type": "fill", "answer": "修改", "qtype": "填空"},
    question: "<p>C++中语句 const char * const p=\"hello\" ；所定义的指针p和它所指的内容都不能被<b class=\"blank\">____</b>。</p>",
    answer: "<p>修改</p>",
    explain: "<p>const char * const p 中，左边的 const 修饰所指内容（不能改字符），右边的 const 修饰指针本身（不能改指向），所以 p 和 *p 都只读。</p>"
  },
  {
    id: 'ex-38', no: '真 14', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 一、填空题",
    title: "在C++中，定义虚函数的关键字是____。",
    quiz: {"type": "fill", "answer": "virtual", "qtype": "填空"},
    question: "<p>在C++中，定义虚函数的关键字是<b class=\"blank\">____</b>。</p>",
    answer: "<p>virtual</p>",
    explain: "<p>在基类成员函数声明前加 virtual 即声明为虚函数，派生类重写后，通过基类指针或引用调用会发生动态绑定。</p>"
  },
  {
    id: 'ex-39', no: '真 15', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "所谓数据封装就是将一组数据和与这组数据有关操作组…",
    quiz: {"type": "mcq", "options": ["类", "对象", "函数体", "数据块"], "answer": 0, "qtype": "选择"},
    question: "<p>所谓数据封装就是将一组数据和与这组数据有关操作组装在一起，形成一个实体，这实体也就是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 类</li><li><b>B.</b> 对象</li><li><b>C.</b> 函数体</li><li><b>D.</b> 数据块</li></ol>",
    answer: "<p>A．类</p>",
    explain: "<p>把数据和对数据的操作封装在一起形成的实体就是类；对象是类的一个实例。</p>"
  },
  {
    id: 'ex-40', no: '真 16', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "在公有派生类的成员函数不能直接访问基类中继承来的…",
    quiz: {"type": "mcq", "options": ["私有成员", "公有成员", "保护成员", "保护成员或私有成员"], "answer": 0, "qtype": "选择"},
    question: "<p>在公有派生类的成员函数不能直接访问基类中继承来的某个成员，则该成员一定是基类中的（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 私有成员</li><li><b>B.</b> 公有成员</li><li><b>C.</b> 保护成员</li><li><b>D.</b> 保护成员或私有成员</li></ol>",
    answer: "<p>A．私有成员</p>",
    explain: "<p>公有派生时基类的 public、protected 成员在派生类中都能访问，只有 private 成员被继承却无法直接访问，只能通过基类的公有接口。</p>"
  },
  {
    id: 'ex-41', no: '真 17', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "对基类和派生类的关系描述中",
    quiz: {"type": "mcq", "options": ["派生类是基类的具体化", "基类继承了派生类的属性", "派生类是基类定义的延续", "派生类是基类的特殊化"], "answer": 1, "qtype": "选择"},
    question: "<p>对基类和派生类的关系描述中，错误的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 派生类是基类的具体化</li><li><b>B.</b> 基类继承了派生类的属性</li><li><b>C.</b> 派生类是基类定义的延续</li><li><b>D.</b> 派生类是基类的特殊化</li></ol>",
    answer: "<p>B．基类继承了派生类的属性</p>",
    explain: "<p>继承方向是派生类继承基类，基类不会反过来继承派生类。A、C、D 说的都是派生类对基类的具体化、延续和特殊化。</p>"
  },
  {
    id: 'ex-42', no: '真 18', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "关于this指针使用说法正确的是（ ）",
    quiz: {"type": "mcq", "options": ["保证每个对象拥有自己的数据成员，但共享处理这些数据的代码", "保证基类私有成员在子类中可以被访问。", "保证基类保护成员在子类中可以被访问。", "保证基类公有成员在子类中可以被访问。"], "answer": 0, "qtype": "选择"},
    question: "<p>关于this指针使用说法正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 保证每个对象拥有自己的数据成员，但共享处理这些数据的代码</li><li><b>B.</b> 保证基类私有成员在子类中可以被访问。</li><li><b>C.</b> 保证基类保护成员在子类中可以被访问。</li><li><b>D.</b> 保证基类公有成员在子类中可以被访问。</li></ol>",
    answer: "<p>A．保证每个对象拥有自己的数据成员，但共享处理这些数据的代码</p>",
    explain: "<p>this 指向当前调用成员函数的那个对象，不同对象的 this 不同，所以各自操作自己的数据成员；而成员函数的代码只有一份，由所有对象共享。</p>"
  },
  {
    id: 'ex-43', no: '真 19', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "所谓多态性是指（ ）",
    quiz: {"type": "mcq", "options": ["不同的对象调用不同名称的函数", "不同的对象调用相同名称的函数", "一个对象调用不同名称的函数", "一个对象调用不同名称的对象"], "answer": 1, "qtype": "选择"},
    question: "<p>所谓多态性是指（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 不同的对象调用不同名称的函数</li><li><b>B.</b> 不同的对象调用相同名称的函数</li><li><b>C.</b> 一个对象调用不同名称的函数</li><li><b>D.</b> 一个对象调用不同名称的对象</li></ol>",
    answer: "<p>B．不同的对象调用相同名称的函数</p>",
    explain: "<p>多态指同一条消息（同名函数）被不同对象接收时产生不同行为，C++ 靠虚函数在运行时决定调用哪个版本。</p>"
  },
  {
    id: 'ex-44', no: '真 20', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "一个函数功能不太复杂",
    quiz: {"type": "mcq", "options": ["内联函数", "重载函数", "递归函数", "嵌套函数"], "answer": 0, "qtype": "选择"},
    question: "<p>一个函数功能不太复杂，但要求被频繁调用，则应把它定义为（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 内联函数</li><li><b>B.</b> 重载函数</li><li><b>C.</b> 递归函数</li><li><b>D.</b> 嵌套函数</li></ol>",
    answer: "<p>A．内联函数</p>",
    explain: "<p>内联函数在编译时把函数体直接展开到调用处，省去参数压栈、跳转和返回的开销；只有代码短且频繁调用时才划算。</p>"
  },
  {
    id: 'ex-45', no: '真 21', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "假设ClassY:publicX",
    quiz: {"type": "mcq", "options": ["X,Y；Y,X", "X,Y；X,Y", "Y,X；X,Y", "Y,X；Y,X"], "answer": 0, "qtype": "选择"},
    question: "<p>假设ClassY:publicX，即类Y是类X的派生类，则说明一个Y类的对象时和删除Y类对象时，调用构造函数和析构函数的次序分别为（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> X,Y；Y,X</li><li><b>B.</b> X,Y；X,Y</li><li><b>C.</b> Y,X；X,Y</li><li><b>D.</b> Y,X；Y,X</li></ol>",
    answer: "<p>A．X,Y；Y,X</p>",
    explain: "<p>构造时先基类后派生类（先 X 再 Y）；析构顺序正好相反，先派生类后基类（先 Y 再 X）。</p>"
  },
  {
    id: 'ex-46', no: '真 22', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "适宜采用inline定义函数情况是（ ）",
    quiz: {"type": "mcq", "options": ["函数体含有循环语句", "函数体含有递归语句", "函数代码少、频繁调用", "函数代码多、不常调用"], "answer": 2, "qtype": "选择"},
    question: "<p>适宜采用inline定义函数情况是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 函数体含有循环语句</li><li><b>B.</b> 函数体含有递归语句</li><li><b>C.</b> 函数代码少、频繁调用</li><li><b>D.</b> 函数代码多、不常调用</li></ol>",
    answer: "<p>C．函数代码少、频繁调用</p>",
    explain: "<p>内联以代码膨胀换时间，函数体要小且调用频繁；含循环或递归的函数展开后体积大，编译器通常也会拒绝内联。</p>"
  },
  {
    id: 'ex-47', no: '真 23', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "假定一个类的构造函数为A(int aa,int …",
    quiz: {"type": "mcq", "options": ["3和15", "5和4", "4和20", "20和5"], "answer": 2, "qtype": "选择"},
    question: "<p>假定一个类的构造函数为A(int aa,int bb) {a=aa;b=a*bb;}，则执行A x(4,5); 语句后，x.a和x.b的值分别为（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 3和15</li><li><b>B.</b> 5和4</li><li><b>C.</b> 4和20</li><li><b>D.</b> 20和5</li></ol>",
    answer: "<p>C．4 和 20</p>",
    explain: "<p>a=aa=4；b=a*bb=4*5=20。注意 b 用的是已经赋过值的成员 a，而不是形参 aa。</p>"
  },
  {
    id: 'ex-48', no: '真 24', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "在类中说明的成员可以使用关键字的是（ ）",
    quiz: {"type": "mcq", "options": ["public", "extern", "cpu", "register"], "answer": 0, "qtype": "选择"},
    question: "<p>在类中说明的成员可以使用关键字的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> public</li><li><b>B.</b> extern</li><li><b>C.</b> cpu</li><li><b>D.</b> register</li></ol>",
    answer: "<p>A．public</p>",
    explain: "<p>类中用 public、protected、private 指定访问控制；extern 用于声明外部变量，register 是存储类说明符，cpu 不是关键字。</p>"
  },
  {
    id: 'ex-49', no: '真 25', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "下列不能作为类的成员的是（ ）",
    quiz: {"type": "mcq", "options": ["自身类对象的指针", "自身类对象", "自身类对象的引用", "另一个类的对象"], "answer": 1, "qtype": "选择"},
    question: "<p>下列不能作为类的成员的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 自身类对象的指针</li><li><b>B.</b> 自身类对象</li><li><b>C.</b> 自身类对象的引用</li><li><b>D.</b> 另一个类的对象</li></ol>",
    answer: "<p>B．自身类对象</p>",
    explain: "<p>类定义尚未结束，自身类型的大小还没确定，无法作为数据成员；自身类的指针、引用大小固定，可以作为成员，另一个完整类型的对象也可以。</p>"
  },
  {
    id: 'ex-50', no: '真 26', chapter: 'ch6', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题 · 题干校订",
    title: "指针按值传递时复制了什么",
    quiz: {"type": "mcq", "options": ["修改 p 的值会改变 x 的地址", "p 和 x 是同一对象", "形参 p 得到地址值的副本，*p 可修改 x", "形参 p 是指针的引用"], "answer": 2, "qtype": "选择"},
    question: "<p>已知 <code>void f(int* p)</code>，用 <code>int x=1; f(&amp;x);</code> 调用。进入函数时，哪项正确？</p><ol class=\"opt-list\"><li><b>A.</b> 修改 p 的值会改变 x 的地址</li><li><b>B.</b> p 和 x 是同一对象</li><li><b>C.</b> 形参 p 得到地址值的副本，*p 可修改 x</li><li><b>D.</b> 形参 p 是指针的引用</li></ol>",
    answer: "<p>C．形参得到地址值的副本。</p>",
    explain: "<p>p 和 x 的类型都不同。进入函数时，p 存放 &amp;x 的副本，<code>*p=2</code> 会改写 x，<code>p=nullptr</code> 只改局部指针。指针的引用需要写作 <code>int*&amp; p</code>。</p>"
  },
  {
    id: 'ex-51', no: '真 27', chapter: 'ch6', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题 · C++17 格式校订",
    title: "通过数组指针读取二维数组",
    quiz: {"type": "mcq", "options": ["10, 30, 50", "10, 20, 30", "20, 40, 60", "10, 30, 60"], "answer": 1, "qtype": "程序阅读"},
    question: "<p>下列程序的输出结果是（ ）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nint main() {\n    int n[][3] = {10,20,30,40,50,60};\n    int (*p)[3];\n    p = n;\n    std::cout &lt;&lt; p[0][0] &lt;&lt; \", \"\n              &lt;&lt; *(p[0]+1) &lt;&lt; \", \"\n              &lt;&lt; (*p)[2];\n}</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 10, 30, 50</li><li><b>B.</b> 10, 20, 30</li><li><b>C.</b> 20, 40, 60</li><li><b>D.</b> 10, 30, 60</li></ol>",
    answer: "<p>B．10, 20, 30</p>",
    explain: "<p>p 是指向「含 3 个 int 的数组」的指针，p[0] 就是第一行；p[0][0]=10，*(p[0]+1)=20，(*p)[2]=30。</p>"
  },
  {
    id: 'ex-52', no: '真 28', chapter: 'ch2', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "在C++中，使用流进行输入输出，其中用于屏幕输入…",
    quiz: {"type": "mcq", "options": ["cin", "cerr", "cout", "clog"], "answer": 0, "qtype": "选择"},
    question: "<p>在C++中，使用流进行输入输出，其中用于屏幕输入（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> cin</li><li><b>B.</b> cerr</li><li><b>C.</b> cout</li><li><b>D.</b> clog</li></ol>",
    answer: "<p>A．cin</p>",
    explain: "<p>cin 是 istream 类的标准输入对象，从键盘读数据；cout 负责输出，cerr 和 clog 输出错误信息。</p>"
  },
  {
    id: 'ex-53', no: '真 29', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "假定AA为一个类",
    quiz: {"type": "mcq", "options": ["x.a", "x.a()", "x->a", "(*x).a()"], "answer": 1, "qtype": "选择"},
    question: "<p>假定AA为一个类，a()为该类公有的函数成员，x为该类的一个对象，则访问x对象中函数成员a()的格式为（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> x.a</li><li><b>B.</b> x.a()</li><li><b>C.</b> x-&gt;a</li><li><b>D.</b> (*x).a()</li></ol>",
    answer: "<p>B．x.a()</p>",
    explain: "<p>对象访问成员函数用点运算符并带实参表；x.a 是成员函数名（相当于取地址），x-&gt;a 要求 x 是指针，(*x).a() 里 x 也必须是指针。</p>"
  },
  {
    id: 'ex-54', no: '真 30', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题",
    title: "在私有继承中，基类中只有公有成员对派生类是可见的…",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>在私有继承中，基类中只有公有成员对派生类是可见的。</p>",
    answer: "<p>错误</p>",
    explain: "<p>私有继承时基类的 public 和 protected 成员在派生类中都变成 private，派生类的成员函数都能访问，不只是公有成员。</p>"
  },
  {
    id: 'ex-55', no: '真 31', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题",
    title: "C++中定义常量",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>C++中定义常量，不能使用宏定义#define的方法，只能用const。</p>",
    answer: "<p>错误</p>",
    explain: "<p>#define 定义符号常量是合法且常用的做法（预处理阶段做文本替换），const 只是更推荐、带类型检查的方式。</p>"
  },
  {
    id: 'ex-56', no: '真 32', chapter: 'ch2', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题",
    title: "C++提供的标准库函数都被声明在它所对应的头文件…",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>C++提供的标准库函数都被声明在它所对应的头文件中。</p>",
    answer: "<p>正确</p>",
    explain: "<p>如 &lt;cmath&gt;、&lt;cstring&gt;、&lt;iostream&gt; 分别声明数学函数、字符串函数和流对象，使用前必须包含对应头文件。</p>"
  },
  {
    id: 'ex-57', no: '真 33', chapter: 'ch4', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题 · 题干校订",
    title: "字符指针变量本身存放的是指针值，而不是整串字符。",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>字符指针变量本身存放的是指针值，而不是整串字符。</p>",
    answer: "<p>正确</p>",
    explain: "<p>例如 <code>const char* p=\"abc\";</code> 中的 p 指向字符串的首字符。字符指针也能指向单个字符、数组内部的字符，或者为空。</p>"
  },
  {
    id: 'ex-58', no: '真 34', chapter: 'ch4', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题",
    title: "设int a[][4]={1,2,3,4,5,6…",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>设int a[][4]={1,2,3,4,5,6,7,8,9};则数组a的第一维的大小是4</p>",
    answer: "<p>错误</p>",
    explain: "<p>9 个初值按每行 4 个分配，需要 3 行，所以第一维大小是 3。</p>"
  },
  {
    id: 'ex-59', no: '真 35', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题 · 题干校订",
    title: "私有继承时，若派生类未另行公开基类成员，类外普通函",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>私有继承时，若派生类未另行公开基类成员，类外普通函数不能通过派生类对象直接访问继承来的基类公有成员。</p>",
    answer: "<p>正确</p>",
    explain: "<p>私有继承使这些公有成员在派生类中成为私有成员。派生类的成员函数仍能访问它们。</p>"
  },
  {
    id: 'ex-60', no: '真 36', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 二、单项选择题",
    title: "关于对象概念的描述中",
    quiz: {"type": "mcq", "options": ["对象就是C语言中的结构变量", "对象代表着正在创建的系统中的一个实体", "对象是类的一个变量", "对象之间的信息传递是通过消息进行的"], "answer": 0, "qtype": "选择"},
    question: "<p>关于对象概念的描述中，说法错误的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 对象就是C语言中的结构变量</li><li><b>B.</b> 对象代表着正在创建的系统中的一个实体</li><li><b>C.</b> 对象是类的一个变量</li><li><b>D.</b> 对象之间的信息传递是通过消息进行的</li></ol>",
    answer: "<p>A．对象就是 C 语言中的结构变量</p>",
    explain: "<p>对象既有数据成员又有成员函数，还能继承和多态；结构变量只是数据的聚合，不能等同。</p>"
  },
  {
    id: 'ex-61', no: '真 37', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题",
    title: "在保护继承中，对于垂直访问同于公有继承，而对于水…",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>在保护继承中，对于垂直访问同于公有继承，而对于水平访问同于私有继承。</p>",
    answer: "<p>正确</p>",
    explain: "<p>保护继承下基类 public、protected 成员在派生类中都是 protected：派生类内部（垂直访问）可访问，派生类对象（水平访问）不可访问，正好介于公有与私有之间。</p>"
  },
  {
    id: 'ex-62', no: '真 38', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题 · 题干校订",
    title: "普通单继承中，派生类对象包含一个直接基类子对象。",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>普通单继承中，派生类对象包含一个直接基类子对象。</p>",
    answer: "<p>正确</p>",
    explain: "<p>构造时先构造基类子对象，再初始化派生类成员。继承与用成员变量实现的组合在语义上有区别。</p>"
  },
  {
    id: 'ex-63', no: '真 39', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题 · 题干校订",
    title: "C++11 起，派生类可以通过 using Bas",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>C++11 起，派生类可以通过 using Base::Base; 引入基类构造函数。</p>",
    answer: "<p>正确</p>",
    explain: "<p>派生类可以显式继承基类构造函数。派生类新增的成员仍需按自身的默认初始化规则处理，不能认为基类构造函数会为它们赋值。</p>"
  },
  {
    id: 'ex-64', no: '真 40', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题",
    title: "析构函数不能被继承",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>析构函数不能被继承。</p>",
    answer: "<p>正确</p>",
    explain: "<p>析构函数同样不被继承。派生类对象销毁时，编译器自动调用基类析构函数完成基类部分的清理。</p>"
  },
  {
    id: 'ex-65', no: '真 41', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题",
    title: "子类型是不可逆的",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>子类型是不可逆的。</p>",
    answer: "<p>正确</p>",
    explain: "<p>子类型关系是单向的：派生类对象可以当基类对象使用（赋值兼容），反之不行，所以不可逆。</p>"
  },
  {
    id: 'ex-66', no: '真 42', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题",
    title: "只要是类M继承了类N",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>只要是类M继承了类N，就可以说类M是类N的子类型。</p>",
    answer: "<p>错误</p>",
    explain: "<p>只有公有继承才保持「is-a」的子类型关系；私有或保护继承时派生类对象不能当基类对象使用，不构成子类型。</p>"
  },
  {
    id: 'ex-67', no: '真 43', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 三、判断题",
    title: "如果A类型是B类型的子类型",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>如果A类型是B类型的子类型，则A类型必然适应于B类型。</p>",
    answer: "<p>正确</p>",
    explain: "<p>子类型的定义就是：凡基类型对象能出现的地方，子类型对象都能替代，即适应于基类型（里氏替换）。卷面「适应于」应为「适用于」。</p>"
  },
  {
    id: 'ex-68', no: '真 44', chapter: 'ch2', kind: 'exam',
    source: "2022–2023 期末 · 四、程序题 · C++17 格式校订",
    title: "读下面这段程序，写出运行结果",
    question: "<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\nint x=1,y=2,z=3;\nx+=y+=z;\ncout&lt;&lt;(x&lt;y?y:x)&lt;&lt;\", \";\ncout&lt;&lt;(x&lt;y?x++:y++)&lt;&lt;\", \";\ncout&lt;&lt;y&lt;&lt;endl;\nreturn 0;\n}</code></pre>",
    answer: "<p>6, 5, 6</p>",
    explain: "<p>x+=y+=z 先算 y=y+z=5，再算 x=x+5=6；6&lt;5 不成立，条件表达式取 x 得 6；第二个条件表达式同样取 y++ 的原值 5，y 变为 6。</p>"
  },
  {
    id: 'ex-69', no: '真 45', chapter: 'ch6', kind: 'exam',
    source: "2022–2023 期末 · 四、程序题 · C++17 格式校订",
    title: "读下面这段程序，写出运行结果",
    question: "<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nvoid func( int b[ ] );\nint main()\n{\nint a[ ]={ 5,6,7,8 },i;\nfunc(a);\nfor( i=0; i&lt;4; i++ )\ncout&lt;&lt;a[i]&lt;&lt;\" \";\n}\nvoid func( int b[ ] )\n{\nint j;\nfor( j=0; j&lt;4; j++ )\nb[j] = 2*j;\n}</code></pre>",
    answer: "<p>0 2 4 6</p>",
    explain: "<p>数组名作实参等价于传首地址，func 里 b[j]=2*j 直接改写实参数组，输出 a[0]~a[3] 即 0 2 4 6。</p>"
  },
  {
    id: 'ex-70', no: '真 46', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 四、程序题 · C++17 格式校订",
    title: "读下面这段程序，写出运行结果",
    question: "<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nclass CSample\n{\nint i;\npublic:\nCSample(void);\n~CSample(void);\nCSample(int val);\nvoid Print(void);\n};\nCSample::CSample(void)\n{\ncout&lt;&lt;\"Constructor1\"&lt;&lt;endl;\ni=0;\n}\nCSample::CSample(int val)\n{\ncout&lt;&lt;\"Constructor2\"&lt;&lt;endl;\ni=val;\n}\nvoid CSample::Print(void)\n{\ncout&lt;&lt;\"i=\"&lt;&lt;i&lt;&lt;endl;\n}\nCSample::~CSample(void)\n{\ncout&lt;&lt;\"Destructor\"&lt;&lt;endl;\n}\nint main()\n{\n    CSample a,b(10);\na.Print();\nb.Print();\nreturn 0;\n}</code></pre>",
    answer: "<p>Constructor1<br>Constructor2<br>i=0<br>i=10<br>Destructor<br>Destructor</p>",
    explain: "<p>a 用无参构造输出 Constructor1，b(10) 用有参构造输出 Constructor2；先 Print 再逆序析构，两个对象各输出一次 Destructor。</p>"
  },
  {
    id: 'ex-71', no: '真 47', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 四、程序题 · C++17 格式校订",
    title: "读下面这段程序，写出运行结果",
    question: "<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nclass CData\n{\nprotected:\nint nInteger;\npublic:\nCData( int Integer );\n~CData( void );\nvoid Print(void);\n};\nCData::CData( int Integer )\n: nInteger(Integer)\n{\ncout&lt;&lt;\"Constructing a data\"&lt;&lt;endl;\n}\nCData::~CData( void )\n{\ncout&lt;&lt;\"Destructing a data\"&lt;&lt;endl;\n}\nvoid CData::Print(void)\n{\ncout&lt;&lt;\"The data is \"&lt;&lt;nInteger&lt;&lt;endl;\n}\nclass CNumber :\npublic CData\n{\nprotected:\ndouble fNumber;\npublic:\nCNumber(int Integer, double Number);\n~CNumber(void);\nvoid Print(void);\n};\nCNumber::CNumber( int Integer, double Number )\n: CData( Integer ) , fNumber(Number)\n{\ncout&lt;&lt;\"Constructing a number\"&lt;&lt;endl;\n}\nCNumber::~CNumber( void )\n{\ncout&lt;&lt;\"Destructing a number\"&lt;&lt;endl;\n}\nvoid CNumber::Print(void)\n{\nCData::Print();\ncout&lt;&lt;\"The number is \"&lt;&lt;fNumber&lt;&lt;endl;\n}\nint main()\n{\nCNumber Number(1,3.8);\nNumber.Print();\nreturn 0;\n}</code></pre>",
    answer: "<p>Constructing a data<br>Constructing a number<br>The data is 1<br>The number is 3.8<br>Destructing a number<br>Destructing a data</p>",
    explain: "<p>构造 CNumber 时先执行基类 CData 的构造函数（输出 data 行），再执行派生类构造体；Print 先调基类版本再输出派生部分；析构顺序相反。</p>"
  },
  {
    id: 'ex-72', no: '真 48', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "C/C++语言程序的三种基本控制结构是____结…",
    question: "<p>C/C++语言程序的三种基本控制结构是<b class=\"blank\">____</b>结构、分支(又称选择)结构和<b class=\"blank\">____</b>结构。</p>",
    answer: "<p>顺序；循环</p>",
    explain: "<p>三种基本控制结构是顺序、选择（分支）和循环，任何程序都可以由它们组合而成。</p>"
  },
  {
    id: 'ex-73', no: '真 49', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "在C/C++语言中",
    question: "<p>在C/C++语言中，long类型数据占<b class=\"blank\">____</b>个字节，short类型数据占<b class=\"blank\">____</b>个字节。</p>",
    answer: "<p>4；2</p>",
    explain: "<p>VC 的 32 位和 64 位 Windows 环境下 long 都是 4 字节、short 2 字节、int 4 字节，只有指针大小随位数变化。</p>"
  },
  {
    id: 'ex-74', no: '真 50', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "已知int i,a",
    quiz: {"type": "fill", "answer": "11", "qtype": "填空"},
    question: "<p>已知int i,a；，执行语句i=(a=6,a*3,a+5); 后，变量i的值是<b class=\"blank\">____</b>。</p>",
    answer: "<p>11</p>",
    explain: "<p>逗号表达式从左到右依次求值，整个表达式的值是最后一项：a=6 后 a*3=18 被丢弃，a+5=11 赋给 i。</p>"
  },
  {
    id: 'ex-75', no: '真 51', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "设a、b、c为整型数",
    quiz: {"type": "fill", "answer": "48", "qtype": "填空"},
    question: "<p>设a、b、c为整型数，且a=2、b=3、c=4，则执行完以下语句:a*=16+(b++)+(++c); 后，a的值是<b class=\"blank\">____</b>。</p>",
    answer: "<p>48</p>",
    explain: "<p>++c 先把 c 加到 5，b++ 取原值 3，括号内 16+3+5=24，a=2×24=48；之后 b 变 4、c 为 5。</p>"
  },
  {
    id: 'ex-76', no: '真 52', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "int x=0, y=1; cout<<(x>y…",
    quiz: {"type": "fill", "answer": "1", "qtype": "填空"},
    question: "<pre class=\"code\" data-lang=\"cpp\"><code>int x=0, y=1; cout&lt;&lt;(x&gt;y? x: y)&lt;&lt;endl; 显示结果是____。</code></pre>",
    answer: "<p>1</p>",
    explain: "<p>x&gt;y 即 0&gt;1 为假，条件表达式取冒号后的 y，输出 1。</p>"
  },
  {
    id: 'ex-77', no: '真 53', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "int a[3][3]={{1,2,3},{4,…",
    quiz: {"type": "fill", "answer": "6", "qtype": "填空"},
    question: "<pre class=\"code\" data-lang=\"cpp\"><code>int a[3][3]={{1,2,3},{4,5,6},{7,8,9}};其中a[1][2]的值为____。</code></pre>",
    answer: "<p>6</p>",
    explain: "<p>行、列下标都从 0 开始，a[1][2] 是第 2 行第 3 列，值为 6。</p>"
  },
  {
    id: 'ex-78', no: '真 54', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "若有以下数组a，数组元素:a[0]~a[9]，其…",
    quiz: {"type": "fill", "answer": "8", "qtype": "填空"},
    question: "<p>若有以下数组a，数组元素:a[0]~a[9]，其值为: 9 4 12 8 2 10 7 5 1 3，该数组的元素中,数值最小的元素的下标值是<b class=\"blank\">____</b>。</p>",
    answer: "<p>8</p>",
    explain: "<p>序列中最小值是 1，位于 a[8]（第 9 个元素），所以下标是 8。</p>"
  },
  {
    id: 'ex-79', no: '真 55', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "设有 int i, j, k; 则执行\" for…",
    quiz: {"type": "fill", "answer": "10", "qtype": "填空"},
    question: "<p>设有 int i, j, k; 则执行\" for ( i=0, j=10; i&lt;=j; i++, j--) k=i+j;\" 循环后 k 的值为<b class=\"blank\">____</b>。</p>",
    answer: "<p>10</p>",
    explain: "<p>i 从 0 递增、j 从 10 递减，每轮 i+j 恒为 10；循环在 i&gt;j 时结束，k 保留最后一轮的 10。</p>"
  },
  {
    id: 'ex-80', no: '真 56', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "n=n+3 也可以写成____",
    quiz: {"type": "fill", "answer": "n+=3", "qtype": "填空"},
    question: "<p>n=n+3 也可以写成<b class=\"blank\">____</b>。</p>",
    answer: "<p>n += 3</p>",
    explain: "<p>复合赋值运算符 += 把「取 n、加 3、写回 n」合成一步，与 n=n+3 完全等价。</p>"
  },
  {
    id: 'ex-81', no: '真 57', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "字符串的结束标志是____",
    quiz: {"type": "fill", "answer": "'\\0'", "qtype": "填空", "accept": ["\\0", "空字符", "零字符", "NUL"]},
    question: "<p>字符串的结束标志是<b class=\"blank\">____</b>。</p>",
    answer: "<p>'\\0'（空字符，ASCII 值为 0）</p>",
    explain: "<p>字符串以空字符结尾，strlen、strcpy、cout 输出字符串都靠它判断结束；没有它就会一直读到内存中的随机字节。</p>"
  },
  {
    id: 'ex-82', no: '真 58', chapter: 'ch1', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "数制转化 255 D=____O ",
    question: "<p>数制转化 255 D=<b class=\"blank\">____</b>O ，217 O=<b class=\"blank\">____</b>B。</p>",
    answer: "<p>377；10001111</p>",
    explain: "<p>255 转八进制：255=3×64+7×8+7，得 377；八进制 217 每位展成三位二进制：010 001 111，即 10001111。</p>"
  },
  {
    id: 'ex-83', no: '真 59', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "函数的____调用是一个函数直接或间接地调用它自…",
    quiz: {"type": "fill", "answer": "递归", "qtype": "填空"},
    question: "<p>函数的<b class=\"blank\">____</b>调用是一个函数直接或间接地调用它自身。</p>",
    answer: "<p>递归</p>",
    explain: "<p>函数直接或间接调用自身叫递归调用，必须有终止条件，否则会无限递归导致栈溢出。</p>"
  },
  {
    id: 'ex-84', no: '真 60', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "程序段 int k=10; while(k=0)…",
    quiz: {"type": "fill", "answer": "0", "qtype": "填空"},
    question: "<p>程序段 int k=10; while(k=0) k=k-1;循环体语句执行<b class=\"blank\">____</b>次。</p>",
    answer: "<p>0</p>",
    explain: "<p>while(k=0) 是赋值表达式，把 k 置 0 后条件为假，循环体一次也不执行；若写成 k==0 才是死循环。</p>"
  },
  {
    id: 'ex-85', no: '真 61', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "在 int a=3,*p=&a;中",
    quiz: {"type": "fill", "answer": "4", "qtype": "填空"},
    question: "<p>在 int a=3,*p=&amp;a;中，(*p+1) 的值是<b class=\"blank\">____</b>。</p>",
    answer: "<p>4</p>",
    explain: "<p>*p 就是 a 的值 3，加 1 得 4，指针 p 本身不变。</p>"
  },
  {
    id: 'ex-86', no: '真 62', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "在程序中使用如下语句申请了一个数组：int *p…",
    quiz: {"type": "fill", "answer": "delete []ptr;", "qtype": "填空"},
    question: "<p>在程序中使用如下语句申请了一个数组：int *ptr=new int[4]; 则在需要释放 ptr 指向动态数组时，写出完整的语句是<b class=\"blank\">____</b>。</p>",
    answer: "<p>delete [] ptr;</p>",
    explain: "<p>new[] 申请的数组必须用 delete[] 释放，方括号不能省，否则行为未定义并可能造成内存泄漏。</p>"
  },
  {
    id: 'ex-87', no: '真 63', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "类有私有（private）成员、公有（publi…",
    quiz: {"type": "fill", "answer": "保护", "qtype": "填空", "accept": ["protected", "保护成员"]},
    question: "<p>类有私有（private）成员、公有（public）成员和<b class=\"blank\">____</b>成员。</p>",
    answer: "<p>保护（protected）</p>",
    explain: "<p>类成员有三种访问控制：private（本类）、protected（本类及派生类）、public（任何位置）。</p>"
  },
  {
    id: 'ex-88', no: '真 64', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "类的继承是在现有类的基础之上",
    quiz: {"type": "fill", "answer": "派生类", "qtype": "填空", "accept": ["子类"]},
    question: "<p>类的继承是在现有类的基础之上，创建新类的机制。称现有的类为基类或父类，新建立的类为<b class=\"blank\">____</b>。</p>",
    answer: "<p>派生类（子类）</p>",
    explain: "<p>被继承的原有类叫基类或父类，新建立的类叫派生类或子类，派生类自动拥有基类的成员。</p>"
  },
  {
    id: 'ex-89', no: '真 65', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "表达式!10 的值是____",
    quiz: {"type": "fill", "answer": "0", "qtype": "填空"},
    question: "<p>表达式!10 的值是<b class=\"blank\">____</b>。(填数字)</p>",
    answer: "<p>0</p>",
    explain: "<p>C++ 中非 0 即真，!10 对真值取反得 0；题目要求填数字，所以写 0。</p>"
  },
  {
    id: 'ex-90', no: '真 66', chapter: 'ch1', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "在 Visual C++ 2015/17/19 …",
    quiz: {"type": "mcq", "options": ["*.cpp", "*.obj", "*.exe", "Linker"], "answer": 0, "qtype": "选择"},
    question: "<p>在 Visual C++ 2015/17/19 集成开发环境中，源程序是指（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> *.cpp</li><li><b>B.</b> *.obj</li><li><b>C.</b> *.exe</li><li><b>D.</b> Linker</li></ol>",
    answer: "<p>A．*.cpp</p>",
    explain: "<p>源程序是程序员写的 .cpp 文本文件；编译后得到 .obj 目标文件，链接后得到 .exe 可执行文件，Linker 是链接器不是文件。</p>"
  },
  {
    id: 'ex-91', no: '真 67', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "下面属于编译预处理指令的是（ ）",
    quiz: {"type": "mcq", "options": ["using namespace std;", "if", "#define", "//这是一个局部变量"], "answer": 2, "qtype": "选择"},
    question: "<p>下面属于编译预处理指令的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> using namespace std;</li><li><b>B.</b> if</li><li><b>C.</b> #define</li><li><b>D.</b> //这是一个局部变量</li></ol>",
    answer: "<p>C．#define</p>",
    explain: "<p>以 # 开头的才是预处理指令（#include、#define、#if 等），在编译之前由预处理器处理；using、if 和注释都不是。</p>"
  },
  {
    id: 'ex-92', no: '真 68', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "假如我们要定义一个整型变量",
    quiz: {"type": "mcq", "options": ["break", "Switch", "signed", "23ab"], "answer": 1, "qtype": "选择"},
    question: "<p>假如我们要定义一个整型变量，可以使用的变量名是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> break</li><li><b>B.</b> Switch</li><li><b>C.</b> signed</li><li><b>D.</b> 23ab</li></ol>",
    answer: "<p>B．Switch</p>",
    explain: "<p>标识符由字母、数字、下划线组成且不能以数字开头，也不能是关键字。Switch 首字母大写，与关键字 switch 不同，合法；break、signed 是关键字，23ab 以数字开头。</p>"
  },
  {
    id: 'ex-93', no: '真 69', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · C++17 格式校订",
    title: "循环中哪些编号会被累加？",
    quiz: {"type": "mcq", "options": ["suma=30", "suma=32", "suma=35", "suma=38"], "answer": 3, "qtype": "选择"},
    question: "<p>下面程序运行结果是（ ）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nint main() {\n    int suma = 0;\n    for (int i = 0; i &lt; 20; i++) {\n        if (i % 5 != 2)\n            continue;\n        else\n            suma += i;\n    }\n    std::cout &lt;&lt; \"suma=\" &lt;&lt; suma;\n}</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> suma=30</li><li><b>B.</b> suma=32</li><li><b>C.</b> suma=35</li><li><b>D.</b> suma=38</li></ol>",
    answer: "<p>D．suma=38</p>",
    explain: "<p>遇到 continue 就跳过本轮余下语句，仍会执行 i++。只有 i 除以 5 余 2 时才累加。第一次是 2，以后每隔 5 取一次，依次为 2、7、12、17。和从 0 变成 2、9、21、38，下一项 22 已超出范围。</p>"
  },
  {
    id: 'ex-94', no: '真 70', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "假设定义一个字符数组 char str1[10]…",
    quiz: {"type": "mcq", "options": ["5", "6", "10", "11"], "answer": 2, "qtype": "选择"},
    question: "<p>假设定义一个字符数组 char str1[10]=\"Hello\"; 则 sizeof（str1）的值是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> 5</li><li><b>B.</b> 6</li><li><b>C.</b> 10</li><li><b>D.</b> 11</li></ol>",
    answer: "<p>C．10</p>",
    explain: "<p>sizeof 求数组本身的大小，char str1[10] 就是 10 字节；strlen(str1) 才是 5。</p>"
  },
  {
    id: 'ex-95', no: '真 71', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "定义一个结构体 struct person { …",
    quiz: {"type": "mcq", "options": ["ps1.age", "person.age", "age", "struct.age"], "answer": 0, "qtype": "选择"},
    question: "<p>定义一个结构体 struct person { double salary; int year; int age; }; 同时定义一个结构变量 person ps1 = { 18314.0, 2021, 30 }；下列那个表达式的值是 30（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> ps1.age</li><li><b>B.</b> person.age</li><li><b>C.</b> age</li><li><b>D.</b> struct.age</li></ol>",
    answer: "<p>A．ps1.age</p>",
    explain: "<p>结构变量用「变量名.成员名」访问成员；person 是类型名不能直接跟成员，单独写 age 也没有定义。</p>"
  },
  {
    id: 'ex-96', no: '真 72', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "定义一个枚举类型 enum color {RED…",
    quiz: {"type": "mcq", "options": ["ec=WHITE, i=ec;  此时 i 的值是 3;", "ec=i, i=YELLOW;  此时 i 的值是 1;", "i=ec.WHITE; 此时 i 的值是 21;", "i=ec=WHITE; 此时 i 的值是 21;"], "answer": 3, "qtype": "选择"},
    question: "<p>定义一个枚举类型 enum color {RED, YELLOW, GREEN=20, WHITE}; 定义一个枚举变量和整型变量 int i=10; color ec; 下列语句及说明中正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> ec=WHITE, i=ec;  此时 i 的值是 3;</li><li><b>B.</b> ec=i, i=YELLOW;  此时 i 的值是 1;</li><li><b>C.</b> i=ec.WHITE; 此时 i 的值是 21;</li><li><b>D.</b> i=ec=WHITE; 此时 i 的值是 21;</li></ol>",
    answer: "<p>D．i=ec=WHITE，此时 i 为 21</p>",
    explain: "<p>RED=0、YELLOW=1、GREEN=20，WHITE 顺延为 21，枚举值可以赋给整型。A 错在 i 应为 21 而非 3，B 错在不能把 int 直接赋给枚举变量。</p>"
  },
  {
    id: 'ex-97', no: '真 73', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "若有以下定义：",
    quiz: {"type": "mcq", "options": ["20, 20", "4, 20", "4, 4", "20, 4"], "answer": 3, "qtype": "选择"},
    question: "<p>假设 int 和指针各占 4 字节，联合体按 4 字节自然对齐。若有以下定义： union undata {</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>    char pos[20];\n    int num;   } *pu;</code></pre>\n<p>则 sizeof(undata) 和 sizeof(pu) 的值分别是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 20, 20</li><li><b>B.</b> 4, 20</li><li><b>C.</b> 4, 4</li><li><b>D.</b> 20, 4</li></ol>",
    answer: "<p>D．20, 4</p>",
    explain: "<p>最长成员 char[20] 占 20 字节，已经是对齐量 4 的倍数。pu 是指针，sizeof(pu) 求的是指针本身的大小，按题设为 4 字节。</p>"
  },
  {
    id: 'ex-99', no: '真 74', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "请看下列代码，程序运行的输出结果（输出的最后一行…",
    quiz: {"type": "mcq", "options": ["2 7", "2 8", "2 9", "2 10"], "answer": 3, "qtype": "选择"},
    question: "<p>请看下列代码，程序运行的输出结果（输出的最后一行）是（ ） void main {</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>int i, a=3;\n    for (i=0; i&lt;3; i++)\n        cout &lt;&lt;i&lt;&lt;\" \"&lt;&lt;fun(a)&lt;&lt;endl;\n}\n\nint fun(int a)\n{ int b=0; static int c=3;\n    b++;\n    c++;\nreturn (a+b+c);  }</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 2 7</li><li><b>B.</b> 2 8</li><li><b>C.</b> 2 9</li><li><b>D.</b> 2 10</li></ol>",
    answer: "<p>D．2 10</p>",
    explain: "<p>fun 中 b 是自动变量每次重建，c 是静态变量跨调用保持：三次调用 c 依次为 4、5、6，返回 8、9、10；i=2 时最后一行是 2 10。</p>"
  },
  {
    id: 'ex-101', no: '真 75', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "假定有 int a[8]={1,2,3,4,5}…",
    quiz: {"type": "mcq", "options": ["a[5] + pa +5;", "a[5] = *(pa+4) *2;", "a[5] +=*pa+ 4;", "pa++, *(pa) + 5;"], "answer": 1, "qtype": "选择"},
    question: "<p>假定有 int a[8]={1,2,3,4,5}; int *pa= a; 下列那个表达式的值是 10（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> a[5] + pa +5;</li><li><b>B.</b> a[5] = *(pa+4) *2;</li><li><b>C.</b> a[5] +=*pa+ 4;</li><li><b>D.</b> pa++, *(pa) + 5;</li></ol>",
    answer: "<p>B．a[5] = *(pa+4)*2</p>",
    explain: "<p>pa 指向 a[0]，*(pa+4) 就是 a[4]=5，乘 2 得 10 并赋给 a[5]，整个表达式的值也是 10。</p>"
  },
  {
    id: 'ex-102', no: '真 76', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 按 C++17 校订选项",
    title: "若有以下定义，则下列语句执行后能显示 42 的是…",
    quiz: {"type": "mcq", "options": ["cout<<*p+5<<endl;", "cout<<*(p+5)<<endl;", "cout<<taba[2][2]<<endl;", "cout<<*(*(taba+1)+1)<<endl;"], "answer": 3, "qtype": "选择"},
    question: "<p>按 C++17，哪条语句能合法输出 42？</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>int taba[2][4]={ {6,5},{35,42,21,19} } , *p=&amp;taba[0][0];</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> cout&lt;&lt;*p+5&lt;&lt;endl;</li><li><b>B.</b> cout&lt;&lt;*(p+5)&lt;&lt;endl;</li><li><b>C.</b> cout&lt;&lt;taba[2][2]&lt;&lt;endl;</li><li><b>D.</b> cout&lt;&lt;*(*(taba+1)+1)&lt;&lt;endl;</li></ol>",
    answer: "<p>D．<code>*(*(taba+1)+1)</code></p>",
    explain: "<p>taba 转换为行指针，taba+1 指向第二行。取出这一行再向右移一格，就得到 taba[1][1]，值为 42。A 计算 6+5，C 的行下标 2 越界。</p><p>原题按连续布局选 B，但 p 只指向第一行内的元素。这一行只有 4 项，p+4 已是尾后位置，p+5 超出允许范围。按 C++17，原 D 的 p[0][1] 也不合法，本站将 D 改为行指针写法。</p>"
  },
  {
    id: 'ex-103', no: '真 77', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "下列无法构成重载的一对函数是（ ）",
    quiz: {"type": "mcq", "options": ["float add(float f1, float f2);      int add(int i1, int i2);", "float sum(float f1, float f2);      float sum(float f1, float f2,float f3);", "float plus(float f1, int i1);      int sum (int i1, float f1);", "float show(float f1, float f2);      int show(int i1, int i2)"], "answer": 2, "qtype": "选择"},
    question: "<p>下列无法构成重载的一对函数是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> float add(float f1, float f2);      int add(int i1, int i2);</li><li><b>B.</b> float sum(float f1, float f2);      float sum(float f1, float f2,float f3);</li><li><b>C.</b> float plus(float f1, int i1);      int sum (int i1, float f1);</li><li><b>D.</b> float show(float f1, float f2);      int show(int i1, int i2)</li></ol>",
    answer: "<p>C．float plus(float f1, int i…</p>",
    explain: "<p>重载要求同名不同参。C 中两个函数一个叫 plus、一个叫 sum，名字都不同，根本谈不上重载。</p>"
  },
  {
    id: 'ex-104', no: '真 78', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 条件校订",
    title: "辨别普通构造与复制构造",
    quiz: {"type": "mcq", "options": ["用 A b(3); 创建 b", "用 A b = a; 创建 b", "执行 f(a); 时初始化形参", "用 A b(a); 创建 b"], "answer": 0, "qtype": "选择"},
    question: "<p>类 A 只有公开的 A(int) 和 A(const A&amp;) 两个构造函数。已知 A a(1); 以及 void f(A); 的定义，以下哪项在构造所述对象时不调用复制构造函数？</p>\n<ol class=\"opt-list\"><li><b>A.</b> 用 A b(3); 创建 b</li><li><b>B.</b> 用 A b = a; 创建 b</li><li><b>C.</b> 执行 f(a); 时初始化形参</li><li><b>D.</b> 用 A b(a); 创建 b</li></ol>",
    answer: "<p>A．用 A b(3); 创建 b</p>",
    explain: "<p>A 传入整数，匹配 A(int)。B、D 用已有对象 a 初始化 b，C 用 a 初始化按值形参，三者都复制。原题中的“函数返回对象”还受返回表达式及复制省略影响，不能据此断言一定会复制。</p>"
  },
  {
    id: 'ex-105', no: '真 79', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "假定有下列类的定义：",
    quiz: {"type": "mcq", "options": ["c1 具有数据成员 mem，其访问控制属性是 public", "class1 类没有构造函数", "声明 c1 对象时，不执行任何代码", "c1 在栈区分配 4 字节存储空间"], "answer": 3, "qtype": "选择"},
    question: "<p>假定有下列类的定义：</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>class class1  {\nint mem;\npublic:\nclass1 ( ) { mem = 1;} ;\n};</code></pre>\n<p>如果 class1 c1; 则对 c1 描述正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> c1 具有数据成员 mem，其访问控制属性是 public</li><li><b>B.</b> class1 类没有构造函数</li><li><b>C.</b> 声明 c1 对象时，不执行任何代码</li><li><b>D.</b> c1 在栈区分配 4 字节存储空间</li></ol>",
    answer: "<p>D．c1 在栈区分配 4 字节存储空间</p>",
    explain: "<p>class1 只有一个 int 成员且没有虚函数，大小为 4；c1 是局部对象，分配在栈上。mem 是 private（A 错），有构造函数（B 错），构造时执行了 mem=1（C 错）。</p>"
  },
  {
    id: 'ex-106', no: '真 80', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "分析下列代码，类 Ba 的构造函数（不含复制构造…",
    quiz: {"type": "mcq", "options": ["2", "1", "9", "10"], "answer": 2, "qtype": "选择"},
    question: "<p>分析下列代码，类 Ba 的构造函数（不含复制构造）执行了多少次（ ）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>class Ba{\npublic: Ba(){}\n};\n\nBa b1, b2=b1, aa[8];</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 2</li><li><b>B.</b> 1</li><li><b>C.</b> 9</li><li><b>D.</b> 10</li></ol>",
    answer: "<p>C．9</p>",
    explain: "<p>b1 调用 1 次默认构造，b2=b1 走复制构造，aa[8] 调用 8 次，共 9 次。卷面答案 D（10）把复制构造也算进去了，与题干「不含复制构造」矛盾。</p>"
  },
  {
    id: 'ex-107', no: '真 81', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "分析下列代码，类 A1 和类 B1 的关系描述错…",
    quiz: {"type": "mcq", "options": ["A1 是基类，B1 是派生类；B1 继承了 sub1、sub2、sub3、A1 成员函数。", "B1 类的对象可以直接访问 sub1 成员函数", "B1 类的对象不能直接访问 ax 数据成员", "派生方式是公有继承，即 A1 类中的成员属性不变的继承到 B1（无法继承的除外）"], "answer": 0, "qtype": "选择"},
    question: "<p>分析下列代码，类 A1 和类 B1 的关系描述错误的是（ ）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>class A1 {\npublic:\n    void sub1();\n    A1 ( );\nprotected:\n    void sub2();\nprivate:\n    int ax;\n    void sub3();\n};\n\nclass B1: public A1 {\n};</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> A1 是基类，B1 是派生类；B1 继承了 sub1、sub2、sub3、A1 成员函数。</li><li><b>B.</b> B1 类的对象可以直接访问 sub1 成员函数</li><li><b>C.</b> B1 类的对象不能直接访问 ax 数据成员</li><li><b>D.</b> 派生方式是公有继承，即 A1 类中的成员属性不变的继承到 B1（无法继承的除外）</li></ol>",
    answer: "<p>A．A1 是基类，B1 是派生类；B1 继承了 sub1…</p>",
    explain: "<p>A 把构造函数 A1() 也列入了自动继承的函数。这里没有用 using A1::A1 引入基类构造函数，创建 B1 时会先初始化它的 A1 基类部分。公有继承保留了 sub1 的公有访问权限，但不能从类外直接访问私有成员 ax。</p>"
  },
  {
    id: 'ex-108', no: '真 82', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "观察下列代码，如果定义一个对象 B b1; 则语…",
    quiz: {"type": "mcq", "options": ["Class A\nClass B", "Class B\nClass A", "Class A", "Class B"], "answer": 3, "qtype": "选择"},
    question: "<p>观察下列代码，如果定义一个对象 B b1; 则语句 b1.prn(); 的输出结果是（ ）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>class A {\npublic:\n    void prn (){ cout &lt;&lt;\"Class A\"&lt;&lt;endl; }\nprivate:\n    int num1;\n    int mum2;\n};\nclass B: public A {\npublic:\n    void prn() { cout &lt;&lt;\"Class B\" &lt;&lt;endl; }\nprivate:\n    int bnum1;\n};</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> Class A\nClass B</li><li><b>B.</b> Class B\nClass A</li><li><b>C.</b> Class A</li><li><b>D.</b> Class B</li></ol>",
    answer: "<p>D．Class B</p>",
    explain: "<p>prn 不是虚函数，B 类的同名函数把基类版本隐藏了，b1.prn() 静态绑定到 B::prn，只输出一行 Class B。</p>"
  },
  {
    id: 'ex-109', no: '真 83', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 校订单选歧义",
    title: "假定有基类 A 和基于 A 的派生类 B",
    quiz: {"type": "mcq", "options": ["若 A 未声明析构函数，编译器会隐式声明一个", "B 类对象消亡前，先执行 A 类的析构函数，再执行 B 类的析构函数", "两类都可以声明公有的无参析构函数", "销毁单独创建的 A 对象时，无需执行 B 的析构函数"], "answer": 1, "qtype": "选择"},
    question: "<p>B 公有继承 A。两类均可在 main 中创建并正常销毁局部对象。按 C++17，以下关于析构函数的说法哪项错误？</p>\n<ol class=\"opt-list\"><li><b>A.</b> 若 A 未声明析构函数，编译器会隐式声明一个</li><li><b>B.</b> B 类对象消亡前，先执行 A 类的析构函数，再执行 B 类的析构函数</li><li><b>C.</b> 两类都可以声明公有的无参析构函数</li><li><b>D.</b> 销毁单独创建的 A 对象时，无需执行 B 的析构函数</li></ol>",
    answer: "<p>B．先执行 B 的析构函数体，后执行 A 的析构函数体。</p>",
    explain: "<p>创建 B 时先建 A 基类部分，再建派生部分。销毁时顺序相反，所以 B 项颠倒了先后。原 C 项还要求析构函数必须公有，这在一般情况下也不成立。这里把 C 改成“可以声明”，保留唯一错项。</p>"
  },
  {
    id: 'ex-110', no: '真 84', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题",
    title: "C++程序员给函数、类和变量命名时应当遵循一定的…",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>C++程序员给函数、类和变量命名时应当遵循一定的命名约定。（ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>命名约定不是语法强制，但统一风格（类名首字母大写、变量用驼峰等）能显著提高可读性，是公认的编程规范。</p>"
  },
  {
    id: 'ex-111', no: '真 85', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题",
    title: "C++程序中，一个类的构造函数可以被重载。（ ）",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>C++程序中，一个类的构造函数可以被重载。（ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>构造函数名固定为类名，只要参数个数或类型不同就能定义多个，即可以重载。</p>"
  },
  {
    id: 'ex-112', no: '真 86', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题",
    title: "字节通常指的是 8 位的内存单元",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>字节通常指的是 8 位的内存单元。（ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>C++ 保证 1 字节就是 1 个 char 的存储单元，目前主流平台都是 8 位。</p>"
  },
  {
    id: 'ex-113', no: '真 87', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "若有以下定义，则下列那个语句是错误（ ）",
    quiz: {"type": "mcq", "options": ["Staff staffa;   staffa = stuff[0];", "Staff staffa;   staffa.name = stuff[1].name;", "Staff staffa;   staffa.salary = 9000; ,", "staff[1] = staff[0];"], "answer": 1, "qtype": "选择"},
    question: "<p>若有以下定义，则下列那个语句是错误（ ） struct Staff {</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>    char name[30];\n    double salary;\n} staff[2]={ {\"Zhang\",5000}, {\"wang\", 8000} };</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> Staff staffa;   staffa = stuff[0];</li><li><b>B.</b> Staff staffa;   staffa.name = stuff[1].name;</li><li><b>C.</b> Staff staffa;   staffa.salary = 9000; ,</li><li><b>D.</b> staff[1] = staff[0];</li></ol>",
    answer: "<p>B．Staff staffa; staffa.name …</p>",
    explain: "<p>name 是字符数组，数组名是常量地址，不能用 = 整体赋值，要用 strcpy。A、D 是结构体整体赋值，C 是给 double 成员赋值，都合法。</p>"
  },
  {
    id: 'ex-114', no: '真 88', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题",
    title: "判断 ch 是数字字符的 C 语言表达式正确是（…",
    quiz: {"type": "mcq", "options": ["'0' <= ch <= '9'", "ch >= '0' && ch <= '9'", "ch >= '1' && ch <= '10'", "(ch < '0' || ch > '9')"], "answer": 1, "qtype": "选择"},
    question: "<p>判断 ch 是数字字符的 C 语言表达式正确是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> '0' &lt;= ch &lt;= '9'</li><li><b>B.</b> ch &gt;= '0' &amp;&amp; ch &lt;= '9'</li><li><b>C.</b> ch &gt;= '1' &amp;&amp; ch &lt;= '10'</li><li><b>D.</b> (ch &lt; '0' || ch &gt; '9')</li></ol>",
    answer: "<p>B．ch &gt;= '0' &amp;&amp; ch &lt;= '9'</p>",
    explain: "<p>A 是连续比较，等价于 (ch&gt;='0')&lt;='9'，结果恒为真；C 的 '10' 不是合法字符常量；D 判断的正好是非数字。</p>"
  },
  {
    id: 'ex-115', no: '真 89', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题",
    title: "定义数组 int A[5]={1,2,3,4,5…",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>定义数组 int A[5]={1,2,3,4,5};，那么 A[5]的值是 5。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>A[5] 已经越界，最后一个合法元素是 A[4]，其值为 5；访问 A[5] 属于未定义行为。</p>"
  },
  {
    id: 'ex-116', no: '真 90', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题",
    title: "如果不希望某个变量的值被改变,则定义该变量的时候…",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>如果不希望某个变量的值被改变,则定义该变量的时候可以在前面加上 const 关键字。（ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>const 修饰的变量在初始化之后不能再被赋值，编译器会检查并拒绝修改。</p>"
  },
  {
    id: 'ex-117', no: '真 91', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题",
    title: "typedef 语句定义了一个新的数据类型",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>typedef 语句定义了一个新的数据类型。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>typedef 只是给已有类型起别名（如 typedef int INT），并不会产生新的数据类型。</p>"
  },
  {
    id: 'ex-118', no: '真 92', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题",
    title: "用双引号括起的字符串隐式地包括了结尾的空字符",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>用双引号括起的字符串隐式地包括了结尾的空字符。（ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>双引号字符串在末尾自动加 '\\0'，所以 \"abc\" 占 4 字节；单引号字符常量不含结尾空字符。</p>"
  },
  {
    id: 'ex-119', no: '真 93', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题",
    title: "第一个枚举量的值默认为 1",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>第一个枚举量的值默认为 1。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>枚举量默认从 0 开始递增，第一个枚举量的值是 0 而不是 1。</p>"
  },
  {
    id: 'ex-120', no: '真 94', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题",
    title: "定义数组 short a[10]",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>定义数组 short a[10]，则 cout&lt;&lt;a 和 cout&lt;&lt;&amp;a[0]输出的值一样。（ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>数组名在表达式中退化为首元素地址，a 与 &amp;a[0] 的值（地址）相同，只是类型不同。</p>"
  },
  {
    id: 'ex-121', no: '真 95', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题",
    title: "通常，C++将数组名视为数组的第一个元素的地址，…",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>通常，C++将数组名视为数组的第一个元素的地址，因此用 sizeof 运算符作用于数组名时会返回数组第一个元素的长度。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>sizeof(数组名) 返回整个数组占用的字节数（元素个数 × 元素大小），只有数组名退化成指针后才是元素大小。</p>"
  },
  {
    id: 'ex-122', no: '真 96', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 四、补充程序题",
    title: "有一个数列，它的第一项为 5，第二项为 8，从第…",
    question: "<p>有一个数列，它的第一项为 5，第二项为 8，从第三项开始每一项都是它的前面两项之和，完成以下程序，计算此数列的前 10 项，并依次输出。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nint main( )\n{\n    int a[10];\n    a[0] = 5;\n    a[1] = 8;\n    for(int i=2;①____;i++)\n    {\n        ②____;\n    }\n    for(③____;i&lt;10;i++)\n    {\n        cout&lt;&lt;a[i]&lt;&lt;' ';\n    }\n    cout&lt;&lt;endl;\n    return 0;\n}</code></pre>",
    answer: "<p>① i&lt;10（或 i&lt;=9） ② a[i]=a[i-1]+a[i-2] ③ int i=0</p>",
    explain: "<p>前 10 项存放在 a[0]~a[9]，故循环条件是 i&lt;10；递推式由前两项相加；输出循环要重新声明 i 并从 0 开始，因为前一个循环结束时 i 已经是 10。</p>"
  },
  {
    id: 'ex-123', no: '真 97', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 四、补充程序题",
    title: "有一个著名的国际象棋与麦子的问题",
    question: "<p>有一个著名的国际象棋与麦子的问题，智者向国王索取麦子，而麦子的数量“仅仅只是”，在第 1 个格子中放 1 粒麦子，第 2 个格子放 2 粒，第 3 个放 4 粒，以此类推，放满棋盘，所需要的麦子总数即可。现模拟前 n 格的麦子个数（设：1≤n≤30），输入格子数 n，按顺序输出每一格的麦子个数，最后输出麦子总数。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\n    int n,i;\n    cin&gt;&gt;n;\n    int *b = new int[n];\n    int sum;\n    b[0]=sum=1;\n    cout&lt;&lt;b[0];\n    for(i=1;i&lt;n;i++)\n    {</code></pre>\n<p>①<b class=\"blank\">____</b> ②<b class=\"blank\">____</b></p>\n<pre class=\"code\" data-lang=\"cpp\"><code>        cout&lt;&lt;\" \"&lt;&lt;b[i];\n    }\n    cout&lt;&lt;endl&lt;&lt;sum&lt;&lt;endl;\n    delete []b;\n    return 0;\n}</code></pre>",
    answer: "<p>① b[i] = b[i-1]*2; ② sum += b[i];</p>",
    explain: "<p>每格麦子数是前一格的两倍；每算出一格就累加进 sum，最后才能输出总数。</p>"
  },
  {
    id: 'ex-124', no: '真 98', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 五、读程序题",
    title: "要求：读程序，把代码补充完整，并写出程序的运行结…",
    question: "<p>要求：读程序，把代码补充完整，并写出程序的运行结果：</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nclass Shape\n{\npublic: Shape(){} ~Shape(){}\n    float GetArea(){return -1;}\n};\n\nclass Rectangle:____//①使类 Rectangle 以 public 的方式继承类 Shape\n{\npublic: Rectangle(float len,float width):m_len(len),m_width(width){}\n    ~Rectangle(){};\n    float GetArea(){return m_len*m_width;}\n    float GetLength(){return m_len;}\n    float GetWidth(){return m_width;}\nprivate:\n    float m_len,m_width;\n};\nclass Square:____//②使类 Square 以 public 的方式继承类 Rectangle\n{\npublic:\nSquare(float len);\n    ____;//③ Square 类的析构函数\n};\nSquare::Square(float len):Rectangle(len,len)\n{\n}\n\nint main()\n{\n    ____;//④创建 len 为 6、width 为 4 的 Rectangle 类对象\n    cout&lt;&lt;\"The len of the rectangle is \"&lt;&lt;rp-&gt;GetLength()&lt;&lt;endl;\n    cout&lt;&lt;\"The width of the rectangle is \"&lt;&lt;rp-&gt;GetWidth()&lt;&lt;endl;\n    cout&lt;&lt;\"The area of the rectangle is \"&lt;&lt;⑤____&lt;&lt;endl;\n    delete rp;\n    ____;//⑥创建 len 为 5 的 Square 类对象\n    cout&lt;&lt;\"The area of the Square is \"&lt;&lt;sp-&gt;GetArea()&lt;&lt;endl;\n    delete sp;\n    return 0;\n}</code></pre>\n<p>写出程序的运行结果： ⑦<b class=\"blank\">____</b> ⑧<b class=\"blank\">____</b> ⑨<b class=\"blank\">____</b> ⑩<b class=\"blank\">____</b></p>",
    answer: "<p>① public Shape ② public Rectangle ③ ~Square(){} ④ Rectangle *rp = new Rectangle(6,4); ⑤ rp-&gt;GetArea() ⑥ Square *sp = new Square(5); ⑦ The len of the rectangle is 6 ⑧ The width of the rectangle is 4 ⑨ The area of the rectangle is 24 ⑩ The area of the Square is 25</p>",
    explain: "<p>两处冒号都已在题干中给出，空内从 public 开始。公有继承写作 class 派生类 : public 基类；rp 是 Rectangle*，调用 GetArea 得 6×4=24；Square 用边长 5 构造，面积为 25。</p>"
  },
  {
    id: 'ex-125', no: '真 99', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "C++标识符的第一个字符必须是____或____",
    question: "<p>C++标识符的第一个字符必须是<b class=\"blank\">____</b>或<b class=\"blank\">____</b>。</p>",
    answer: "<p>字母；下划线</p>",
    explain: "<p>标识符只能由字母、数字、下划线组成，且首字符必须是字母或下划线，不能是数字。</p>"
  },
  {
    id: 'ex-126', no: '真 100', chapter: 'ch1', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "任何程序都可分解为 3 种基本控制结构：____…",
    question: "<p>任何程序都可分解为 3 种基本控制结构：<b class=\"blank\">____</b>、<b class=\"blank\">____</b>和循环结构。</p>",
    answer: "<p>顺序；选择（分支）</p>",
    explain: "<p>三种基本控制结构是顺序、选择和循环，任何算法都可以由它们组合表达。</p>"
  },
  {
    id: 'ex-127', no: '真 101', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "设 x,i,j,k 都是 int 变量",
    quiz: {"type": "fill", "answer": "32", "qtype": "填空"},
    question: "<p>设 x,i,j,k 都是 int 变量，表达式 x=(i=4,j=16,k=32); 计算后，x 的值为<b class=\"blank\">____</b>。</p>",
    answer: "<p>32</p>",
    explain: "<p>逗号表达式依次执行 i=4、j=16、k=32，整个表达式的值是最后一项 32。</p>"
  },
  {
    id: 'ex-128', no: '真 102', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "____是取地址运算符",
    quiz: {"type": "fill", "answer": "&", "qtype": "填空"},
    question: "<p><b class=\"blank\">____</b>是取地址运算符，可以获取变量的地址。</p>",
    answer: "<p>&amp;</p>",
    explain: "<p>&amp; 是取地址运算符（单目），* 是间接访问（解引用）运算符，两者互为逆运算。</p>"
  },
  {
    id: 'ex-129', no: '真 103', chapter: 'ch1', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "2KB 是____字节",
    quiz: {"type": "fill", "answer": "2048", "qtype": "填空"},
    question: "<p>2KB 是<b class=\"blank\">____</b>字节。(直接填数字)</p>",
    answer: "<p>2048</p>",
    explain: "<p>1KB=1024 字节，2KB=2×1024=2048 字节。</p>"
  },
  {
    id: 'ex-130', no: '真 104', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "已知 a=12,b=7",
    quiz: {"type": "fill", "answer": "5", "qtype": "填空"},
    question: "<p>已知 a=12,b=7，a%b 的十进制数值为<b class=\"blank\">____</b>。</p>",
    answer: "<p>5</p>",
    explain: "<p>12÷7=1 余 5，% 取的是余数。</p>"
  },
  {
    id: 'ex-131', no: '真 105', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题 · 自解",
    title: "程序 int i; i=3.15; cout<<…",
    quiz: {"type": "fill", "answer": "3", "qtype": "填空"},
    question: "<p>程序 int i; i=3.15; cout&lt;&lt;i&lt;&lt;endl; 则运行结果：<b class=\"blank\">____</b>。</p>",
    answer: "<p>3</p>",
    explain: "<p>把 double 赋给 int 会丢弃小数部分（截断，不四舍五入），3.15 变成 3。</p>"
  },
  {
    id: 'ex-132', no: '真 106', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "将数组 a 的首地址赋给指针变量 p 的语句是_…",
    quiz: {"type": "fill", "answer": "p=a;", "qtype": "填空", "accept": ["p=&a[0];"]},
    question: "<p>将数组 a 的首地址赋给指针变量 p 的语句是<b class=\"blank\">____</b>。</p>",
    answer: "<p>p = a; 或 p = &amp;a[0];</p>",
    explain: "<p>数组名在表达式中就是首元素地址，两种写法完全等价。</p>"
  },
  {
    id: 'ex-133', no: '真 107', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "设 int a[2][3]= {{2},{3}}…",
    quiz: {"type": "fill", "answer": "a[1][0]", "qtype": "填空"},
    question: "<p>设 int a[2][3]= {{2},{3}}; 则数组元素<b class=\"blank\">____</b>的值为 3。</p>",
    answer: "<p>a[1][0]</p>",
    explain: "<p>{{2},{3}} 表示第一行只有 2、其余补 0；第二行首元素是 3，即 a[1][0]。</p>"
  },
  {
    id: 'ex-134', no: '真 108', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "C++使用运算符____申请动态内存",
    quiz: {"type": "fill", "answer": "new", "qtype": "填空"},
    question: "<p>C++使用运算符<b class=\"blank\">____</b>申请动态内存。</p>",
    answer: "<p>new</p>",
    explain: "<p>new 在堆上分配内存并返回地址，delete 负责释放；malloc/free 是 C 的方式，不会调用构造和析构函数。</p>"
  },
  {
    id: 'ex-135', no: '真 109', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "运算符____可以和指针变量连用",
    quiz: {"type": "fill", "answer": "*", "qtype": "填空"},
    question: "<p>运算符<b class=\"blank\">____</b>可以和指针变量连用，对指针所指向的内存地址单元进行间接访问。</p>",
    answer: "<p>*</p>",
    explain: "<p>* 作用于指针得到它所指的变量本身，可读可写，称为间接访问或解引用。</p>"
  },
  {
    id: 'ex-136', no: '真 110', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "int i; for(i=1;i<10;i+=3…",
    quiz: {"type": "fill", "answer": "3", "qtype": "填空"},
    question: "<p>int i; for(i=1;i&lt;10;i+=3){printf(\"* \");} 循环体将执行<b class=\"blank\">____</b>次。（填数字）</p>",
    answer: "<p>3</p>",
    explain: "<p>i 取 1、4、7 时各执行一次，i=10 时退出，共 3 次。</p>"
  },
  {
    id: 'ex-137', no: '真 111', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "若有定义 int a[6]={2,4,6,8,1…",
    quiz: {"type": "fill", "answer": "4", "qtype": "填空"},
    question: "<p>若有定义 int a[6]={2,4,6,8,10,12}; 则*(a+1) 的值是<b class=\"blank\">____</b>。</p>",
    answer: "<p>4</p>",
    explain: "<p>a 是数组名，a+1 指向 a[1]，*(a+1) 就是 a[1]，值为 4。</p>"
  },
  {
    id: 'ex-138', no: '真 112', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "若 x 为 int 类型",
    quiz: {"type": "fill", "answer": "x==0", "qtype": "填空", "accept": ["0==x"]},
    question: "<p>若 x 为 int 类型，请以最简单的形式写出与逻辑表达式 !x 等价的 C/C++ 语言关系表达式<b class=\"blank\">____</b>。</p>",
    answer: "<p>x == 0</p>",
    explain: "<p>!x 在 x 为 0 时为真，所以等价于判断 x 是否等于 0；注意不能写成 x=0（那是赋值）。</p>"
  },
  {
    id: 'ex-139', no: '真 113', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "定义：double x=3.5,y=3.2; 则…",
    quiz: {"type": "fill", "answer": "1.5", "qtype": "填空"},
    question: "<p>定义：double x=3.5,y=3.2; 则表达式 (int)x*0.5 的值是<b class=\"blank\">____</b>。（必须去掉多余的0）</p>",
    answer: "<p>1.5</p>",
    explain: "<p>(int)x 先把 3.5 截断为 3，再 3×0.5，结果为 double 型的 1.5。</p>"
  },
  {
    id: 'ex-140', no: '真 114', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "现有语句 “int a=5;”",
    quiz: {"type": "fill", "answer": "100", "qtype": "填空"},
    question: "<p>现有语句 “int a=5;”，则执行语句 “a+=a*=10;” 后，a 的值为<b class=\"blank\">____</b>。</p>",
    answer: "<p>100</p>",
    explain: "<p>复合赋值从右往左结合：先 a*=10 使 a=50 并返回 50，再 a+=50 得 100。</p>"
  },
  {
    id: 'ex-141', no: '真 115', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "char word[3][10]={\"China…",
    quiz: {"type": "fill", "answer": "mark", "qtype": "填空"},
    question: "<pre class=\"code\" data-lang=\"cpp\"><code>char word[3][10]={\"China\",\"Denmark\",\"Spain\"}，则 printf(\"%s\",&amp;word[1][3]) 的值为____。</code></pre>",
    answer: "<p>mark</p>",
    explain: "<p>word[1] 是 \"Denmark\"，&amp;word[1][3] 指向第 4 个字符 m，从这里开始输出就是 mark。</p>"
  },
  {
    id: 'ex-142', no: '真 116', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "表达式 3 and 0 and 5 的结果是什么…",
    quiz: {"type": "fill", "answer": "false", "qtype": "填空", "accept": ["0", "False"]},
    question: "<p>表达式 3 and 0 and 5 的结果是什么<b class=\"blank\">____</b>。（写出布尔值结果）</p>",
    answer: "<p>false（即 0）</p>",
    explain: "<p>and 是 &amp;&amp; 的替代记号，3 &amp;&amp; 0 已经为假，短路后不再看 5，整个表达式为假。</p>"
  },
  {
    id: 'ex-143', no: '真 117', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "在程序中，如果调用自定义的函数，且函数定义在后，…",
    quiz: {"type": "fill", "answer": "函数原型声明", "qtype": "填空"},
    question: "<p>在程序中，如果调用自定义的函数，且函数定义在后，调用在先，则必须在调用函数之前有<b class=\"blank\">____</b>。</p>",
    answer: "<p>函数原型声明</p>",
    explain: "<p>先调用后定义时，编译器需要提前知道函数名、返回类型和参数表；否则按隐式声明处理，参数类型对不上就会报错。</p>"
  },
  {
    id: 'ex-144', no: '真 118', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "一个 C++ 的源文件（.cpp）可以由多个函数…",
    quiz: {"type": "fill", "answer": "全局", "qtype": "填空", "accept": ["全局变量"]},
    question: "<p>在函数和类之外、全局命名空间中定义的普通变量通常称为____变量。</p>",
    answer: "<p>全局</p>",
    explain: "<p>全局变量属于全局命名空间。使用它之前需要可见的声明，局部同名变量还可能遮蔽它。</p>"
  },
  {
    id: 'ex-145', no: '真 119', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "一个 C/C++ 程序总是从____函数开始执行",
    quiz: {"type": "fill", "answer": "main()", "qtype": "填空", "accept": ["main"]},
    question: "<p>一个 C/C++ 程序总是从<b class=\"blank\">____</b>函数开始执行。</p>",
    answer: "<p>main()</p>",
    explain: "<p>程序入口固定为 main 函数，操作系统加载程序后从这里开始执行。</p>"
  },
  {
    id: 'ex-146', no: '真 120', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "C++允许几个功能类似的函数同名",
    quiz: {"type": "fill", "answer": "形式参数列表", "qtype": "填空", "accept": ["形参列表", "参数列表", "形参", "形式参数", "参数类型或个数"]},
    question: "<p>C++允许几个功能类似的函数同名，但这些同名函数的<b class=\"blank\">____</b>必须不同，称这些同名函数为重载函数。</p>",
    answer: "<p>形式参数（参数表）</p>",
    explain: "<p>重载的判定依据是参数的个数、类型或顺序不同；只有返回值不同不能构成重载。</p>"
  },
  {
    id: 'ex-147', no: '真 121', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "引用不能独立存在",
    quiz: {"type": "fill", "answer": "别名", "qtype": "填空"},
    question: "<p>引用不能独立存在，它只是其他变量的<b class=\"blank\">____</b>。</p>",
    answer: "<p>别名</p>",
    explain: "<p>引用是已存在变量的别名，定义时必须初始化，之后对引用的操作就是对原变量本身的操作。</p>"
  },
  {
    id: 'ex-148', no: '真 122', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "类的继承是指子类继承基类的____和成员函数",
    quiz: {"type": "fill", "answer": "数据成员", "qtype": "填空"},
    question: "<p>类的继承是指子类继承基类的<b class=\"blank\">____</b>和成员函数。</p>",
    answer: "<p>数据成员</p>",
    explain: "<p>派生类继承基类的数据成员和成员函数；其中私有成员被继承但在派生类中不可直接访问。</p>"
  },
  {
    id: 'ex-149', no: '真 123', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "类实质上定义的是一个对象类型",
    quiz: {"type": "fill", "answer": "属性", "qtype": "填空"},
    question: "<p>类实质上定义的是一个对象类型，它描述了属于该类的所有对象的性质，包括<b class=\"blank\">____</b>和行为两个主要部分。</p>",
    answer: "<p>属性（数据成员）</p>",
    explain: "<p>类描述对象的属性（数据成员）和行为（成员函数）两个部分。</p>"
  },
  {
    id: 'ex-150', no: '真 124', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "用____关键字修饰的类不能被继承",
    quiz: {"type": "fill", "answer": "final", "qtype": "填空"},
    question: "<p>用<b class=\"blank\">____</b>关键字修饰的类不能被继承。</p>",
    answer: "<p>final</p>",
    explain: "<p>C++11 起用 final 修饰类（class A final）禁止被继承；C++98 只能把构造函数设为 private 来间接达到目的。</p>"
  },
  {
    id: 'ex-151', no: '真 125', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 一、填空题",
    title: "C/C++语言中",
    quiz: {"type": "fill", "answer": "0", "qtype": "填空"},
    question: "<p>C/C++语言中，数组元素的下标下限为<b class=\"blank\">____</b>。</p>",
    answer: "<p>0</p>",
    explain: "<p>C/C++ 数组下标从 0 开始，最后一个元素的下标是长度减 1。</p>"
  },
  {
    id: 'ex-152', no: '真 126', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "下述代码执行后，a、b 的值各为多少？",
    quiz: {"type": "mcq", "options": ["a=4, b=1", "a=0, b=1", "a=1, b=1", "a=4, b=0"], "answer": 0, "qtype": "选择"},
    question: "<p>下述代码执行后，a、b 的值各为多少？</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>int a = 0, b = 0;\na = (b++, 4);</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> a=4, b=1</li><li><b>B.</b> a=0, b=1</li><li><b>C.</b> a=1, b=1</li><li><b>D.</b> a=4, b=0</li></ol>",
    answer: "<p>A．a=4, b=1</p>",
    explain: "<p>逗号表达式先算 b++（b 变 1，表达式的值为 0），再取 4 作为整个逗号表达式的值赋给 a。</p>"
  },
  {
    id: 'ex-153', no: '真 127', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "若 i,j 已定义为 int 类型",
    quiz: {"type": "mcq", "options": ["25", "20", "24", "30"], "answer": 1, "qtype": "选择"},
    question: "<p>若 i,j 已定义为 int 类型，则以下程序段中内循环体的总的执行次数是（ ）？</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>for(i=5;i;i--)\n  for(j=0;j&lt;4;j++)\n  {......}//内循环体</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 25</li><li><b>B.</b> 20</li><li><b>C.</b> 24</li><li><b>D.</b> 30</li></ol>",
    answer: "<p>B．20</p>",
    explain: "<p>外层 i 取 5、4、3、2、1 共 5 次，每次内层 j 从 0 到 3 共 4 次，总共 5×4=20 次。</p>"
  },
  {
    id: 'ex-154', no: '真 128', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "当执行以下程序段时",
    quiz: {"type": "mcq", "options": ["循环体将执行一次", "循环体将执行两次", "循环体将执行无限次", "系统将提示有语法错误"], "answer": 0, "qtype": "选择"},
    question: "<p>当执行以下程序段时，以下答案正确的是（ ）？</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>x=-1;\ndo{\n  x=x*x;\n}while(!x);</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 循环体将执行一次</li><li><b>B.</b> 循环体将执行两次</li><li><b>C.</b> 循环体将执行无限次</li><li><b>D.</b> 系统将提示有语法错误</li></ol>",
    answer: "<p>A．循环体将执行一次</p>",
    explain: "<p>x=-1 进入循环，x=x*x=1，while(!x) 即 !1=0 为假，退出循环，只执行了一次。</p>"
  },
  {
    id: 'ex-155', no: '真 129', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "设变量已正确定义并赋值",
    quiz: {"type": "mcq", "options": ["x=y*5=x+z", "int(15.8%5)", "x=25%5.0", "x=y+z+5,++y"], "answer": 3, "qtype": "选择"},
    question: "<p>设变量已正确定义并赋值，以下正确的表达式是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> x=y*5=x+z</li><li><b>B.</b> int(15.8%5)</li><li><b>C.</b> x=25%5.0</li><li><b>D.</b> x=y+z+5,++y</li></ol>",
    answer: "<p>D．x=y+z+5, ++y</p>",
    explain: "<p>A 把值赋给了表达式 y*5，非法；B 的 % 不能用于浮点；C 的 25%5.0 操作数是 double，非法；D 是合法的逗号表达式。</p>"
  },
  {
    id: 'ex-156', no: '真 130', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "若有说明语句：char s='\\42'; 则变量…",
    quiz: {"type": "mcq", "options": ["包含一个字符", "包含两个字符", "包含三个字符", "说明不合法，s 的值不确定"], "answer": 0, "qtype": "选择"},
    question: "<p>若有说明语句：char s='\\42'; 则变量 s（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> 包含一个字符</li><li><b>B.</b> 包含两个字符</li><li><b>C.</b> 包含三个字符</li><li><b>D.</b> 说明不合法，s 的值不确定</li></ol>",
    answer: "<p>A．包含一个字符</p>",
    explain: "<p>\\42 是八进制转义，对应十进制 34 的字符（双引号），只占 1 个字节。</p>"
  },
  {
    id: 'ex-157', no: '真 131', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "已知字符 'a' 的 ASCII 码为 97",
    quiz: {"type": "mcq", "options": ["98,b", "语法不合法", "98,99", "98,c"], "answer": 3, "qtype": "选择"},
    question: "<p>已知字符 'a' 的 ASCII 码为 97，执行下列语句的输出是（ ）。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>printf(\"%d,%c\",'b','b'+1);</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 98,b</li><li><b>B.</b> 语法不合法</li><li><b>C.</b> 98,99</li><li><b>D.</b> 98,c</li></ol>",
    answer: "<p>D．98,c</p>",
    explain: "<p>'b' 的 ASCII 码是 98，%d 输出 98；'b'+1 得 99，%c 输出字符 c。</p>"
  },
  {
    id: 'ex-158', no: '真 132', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "以下运算符优先级按从高到低排列正确的是（ ）",
    quiz: {"type": "mcq", "options": ["算术运算、赋值运算、关系运算", "关系运算、赋值运算、算术运算", "算术运算、关系运算、赋值运算", "关系运算、算术运算、赋值运算"], "answer": 2, "qtype": "选择"},
    question: "<p>以下运算符优先级按从高到低排列正确的是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> 算术运算、赋值运算、关系运算</li><li><b>B.</b> 关系运算、赋值运算、算术运算</li><li><b>C.</b> 算术运算、关系运算、赋值运算</li><li><b>D.</b> 关系运算、算术运算、赋值运算</li></ol>",
    answer: "<p>C．算术运算、关系运算、赋值运算</p>",
    explain: "<p>优先级从高到低为：算术 &gt; 关系 &gt; 逻辑 &gt; 赋值，赋值运算符最低。</p>"
  },
  {
    id: 'ex-159', no: '真 133', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "下列程序的执行结果是（ ）",
    quiz: {"type": "mcq", "options": ["5", "a", "6", "程序有误"], "answer": 2, "qtype": "选择"},
    question: "<p>下列程序的执行结果是（ ）。 void fun(int *p)</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>{(*p)++;}\nint main()\n{ int a=5;\n  fun(&amp;a);\n  printf(\"%d\",a);\n  return 0;\n}</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 5</li><li><b>B.</b> a</li><li><b>C.</b> 6</li><li><b>D.</b> 程序有误</li></ol>",
    answer: "<p>C．6</p>",
    explain: "<p>形参是指针，(*p)++ 直接对 a 自增，a 由 5 变成 6。</p>"
  },
  {
    id: 'ex-160', no: '真 134', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "下列程序段执行后 s 值为（ ）",
    quiz: {"type": "mcq", "options": ["15", "9", "6", "4"], "answer": 2, "qtype": "选择"},
    question: "<p>下列程序段执行后 s 值为（ ）。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>int i=5, s=0;\nwhile(--i != 0)\n{ if(i%2==1)\n    continue;\n  s+=i;\n}</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 15</li><li><b>B.</b> 9</li><li><b>C.</b> 6</li><li><b>D.</b> 4</li></ol>",
    answer: "<p>C．6</p>",
    explain: "<p>i 从 5 递减：i=4 是偶数累加 4，i=3 是奇数 continue，i=2 累加 2，i=1 跳过，i=0 时循环结束，s=6。</p>"
  },
  {
    id: 'ex-161', no: '真 135', chapter: 'ch2', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "判断 i 和 j 至少有一个值为非 0 的表达式…",
    quiz: {"type": "mcq", "options": ["i!=0 && j!=0", "i+j!=0", "i||j", "i&&j"], "answer": 2, "qtype": "选择"},
    question: "<p>判断 i 和 j 至少有一个值为非 0 的表达式是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> i!=0 &amp;&amp; j!=0</li><li><b>B.</b> i+j!=0</li><li><b>C.</b> i||j</li><li><b>D.</b> i&amp;&amp;j</li></ol>",
    answer: "<p>C．i || j</p>",
    explain: "<p>「至少有一个非 0」就是逻辑或。A 要求两个都非 0；B 在 i=1、j=-1 时为 0 却不满足；D 是逻辑与。</p>"
  },
  {
    id: 'ex-162', no: '真 136', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "函数调用语句 function((a,b),c)…",
    quiz: {"type": "mcq", "options": ["1", "3", "2", "语法有误"], "answer": 2, "qtype": "选择"},
    question: "<p>函数调用语句 function((a,b),c) 中含有的实参个数为（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> 1</li><li><b>B.</b> 3</li><li><b>C.</b> 2</li><li><b>D.</b> 语法有误</li></ol>",
    answer: "<p>C．2</p>",
    explain: "<p>(a,b) 是逗号表达式，只算一个实参；外层那个逗号才是实参分隔符，所以共 2 个实参。</p>"
  },
  {
    id: 'ex-163', no: '真 137', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "以下代码的输出结果是（ ）",
    quiz: {"type": "mcq", "options": ["语句出错", "188", "123a", "12310"], "answer": 2, "qtype": "选择"},
    question: "<p>以下代码的输出结果是（ ）。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>string s=\"123\";\nchar c='a';\ncout &lt;&lt; s+c &lt;&lt; endl;</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 语句出错</li><li><b>B.</b> 188</li><li><b>C.</b> 123a</li><li><b>D.</b> 12310</li></ol>",
    answer: "<p>C．123a</p>",
    explain: "<p>string 与 char 相加会调用 operator+，把字符追加到串尾，得到 \"123a\"。</p>"
  },
  {
    id: 'ex-164', no: '真 138', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "不正确的赋值或赋初值的方式是（ ）",
    quiz: {"type": "mcq", "options": ["char str[]=\"string\";", "char str[7]={'s', 't', 'r', 'i', 'n', 'g'};", "char str[10];  str=\"string\";", "char str[7]={'s', 't', 'r', 'i', 'n', 'g', '\\0'};"], "answer": 2, "qtype": "选择"},
    question: "<p>不正确的赋值或赋初值的方式是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> char str[]=\"string\";</li><li><b>B.</b> char str[7]={'s', 't', 'r', 'i', 'n', 'g'};</li><li><b>C.</b> char str[10];  str=\"string\";</li><li><b>D.</b> char str[7]={'s', 't', 'r', 'i', 'n', 'g', '\\0'};</li></ol>",
    answer: "<p>C．char str[10]; str=\"string\"…</p>",
    explain: "<p>数组名是常量，不能用 = 整体赋值，只能用 strcpy 或逐元素赋值；A、B、D 都是初始化，合法。</p>"
  },
  {
    id: 'ex-165', no: '真 139', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "关于递归函数以下叙述错误的是（ ）",
    quiz: {"type": "mcq", "options": ["递归函数是自己调用自己", "递归函数的运行速度很快", "递归函数占用较多的存储空间", "递归函数的运行速度一般比较慢。"], "answer": 1, "qtype": "选择"},
    question: "<p>关于递归函数以下叙述错误的是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> 递归函数是自己调用自己</li><li><b>B.</b> 递归函数的运行速度很快</li><li><b>C.</b> 递归函数占用较多的存储空间</li><li><b>D.</b> 递归函数的运行速度一般比较慢。</li></ol>",
    answer: "<p>B．递归函数的运行速度很快</p>",
    explain: "<p>递归每层都要保存现场、压栈，时间和空间开销都比循环大，速度通常更慢。</p>"
  },
  {
    id: 'ex-166', no: '真 140', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "若变量已正确定义并且指针 p 已经指向某个变量 …",
    quiz: {"type": "mcq", "options": ["p++", "x++", "*(p++)", "&x++"], "answer": 1, "qtype": "选择"},
    question: "<p>若变量已正确定义并且指针 p 已经指向某个变量 x，则 (*p)++ 相当于（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> p++</li><li><b>B.</b> x++</li><li><b>C.</b> *(p++)</li><li><b>D.</b> &amp;x++</li></ol>",
    answer: "<p>B．x++</p>",
    explain: "<p>p 指向 x，(*p)++ 就是对 x 自增。A 改的是指针，C 是 *(p++) 先取值再移指针，D 语法错误。</p>"
  },
  {
    id: 'ex-167', no: '真 141', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "类 ABC 定义如下：",
    quiz: {"type": "mcq", "options": ["public float max(float a, float b, float c){}", "public int max(int c, int d){}", "public float max(float a, float b){}", "private int max(int a, int b, int c){}"], "answer": 1, "qtype": "选择"},
    question: "<p>类 ABC 定义如下：</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>1. public class ABC{\n2.    public int max( int a, int b){   }</code></pre>\n<p>3. 4. } 将以下哪个方法插入行 3 是不合法的。（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> public float max(float a, float b, float c){}</li><li><b>B.</b> public int max(int c, int d){}</li><li><b>C.</b> public float max(float a, float b){}</li><li><b>D.</b> private int max(int a, int b, int c){}</li></ol>",
    answer: "<p>B．public int max(int c, int …</p>",
    explain: "<p>B 的参数表 (int,int) 与已有的 max(int,int) 完全一致，只有参数名不同，属于重复定义，不能构成重载。</p>"
  },
  {
    id: 'ex-168', no: '真 142', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "数组名作为参数时",
    quiz: {"type": "mcq", "options": ["函数调用时是将实参数组的所有元素值传给形参。", "函数调用时是将实参数组的第一个元素值传给形参。", "函数调用时是将实参数组的首地址传给形参。", "函数调用时是将实参数组的所有元素的地址传给形参。"], "answer": 2, "qtype": "选择"},
    question: "<p>数组名作为参数时，以下叙述正确的是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> 函数调用时是将实参数组的所有元素值传给形参。</li><li><b>B.</b> 函数调用时是将实参数组的第一个元素值传给形参。</li><li><b>C.</b> 函数调用时是将实参数组的首地址传给形参。</li><li><b>D.</b> 函数调用时是将实参数组的所有元素的地址传给形参。</li></ol>",
    answer: "<p>C．将实参数组的首地址传给形参</p>",
    explain: "<p>数组名作实参时退化为指针，形参接收的是首地址，函数内可以通过它修改实参数组。</p>"
  },
  {
    id: 'ex-169', no: '真 143', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "已知 int a=7,b=9,c=6; 则 c …",
    quiz: {"type": "mcq", "options": ["9", "6", "0", "7"], "answer": 3, "qtype": "选择"},
    question: "<p>已知 int a=7,b=9,c=6; 则 c 的结果是（ ）。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>{\nif(a&lt;b)\n      if(b&lt;0)c=0;\n      else c+=1;\n   printf(\"%d\\n\",c);\n}</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 9</li><li><b>B.</b> 6</li><li><b>C.</b> 0</li><li><b>D.</b> 7</li></ol>",
    answer: "<p>D．7</p>",
    explain: "<p>a&lt;b 成立进入 if，b&lt;0 不成立，else 与它上面最近的 if 配对，执行 c+=1，c 由 6 变成 7。</p>"
  },
  {
    id: 'ex-170', no: '真 144', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "下列程序段的输出结果是（ ）",
    quiz: {"type": "mcq", "options": ["a=2,b=1", "a=1,b=1", "a=1,b=0", "a=2,b=2"], "answer": 0, "qtype": "选择"},
    question: "<p>下列程序段的输出结果是（ ）。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>int main()\n{\n   int x = 1, a = 0, b = 0;\nswitch(x)\n   {\n      case 0:  b++;\n      case 1:  a++;\n      case 2:  a++; b++;\n   }\n   printf(\"a=%d,b=%d\\n\",a,b);\n   return 0;\n}</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> a=2,b=1</li><li><b>B.</b> a=1,b=1</li><li><b>C.</b> a=1,b=0</li><li><b>D.</b> a=2,b=2</li></ol>",
    answer: "<p>A．a=2,b=1</p>",
    explain: "<p>x=1 跳到 case 1，a++ 后没有 break，继续贯穿到 case 2：a 再加为 2，b 加为 1；case 0 没有执行。</p>"
  },
  {
    id: 'ex-171', no: '真 145', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题 · 自解",
    title: "C++程序中，一个类的析构函数可以被重载。（ ）",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>C++程序中，一个类的析构函数可以被重载。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>析构函数不能重载、不能带参数、不能有返回值，一个类只能有一个析构函数。</p>"
  },
  {
    id: 'ex-172', no: '真 146', chapter: 'ch3', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题 · 自解",
    title: "do-while 循环的循环体",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>do-while 循环的循环体，其最少执行次数为 1 次。（ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>do-while 先执行循环体再判断条件，所以循环体至少执行一次。</p>"
  },
  {
    id: 'ex-173', no: '真 147', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "要使类中的某个成员变量只能被它自身访问到",
    quiz: {"type": "mcq", "options": ["protected", "public", "private", "不可以加修饰符"], "answer": 2, "qtype": "选择"},
    question: "<p>要使类中的某个成员变量只能被它自身访问到，该变量可用什么修饰符修饰？（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> protected</li><li><b>B.</b> public</li><li><b>C.</b> private</li><li><b>D.</b> 不可以加修饰符</li></ol>",
    answer: "<p>C．private</p>",
    explain: "<p>private 成员只能被本类的成员函数和友元访问，派生类也不行，是三种访问控制里最严格的。</p>"
  },
  {
    id: 'ex-174', no: '真 148', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 二、选择题 · 自解",
    title: "若有以下定义：",
    quiz: {"type": "mcq", "options": ["ps+2", "s[2]", "ps[2]", "ps+=2, *ps;"], "answer": 0, "qtype": "选择"},
    question: "<p>若有以下定义：</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>char s[20]=\"programming\",*ps=s;</code></pre>\n<p>则不能代表字符 o 的表达式是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> ps+2</li><li><b>B.</b> s[2]</li><li><b>C.</b> ps[2]</li><li><b>D.</b> ps+=2, *ps;</li></ol>",
    answer: "<p>A．ps+2</p>",
    explain: "<p>ps+2 得到的是地址（指针），不是字符；*(ps+2)、ps[2]、s[2] 才表示字符 o。</p>"
  },
  {
    id: 'ex-175', no: '真 149', chapter: 'ch4', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题 · 自解",
    title: "使用结构指针访问结构成员时",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>使用结构指针访问结构成员时，可以用箭头操作符代替原来的点操作符。（ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>p-&gt;name 与 (*p).name 等价，箭头运算符专用于结构体或类指针。</p>"
  },
  {
    id: 'ex-176', no: '真 150', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题 · 自解",
    title: "函数中可以没有 return 语句",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>函数中可以没有 return 语句。（ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>返回类型为 void 的函数不需要 return；其他函数只要不使用返回值，也可以省略。</p>"
  },
  {
    id: 'ex-177', no: '真 151', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题 · 自解",
    title: "函数可以传递多个形参",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>函数可以传递多个形参。（ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>形参表可以有任意多个参数，用逗号分隔。</p>"
  },
  {
    id: 'ex-178', no: '真 152', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题 · 自解",
    title: "C++不允许存在同名的函数",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>C++不允许存在同名的函数。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>函数重载就是同名函数，只要参数表不同就可以共存。</p>"
  },
  {
    id: 'ex-179', no: '真 153', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题 · 自解",
    title: "使用 new 运算符开辟存储空间后",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>使用 new 运算符开辟存储空间后，不必使用 delete 运算符撤销相应的空间。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>new 申请的内存在堆上，不会自动回收，必须 delete（数组用 delete[]），否则内存泄漏。</p>"
  },
  {
    id: 'ex-180', no: '真 154', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 三、判断题 · 自解",
    title: "C++程序可以直接访问对象的私有成员",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>C++程序可以直接访问对象的私有成员。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>private 成员只能通过类的成员函数或友元访问，外部代码不能直接访问。</p>"
  },
  {
    id: 'ex-181', no: '真 155', chapter: 'ch1', kind: 'exam',
    source: "2020–2021 期末 · 一、填空题 · 自解",
    title: "C 或 C++源程序经过编译生成____文件",
    question: "<p>C 或 C++源程序经过编译生成<b class=\"blank\">____</b>文件，再通过<b class=\"blank\">____</b>生成可执行文件。</p>",
    answer: "<p>目标（.obj）；链接</p>",
    explain: "<p>编译把源程序翻译成目标文件，链接器再把目标文件与库函数连接成可执行文件。</p>"
  },
  {
    id: 'ex-182', no: '真 156', chapter: 'ch1', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解",
    title: "关于 C++语言和 C 语言的关系",
    quiz: {"type": "mcq", "options": ["C++语言是从 C 语言发展演变而来的", "C++语言是对 C 语言进行了改进和扩充", "C++语言全面兼容 C 语言，并支持面向对象的程序设计", "C++语言和 C 语言没有任何关系，是全新开发的一门编程语言"], "answer": 3, "qtype": "选择"},
    question: "<p>关于 C++语言和 C 语言的关系，下列叙述不正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> C++语言是从 C 语言发展演变而来的</li><li><b>B.</b> C++语言是对 C 语言进行了改进和扩充</li><li><b>C.</b> C++语言全面兼容 C 语言，并支持面向对象的程序设计</li><li><b>D.</b> C++语言和 C 语言没有任何关系，是全新开发的一门编程语言</li></ol>",
    answer: "<p>D．C++语言和 C 语言没有任何关系，是全新开发的一门…</p>",
    explain: "<p>C++ 由 C 发展而来，兼容 C 的大部分语法并增加面向对象机制；「没有任何关系」的说法错误。</p>"
  },
  {
    id: 'ex-183', no: '真 157', chapter: 'ch7', kind: 'exam',
    source: "2020–2021 期末 · 一、填空题 · 自解",
    title: "每当创建某个类的对象都会自动调用其____函数",
    question: "<p>每当创建某个类的对象都会自动调用其<b class=\"blank\">____</b>函数，而对象生存期结束时会自动调用类的<b class=\"blank\">____</b>函数。</p>",
    answer: "<p>构造；析构</p>",
    explain: "<p>对象创建时自动调用构造函数完成初始化，生存期结束时自动调用析构函数完成清理。</p>"
  },
  {
    id: 'ex-184', no: '真 158', chapter: 'ch7', kind: 'exam',
    source: "2020–2021 期末 · 一、填空题 · 自解",
    title: "类的数据成员和成员函数的访问控制属性有：publ…",
    question: "<p>类的数据成员和成员函数的访问控制属性有：public、<b class=\"blank\">____</b>和<b class=\"blank\">____</b>。其中<b class=\"blank\">____</b>属性的成员可以被类的对象直接访问。若某成员不写访问控制属性关键字，则其默认是<b class=\"blank\">____</b>。</p>",
    answer: "<p>protected；private；public；private</p>",
    explain: "<p>三种访问控制属性是 public、protected、private；只有 public 成员能被对象直接访问；class 中默认是 private。</p>"
  },
  {
    id: 'ex-185', no: '真 159', chapter: 'ch2', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解",
    title: "下列变量名不合法的是（ ）",
    quiz: {"type": "mcq", "options": ["Break", "_123", "\"123\"", "M123"], "answer": 2, "qtype": "选择"},
    question: "<p>下列变量名不合法的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> Break</li><li><b>B.</b> _123</li><li><b>C.</b> \"123\"</li><li><b>D.</b> M123</li></ol>",
    answer: "<p>C．\"123\"</p>",
    explain: "<p>标识符不能是字符串字面量，也不能以数字开头；Break 首字母大写，不是关键字，合法。</p>"
  },
  {
    id: 'ex-186', no: '真 160', chapter: 'ch4', kind: 'exam',
    source: "2020–2021 期末 · 一、填空题 · 自解",
    title: "数组 unsigned short int a[…",
    question: "<p>数组 unsigned short int a[3][5]一共<b class=\"blank\">____</b>个元素。该数组占<b class=\"blank\">____</b>字节。</p>",
    answer: "<p>15；30</p>",
    explain: "<p>3 行 × 5 列 = 15 个元素；unsigned short 占 2 字节，15×2=30 字节。</p>"
  },
  {
    id: 'ex-187', no: '真 161', chapter: 'ch2', kind: 'exam',
    source: "2020–2021 期末 · 一、填空题 · 自解",
    title: "枚举类型定义为：enum COLOR{ WHIT…",
    question: "<p>枚举类型定义为：enum COLOR{ WHITE, BLACK=100, RED, BLUE, GREEN=300}; 则 WHITE 和 BLUE 的值分别为<b class=\"blank\">____</b>和<b class=\"blank\">____</b>。</p>",
    answer: "<p>0；102</p>",
    explain: "<p>WHITE 未赋值，从 0 开始；BLACK=100，RED=101，BLUE=102。</p>"
  },
  {
    id: 'ex-188', no: '真 162', chapter: 'ch2', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解",
    title: "以下语句输出结果为 4 的是（ ）",
    quiz: {"type": "mcq", "options": ["cout<<5/10*8<<endl;", "cout<<5/10*8.0<<endl;", "cout<<5/10.0*8<<endl;", "cout<<double(5/10*8)<<endl;"], "answer": 2, "qtype": "选择"},
    question: "<p>以下语句输出结果为 4 的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> cout&lt;&lt;5/10*8&lt;&lt;endl;</li><li><b>B.</b> cout&lt;&lt;5/10*8.0&lt;&lt;endl;</li><li><b>C.</b> cout&lt;&lt;5/10.0*8&lt;&lt;endl;</li><li><b>D.</b> cout&lt;&lt;double(5/10*8)&lt;&lt;endl;</li></ol>",
    answer: "<p>C．5/10.0*8</p>",
    explain: "<p>A 是整数除法 0×8=0；B 是 0×8.0=0；C 中 5/10.0=0.5，乘 8 得 4；D 先整除得 0 再转 double。</p>"
  },
  {
    id: 'ex-189', no: '真 163', chapter: 'ch3', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解",
    title: "定义 int a=1; 下列循环体内的语句执行次…",
    quiz: {"type": "mcq", "options": ["0", "1", "2", "无限"], "answer": 2, "qtype": "选择"},
    question: "<p>定义 int a=1; 下列循环体内的语句执行次数是（ ） do</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>{\n    a--;\n}while(!a);</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 0</li><li><b>B.</b> 1</li><li><b>C.</b> 2</li><li><b>D.</b> 无限</li></ol>",
    answer: "<p>C．2</p>",
    explain: "<p>a=1 进入循环减为 0，!a 为真继续；再减为 -1，!a 为假退出，共执行 2 次。</p>"
  },
  {
    id: 'ex-190', no: '真 164', chapter: 'ch4', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解",
    title: "若有以下定义，则下列赋值不正确的是（ ）",
    quiz: {"type": "mcq", "options": ["person[1].name = person[0].name;", "person[1].salary = person[0].salary;", "person[1].name[0] = person[0].name[0];", "person[1] = person[0];"], "answer": 0, "qtype": "选择"},
    question: "<p>若有以下定义，则下列赋值不正确的是（ ） struct Person</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>{\n    char name[50];\n    double salary;\n}person[2]={{\"Li\",5000 }};</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> person[1].name = person[0].name;</li><li><b>B.</b> person[1].salary = person[0].salary;</li><li><b>C.</b> person[1].name[0] = person[0].name[0];</li><li><b>D.</b> person[1] = person[0];</li></ol>",
    answer: "<p>A．person[1].name = person[0]…</p>",
    explain: "<p>name 是字符数组，不能用 = 整体赋值，必须用 strcpy；结构体可以整体赋值（D），单个字符可以赋值（C）。</p>"
  },
  {
    id: 'ex-191', no: '真 165', chapter: 'ch4', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解",
    title: "数组 A 和数组 B 都是具有 10 个元素的 …",
    quiz: {"type": "mcq", "options": ["B = A;", "strcpy(B,A);", "B[10] = A[10];", "for(int i=0;i<10;B[i]=A[i],i++);"], "answer": 3, "qtype": "选择"},
    question: "<p>数组 A 和数组 B 都是具有 10 个元素的 int 型数组，下面能够正确实现把数组 A 复制到数组 B 的 C++代码是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> B = A;</li><li><b>B.</b> strcpy(B,A);</li><li><b>C.</b> B[10] = A[10];</li><li><b>D.</b> for(int i=0;i&lt;10;B[i]=A[i],i++);</li></ol>",
    answer: "<p>D．for(int i=0;i<10;B[i]=A[i]…</p>",
    explain: "<p>数组名不能整体赋值（A 错）；strcpy 用于字符串（B 错）；B[10]=A[10] 越界且只赋一个元素（C 错）；D 用循环逐元素复制，正确。</p>"
  },
  {
    id: 'ex-192', no: '真 166', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解 · C++17 格式校订",
    title: "递归函数的返回值",
    quiz: {"type": "mcq", "options": ["1", "3", "5", "8"], "answer": 1, "qtype": "选择"},
    question: "<p>以下程序的输出结果是（ ）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nint func(int a) {\n    if (a == 1)\n        return 1;\n    else\n        return func(a - 1) + 1;\n}\nint main() {\n    std::cout &lt;&lt; func(3);\n}</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 1</li><li><b>B.</b> 3</li><li><b>C.</b> 5</li><li><b>D.</b> 8</li></ol>",
    answer: "<p>B．3</p>",
    explain: "<p>进入 func(3) 时要等 func(2) 返回后再加 1。func(2) 同样等 func(1)。到 a=1 直接返回 1，随后两层各加 1，依次得到 2 和 3。</p>"
  },
  {
    id: 'ex-193', no: '真 167', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解",
    title: "下列函数原型声明中",
    quiz: {"type": "mcq", "options": ["double RectArea(double length, double weight);", "double RectArea(double length=1.0, double weight);", "double RectArea(double length, double weight=1.0);", "double RectArea(double length=1.0, double weight=1.0);"], "answer": 1, "qtype": "选择"},
    question: "<p>下列函数原型声明中，不正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> double RectArea(double length, double weight);</li><li><b>B.</b> double RectArea(double length=1.0, double weight);</li><li><b>C.</b> double RectArea(double length, double weight=1.0);</li><li><b>D.</b> double RectArea(double length=1.0, double weight=1.0);</li></ol>",
    answer: "<p>B．double RectArea(double len…</p>",
    explain: "<p>默认参数必须从右向左连续给出：B 中 length 有默认值，而它右边的 weight 没有，非法。</p>"
  },
  {
    id: 'ex-194', no: '真 168', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解 · 条件校订",
    title: "以下哪组函数既能构成重载，又能在不传实参时唯一选中一个版本（ ）",
    quiz: {"type": "mcq", "options": ["int max(int x, int y);\nint max(int y, int x);", "double fun(int x);\nint fun(int x);", "void show();\nvoid show(int n);", "double fun();\ndouble fun(int n=0);"], "answer": 2, "qtype": "选择"},
    question: "<p>以下哪组函数既能构成重载，又能在不传实参时唯一选中一个版本（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> int max(int x, int y);\nint max(int y, int x);</li><li><b>B.</b> double fun(int x);\nint fun(int x);</li><li><b>C.</b> void show();\nvoid show(int n);</li><li><b>D.</b> double fun();\ndouble fun(int n=0);</li></ol>",
    answer: "<p>C．void show(); 与 void show(int n);</p>",
    explain: "<p>A 只交换了形参名字，两个声明指向同一函数。B 只改返回类型，不能区分重载。C 允许两个声明，show() 只匹配无参版本。D 的两个声明也能构成重载，但 fun() 可以匹配两个版本，调用有二义性。原题若只问能否构成重载，C、D 都符合。</p>"
  },
  {
    id: 'ex-195', no: '真 169', chapter: 'ch6', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解",
    title: "下列能正确申请一个动态字符数组的是（ ）",
    quiz: {"type": "mcq", "options": ["char p=char new[ 10];", "char *p=new char[10];", "char p=new char;", "char *p=new char;"], "answer": 1, "qtype": "选择"},
    question: "<p>下列能正确申请一个动态字符数组的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> char p=char new[ 10];</li><li><b>B.</b> char *p=new char[10];</li><li><b>C.</b> char p=new char;</li><li><b>D.</b> char *p=new char;</li></ol>",
    answer: "<p>B．char *p = new char[10];</p>",
    explain: "<p>new 返回首地址，必须用指针接收；申请数组要写 new char[10]。</p>"
  },
  {
    id: 'ex-196', no: '真 170', chapter: 'ch7', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解",
    title: "下列有关类和对象的说法中",
    quiz: {"type": "mcq", "options": ["类是一种用户自定义的数据类型", "对象是类的一个实例", "进行类的声明时，要为其数据成员分配存储空间", "类的成员默认是 private 的"], "answer": 2, "qtype": "选择"},
    question: "<p>下列有关类和对象的说法中，不正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 类是一种用户自定义的数据类型</li><li><b>B.</b> 对象是类的一个实例</li><li><b>C.</b> 进行类的声明时，要为其数据成员分配存储空间</li><li><b>D.</b> 类的成员默认是 private 的</li></ol>",
    answer: "<p>C．进行类的声明时，要为其数据成员分配存储空间</p>",
    explain: "<p>声明类只是描述类型，不分配存储空间，定义对象时才分配。A、B、D 的说法都正确。</p>"
  },
  {
    id: 'ex-197', no: '真 171', chapter: 'ch4', kind: 'exam',
    source: "2020–2021 期末 · 三、 判断题 · 自解",
    title: "定义数组 int A[10]={1,2,3,4,…",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>定义数组 int A[10]={1,2,3,4,5,}；那么 A[5]的值是随机的。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>部分初始化的数组，其余元素自动补 0，不是随机值；只有未初始化的局部数组才是随机值。</p>"
  },
  {
    id: 'ex-198', no: '真 172', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 三、 判断题 · 自解",
    title: "函数体里只能写一个 return 语句",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>函数体里只能写一个 return 语句。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>函数体内可以有多个 return（例如分支里提前返回），但每次调用只执行其中一个。</p>"
  },
  {
    id: 'ex-199', no: '真 173', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 三、 判断题 · 自解",
    title: "任何一个函数必须有返回值",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>任何一个函数必须有返回值。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>返回类型为 void 的函数就没有返回值，也不需要在末尾写 return。</p>"
  },
  {
    id: 'ex-200', no: '真 174', chapter: 'ch6', kind: 'exam',
    source: "2020–2021 期末 · 三、 判断题 · 自解",
    title: "int *p = new int(10);该语句…",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>int *p = new int(10);该语句从堆内存申请了 10 个整型数的存储空间。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>new int(10) 只申请 1 个 int 并把它初始化为 10；申请 10 个整型数要写 new int[10]。</p>"
  },
  {
    id: 'ex-201', no: '真 175', chapter: 'ch8', kind: 'exam',
    source: "2020–2021 期末 · 三、 判断题 · 自解",
    title: "派生类以 public 继承方式从基类继承的 p…",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>派生类以 public 继承方式从基类继承的 private 成员，可以在派生类作用域范围内被访问。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>公有继承时基类 private 成员会被继承，但在派生类中不可直接访问，只能通过基类的公有接口。</p>"
  },
  {
    id: 'ex-202', no: '真 176', chapter: 'ch4', kind: 'exam',
    source: "2020–2021 期末 · 三、 判断题 · 自解",
    title: "定义数组 int A[10]={1,2,3,4,…",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>定义数组 int A[10]={1,2,3,4,5,}；那么 A[10]的值为 0。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>A[10] 已经越界，合法下标只有 A[0]~A[9]。</p>"
  },
  {
    id: 'ex-203', no: '真 177', chapter: 'ch4', kind: 'exam',
    source: "2020–2021 期末 · 三、 判断题 · 自解",
    title: "定义数组 int A[10]={1,2,3,4,…",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>定义数组 int A[10]={1,2,3,4,5,}；那么 A[10]代表整个数组。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>代表整个数组的是数组名 A；A[10] 是越界的元素，不是数组整体。</p>"
  },
  {
    id: 'ex-204', no: '真 178', chapter: 'ch7', kind: 'exam',
    source: "2020–2021 期末 · 二、 单项选择题 · 自解",
    title: "类的（ ）成员不允许通过类的对象直接访问",
    quiz: {"type": "mcq", "options": ["公有", "保护", "私有", "公有和保护"], "answer": 1, "qtype": "选择"},
    question: "<p>类的（ ）成员不允许通过类的对象直接访问，但允许其派生类的成员函数直接访问</p>\n<ol class=\"opt-list\"><li><b>A.</b> 公有</li><li><b>B.</b> 保护</li><li><b>C.</b> 私有</li><li><b>D.</b> 公有和保护</li></ol>",
    answer: "<p>B．保护</p>",
    explain: "<p>protected 成员对类外（对象）不可见，但对派生类的成员函数可见，正好符合题意。</p>"
  },
  {
    id: 'ex-205', no: '真 179', chapter: 'ch4', kind: 'exam',
    source: "2020–2021 期末 · 三、 判断题 · 自解",
    title: "定义数组 char s[10]={\"ABCDE\"…",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>定义数组 char s[10]={\"ABCDE\"}；该定义可以简化写作 char s[10]={ABCDE};（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>花括号里的字符串必须带引号；ABCDE 不加引号会被当成标识符，编译报错。</p>"
  },
  {
    id: 'ex-206', no: '真 180', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 三、 判断题 · 自解",
    title: "函数的形式参数表不能为空",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>函数的形式参数表不能为空。（ ）</p>",
    answer: "<p>错误</p>",
    explain: "<p>形参表可以为空，写作 f() 或 f(void)，表示不接收参数。</p>"
  },
  {
    id: 'ex-207', no: '真 181', chapter: 'ch8', kind: 'exam',
    source: "2020–2021 期末 · 五、读程序题 · 按原卷整理",
    title: "鲸鱼类的继承、构造与析构",
    quiz: {"type": "fill", "answer": ": public animal", "qtype": "填空", "stem": "补全公有继承声明，只填空缺部分：class whale ____ { /* 成员 */ };"},
    question: "<p>补全①公有继承和②构造函数头。判断③能否编译，若有错写出④改法，再写出改正后的六行输出。变量名与原卷一致。</p><pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\n#include &lt;string&gt;\nusing namespace std;\nclass animal {\n    int leg;\n    string color;\npublic:\n    animal(int l, string c) {\n        leg = l;\n        color = c;\n        cout &lt;&lt; \"animal出场了\" &lt;&lt; endl;\n    }\n    int getLeg() { return leg; }\n    string getColor() { return color; }\n    ~animal() { cout &lt;&lt; \"animal消失了\" &lt;&lt; endl; }\n};\nclass whale : ____ { // ①\n    string name;\n    string wishes = \"爱护环境,人人有责！\";\npublic:\n    ____ // ② 参数依次为 int l, string c, string n\n    {\n        name = n;\n        cout &lt;&lt; getColor() &lt;&lt; \"的鲸鱼\" &lt;&lt; n &lt;&lt; \"出场了\" &lt;&lt; endl;\n    }\n    string getName() { return name; }\n    void whaleSays() { cout &lt;&lt; wishes &lt;&lt; endl; }\n    ~whale() { cout &lt;&lt; \"鲸鱼\" &lt;&lt; getName() &lt;&lt; \"消失了\" &lt;&lt; endl; }\n};\nint main() {\n    whale Blue_whale(0, \"BLUE\", \"Peace\");\n    cout &lt;&lt; \"蓝鲸的颜色是：\" &lt;&lt; Blue_whale.color &lt;&lt; endl; // ③\n    cout &lt;&lt; \"蓝鲸说：\";\n    Blue_whale.whaleSays();\n    return 0;\n}</code></pre>",
    answer: "<p>① <code>public animal</code>。② <code>whale(int l, string c, string n) : animal(l,c)</code>。③ 有错。④ 将 <code>Blue_whale.color</code> 改为 <code>Blue_whale.getColor()</code>。</p><pre class=\"code\" data-lang=\"cpp\"><code>animal出场了\nBLUE的鲸鱼Peace出场了\n蓝鲸的颜色是：BLUE\n蓝鲸说：爱护环境,人人有责！\n鲸鱼Peace消失了\nanimal消失了</code></pre>",
    explain: "<p>先构造 animal，后进入 whale 的构造函数体。基类没有默认构造函数，必须在初始化列表传入 l 和 c。color 是基类私有成员，类外要用公开接口读取。离开 main 时先执行派生类析构函数，再析构基类。</p>"
  },
  {
    id: 'ex-208', no: '真 182', chapter: 'ch2', kind: 'exam',
    source: "2019–2020 期末 · 一、填空题 · 自解",
    title: "若输入 x=2，y=3，则表达式 y %=x+3…",
    quiz: {"type": "fill", "answer": "3", "qtype": "填空"},
    question: "<p>若输入 x=2，y=3，则表达式 y %=x+3; 的计算结果 y=<b class=\"blank\">____</b>。</p>",
    answer: "<p>3</p>",
    explain: "<p>y %= x+3 即 y = y % (x+3) = 3 % 5 = 3。</p>"
  },
  {
    id: 'ex-209', no: '真 183', chapter: 'ch2', kind: 'exam',
    source: "2019–2020 期末 · 一、填空题 · 自解",
    title: "C++表达式____能够表达数学关系 a>1 或…",
    quiz: {"type": "fill", "answer": "a>1 || a<-1", "qtype": "填空", "accept": ["a<-1 || a>1", "a>1 or a<-1", "a<-1 or a>1"]},
    question: "<p>C++表达式<b class=\"blank\">____</b>能够表达数学关系 a&gt;1 或 a&lt;-1。</p>",
    answer: "<p>a &gt; 1 || a &lt; -1</p>",
    explain: "<p>「或」用逻辑或 || 连接两个条件；不能写成 1&lt;a&lt;-1 这种连续比较。</p>"
  },
  {
    id: 'ex-210', no: '真 184', chapter: 'ch5', kind: 'exam',
    source: "2019–2020 期末 · 一、填空题 · 自解",
    title: "运行以下程序",
    quiz: {"type": "fill", "answer": "48", "qtype": "填空"},
    question: "<p>运行以下程序</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>long func (int x)\n{  long p;\n   if (x==0 || x==1) return 2;\n   p=x*func (x-1);\n   return p;\n}\nvoid main ( )\n{  cout&lt;&lt;func(4)&lt;&lt;endl;</code></pre>\n<p>输出结果是<b class=\"blank\">____</b>。</p>",
    answer: "<p>48</p>",
    explain: "<p>func(1)=2，func(2)=2×2=4，func(3)=3×4=12，func(4)=4×12=48。</p>"
  },
  {
    id: 'ex-211', no: '真 185', chapter: 'ch7', kind: 'exam',
    source: "2019–2020 期末 · 一、填空题 · 自解",
    title: "类成员的访问控制权限有____、____和___…",
    question: "<p>类成员的访问控制权限有<b class=\"blank\">____</b>、<b class=\"blank\">____</b>和<b class=\"blank\">____</b>三种。</p>",
    answer: "<p>private、protected、public（私有、保护、公有）</p>",
    explain: "<p>三种访问控制权限分别对应：本类可访问、本类及派生类可访问、所有位置可访问。</p>"
  },
  {
    id: 'ex-212', no: '真 186', chapter: 'ch2', kind: 'exam',
    source: "2019–2020 期末 · 二、选择题 · 自解",
    title: "下列哪个符号不是 C++ 的关键字",
    quiz: {"type": "mcq", "options": ["enum", "class", "using", "time"], "answer": 3, "qtype": "选择"},
    question: "<p>下列哪个符号不是 C++ 的关键字？（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> enum</li><li><b>B.</b> class</li><li><b>C.</b> using</li><li><b>D.</b> time</li></ol>",
    answer: "<p>D．time</p>",
    explain: "<p>enum、class、using 都是 C++ 关键字；time 是 &lt;ctime&gt; 里的库函数名，不是关键字。</p>"
  },
  {
    id: 'ex-213', no: '真 187', chapter: 'ch2', kind: 'exam',
    source: "2019–2020 期末 · 二、选择题 · 自解",
    title: "下列表达式完全正确的是（ ）",
    quiz: {"type": "mcq", "options": ["int a=\"a\";", "char c=1000;", "char c=\"abc\";", "char c='\\n';"], "answer": 3, "qtype": "选择"},
    question: "<p>下列表达式完全正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> int a=\"a\";</li><li><b>B.</b> char c=1000;</li><li><b>C.</b> char c=\"abc\";</li><li><b>D.</b> char c='\\n';</li></ol>",
    answer: "<p>D．char c='\\n';</p>",
    explain: "<p>A 把字符串赋给 int；B 的 1000 超出 char 范围；C 把字符串赋给 char；D 是合法的字符常量。</p>"
  },
  {
    id: 'ex-214', no: '真 188', chapter: 'ch2', kind: 'exam',
    source: "2019–2020 期末 · 二、选择题 · 自解",
    title: "“x 能被 3 整除且不能被 5 整除”可以表示…",
    quiz: {"type": "mcq", "options": ["!((x%3) || (x%5 != 0))", "!(x%3) && (x%5 != 0)", "x%3 || x%5", "x%3==0 || x%5 !=0"], "answer": 1, "qtype": "选择"},
    question: "<p>“x 能被 3 整除且不能被 5 整除”可以表示为（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> !((x%3) || (x%5 != 0))</li><li><b>B.</b> !(x%3) &amp;&amp; (x%5 != 0)</li><li><b>C.</b> x%3 || x%5</li><li><b>D.</b> x%3==0 || x%5 !=0</li></ol>",
    answer: "<p>B．!(x%3) && (x%5 != 0)</p>",
    explain: "<p>「能被 3 整除」即 !(x%3) 或 x%3==0，「不能被 5 整除」即 x%5!=0，两个条件用 &amp;&amp; 连接。</p>"
  },
  {
    id: 'ex-215', no: '真 189', chapter: 'ch2', kind: 'exam',
    source: "2019–2020 期末 · 二、选择题 · 自解",
    title: "字符串 \"I love \\t\\\"C++\\\"!\" …",
    quiz: {"type": "mcq", "options": ["15", "16", "17", "18"], "answer": 0, "qtype": "选择"},
    question: "<p>字符串 \"I love \\t\\\"C++\\\"!\" 在内存中占用（ ）字节存储空间？</p>\n<ol class=\"opt-list\"><li><b>A.</b> 15</li><li><b>B.</b> 16</li><li><b>C.</b> 17</li><li><b>D.</b> 18</li></ol>",
    answer: "<p>A．15</p>",
    explain: "<p>共 14 个字符（I、空格、love、空格、\\t、\\\"、C++、\\\"、!），加上结尾的 '\\0' 共 15 字节。</p>"
  },
  {
    id: 'ex-216', no: '真 190', chapter: 'ch4', kind: 'exam',
    source: "2019–2020 期末 · 二、选择题 · 自解",
    title: "已知有类型定义，enum color{Red, …",
    quiz: {"type": "mcq", "options": ["color", "C1", "Red", "enum"], "answer": 0, "qtype": "选择"},
    question: "<p>已知有类型定义，enum color{Red, Yellow, Black, Green, Blue} C1; 下面表示自定义类型的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> color</li><li><b>B.</b> C1</li><li><b>C.</b> Red</li><li><b>D.</b> enum</li></ol>",
    answer: "<p>A．color</p>",
    explain: "<p>enum color{...} 定义的类型名是 color；C1 是变量，Red 是枚举常量，enum 是关键字。</p>"
  },
  {
    id: 'ex-217', no: '真 191', chapter: 'ch5', kind: 'exam',
    source: "2019–2020 期末 · 二、选择题 · 自解",
    title: "为了提高函数调用的实际运行速度",
    quiz: {"type": "mcq", "options": ["递归函数", "重载函数", "内联函数", "带默认参数值的函数"], "answer": 2, "qtype": "选择"},
    question: "<p>为了提高函数调用的实际运行速度，可以将较简单的函数定义为（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 递归函数</li><li><b>B.</b> 重载函数</li><li><b>C.</b> 内联函数</li><li><b>D.</b> 带默认参数值的函数</li></ol>",
    answer: "<p>C．内联函数</p>",
    explain: "<p>内联在编译时把函数体展开到调用处，省去调用开销，从而提高运行速度。</p>"
  },
  {
    id: 'ex-218', no: '真 192', chapter: 'ch4', kind: 'exam',
    source: "2019–2020 期末 · 二、选择题 · 自解 · 题干校订",
    title: "已知 struct s { long d; ch…",
    quiz: {"type": "mcq", "options": ["5", "8", "12", "16"], "answer": 3, "qtype": "选择"},
    question: "<p>已知 struct s { long d; char* p; } s1; 假设 long 和指针均占 8 字节，结构体按 8 字节自然对齐，sizeof(s1) 是多少字节？</p><ol class=\"opt-list\"><li>A. 5</li><li>B. 8</li><li>C. 12</li><li>D. 16</li></ol>",
    answer: "<p>D．16</p>",
    explain: "<p>d 占偏移 0～7，p 占 8～15，合计 16 字节，无需额外填充。仅说“64 位机”不能确定 long 的大小。</p>"
  },
  {
    id: 'ex-219', no: '真 193', chapter: 'ch6', kind: 'exam',
    source: "2019–2020 期末 · 二、选择题 · 自解 · 题干校订",
    title: "已知 const char* p = \"I like C++…",
    quiz: {"type": "mcq", "options": ["cout<<p<<endl;", "p = \"I like All\";", "p = s;", "cin>>p;"], "answer": 3, "qtype": "选择"},
    question: "<p>已知 const char* p = \"I like C++\"; char s[] = \"Beijing\";下列语句错误的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> cout&lt;&lt;p&lt;&lt;endl;</li><li><b>B.</b> p = \"I like All\";</li><li><b>C.</b> p = s;</li><li><b>D.</b> cin&gt;&gt;p;</li></ol>",
    answer: "<p>D．cin &gt;&gt; p;</p>",
    explain: "<p>p 指向 const char，不能作为输入缓冲区，cin &gt;&gt; p 无法通过编译。p 本身不是常量指针，可以改指向另一个字符串或字符数组。</p>"
  },
  {
    id: 'ex-220', no: '真 194', chapter: 'ch7', kind: 'exam',
    source: "2019–2020 期末 · 二、选择题 · 自解",
    title: "以下有关析构函数的叙述",
    quiz: {"type": "mcq", "options": ["在一个类只能定义一个析构函数", "析构函数和构造函数一样可以有形参", "析构函数不允许用返回值", "析构函数名前必须冠有符号“~”"], "answer": 1, "qtype": "选择"},
    question: "<p>以下有关析构函数的叙述，不正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 在一个类只能定义一个析构函数</li><li><b>B.</b> 析构函数和构造函数一样可以有形参</li><li><b>C.</b> 析构函数不允许用返回值</li><li><b>D.</b> 析构函数名前必须冠有符号“~”</li></ol>",
    answer: "<p>B．析构函数和构造函数一样可以有形参</p>",
    explain: "<p>析构函数不能有形参、不能重载、不能有返回值，B 说「和构造函数一样可以有形参」是错的。</p>"
  },
  {
    id: 'ex-221', no: '真 195', chapter: 'ch8', kind: 'exam',
    source: "2019–2020 期末 · 四、程序题 · 自解 · 题干校订",
    title: "补全 b1 的公有继承声明",
    quiz: {"type": "fill", "answer": ": public a1", "qtype": "填空"},
    question: "<p>第①空。已定义基类 a1，请只填类名与左花括号之间的代码，使 b1 公有继承 a1。</p><pre class=\"code\" data-lang=\"cpp\"><code>class b1 ____ {\n    int z;\npublic:\n    b1() : z(0) {}\n};</code></pre>",
    answer: "<p><code>: public a1</code></p>",
    explain: "<p>完整的定义头是 <code>class b1 : public a1 {</code>。题干已给类名和左花括号，空内只写冒号、继承方式和基类名。省略 public 会变成私有继承。</p>"
  },
  {
    id: 'ex-222', no: '真 196', chapter: 'ch7', kind: 'exam',
    source: "2019–2020 期末 · 四、程序题 · 自解 · 题干校订",
    title: "按指定初值定义两个类对象",
    question: "<p>已知 a1 的公有构造函数 <code>a1(int x, int y)</code> 和 b1 的公有构造函数 <code>b1(int x, int y, int z)</code>。补全两条定义语句。</p><p>⑥ 定义 a1 对象 oa2，初值 x=2、y=5。</p><p>⑦ 定义 b1 对象 ob2，初值 x=4、y=6、z=8。</p>",
    answer: "<p>⑥ a1 oa2(2, 5); ⑦ b1 ob2(4, 6, 8);</p>",
    explain: "<p>用带参构造函数创建对象，实参按顺序对应形参；派生类要把自己的 z 和基类的 x、y 一起传进去。</p>"
  },
  {
    id: 'ex-223', no: '真 197', chapter: 'ch3', kind: 'exam',
    source: "2019–2020 期末 · 三、 简答题",
    title: "C++语言中用于构成选择结构的语句有哪些",
    question: "<p>C++语言中用于构成选择结构的语句有哪些？构成循环结构的语句有哪些？</p>",
    answer: "<p>选择：if、if-else、switch；循环：for、while、do-while</p>",
    explain: "<p>选择结构靠条件决定走哪条分支；循环结构靠条件决定是否重复执行循环体，两者可以任意嵌套。</p>"
  },
  {
    id: 'ex-224', no: '真 198', chapter: 'ch5', kind: 'exam',
    source: "2019–2020 期末 · 三、 简答题",
    title: "定义内联函数的关键字是什么",
    question: "<p>定义内联函数的关键字是什么？内联函数有哪些特点？</p>",
    answer: "<p>关键字 inline；以代码膨胀换时间，省去调用开销，适合短小且频繁调用的函数</p>",
    explain: "<p>内联函数在编译时把函数体插入调用点，没有压栈、跳转、返回的开销；函数体过大或含递归时编译器会忽略 inline。</p>"
  },
  {
    id: 'ex-225', no: '真 199', chapter: 'ch4', kind: 'exam',
    source: "2019–2020 期末 · 四、 程序题",
    title: "1、有 n 个人围成一圈",
    question: "<p>1、有 n 个人围成一圈，顺序排号，序号从 1 到 n。从第 1 个人开始报数（从 1 报到 3），凡报到 3 的人退出圈子，剩下的人继续从 1 到 3 进行报数。试编写程序计算出最后退出的是原来第几号的那位。（每空 1 分，共 6 分）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nvoid main()\n{\n const int max = 10;\n int i, k, m, n, people[max], * p;\n cout&lt;&lt;\"请输入当前的总人数（小于100）：\";\n cin&gt;&gt;n;\n p = people;\n for (i = 0; i &lt; n; i++)</code></pre>\n<p>①<b class=\"blank\">____</b> //初始化people数组</p>\n<pre class=\"code\" data-lang=\"cpp\"><code> i = 0;\n k = 0;\n m = 0;</code></pre>\n<p>②<b class=\"blank\">____</b> //循环报数</p>\n<pre class=\"code\" data-lang=\"cpp\"><code> {</code></pre>\n<p>③<b class=\"blank\">____</b> //开始报数 ④<b class=\"blank\">____</b> if (k == 3)</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>  {\n   *(p + i) = 0;   //退出的人people数组置零</code></pre>\n<p>⑤<b class=\"blank\">____</b> //更新计数</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>   m++;\n  }\n  i++;\nif (i == n)\n   i = 0;\n }\n while (*p == 0)   //在people数组中循环，找到最后一个非0项</code></pre>\n<p>⑥<b class=\"blank\">____</b></p>\n<pre class=\"code\" data-lang=\"cpp\"><code> cout&lt;&lt;\"最后退出的是原序号为\"&lt;&lt;*p&lt;&lt;\"的人\";\n}</code></pre>",
    answer: "<p>① *(p+i) = i+1; ② while (m &lt; n-1) ③ if (*(p+i) != 0) ④ k++; ⑤ k = 0; ⑥ p++;</p>",
    explain: "<p>数组里存 1~n 的编号；报数到 3 的人置 0 并出圈，m 记录已出圈人数，出到 n-1 人时剩下的就是最后一人；最后用 p++ 跳过前面被置 0 的元素找到它。</p>"
  },
  {
    id: 'ex-226', no: '真 200', chapter: 'ch5', kind: 'exam',
    source: "2019–2020 期末 · 三、 简答题",
    title: "什么是递归函数？有什么特点？",
    question: "<p>什么是递归函数？有什么特点？</p>",
    answer: "<p>函数直接或间接调用自身；必须有终止条件，代码简洁但时空开销大</p>",
    explain: "<p>递归把大问题分解成同类子问题，逐层调用直到边界；每层都要保存现场，深度过大会栈溢出，效率通常低于循环。</p>"
  },
  {
    id: 'ex-227', no: '真 201', chapter: 'ch7', kind: 'exam',
    source: "2019–2020 期末 · 三、 简答题",
    title: "什么是“类”？什么是“对象”？二者的区别是什么？",
    question: "<p>什么是“类”？什么是“对象”？二者的区别是什么？</p>",
    answer: "<p>类是抽象的数据类型（一类事物的共性），对象是类的一个具体实例</p>",
    explain: "<p>类描述属性和行为，相当于模板；对象按模板创建，占用内存。类是自定义数据类型，对象是该类型的一个变量。</p>"
  },
  {
    id: 'ex-228', no: '真 202', chapter: 'ch5', kind: 'exam',
    source: "2019–2020 期末 · 四、 程序题",
    title: "2、阅读以下代码",
    question: "<p>2、阅读以下代码，并填写答案（4分）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nint f1(int x, int y);  ①____\nint main()\n{\n  int m = 11;\n  int a = 2, b = 3;\n  cout &lt;&lt; f1(a, b) / m &lt;&lt; endl;②\n  cout &lt;&lt; \"a=\" &lt;&lt; a &lt;&lt; endl;③\n  cout &lt;&lt; \"b=\" &lt;&lt; b &lt;&lt; endl; ④\n  cout &lt;&lt; endl;\n}\nint f1(int a, int b)\n{\n  int m = 3;\n  a = a * 3;\n  b = b * 3;\n  return (a + b - m);\n}</code></pre>\n<p>问题： 请在①处补充缺失的代码 程序运行后，结果为： ②<b class=\"blank\">____</b> ③<b class=\"blank\">____</b> ④<b class=\"blank\">____</b></p>",
    answer: "<p>① int f1(int x, int y); ② 1 ③ a=2 ④ b=3</p>",
    explain: "<p>f1 定义在 main 之后，必须先声明原型；f1(2,3) 内部 a=6、b=9、m=3，返回 12，12/11 整除得 1；形参是值传递，实参 a、b 不变。</p>"
  },
  {
    id: 'ex-229', no: '真 203', chapter: 'ch1', kind: 'exam',
    source: "2020–2021 期末 · 一、 填空题 · 自解",
    title: "面向过程程序设计的三种基本结构是____、___…",
    question: "<p>面向过程程序设计的三种基本结构是<b class=\"blank\">____</b>、<b class=\"blank\">____</b>和<b class=\"blank\">____</b>；面向对象程序设计的三种特性是<b class=\"blank\">____</b>、<b class=\"blank\">____</b>和多态。</p>",
    answer: "<p>顺序、选择、循环；封装、继承（和多态）</p>",
    explain: "<p>面向过程的三种基本结构是顺序、选择、循环；面向对象的三大特性是封装、继承、多态。</p>"
  },
  {
    id: 'ex-230', no: '真 204', chapter: 'ch1', kind: 'exam',
    source: "2020–2021 期末 · 一、 填空题 · 自解",
    title: "C++程序的开发过程",
    question: "<p>C++程序的开发过程，首先是编写源程序，其扩展名为<b class=\"blank\">____</b>；然后，源程序经过编译生成目标程序，其扩展名为<b class=\"blank\">____</b>；最后再经过链接，生成可执行程序，该程序的扩展名为<b class=\"blank\">____</b>。</p>",
    answer: "<p>.cpp、.obj、.exe</p>",
    explain: "<p>源程序经编译生成目标文件 .obj，再经链接生成可执行文件 .exe；卷面答案页把 .exe 误印成 .exc。</p>"
  },
  {
    id: 'ex-231', no: '真 205', chapter: 'ch2', kind: 'exam',
    source: "2020–2021 期末 · 一、 填空题 · 自解",
    title: "32 位机上运行下面的代码",
    question: "<p>32 位机上运行下面的代码</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>  const short int NUM = 100;\nchar s1[NUM]=\"abcdef\";\nchar *s2 = \"abcdef\";\n  cout&lt;&lt;sizeof(NUM)&lt;&lt;endl;\ncout&lt;&lt;sizeof(s1)&lt;&lt;endl;\ncout&lt;&lt;sizeof(s2)&lt;&lt;endl;</code></pre>\n<p>输出结果是<b class=\"blank\">____</b>、<b class=\"blank\">____</b>和<b class=\"blank\">____</b>。</p>",
    answer: "<p>2、100、4</p>",
    explain: "<p>const short int 占 2 字节；s1 是长度为 100 的字符数组，sizeof 得 100；s2 是指针，32 位机占 4 字节。</p>"
  },
  {
    id: 'ex-232', no: '真 206', chapter: 'ch2', kind: 'exam',
    source: "2020–2021 期末 · 一、 填空题 · 自解 · 题干校订",
    title: "运行以下程序",
    quiz: {"type": "fill", "answer": "7.5", "qtype": "填空"},
    question: "<p>按标准 C++ 补齐头文件和 main 的返回类型后，程序输出什么？</p><pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\n#include &lt;iomanip&gt;\n#define PI 3.5\n#define S(x) PI*x*x\nint main() {\n    int a=1,b=2;\n    std::cout &lt;&lt; std::fixed &lt;&lt; std::setprecision(1) &lt;&lt; S(a+b);\n}</code></pre>",
    answer: "<p>7.5</p>",
    explain: "<p>宏展开 S(a+b) 得 3.5*a+b*a+b = 3.5×1+2×1+2 = 7.5。宏只做文本替换、不加括号，运算顺序会被改变。</p>"
  },
  {
    id: 'ex-233', no: '真 207', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 一、 填空题 · 自解",
    title: "函数由____、____、____和____四部…",
    question: "<p>函数由<b class=\"blank\">____</b>、<b class=\"blank\">____</b>、<b class=\"blank\">____</b>和<b class=\"blank\">____</b>四部分组成；其中参数的传递方式有<b class=\"blank\">____</b>和<b class=\"blank\">____</b>。</p>",
    answer: "<p>函数名、返回值类型、形式参数表、函数体；值传递、地址传递</p>",
    explain: "<p>这是函数定义的四要素；参数传递分值传递（复制一份）和地址传递（指针或引用，共享同一内存）。</p>"
  },
  {
    id: 'ex-234', no: '真 208', chapter: 'ch6', kind: 'exam',
    source: "2020–2021 期末 · 一、 填空题 · 自解",
    title: "若已知 int a[5], b[4][5]; i…",
    question: "<p>若已知 int a[5], b[4][5]; int *p=a, *q=&amp;b[0][0]; 则 a[i] 可以用指针表示成<b class=\"blank\">____</b>、<b class=\"blank\">____</b>和<b class=\"blank\">____</b>三种形式；b[i][j] 可以用指针变量 q 表示成<b class=\"blank\">____</b>。</p>",
    answer: "<p>p[i]、*(p+i)、*(a+i)；按原卷的线性偏移模型为 *(q + 5*i + j)，标准 C++17 跨行访问应使用行指针。</p>",
    explain: "<p>p 指向 a[0]，下标法与指针加法等价；二维数组按行连续存放，b[i][j] 距首元素 5×i+j 个位置。但 q 指向第一行内的元素，不能用它跨行解引用。应写 int (*row)[5] = b; 再用 *(*(row+i)+j)，其中 0≤i&lt;4，0≤j&lt;5。</p>"
  },
  {
    id: 'ex-235', no: '真 209', chapter: 'ch2', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "下列程序运行结果为整数 0 的是（ ）",
    quiz: {"type": "mcq", "options": ["cout<<1/5+1/5+1/5+1/5+1/5<<endl;", "cout<<4.0% 4<<endl;", "cout<<3/3<<endl;", "cout<<2/3.0<<endl;"], "answer": 0, "qtype": "选择"},
    question: "<p>下列程序运行结果为整数 0 的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> cout&lt;&lt;1/5+1/5+1/5+1/5+1/5&lt;&lt;endl;</li><li><b>B.</b> cout&lt;&lt;4.0% 4&lt;&lt;endl;</li><li><b>C.</b> cout&lt;&lt;3/3&lt;&lt;endl;</li><li><b>D.</b> cout&lt;&lt;2/3.0&lt;&lt;endl;</li></ol>",
    answer: "<p>A．cout<<1/5+1/5+1/5+1/5+1/5<…</p>",
    explain: "<p>1/5 是整数除法得 0，五个 0 相加仍是 0；C 得 1，D 得 0.666667，B 对 double 取模不合法。</p>"
  },
  {
    id: 'ex-236', no: '真 210', chapter: 'ch2', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "已知 int i=15; double m; 下…",
    quiz: {"type": "mcq", "options": ["m = i / (double)10;", "m = (double)i / 10;", "m = i / 10.0;", "m = double(i / 10);"], "answer": 3, "qtype": "选择"},
    question: "<p>已知 int i=15; double m; 下列语句结果与其它三句不同的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> m = i / (double)10;</li><li><b>B.</b> m = (double)i / 10;</li><li><b>C.</b> m = i / 10.0;</li><li><b>D.</b> m = double(i / 10);</li></ol>",
    answer: "<p>D．m = double(i / 10);</p>",
    explain: "<p>A、B、C 都先把 i 转成 double 再除，得 1.5；D 先做 15/10 整除得 1，再转 double，值是 1。</p>"
  },
  {
    id: 'ex-237', no: '真 211', chapter: 'ch2', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "已知： char array[]=\"BUPT\";",
    quiz: {"type": "mcq", "options": ["7 个字节", "4 个字节", "6 个字节", "5 个字节"], "answer": 3, "qtype": "选择"},
    question: "<p>已知： char array[]=\"BUPT\";，则数组 array 所占的存储空间为（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 7 个字节</li><li><b>B.</b> 4 个字节</li><li><b>C.</b> 6 个字节</li><li><b>D.</b> 5 个字节</li></ol>",
    answer: "<p>D．5 个字节</p>",
    explain: "<p>char array[]=\"BUPT\" 由初值确定长度为 5：4 个字符加结尾的 '\\0'。</p>"
  },
  {
    id: 'ex-238', no: '真 212', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "下列设置缺省参数正确的是（ ）",
    quiz: {"type": "mcq", "options": ["void func(int x=4);", "void func(int x=8, int y, int z=7);", "void func(int x=3, int y);", "void func(int x, int y=0, int z);"], "answer": 0, "qtype": "选择"},
    question: "<p>下列设置缺省参数正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> void func(int x=4);</li><li><b>B.</b> void func(int x=8, int y, int z=7);</li><li><b>C.</b> void func(int x=3, int y);</li><li><b>D.</b> void func(int x, int y=0, int z);</li></ol>",
    answer: "<p>A．void func(int x=4);</p>",
    explain: "<p>默认参数必须从右向左连续指定；B、C、D 都在有默认值的参数右边又出现了没有默认值的参数。</p>"
  },
  {
    id: 'ex-239', no: '真 213', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解 · C++17 格式校订",
    title: "下面程序的运行结果是（ ）",
    quiz: {"type": "mcq", "options": ["20,20", "10,10", "10,20", "20,10"], "answer": 1, "qtype": "选择"},
    question: "<p>下面程序的运行结果是（ ）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nvoid fun(int x, int &amp;y) { int t = x; x = y; y = t; }\nint main()\n{  int a[2] = { 10, 20 };\n   fun(a[0], a[1]);\n   cout &lt;&lt; a[0] &lt;&lt; \",\" &lt;&lt; a[1] &lt;&lt; endl;\n}</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 20,20</li><li><b>B.</b> 10,10</li><li><b>C.</b> 10,20</li><li><b>D.</b> 20,10</li></ol>",
    answer: "<p>B．10,10</p>",
    explain: "<p>x 是值传递，函数内交换的是副本，a[0] 不变；y 是引用，t=10 被写入 a[1]，a[1] 由 20 变 10。</p>"
  },
  {
    id: 'ex-240', no: '真 214', chapter: 'ch4', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "已知 const char *name[]={\"Merry\"…",
    quiz: {"type": "mcq", "options": ["Merry", "John", "5", "M"], "answer": 1, "qtype": "选择"},
    question: "<pre class=\"code\" data-lang=\"cpp\"><code>已知 const char *name[]={\"Merry\", \"John\", \"Hill\"}; cout&lt;&lt;name[1]&lt;&lt;endl; 输出结果是（  ）</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> Merry</li><li><b>B.</b> John</li><li><b>C.</b> 5</li><li><b>D.</b> M</li></ol>",
    answer: "<p>B．John</p>",
    explain: "<p>按 C++17 已为原题的字符串指针补上 const。name 是指针数组，name[1] 指向字符串 \"John\"，cout 输出整个字符串。</p>"
  },
  {
    id: 'ex-241', no: '真 215', chapter: 'ch3', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "请写出下面程序的运行结果（ ）",
    quiz: {"type": "mcq", "options": ["0", "1", "5", "6"], "answer": 1, "qtype": "选择"},
    question: "<p>请写出下面程序的运行结果（ ）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>int main()\n{  int x = -5,y=0;\n   while (x++) { y++; }\n   cout &lt;&lt; x &lt;&lt; endl;\n}</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 0</li><li><b>B.</b> 1</li><li><b>C.</b> 5</li><li><b>D.</b> 6</li></ol>",
    answer: "<p>B．1</p>",
    explain: "<p>x 从 -5 开始自增，while(x++) 在 x=0 时条件为假退出，但后置 ++ 已把 x 变成 1。</p>"
  },
  {
    id: 'ex-242', no: '真 216', chapter: 'ch6', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "已知 char a[]={\"abcd\"}; ch…",
    quiz: {"type": "mcq", "options": ["*(++p)", "&p[1]", "*p[1]", "p + 1"], "answer": 0, "qtype": "选择"},
    question: "<p>已知 char a[]={\"abcd\"}; char* p = a; 能够正确输出字符 b 的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> *(++p)</li><li><b>B.</b> &amp;p[1]</li><li><b>C.</b> *p[1]</li><li><b>D.</b> p + 1</li></ol>",
    answer: "<p>A．*(++p)</p>",
    explain: "<p>先让 p 指向 a[1]，再解引用得 'b'；用 cout 输出 B、D 的字符指针会从第二个字符开始打印 bcd，并非只打印 b。C 的 *p[1] 等价于 *(p[1])，语法错误。</p>"
  },
  {
    id: 'ex-243', no: '真 217', chapter: 'ch4', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "已知 int a[][5] = { {1},{2…",
    quiz: {"type": "mcq", "options": ["0", "6", "9", "10"], "answer": 3, "qtype": "选择"},
    question: "<pre class=\"code\" data-lang=\"cpp\"><code>已知 int a[][5] = { {1},{2,3},{4,5,6},{7,8,9,10} }; 则 a[3][3] 的值是（  ）</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 0</li><li><b>B.</b> 6</li><li><b>C.</b> 9</li><li><b>D.</b> 10</li></ol>",
    answer: "<p>D．10</p>",
    explain: "<p>a[3] 由 {7,8,9,10} 初始化，所以 a[3][3] 是 10。</p>"
  },
  {
    id: 'ex-244', no: '真 218', chapter: 'ch7', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "在类声明中，三种访问控制属性下列描述不正确的是（…",
    quiz: {"type": "mcq", "options": ["private 成员只允许本类的成员函数来访问；", "类外普通函数不能用本类对象直接访问 protected 成员", "类外普通函数可用本类对象直接访问 public 成员", "protected 成员只允许本类的成员函数来访问；"], "answer": 3, "qtype": "选择"},
    question: "<p>不考虑友元和嵌套类，下列关于访问控制的描述哪项不正确？</p>\n<ol class=\"opt-list\"><li><b>A.</b> private 成员只允许本类的成员函数来访问；</li><li><b>B.</b> 类外普通函数不能用本类对象直接访问 protected 成员</li><li><b>C.</b> 类外普通函数可用本类对象直接访问 public 成员</li><li><b>D.</b> protected 成员只允许本类的成员函数来访问；</li></ol>",
    answer: "<p>D．protected 成员只允许本类的成员函数来访问；</p>",
    explain: "<p>protected 成员除了本类成员函数，还允许派生类成员访问，所以 D 的描述不完整、不正确。</p>"
  },
  {
    id: 'ex-245', no: '真 219', chapter: 'ch7', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "若 Test 是一个类名",
    quiz: {"type": "mcq", "options": ["7", "6", "5", "4"], "answer": 2, "qtype": "选择"},
    question: "<p>若 Test 是一个类名，运行下列语句，则调用（ ）构造函数。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>Test *t1,t2; t1=new Test[4]; Test &amp;t3=t2;</code></pre>\n<ol class=\"opt-list\"><li><b>A.</b> 7</li><li><b>B.</b> 6</li><li><b>C.</b> 5</li><li><b>D.</b> 4</li></ol>",
    answer: "<p>C．5</p>",
    explain: "<p>t2 构造 1 次，new Test[4] 构造 4 次；t1 只是指针、t3 只是引用，都不创建对象，共 5 次。</p>"
  },
  {
    id: 'ex-246', no: '真 220', chapter: 'ch7', kind: 'exam',
    source: "2020–2021 期末 · 二、选择题 · 自解",
    title: "下面说法中正确的是（ ）",
    quiz: {"type": "mcq", "options": ["一个类只能定义一个构造函数，但可以定义多个析构函数。", "一个类只能定义一个析构函数，但可以定义多个构造函数。", "构造函数和析构函数只能在类内定义。", "构造函数可以指定返回类型，而析构函数不能指定任何返回类型。"], "answer": 1, "qtype": "选择"},
    question: "<p>下面说法中正确的是（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> 一个类只能定义一个构造函数，但可以定义多个析构函数。</li><li><b>B.</b> 一个类只能定义一个析构函数，但可以定义多个构造函数。</li><li><b>C.</b> 构造函数和析构函数只能在类内定义。</li><li><b>D.</b> 构造函数可以指定返回类型，而析构函数不能指定任何返回类型。</li></ol>",
    answer: "<p>B．一个类只能定义一个析构函数，但可以定义多个构造函数。</p>",
    explain: "<p>构造函数可以重载多个，析构函数只能有一个且不能带参数；两者都可以在类外定义；构造函数也不能写返回类型。</p>"
  },
  {
    id: 'ex-247', no: '真 221', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 三、简答题",
    title: "什么是递归函数？",
    question: "<p>什么是递归函数？</p>",
    answer: "<p>函数直接或间接调用自身称为递归函数</p>",
    explain: "<p>递归必须有终止条件（边界），否则会无限递归；本题只问定义，卷面答案也只给了定义。</p>"
  },
  {
    id: 'ex-248', no: '真 222', chapter: 'ch5', kind: 'exam',
    source: "2020–2021 期末 · 四、 程序题",
    title: "2、阅读以下代码",
    question: "<p>2、阅读以下代码，并回答问题（共4分）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;</code></pre>\n<p><b class=\"blank\">____</b>①//函数原型</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>int main()\n{\n  int m = 11;\n  int a = 2, b = 3;\n  cout &lt;&lt; f1(a, b) / m &lt;&lt; endl;②\n  cout &lt;&lt; \"a=\" &lt;&lt; a &lt;&lt; endl;③\n  cout &lt;&lt; \"b=\" &lt;&lt; b &lt;&lt; endl; ④\n  cout &lt;&lt; endl;\n}\nint f1(int a, int b)\n{\n  int m = 3;\n  a = a * 3;\n  b = b * 3;\n  return (a + b - m);\n}</code></pre>\n<p>问题： 请在①处补充缺失的代码 程序运行后，输出结果为： ②<b class=\"blank\">____</b> ③<b class=\"blank\">____</b> ④<b class=\"blank\">____</b></p>",
    answer: "<p>① int f1(int x, int y); ② 1 ③ a=2 ④ b=3</p>",
    explain: "<p>与前面那道 f1 程序题是同一份代码：① 补函数原型；f1 返回 12，12/11 整除得 1；值传递不改变 a、b。</p>"
  },
  {
    id: 'ex-249', no: '真 223', chapter: 'ch8', kind: 'exam',
    source: "2020–2021 期末 · 四、 程序题",
    title: "3、阅读以下代码",
    question: "<p>3、阅读以下代码，并填写答案（共12分）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nclass a1 {\nprivate:\n  int x;   int y;\npublic:\n  a1(); a1(int x, int y); ~a1();\n  int getx() { return x; }\n  int gety(){ return y; }\n};</code></pre>\n<p>//基于基类 a1，采用公有继承方式，补充完成 b1 的派生类定义。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>① class b1 ________________________{\nprivate:\n  int z;\npublic:\n  b1() { z = 0; cout &lt;&lt; \"初始化 z\" &lt;&lt; endl; }\n}</code></pre>",
    answer: "<p>① class b1 : public a1</p>",
    explain: "<p>公有继承的写法：冒号 + public + 基类名，写在派生类名之后、类体之前。</p>"
  },
  {
    id: 'ex-250', no: '真 224', chapter: 'ch7', kind: 'exam',
    source: "2020–2021 期末 · 四、程序题",
    title: "④ ____;（a1 无参构造函数体内第一句）",
    question: "<p>④ <b class=\"blank\">____</b><b class=\"blank\">____</b><b class=\"blank\">____</b><b class=\"blank\">____</b>;（a1 无参构造函数体内第一句）</p>",
    answer: "<p>x = 0, y = 0;</p>",
    explain: "<p>无参构造函数体内先把两个数据成员清零，避免对象带着不确定值被使用。</p>"
  },
  {
    id: 'ex-251', no: '真 225', chapter: 'ch8', kind: 'exam',
    source: "2020–2021 期末 · 四、程序题 · 题干校订",
    title: "读取对象坐标并推导输出",
    question: "<p>已知对象 oa1 的成员 x=4、y=6，getx() 和 gety() 分别返回这两个成员。写出以下语句的输出。</p><pre class=\"code\" data-lang=\"cpp\"><code>cout &lt;&lt; oa1.getx() &lt;&lt; \" \" &lt;&lt; oa1.gety() &lt;&lt; endl;</code></pre>",
    answer: "<p>4 6</p>",
    explain: "<p>oa1 的数据成员 x=4、y=6，getx()、gety() 依次输出 4 和 6，中间是一个空格。</p>"
  },
  {
    id: 'ex-252', no: '真 226', chapter: 'ch7', kind: 'exam',
    source: "2020–2021 期末 · 四、程序题",
    title: "执行下列语句时，系统是否有输出（回答是，否）？_…",
    question: "<p>执行下列语句时，系统是否有输出（回答是，否）？<b class=\"blank\">____</b><b class=\"blank\">____</b><b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<pre class=\"code\" data-lang=\"cpp\"><code>b1 ob3 = ob2;</code></pre>",
    answer: "<p>否</p>",
    explain: "<p>b1 ob3 = ob2 调用默认复制构造函数，只做成员复制，不输出任何内容。</p>"
  },
  {
    id: 'ex-253', no: '真 227', chapter: 'ch1', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "____不是属于面向对象程序设计的特性",
    quiz: {"type": "mcq", "options": ["抽象性", "数据相关性", "多态性", "继承性"], "answer": 1, "qtype": "选择"},
    question: "<p><b class=\"blank\">____</b><b class=\"blank\">____</b>不是属于面向对象程序设计的特性</p>\n<ol class=\"opt-list\"><li><b>A.</b> 抽象性</li><li><b>B.</b> 数据相关性</li><li><b>C.</b> 多态性</li><li><b>D.</b> 继承性</li></ol>",
    answer: "<p>B．数据相关性</p>",
    explain: "<p>面向对象的特性是封装、继承、多态（抽象也算），「数据相关性」不属于其中。</p>"
  },
  {
    id: 'ex-254', no: '真 228', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "下列关于构造函数的论述中",
    quiz: {"type": "mcq", "options": ["构造函数的函数名与类名相同", "构造函数可以设置默认参数", "构造函数的返回类型缺省为 int 型", "构造函数可以重载"], "answer": 2, "qtype": "选择"},
    question: "<p>下列关于构造函数的论述中，不正确的是<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 构造函数的函数名与类名相同</li><li><b>B.</b> 构造函数可以设置默认参数</li><li><b>C.</b> 构造函数的返回类型缺省为 int 型</li><li><b>D.</b> 构造函数可以重载</li></ol>",
    answer: "<p>C．构造函数的返回类型缺省为 int 型</p>",
    explain: "<p>构造函数没有返回类型，void 也不能写；A、B、D 的说法都成立。</p>"
  },
  {
    id: 'ex-255', no: '真 229', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "从程序片段：student zhangsan(“…",
    quiz: {"type": "mcq", "options": ["私有成员数据", "私有成员函数", "公有成员数据", "公有成员函数"], "answer": 3, "qtype": "选择"},
    question: "<p>从程序片段：student zhangsan(“张三”,“M”,22); zhangsan.id(“2005131000”);可判断 id 是一个<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 私有成员数据</li><li><b>B.</b> 私有成员函数</li><li><b>C.</b> 公有成员数据</li><li><b>D.</b> 公有成员函数</li></ol>",
    answer: "<p>D．公有成员函数</p>",
    explain: "<p>id 后面跟着实参表，说明是函数；能通过对象 zhangsan 直接调用，说明是 public。</p>"
  },
  {
    id: 'ex-256', no: '真 230', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "将对某一类数据的处理算法应用到另一类数据的处理中",
    quiz: {"type": "mcq", "options": ["类", "虚函数", "运算符重载", "模板"], "answer": 3, "qtype": "选择"},
    question: "<p>将对某一类数据的处理算法应用到另一类数据的处理中，要用到 C++的<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 类</li><li><b>B.</b> 虚函数</li><li><b>C.</b> 运算符重载</li><li><b>D.</b> 模板</li></ol>",
    answer: "<p>D．模板</p>",
    explain: "<p>模板把数据类型参数化，同一段算法可处理不同类型的数据，是泛型编程的基础。</p>"
  },
  {
    id: 'ex-257', no: '真 231', chapter: 'ch1', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "C++与 C 语言最根本的不同之处在于____",
    quiz: {"type": "mcq", "options": ["使用了类", "能够实现变量自动初始化", "支持软件重用", "支持接口重用"], "answer": 0, "qtype": "选择"},
    question: "<p>C++与 C 语言最根本的不同之处在于<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 使用了类</li><li><b>B.</b> 能够实现变量自动初始化</li><li><b>C.</b> 支持软件重用</li><li><b>D.</b> 支持接口重用</li></ol>",
    answer: "<p>A．使用了类</p>",
    explain: "<p>C++ 在 C 的基础上引入类与对象，从而支持面向对象；其余三项都不是根本区别。</p>"
  },
  {
    id: 'ex-258', no: '真 232', chapter: 'ch6', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "动态内存分配的主要目的是____",
    quiz: {"type": "mcq", "options": ["使程序按动态联编方式运行", "正确合理的使用内存", "提高程序的运行速度", "提高程序的可维护性"], "answer": 1, "qtype": "选择"},
    question: "<p>动态内存分配的主要目的是<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 使程序按动态联编方式运行</li><li><b>B.</b> 正确合理的使用内存</li><li><b>C.</b> 提高程序的运行速度</li><li><b>D.</b> 提高程序的可维护性</li></ol>",
    answer: "<p>B．正确合理地使用内存</p>",
    explain: "<p>动态分配让程序按需在堆上申请空间，用多少申请多少，避免浪费。</p>"
  },
  {
    id: 'ex-259', no: '真 233', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "在 C++函数的形参前加 const 关键字",
    quiz: {"type": "mcq", "options": ["数据封装性", "可理解性", "可维护性", "可重用性"], "answer": 2, "qtype": "选择"},
    question: "<p>在 C++函数的形参前加 const 关键字，是为了提高函数的<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 数据封装性</li><li><b>B.</b> 可理解性</li><li><b>C.</b> 可维护性</li><li><b>D.</b> 可重用性</li></ol>",
    answer: "<p>C．可维护性</p>",
    explain: "<p>形参加 const 表明函数不修改实参，接口意图更清楚，便于阅读和维护；卷面答案为 C。</p>"
  },
  {
    id: 'ex-260', no: '真 234', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "函数重载的目的是____",
    quiz: {"type": "mcq", "options": ["实现共享", "使用方便，提高可读性", "提高速度", "减少空间"], "answer": 1, "qtype": "选择"},
    question: "<p>函数重载的目的是<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 实现共享</li><li><b>B.</b> 使用方便，提高可读性</li><li><b>C.</b> 提高速度</li><li><b>D.</b> 减少空间</li></ol>",
    answer: "<p>B．使用方便，提高可读性</p>",
    explain: "<p>同名函数表达同类操作，调用时不必记住多个名字，程序更易读。</p>"
  },
  {
    id: 'ex-261', no: '真 235', chapter: 'ch5', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "从程序片段：char name[] = “C++…",
    quiz: {"type": "mcq", "options": ["传值调用", "带缺省参数值的函数调用", "引用调用", "传址调用"], "answer": 3, "qtype": "选择"},
    question: "<p>从程序片段：char name[] = “C++”; course(name); 可判断函数 course 的调用采用的是<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 传值调用</li><li><b>B.</b> 带缺省参数值的函数调用</li><li><b>C.</b> 引用调用</li><li><b>D.</b> 传址调用</li></ol>",
    answer: "<p>D．传址调用</p>",
    explain: "<p>实参是数组名 name，传给形参的是首地址，属于传地址调用；引用调用要求形参是引用类型。</p>"
  },
  {
    id: 'ex-262', no: '真 236', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "用来说明类中公有成员的关键字是____",
    quiz: {"type": "mcq", "options": ["public", "private", "protected", "friend"], "answer": 0, "qtype": "选择"},
    question: "<p>用来说明类中公有成员的关键字是<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> public</li><li><b>B.</b> private</li><li><b>C.</b> protected</li><li><b>D.</b> friend</li></ol>",
    answer: "<p>A．public</p>",
    explain: "<p>public 声明公有成员，private 私有，protected 保护，friend 声明友元。</p>"
  },
  {
    id: 'ex-263', no: '真 237', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "如果一个类的成员函数 print() 不修改类的…",
    quiz: {"type": "mcq", "options": ["void print() const;", "const void print();", "void const print();", "void print(const);"], "answer": 0, "qtype": "选择"},
    question: "<p>如果一个类的成员函数 print() 不修改类的数据成员值，则应将其声明为</p>\n<ol class=\"opt-list\"><li><b>A.</b> void print() const;</li><li><b>B.</b> const void print();</li><li><b>C.</b> void const print();</li><li><b>D.</b> void print(const);</li></ol>",
    answer: "<p>A．void print() const;</p>",
    explain: "<p>const 写在参数表之后，表示函数不修改对象的数据成员；写在返回类型前修饰的是返回值。</p>"
  },
  {
    id: 'ex-264', no: '真 238', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 二",
    title: "二、下面的程序是关于 CBook 类的一个定义",
    question: "<p>二、下面的程序是关于 CBook 类的一个定义，试改正程序中的错误。（共 10 分）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream.h&gt;\n#include &lt;math.h&gt; #include &lt;string&gt;\nclass CBook\n{\nprivate:\n    char *p_book;\npublic: p_book=new char[strlen(p_val)+1] CBook(const char *p_val) { p_book = new char[strlen(p_val)]; strcpy(p_book, p_val); }\n    void print() const { cout &lt;&lt; p_book &lt;&lt; endl; }\n~CBook() { delete [] p_book; }\n};\nvoid main()\n{\nchar book_title[60];\nCBook *p_book_obj;\n    cout &lt;&lt; “Enter book title: ”;\n    cin &gt;&gt; p;\nCBook abook(p);\n    p_book_obj = &amp;abook;\n    p_book_obj.print();\n}</code></pre>",
    answer: "<p>① 分两行包含 &lt;iostream&gt;、&lt;cstring&gt;，使用 std 命名空间。② 去掉 public: 后面多出的赋值语句，在构造函数内写 <code>p_book = new char[strlen(p_val)+1];</code> 再复制。③ 入口写成 <code>int main()</code>，提示字符串使用英文双引号。④ 读入和构造都使用 book_title。⑤ 指针访问成员使用 -&gt;。</p>",
    explain: "<p>strlen 不计末尾空字符，所以要多分配一格。p 没有定义，只改输入语句仍会在构造时出错。可用下面几行读入含空格的书名，再调用成员函数。</p><pre class=\"code\" data-lang=\"cpp\"><code>if (!cin.getline(book_title, sizeof book_title)) return 1;\nCBook abook(book_title);\np_book_obj = &amp;abook;\np_book_obj-&gt;print();</code></pre><p>离开 main 时，局部对象 abook 的析构函数用 delete[] 释放字符数组。</p>"
  },
  {
    id: 'ex-265', no: '真 239', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "友元函数____",
    quiz: {"type": "mcq", "options": ["可以被声明为 const", "没有 this 指针", "可以用类名或对象名来调用", "只能用对象名来调用"], "answer": 1, "qtype": "选择"},
    question: "<p>友元函数<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 可以被声明为 const</li><li><b>B.</b> 没有 this 指针</li><li><b>C.</b> 可以用类名或对象名来调用</li><li><b>D.</b> 只能用对象名来调用</li></ol>",
    answer: "<p>B．没有 this 指针</p>",
    explain: "<p>友元函数不是类的成员，没有 this 指针，也不能声明为 const。</p>"
  },
  {
    id: 'ex-266', no: '真 240', chapter: 'ch7', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "若一个类的成员函数前用 static 关键字修饰",
    quiz: {"type": "mcq", "options": ["可以被声明为 const", "没有 this 指针", "可以访问该类的所有成员", "只能用对象名来调用"], "answer": 1, "qtype": "选择"},
    question: "<p>若一个类的成员函数前用 static 关键字修饰，则该成员函数<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 可以被声明为 const</li><li><b>B.</b> 没有 this 指针</li><li><b>C.</b> 可以访问该类的所有成员</li><li><b>D.</b> 只能用对象名来调用</li></ol>",
    answer: "<p>B．没有 this 指针</p>",
    explain: "<p>静态成员函数属于类而不属于对象，没有 this 指针，不能直接访问非静态成员。</p>"
  },
  {
    id: 'ex-267', no: '真 241', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "公有继承的派生类对象可以访问其基类的____",
    quiz: {"type": "mcq", "options": ["公有成员", "公有成员及受保护成员", "受保护成员", "私有成员"], "answer": 0, "qtype": "选择"},
    question: "<p>公有继承的派生类对象可以访问其基类的<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 公有成员</li><li><b>B.</b> 公有成员及受保护成员</li><li><b>C.</b> 受保护成员</li><li><b>D.</b> 私有成员</li></ol>",
    answer: "<p>A．公有成员</p>",
    explain: "<p>派生类对象只能访问基类的 public 成员；protected 成员对派生类成员函数可见，但对外部对象不可见。</p>"
  },
  {
    id: 'ex-268', no: '真 242', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题",
    title: "设置虚基类的目的是____",
    quiz: {"type": "mcq", "options": ["简化程序", "使程序按动态联编方式运行", "提高程序运行效率", "消除二义性"], "answer": 3, "qtype": "选择"},
    question: "<p>设置虚基类的目的是<b class=\"blank\">____</b><b class=\"blank\">____</b></p>\n<ol class=\"opt-list\"><li><b>A.</b> 简化程序</li><li><b>B.</b> 使程序按动态联编方式运行</li><li><b>C.</b> 提高程序运行效率</li><li><b>D.</b> 消除二义性</li></ol>",
    answer: "<p>D．消除二义性</p>",
    explain: "<p>菱形继承中同一基类被继承多份，用 virtual 继承只保留一份，消除访问二义性。</p>"
  },
  {
    id: 'ex-269', no: '真 243', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 一、单项选择题 · 条件校订",
    title: "纯虚函数和抽象类",
    quiz: {"type": "mcq", "options": ["纯虚函数可以在类外提供定义", "Shape 是抽象类", "可以声明 Shape 类型的指针或引用", "可以直接创建 Shape 类型的独立对象"], "answer": 3, "qtype": "选择"},
    question: "<p>已知 Shape 有纯虚函数 virtual void draw() = 0;。以下说法错误的是哪一项？</p>\n<ol class=\"opt-list\"><li><b>A.</b> 纯虚函数可以在类外提供定义</li><li><b>B.</b> Shape 是抽象类</li><li><b>C.</b> 可以声明 Shape 类型的指针或引用</li><li><b>D.</b> 可以直接创建 Shape 类型的独立对象</li></ol>",
    answer: "<p>D．可以直接创建 Shape 类型的独立对象</p>",
    explain: "<p>纯虚声明使 Shape 成为抽象类，不能直接创建它的独立对象。指针或引用仍可指向实际的派生对象。即使在类外为 draw 提供定义，它在 Shape 中仍是纯虚函数。</p>"
  },
  {
    id: 'ex-270', no: '真 244', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 三、根据如下所示程序，回答下列问题 · C++17 格式校订",
    title: "期刊订阅（1）构造和直接调用",
    question: "<p>三、根据如下所示程序，回答下列问题（共 10 分）</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\nclass CJournal\n{\npublic:\n    CJournal() { cout &lt;&lt; \"Journal default constructor\" &lt;&lt; endl; }\n    virtual void subscribe() = 0;\n    void read() { cout &lt;&lt; \"Read paper\" &lt;&lt; endl; }\n    ~CJournal() { cout &lt;&lt; \"Journal default destructor\" &lt;&lt; endl; }\n};\nclass CComputerDesign : public CJournal\n{\npublic:\n    CComputerDesign () {cout &lt;&lt; \"《Computer Design》default constructor\" &lt;&lt; endl; }\n    virtual void subscribe() { cout &lt;&lt; \"Subscribing 《Computer Design》\" &lt;&lt; endl; }\n    void read() {cout &lt;&lt; \"Reading 《Computer Design》\" &lt;&lt; endl; }\n    ~CComputerDesign() { cout &lt;&lt; \"《Computer Design》default destructor\" &lt;&lt; endl; }\n};\nint main()\n{\nCComputerDesign  journal1;\nCJournal *p_journal;\n    journal1.subscribe();\n    journal1.read();\n// ①\n    p_journal = &amp;journal1;\n    p_journal-&gt;subscribe();\n    p_journal-&gt;read();\n}</code></pre>\n<p>1. 当程序运行到①处时，写出程序运行的输出结果（3 分）</p>",
    answer: "<p>Journal default constructor<br>《Computer Design》default constructor<br>Subscribing 《Computer Design》<br>Reading 《Computer Design》</p>",
    explain: "<p>先构造基类再构造派生类；journal1.read() 中 read 非虚函数，调用的是 CComputerDesign 自己的版本。</p>"
  },
  {
    id: 'ex-271', no: '真 245', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 三、根据如下所示程序，回答下列问题",
    title: "期刊订阅（2）通过基类指针调用与析构",
    question: "<p>承接 <a href=\"#e-ex-270\">真 244 的程序</a>。当程序结束时，程序会在第 1 问的基础上增加哪些输出。（4 分）</p>",
    answer: "<p>Subscribing 《Computer Design》<br>Read paper<br>《Computer Design》default destructor<br>Journal default destructor</p>",
    explain: "<p>p_journal 是基类指针：subscribe 为虚函数调用派生类版本，read 非虚，调用基类版本，按函数体原样输出 Read paper；析构先派生后基类。</p>"
  },
  {
    id: 'ex-272', no: '真 246', chapter: 'ch8', kind: 'exam',
    source: "2021–2022 期末 · 三、根据如下所示程序，回答下列问题",
    title: "期刊订阅（3）能否创建基类对象？",
    question: "<p>承接 <a href=\"#e-ex-270\">真 244 的程序</a>。若在主函数中定义一个对象 CJournal journal;程序编译时是否会出错？为什么？（3 分）</p>",
    answer: "<p>会出错：CJournal 含纯虚函数，是抽象类，不能定义对象</p>",
    explain: "<p>抽象类只能作基类，纯虚函数要在派生类中实现后才能实例化派生类对象。</p>"
  },
  {
    id: 'ex-273', no: '真 247', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 一、单项选择题",
    title: "说明内联函数的关键字是（ ）",
    quiz: {"type": "mcq", "options": ["inline", "virtual", "define", "static"], "answer": 0, "qtype": "选择"},
    question: "<p>说明内联函数的关键字是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> inline</li><li><b>B.</b> virtual</li><li><b>C.</b> define</li><li><b>D.</b> static</li></ol>",
    answer: "<p>A．inline</p>",
    explain: "<p>inline 是声明内联函数的关键字，建议编译器在调用处展开函数体。</p>"
  },
  {
    id: 'ex-274', no: '真 248', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 二、判断正误题 · 题干校订",
    title: "在普通单文件程序里，inline 函数的定义必须出",
    quiz: {"type": "tf", "answer": false, "qtype": "判断"},
    question: "<p>在普通单文件程序里，inline 函数的定义必须出现在第一次调用之前。</p>",
    answer: "<p>错误</p>",
    explain: "<p>调用处有可见声明即可。例：<code>inline int f(); int main(){return f();} inline int f(){return 0;}</code>。使用该函数的翻译单元必须能得到定义，但定义可以写在调用之后。inline 也不强制编译器展开调用。</p>"
  },
  {
    id: 'ex-275', no: '真 249', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 三、填空题 · 题干校订",
    title: "设函数 max 是由函数模板实现的",
    quiz: {"type": "fill", "answer": "2", "qtype": "填空"},
    question: "<p>若函数模板 max 的两个形参按值接收，类型分别独立推导，且要同时支持 max(3.5, 5) 和 max(3, 5)，需要 ____ 个独立的类型模板参数。</p>",
    answer: "<p>2</p>",
    explain: "<p>max(3.5, 5) 的两个实参类型不同，模板要用两个类型参数（template&lt;class T1, class T2&gt;）才能同时匹配。</p>"
  },
  {
    id: 'ex-276', no: '真 250', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 一、单项选择题",
    title: "假定 CAb 为一个类",
    quiz: {"type": "mcq", "options": ["有参构造函数", "无参构造函数", "拷贝构造函数", "赋值重载函数"], "answer": 1, "qtype": "选择"},
    question: "<p>假定 CAb 为一个类，则执行 CAb oX; 语句时将自动调用该类的（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> 有参构造函数</li><li><b>B.</b> 无参构造函数</li><li><b>C.</b> 拷贝构造函数</li><li><b>D.</b> 赋值重载函数</li></ol>",
    answer: "<p>B．无参构造函数</p>",
    explain: "<p>CAb oX; 没有给实参，调用默认（无参）构造函数；类中没有定义时由编译器自动生成。</p>"
  },
  {
    id: 'ex-277', no: '真 251', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 三、填空题",
    title: "在 C++中，函数重载与虚函数帮助实现了类的（_…",
    quiz: {"type": "fill", "answer": "多态", "qtype": "填空"},
    question: "<p>在 C++中，函数重载与虚函数帮助实现了类的（<b class=\"blank\">____</b>）性。</p>",
    answer: "<p>多态</p>",
    explain: "<p>函数重载是编译时多态，虚函数是运行时多态，二者都体现「同一接口、不同实现」。</p>"
  },
  {
    id: 'ex-278', no: '真 252', chapter: 'ch6', kind: 'exam',
    source: "2022–2023 期末 · 二、判断正误题",
    title: "使用 new 运算符创建数组时",
    quiz: {"type": "tf", "answer": true, "qtype": "判断"},
    question: "<p>使用 new 运算符创建数组时，可以为该数组指定初始值。 （ ）</p>",
    answer: "<p>正确</p>",
    explain: "<p>C++11 起可以用 new int[3]{1,2,3} 给数组元素指定初值；卷面答案为 √。</p>"
  },
  {
    id: 'ex-279', no: '真 253', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 一、单项选择题",
    title: "cin 是某个类的标准对象的引用",
    quiz: {"type": "mcq", "options": ["ostream　（output）", "istream　（input）", "stdout", "stdin"], "answer": 1, "qtype": "选择"},
    question: "<p>cin 是某个类的标准对象的引用，该类是（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> ostream　（output）</li><li><b>B.</b> istream　（input）</li><li><b>C.</b> stdout</li><li><b>D.</b> stdin</li></ol>",
    answer: "<p>B．istream</p>",
    explain: "<p>cin 是 istream 类的标准输入对象，从键盘读取数据；cout 是 ostream 对象。</p>"
  },
  {
    id: 'ex-280', no: '真 254', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 三、填空题",
    title: "由 static 修饰的数据成员为该类的所有对象…",
    quiz: {"type": "fill", "answer": "共享", "qtype": "填空"},
    question: "<p>由 static 修饰的数据成员为该类的所有对象（<b class=\"blank\">____</b>）。</p>",
    answer: "<p>共享</p>",
    explain: "<p>静态数据成员属于类而不属于对象，所有对象共用同一份存储。</p>"
  },
  {
    id: 'ex-281', no: '真 255', chapter: 'ch2', kind: 'exam',
    source: "2022–2023 期末 · 一、单项选择题",
    title: "下面的哪个保留字不能作为函数的返回类型",
    quiz: {"type": "mcq", "options": ["void　（无返回）", "int　（整形）", "new", "long（长整形）"], "answer": 2, "qtype": "选择"},
    question: "<p>下面的哪个保留字不能作为函数的返回类型？（ ）</p>\n<ol class=\"opt-list\"><li><b>A.</b> void　（无返回）</li><li><b>B.</b> int　（整形）</li><li><b>C.</b> new</li><li><b>D.</b> long（长整形）</li></ol>",
    answer: "<p>C．new</p>",
    explain: "<p>new 是运算符，不是类型名；void、int、long 都可以作返回类型。</p>"
  },
  {
    id: 'ex-282', no: '真 256', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 三、填空题",
    title: "重载函数在参数类型或参数个数上不同",
    quiz: {"type": "fill", "answer": "函数名", "qtype": "填空"},
    question: "<p>重载函数在参数类型或参数个数上不同，但（<b class=\"blank\">____</b>）相同。</p>",
    answer: "<p>函数名</p>",
    explain: "<p>重载要求同名而参数个数或类型不同；只有返回类型不同不构成重载。</p>"
  },
  {
    id: 'ex-283', no: '真 257', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 一、单项选择题",
    title: "由于数据隐藏的需要",
    quiz: {"type": "mcq", "options": ["私有的", "公有的", "保护的", "不可访问的"], "answer": 0, "qtype": "选择"},
    question: "<p>由于数据隐藏的需要，静态数据成员通常被说明为（ ）。</p>\n<ol class=\"opt-list\"><li><b>A.</b> 私有的</li><li><b>B.</b> 公有的</li><li><b>C.</b> 保护的</li><li><b>D.</b> 不可访问的</li></ol>",
    answer: "<p>A．私有的</p>",
    explain: "<p>静态数据成员同样受访问控制，为了数据隐藏通常声明为 private，通过公有的静态成员函数访问。</p>"
  },
  {
    id: 'ex-284', no: '真 258', chapter: 'ch6', kind: 'exam',
    source: "2022–2023 期末 · 三、填空题",
    title: "使用 new 建立的动态对象在不用时必须用（__…",
    quiz: {"type": "fill", "answer": "delete", "qtype": "填空"},
    question: "<p>使用 new 建立的动态对象在不用时必须用（<b class=\"blank\">____</b>）释放所占用的空间。</p>",
    answer: "<p>delete</p>",
    explain: "<p>new 建立的单个对象用 delete 释放，new[] 建立的数组要用 delete[]。</p>"
  },
  {
    id: 'ex-285', no: '真 259', chapter: 'ch7', kind: 'exam',
    source: "2022–2023 期末 · 四、程序分析题",
    title: "阅读下面程序，写出输出结果。",
    question: "<p>阅读下面程序，写出输出结果。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\n\nclass CPosition\n{\npublic:\n    CPosition(int iPositionX = 0, int iPositionY = 0):m_iPositionX(iPositionX)\n    {\n        m_iPositionY = iPositionY;\n    }\n\n    int GetPositionX() const\n    {\n        return m_iPositionX;\n    }\n\n    int GetPositionY() const\n    {\n        return m_iPositionY;\n    }\n\n    void SetPositionX(int iPositionX)\n    {\n        m_iPositionX = iPositionX;\n    }\n\n    void SetPositionY(int iPositionY)\n    {\n        m_iPositionY = iPositionY;\n    }\nprivate:\n    int m_iPositionX;        // X 坐标\n    int m_iPositionY;        // X 坐标\n};\n\nint main(void)\n{\n    CPosition oPosition1;\n    const CPosition oPosition2(6, 8);        //默认构造函数\n    cout &lt;&lt; oPosition1.GetPositionX() &lt;&lt; endl;\n    oPosition1.SetPositionX(16);\n    cout &lt;&lt; oPosition1.GetPositionX() &lt;&lt; endl;     //16\n    oPosition1.SetPositionY(18);\n    cout &lt;&lt; oPosition1.GetPositionY() &lt;&lt; endl;     //18\n    cout &lt;&lt; oPosition2.GetPositionX() &lt;&lt; endl;\n    cout &lt;&lt; oPosition2.GetPositionY() &lt;&lt; endl;     //6,8\n    return 0;\n}</code></pre>\n<p>请写出上面程序的输出结果：</p>",
    answer: "<p>0<br>16<br>18<br>6<br>8</p>",
    explain: "<p>oPosition1 默认构造 x=y=0，先输出 0；SetPositionX(16) 后输出 16；SetPositionY(18) 后输出 18；const 对象 oPosition2 用 (6,8) 构造，输出 6、8。</p>"
  },
  {
    id: 'ex-286', no: '真 260', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 四、程序分析题",
    title: "阅读下面程序，写出输出结果。",
    question: "<p>阅读下面程序，写出输出结果。</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>#include &lt;iostream&gt;\nusing namespace std;\n\ntemplate &lt;class Type&gt;\nclass CTest\n{\npublic:\n    CTest(Type m_tArray[], int iSize):m_pArray(m_tArray)      //构造函数\n    {\n        m_iSize = iSize;\n    }\nvoid Print() const\n    {\n        for (int i = 0; i &lt; m_iSize; i++)\n        {\n            cout &lt;&lt; m_pArray[i] &lt;&lt; \"  \";\n        }\n    }\nprivate:\n    Type *m_pArray;\n    int m_iSize;\n};\nint main(void)\n{\n    int a[] = {1, 0, 8};\n    double b[] = {1.6, 1.8};\n    CTest&lt;int&gt; oTest1(a, 3);\n    oTest1.Print();\n    CTest&lt;double&gt; oTest2(b, sizeof(b) / sizeof(double));\n    oTest2.Print();\n    cout &lt;&lt; endl;\n    return 0;\n}</code></pre>\n<p>请写出上面程序的输出结果：</p>",
    answer: "<p>转录代码按原样编译会报错。删掉模板参数列表后的分号后，输出的数值依次是 1、0、8、1.6、1.8。</p>",
    explain: "<p><code>template &lt;class Type&gt;</code> 应当紧接类声明。改正后两个对象分别用 int、double 实例化；Print 按顺序输出元素，每个元素后有两个空格。</p>"
  },
  {
    id: 'ex-287', no: '真 261', chapter: 'ch5', kind: 'exam',
    source: "2022–2023 期末 · 六、编程题",
    title: "编写一个函数模板",
    question: "<p>编写一个函数模板，用于求数组中各元素之和，并编写测试程序进行测试。函数模板声明如下：</p>\n<pre class=\"code\" data-lang=\"cpp\"><code>template &lt;class Type&gt;\nType Sum(Type tArray[], int iSize)</code></pre>",
    answer: "<p>template &lt;class Type&gt; Type Sum(Type tArray[], int iSize) { Type t = 0; for (int i = 0; i &lt; iSize; i++) t += tArray[i]; return t; } 再用 int、double 数组各测一次</p>",
    explain: "<p>模板把元素类型参数化，累加变量必须用 Type 声明；初值 0 会隐式转换为该类型，返回时类型正确。</p>"
  },
  {
    id: 'ex-288', no: '真 262', chapter: 'ch8', kind: 'exam',
    source: "2022–2023 期末 · 六、编程题",
    title: "定义一个抽象类 CShape",
    question: "<p>定义一个抽象类 CShape，它有一个纯虚函数 GetLength()；派生出四边型类 CSquare 和圆类 CCircle，在派生类中重载函数 GetLength()，用于求图形的周长，编写测试程序进行测试。</p>",
    answer: "<p>class CShape { public: virtual double GetLength() const = 0; }; 派生 CSquare、CCircle 分别实现 GetLength，main 中用基类指针调用</p>",
    explain: "<p>纯虚函数让 CShape 成为抽象类，派生类必须实现 GetLength 才能实例化；main 里通过 CShape* 调用可体现运行时多态。圆的周长应为 2πr，卷面参考程序写成 πr²，属答案笔误。</p>"
  },
]);
