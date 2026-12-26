// Reading 2 段号和搭配取自 data/r2.js。迁移练习和短语例句为另编。
window.EN_STUDY = {
  "u1": {
    "question": "为什么机器人越像人，反而越可能让人不安？",
    "route": [
      {
        "start": 1,
        "label": "1–4 看手指像在哪里"
      },
      {
        "start": 5,
        "label": "5–7 找人对机器的反应"
      },
      {
        "start": 8,
        "label": "8–10 追踪态度的转折"
      }
    ],
    "bridge": "条形码帮助机器认出商品，仿生外观帮助人接受机器。读到第二篇的 On the other hand，想想“容易识别”和“愿意信任”有什么区别。",
    "focus": [
      {
        "n": 2,
        "word": "digit",
        "form": "digit",
        "chunk": "the three-joint digit",
        "meaning": "有三个关节的手指",
        "note": "先找动作 move and flex（移动、弯曲）。as 表示“随着”，does 代替前面的动作。能弯曲、有关节，digit 在这里指手指。",
        "practice": {
          "sentence": "The glove lets each ____ bend separately, so you can still type.",
          "hint": "看 glove 里什么东西能单独弯曲。",
          "answer": "digit",
          "choices": {
            "signal": "信号可以传递，不能像关节那样弯曲。",
            "wrist": "手腕在手套口，无法解释打字时分别弯曲的动作。",
            "digit": "glove 和 type 把范围缩到手，each 后接单数。"
          }
        }
      },
      {
        "n": 7,
        "word": "empathy",
        "form": "empathy",
        "chunk": "empathy for them",
        "meaning": "对它们的共情",
        "note": "先跳过两个逗号之间的 when 从句，把 our empathy … isn't yet at the same level 连起来。再读 what we feel，比较的是人对机器人和对同类的感受。",
        "practice": {
          "sentence": "When the robot cried out, the children imagined its pain and felt ____ for it.",
          "hint": "从 imagined its pain 判断孩子们体验到了什么。",
          "answer": "empathy",
          "choices": {
            "gratitude": "gratitude 是感激，需要有受惠的情境。",
            "authority": "authority 指权威或权限，句中没有支配关系。",
            "empathy": "想象对方的疼痛，就是从对方的角度体会感受。for 引出共情的对象。"
          }
        }
      },
      {
        "n": 8,
        "word": "threaten",
        "form": "threaten",
        "chunk": "threaten our sense of human identity",
        "meaning": "威胁人的身份认同感",
        "note": "On the other hand 提醒你换一个角度。先跳过 that are “too human”，读 robots can threaten …，再把条件放回来。can 只说有这种可能。",
        "practice": {
          "sentence": "If nobody can tell a real voice from a copy, fake recordings may ____ public trust.",
          "hint": "先判断“分不出真假”会让信任增加还是受损。",
          "answer": "threaten",
          "choices": {
            "restore": "表示恢复，需要有重建信任的依据。",
            "threaten": "无法辨别真假，让信任面临风险。may 后用动词原形。",
            "strengthen": "表示增强，和前面的风险方向相反。"
          }
        }
      }
    ],
    "examples": {
      "be grounded in / on sth.": {
        "en": "Our estimate is grounded in actual sales figures.",
        "tip": "in 后接判断所依据的数据。"
      },
      "couple sth. with sth.": {
        "en": "The store coupled a scanner with a sales database.",
        "tip": "couple A with B 把扫描器和数据库连起来。"
      },
      "pick (sth.) up": {
        "en": "The scanner picked up the faint stripes on the label.",
        "tip": "这里指识别到条纹。用代词时说 pick them up。"
      },
      "play with sth.": {
        "en": "The team played with several label designs before choosing one.",
        "tip": "play with an idea 或 a design 可以表示试着改动方案。"
      },
      "with clockwork precision / accuracy": {
        "en": "The robot sorted the boxes with clockwork precision.",
        "tip": "整个短语说明分拣动作有多精准。"
      },
      "for better or (for) worse": {
        "en": "For better or worse, robots are entering our homes.",
        "tip": "放在句首，先保留对好坏的判断。"
      },
      "not least": {
        "en": "The hand looks real, not least because the skin bends naturally.",
        "tip": "not least because 强调多个原因中特别重要的一个。"
      }
    },
    "pair": {
      "words": [
        "optical sensor",
        "inventory management"
      ],
      "question": "条码读出来以后能做什么？",
      "example": "An optical sensor reads the code, but the store needs software for inventory management.",
      "note": "前者是读条码的设备，后者是商店要完成的库存管理工作。看到 reads 就找执行读取的东西，看到 for 就想用途。"
    }
  },
  "u2": {
    "question": "旧电池里有值钱的材料，回收为什么还难赚钱？",
    "route": [
      {
        "start": 1,
        "label": "1–5 识别回收风险"
      },
      {
        "start": 6,
        "label": "6–9 算经济账"
      },
      {
        "start": 10,
        "label": "10–14 追问设计成本"
      }
    ],
    "bridge": "智慧城市靠数据改善服务，旧电池回收则要考虑服务背后的成本。比较两篇时，分别找出技术解决了什么问题、又带来了什么负担。",
    "focus": [
      {
        "n": 1,
        "word": "hazardous",
        "form": "hazardous",
        "chunk": "a hazardous business",
        "meaning": "一件有危险的事",
        "note": "Recycling the battery 整体作主语，表示“回收电池这件事”。business 在这里指一项活动。下文讲材料的危险性，读到这里先别急着算利润。",
        "practice": {
          "sentence": "Leaking cells give off toxic fumes, making storage ____ even before recycling begins.",
          "hint": "看 toxic fumes 给存放过程带来了什么。",
          "answer": "hazardous",
          "choices": {
            "hazardous": "有毒烟气会造成危险。making 后接 storage，再用形容词说明存放变得怎样。",
            "profitable": "profitable 说明能赚钱，烟气无法提供利润信息。",
            "harmless": "harmless 指无害，与 toxic 冲突。"
          }
        }
      },
      {
        "n": 9,
        "word": "viable",
        "form": "viable",
        "chunk": "be viable in the future",
        "meaning": "将来有望可行",
        "note": "先读 the technique could be viable，再放回 if scaled up under the right conditions。经济模型给出的是有条件的预测，条件是环境合适且能扩大规模。",
        "practice": {
          "sentence": "Only when sales cover the cost of collection will the service become financially ____.",
          "hint": "financially 把判断范围限定在哪一方面？",
          "answer": "viable",
          "choices": {
            "viable": "收入能抵消成本，服务才可能在经济上维持。only when 把条件放到了句首。",
            "impossible": "成本得到弥补时才变得“不可能”，因果方向颠倒了。",
            "identical": "identical 表示完全相同，句中没有两项供比较。"
          }
        }
      },
      {
        "n": 11,
        "word": "dismantle",
        "form": "dismantle",
        "chunk": "take hours to dismantle",
        "meaning": "拆开要花好几个小时",
        "note": "把 Some battery modules can take hours to dismantle 换成 It can take hours to dismantle some battery modules。模块是被拆的对象，原句仍用主动形式 to dismantle。",
        "practice": {
          "sentence": "Before sorting the individual parts, workers must ____ the sealed unit.",
          "hint": "从一个整体到能够分类的零件，中间需要哪一步？",
          "answer": "dismantle",
          "choices": {
            "assemble": "assemble 是由零件组装成整体，方向相反。",
            "dismantle": "把完整装置拆成部件后，才能逐件分类。",
            "seal": "seal 是封好，装置已经是 sealed 状态。"
          }
        }
      }
    ],
    "examples": {
      "in addition to sth": {
        "en": "In addition to saving time, smart lights can save energy.",
        "tip": "to 是介词，后面用 saving。"
      },
      "cut back (on sth.)": {
        "en": "The city cut back on water use during the dry season.",
        "tip": "on 后接要削减的项目。"
      },
      "double down (on sth.)": {
        "en": "The council doubled down on recycling after the trial.",
        "tip": "试点之后加大投入，未必正好翻倍。"
      },
      "fan out": {
        "en": "Inspectors fanned out across the city to check the sensors.",
        "tip": "想象一队人从同一处散到全市各地。"
      },
      "fire (sth.) up": {
        "en": "Fire up the app to see when the next bus arrives.",
        "tip": "口语里也可以指启动应用程序。"
      },
      "set / put sth. in motion": {
        "en": "A single complaint set the review in motion.",
        "tip": "把开始的事件放在 set 和 in motion 之间。"
      },
      "stitch (sth.) together": {
        "en": "The software stitched the photos together to form a map.",
        "tip": "从多张照片拼成一张地图，结果是一个整体。"
      },
      "team up (with sb.)": {
        "en": "The city teamed up with a local university to study traffic.",
        "tip": "with 后面是合作方，to study 说明合作目的。"
      },
      "the tip of the iceberg": {
        "en": "These broken sensors are only the tip of the iceberg.",
        "tip": "only 暗示还有更多问题没被发现。"
      },
      "a needle in a haystack": {
        "en": "Finding one damaged cell in the pile was like looking for a needle in a haystack.",
        "tip": "常用 like looking for 引出这个比喻。"
      },
      "phase (sth.) out": {
        "en": "The city will phase out diesel buses over ten years.",
        "tip": "over ten years 表明逐步完成。用代词时说 phase them out。"
      },
      "scale (sth.) up": {
        "en": "The pilot worked. Can we scale it up to serve the whole city?",
        "tip": "从试点扩大到全市，用代词时放在中间。"
      }
    },
    "pair": {
      "words": [
        "optimize",
        "avert"
      ],
      "question": "调低空调，是为了改善什么、避免什么？",
      "example": "The city can optimize energy use to avert a blackout.",
      "note": "optimize 后接希望改善的对象，avert 后接想要避免的坏结果。to 把手段和目标连起来。"
    }
  },
  "u3": {
    "question": "地下热量很丰富，为什么地热发电仍不普遍？",
    "route": [
      {
        "start": 1,
        "label": "1–5 找优势与现状的反差"
      },
      {
        "start": 6,
        "label": "6–8 区分资源与可用资源"
      },
      {
        "start": 9,
        "label": "9–14 看安全和推广条件"
      }
    ],
    "bridge": "聚变和地热都涉及能源供应。读第一篇时问“能否做到”，读第二篇时再追问“能否在更多地方做到”。",
    "focus": [
      {
        "n": 3,
        "word": "niche",
        "form": "niche",
        "chunk": "a relatively niche source",
        "meaning": "应用范围相对有限的来源",
        "note": "though 引出让步。先读 Geothermal energy has long been …，再看句末 limited to volcanic regions。地球一直在散热，但过去主要能在火山区利用，这就是 niche 的范围。",
        "practice": {
          "sentence": "Only a few specialist labs buy these instruments, so they serve a ____ market.",
          "hint": "判断顾客是大众还是少数专业用户。",
          "answer": "niche",
          "choices": {
            "growing": "growing 需要前后数量变化，句中只有当前的买家范围。",
            "mass": "a mass market 面向大众，和 only a few 冲突。",
            "niche": "少量、需求特殊的用户构成细分市场，常说 a niche market。"
          }
        }
      },
      {
        "n": 7,
        "word": "untapped",
        "form": "untapped",
        "chunk": "remain untapped",
        "meaning": "仍未得到开发利用",
        "note": "remain 后的形容词说明持续的状态。前半句说 heat 的总量，后半句说利用程度。把两个量分开，就能理解“储量大”和“仍未开发”可以同时成立。",
        "practice": {
          "sentence": "No one has ever used the heat below the town. It remains an ____ resource.",
          "hint": "看第一句的否定范围，再看 resource 缺少哪种描述。",
          "answer": "untapped",
          "choices": {
            "unlimited": "从未开采不能证明总量无限。",
            "untapped": "从未被利用，正对应 untapped。这里说的是利用状态。",
            "exhausted": "exhausted 表示已经耗尽，与从未使用矛盾。"
          }
        }
      },
      {
        "n": 10,
        "word": "robust",
        "form": "robust",
        "chunk": "robust protocols",
        "meaning": "严密可靠的规程",
        "note": "读 There are … protocols，先确定存在的是规程。for 说明目的，such as 给出具体做法。robust 形容规程经得起实际考验。",
        "practice": {
          "sentence": "Even when a sensor fails, the backup keeps the system running. The design is ____.",
          "hint": "even when 引入不利条件，观察结果是否受影响。",
          "answer": "robust",
          "choices": {
            "intermittent": "intermittent 表示时断时续，句中强调保持运行。",
            "fragile": "fragile 表示容易受损，和仍可运转相反。",
            "robust": "单个部件失效仍能运行，说明设计可靠。"
          }
        }
      }
    ],
    "examples": {
      "in principle": {
        "en": "The idea works in principle, but the cost is still high.",
        "tip": "先肯定理论可行，but 后说实际障碍。"
      },
      "a long shot": {
        "en": "Finding hot water on the first try is a long shot.",
        "tip": "强调成功概率低。"
      },
      "a tall order": {
        "en": "Powering an entire city with one small plant is a tall order.",
        "tip": "强调任务要求高，和 a long shot 的着眼点不同。"
      },
      "speed up": {
        "en": "Better tools could speed up construction.",
        "tip": "加快某件事用 speed up 加名词，自身加速可直接说 speed up。"
      }
    },
    "pair": {
      "words": [
        "fusion",
        "fission"
      ],
      "question": "两个词只差几个字母，怎么用动作区分？",
      "example": "In fusion, light nuclei join together. In fission, a heavy nucleus splits.",
      "note": "先找 join（合在一起）或 split（分开）。nucleus 指一个原子核，nuclei 是复数。动词和数量都能帮你判断。"
    }
  },
  "u4": {
    "question": "面对气候风险，作者为什么愿意考虑昂贵的工程？",
    "route": [
      {
        "start": 1,
        "label": "1–2 分清目标与风险"
      },
      {
        "start": 3,
        "label": "3–6 比较工程成本和收益"
      },
      {
        "start": 7,
        "label": "7–12 读第二种方案与结论"
      }
    ],
    "bridge": "第一篇写人如何经历极端高温。读第二篇时，把每项工程对应到它试图减轻的后果，再看作者是否保证它能成功。",
    "focus": [
      {
        "n": 2,
        "word": "mitigate",
        "form": "mitigate",
        "chunk": "mitigate the worst effects",
        "meaning": "减轻最严重的影响",
        "note": "but 后的 could 管到破折号后的 mitigate。if they work out 是成功的前提。宾语是 effects，所以作者在说降低后果的严重程度，没有承诺解决整个问题。",
        "practice": {
          "sentence": "Trees cannot stop a heat wave, but their shade can ____ its effects on pedestrians.",
          "hint": "虽然热浪还在，树荫能改变什么？",
          "answer": "mitigate",
          "choices": {
            "measure": "measure 表示测量，树荫没有提供测量数据。",
            "mitigate": "热浪仍存在，树荫能减轻它对行人的影响。",
            "intensify": "intensify 是加剧，与树荫起到的缓解作用相反。"
          }
        }
      },
      {
        "n": 6,
        "word": "entertain",
        "form": "entertaining",
        "chunk": "worth entertaining",
        "meaning": "值得考虑",
        "note": "be worth doing 表示“值得做某事”，所以 worth 后的动词要加 -ing。把动作和对象连起来读成 entertain these ideas，宾语是想法，所以意思是考虑这些方案。前面的 stakes are high 说明为什么值得考虑。",
        "practice": {
          "sentence": "The proposal is costly, but the committee is willing to ____ it before making a decision.",
          "hint": "看 it 指什么，再看委员会处在决策的哪一步。",
          "answer": "entertain",
          "choices": {
            "enlarge": "enlarge 指扩大尺寸或规模，没有表达审议想法的意思。",
            "amuse": "amuse 是逗人开心，提案无法感到开心。",
            "entertain": "it 指 proposal。entertain a proposal 表示愿意考虑提案，还没有决定采纳。"
          }
        }
      },
      {
        "n": 12,
        "word": "imperative",
        "form": "imperative",
        "chunk": "might be imperative",
        "meaning": "可能势在必行",
        "note": "might 表示说话人的把握程度，imperative 说明行动有多必要。两者分开理解，才能保留“可能”和“必须”这两层语气。",
        "practice": {
          "sentence": "The last exit will close in minutes. It is ____ that everyone leave now.",
          "hint": "从剩余时间判断，立即离开有多必要？",
          "answer": "imperative",
          "choices": {
            "irrelevant": "irrelevant 指无关，离开与出口关闭直接相关。",
            "imperative": "唯一出口即将关闭，立即离开至关重要。It is imperative that 后可用动词原形 leave。",
            "optional": "optional 指可自由选择，和紧急情况不符。"
          }
        }
      }
    ],
    "examples": {
      "balance (sth.) out / up": {
        "en": "The extra savings may balance out the higher cost.",
        "tip": "节省的开销抵消成本增量。"
      },
      "get away with sth": {
        "en": "Companies should not get away with dumping waste.",
        "tip": "with 后接名词或动词的 -ing 形式，含逃避惩罚之意。"
      },
      "go viral": {
        "en": "A video of the flooded street went viral overnight.",
        "tip": "go 变为 went，viral 保持形容词形式。"
      },
      "kick the can down the road": {
        "en": "Delaying the vote would only kick the can down the road.",
        "tip": "形容把难题拖给以后处理，语气带批评。"
      },
      "exert oneself": {
        "en": "Do not exert yourself in the midday heat.",
        "tip": "反身代词要和动作发出者一致。"
      },
      "pile in": {
        "en": "As the cooling center opened, people piled in.",
        "tip": "in 已经表达进入，后面不必再加宾语。"
      },
      "soak (sth.) up": {
        "en": "The dry ground soaked up the rain.",
        "tip": "主语是吸收水分的地面，宾语是被吸收的雨水。"
      },
      "mop (sth.) up": {
        "en": "Crews worked all night to mop up the last traces of oil.",
        "tip": "这里强调清除残余污染物。"
      },
      "on the drawing board": {
        "en": "The sea wall is still on the drawing board.",
        "tip": "still 提示工程还停留在规划阶段。"
      },
      "pull (sth.) off": {
        "en": "The project looked impossible, but the team pulled it off.",
        "tip": "it 指上文的难事，放在 pulled 与 off 之间。"
      },
      "shore (sth.) up": {
        "en": "Workers used steel beams to shore up the damaged wall.",
        "tip": "用钢梁支撑墙体，也可引申为支撑信心。"
      }
    },
    "pair": {
      "words": [
        "unbearable",
        "uninhabitable"
      ],
      "question": "是人难以忍受，还是地方无法居住？",
      "example": "The heat became unbearable, and parts of the city became uninhabitable.",
      "note": "两个词都带有否定意义。看 became 前的主语，heat 让人难以忍受，parts of the city 是无法居住的区域。"
    }
  },
  "u5": {
    "question": "为什么平时很少看见石墨烯产品，作者却说它的应用很广？",
    "route": [
      {
        "start": 1,
        "label": "1–3 分清可见度与普及度"
      },
      {
        "start": 4,
        "label": "4–8 从材料性质读到用途"
      },
      {
        "start": 9,
        "label": "9–15 找替代旧技术的阻力"
      }
    ],
    "bridge": "两篇都写引人注目的材料。先分清宣传和已有证据，再找出从实验室走向市场还缺什么条件。",
    "focus": [
      {
        "n": 2,
        "word": "pervasive",
        "form": "pervasive",
        "chunk": "subtle and pervasive",
        "meaning": "不易察觉却很普遍",
        "note": "but 把视角从网上能买到的成品转到实际应用。subtle 说不显眼，pervasive 说分布广，两个形容词分别回答“看得见吗”和“用得多吗”。",
        "practice": {
          "sentence": "Few people notice the software, yet it runs on almost every phone. Its use is ____.",
          "hint": "yet 后面给的是覆盖范围还是使用难度？",
          "answer": "pervasive",
          "choices": {
            "complicated": "complicated 描述复杂程度，文中没有操作步骤的信息。",
            "rare": "rare 描述少见，误把 few people notice 当成少有人用。",
            "pervasive": "almost every phone 表明普及程度很高。注意到它的人少，不代表使用的人少。"
          }
        }
      },
      {
        "n": 7,
        "word": "attuned",
        "form": "attuned",
        "chunk": "highly attuned to changes",
        "meaning": "对变化非常敏感",
        "note": "先看 therefore 前的原因，材料只有一个原子层厚。再看 is exposed … and is highly attuned … 两部分，它们共用 Every atom。这里 to 后接名词 changes，说明对什么敏感。",
        "practice": {
          "sentence": "The sensor detects even the faintest vibration because it is finely ____ to small changes in pressure.",
          "hint": "even the faintest 说明多小的变化就能引起反应？",
          "answer": "attuned",
          "choices": {
            "attuned": "be attuned to 表示能敏锐感知，能测出极微弱的振动正是证据。",
            "immune": "immune to 表示不受影响，无法解释灵敏度。",
            "unrelated": "unrelated to 表示毫无关系，切断了 because 要说明的因果关系。"
          }
        }
      },
      {
        "n": 14,
        "word": "displace",
        "form": "displace",
        "chunk": "displace incumbents",
        "meaning": "取代原有的主导者",
        "note": "先读 it’s never easy or quick，再问什么事不容易。for 引出动作发出者 new technologies，to displace 后是被替代的一方。but 后才是作者强调的难处。",
        "practice": {
          "sentence": "As digital tickets become standard, they may eventually ____ paper ones altogether.",
          "hint": "看 ones 指什么，altogether 又把程度推到哪里。",
          "answer": "displace",
          "choices": {
            "displace": "ones 指 tickets。新票种成为标准，旧票种可能被完全替代。",
            "preserve": "preserve 是保留，与全面转向电子票的方向不符。",
            "print": "print 指印刷，电子票本身不会印纸票。"
          }
        }
      }
    ],
    "examples": {
      "go into sth": {
        "en": "Years of work went into developing the new material.",
        "tip": "投入的时间或精力作主语，into 后可以接动名词。"
      },
      "crop up": {
        "en": "An unexpected problem cropped up during testing.",
        "tip": "意外发生的问题作主语，后面不用再接宾语。"
      },
      "hit on / upon sth": {
        "en": "The team hit on a simpler way to make the film.",
        "tip": "on 后接偶然想到的办法，hit 的过去式仍是 hit。"
      },
      "be down to sb. / sth": {
        "en": "The improvement was down to a change in the coating.",
        "tip": "这里说效果归因于什么。"
      },
      "eye (sth.) up": {
        "en": "Several firms are eyeing up the new battery technology.",
        "tip": "表示有兴趣、在考虑，还没有决定购买。"
      },
      "hands down": {
        "en": "In the strength test, the new material won hands down.",
        "tip": "修饰 won，表示优势明显。"
      },
      "win out": {
        "en": "After years of competition, the cheaper design won out.",
        "tip": "强调竞争之后的最终结果，不说明是否轻松。"
      }
    },
    "pair": {
      "words": [
        "retract",
        "debunk"
      ],
      "question": "撤回一篇论文和证伪一个观点，谁在做什么？",
      "example": "The authors retracted their paper after other researchers debunked its central claim.",
      "note": "retract 强调收回已发表的内容，debunk 强调用证据揭穿错误说法。先找谁做了这个动作，再看宾语是 paper 还是 claim。"
    }
  },
  "u6": {
    "question": "一项新技术很有前景，为什么文章最后还要谈公平？",
    "route": [
      {
        "start": 1,
        "label": "1–5 找作者看好的前景"
      },
      {
        "start": 6,
        "label": "6–8 留意讨论转向的地方"
      },
      {
        "start": 9,
        "label": "9–10 追问谁能受益"
      }
    ],
    "bridge": "第一篇谈算法会把谁置于不利位置，第二篇谈哪些人可能负担不起新技术。比较两种不公平各自是怎样产生的。",
    "focus": [
      {
        "n": 1,
        "word": "unprecedented",
        "form": "unprecedented",
        "chunk": "an unprecedented ability",
        "meaning": "前所未有的能力",
        "note": "With the advent of 表示“随着……的出现”，主干是 scientists now possess an … ability。now 提醒你和过去比较，unprecedented 强调此前从未达到这一水平。",
        "practice": {
          "sentence": "No class in the history of the school had attracted so many applicants. Demand was ____.",
          "hint": "找出把比较范围拉到整个校史的词。",
          "answer": "unprecedented",
          "choices": {
            "predictable": "predictable 说能否预料，过去的纪录无法说明这一点。",
            "unchanged": "unchanged 表示没有改变，与创下新高冲突。",
            "unprecedented": "No class in the history … 说明校史上没有先例。"
          }
        }
      },
      {
        "n": 6,
        "word": "distinction",
        "form": "distinction",
        "chunk": "a crucial distinction exists between",
        "meaning": "两者之间有重要区别",
        "note": "看到 between 就去找配对的 and。两个 which 分别补充说明前面的名词。先跳过这两段修饰，读成 a distinction exists between A and B，再逐项比较。",
        "practice": {
          "sentence": "One rule covers visitors and another covers staff. The sign makes a clear ____ between the two groups.",
          "hint": "抓住 one … the other 和 between，判断标牌在做什么。",
          "answer": "distinction",
          "choices": {
            "prediction": "prediction 指预测，标牌解释的是现有规则。",
            "distinction": "make a distinction between A and B 表示区分两者，两个群体各有一条规则。",
            "promise": "promise 指承诺，句中没有谁答应谁做什么。"
          }
        }
      },
      {
        "n": 9,
        "word": "prohibitively",
        "form": "prohibitively",
        "chunk": "prohibitively expensive",
        "meaning": "贵到让人负担不起",
        "note": "先连起 The idea … has birthed concerns，理解为“这种想法引发担忧”。that 后面解释担忧的来由。副词修饰 expensive，程度重到会把部分人挡在门外，所以后文接 inequality。",
        "practice": {
          "sentence": "The course costs twice the average annual income. For most families, it is ____ expensive.",
          "hint": "把费用和年均收入比较。修饰 expensive 的词要传达多强的程度？",
          "answer": "prohibitively",
          "choices": {
            "equally": "equally 强调同等程度，需要比较对象，无法表达负担不起的程度。",
            "prohibitively": "费用达到年均收入的两倍，已经阻碍多数家庭使用服务。",
            "slightly": "slightly 表示仅有一点，与年均收入两倍的程度不符。"
          }
        }
      }
    ],
    "examples": {
      "look out for sb. / sth": {
        "en": "Look out for signs of bias in the results.",
        "tip": "for 后接需要留心寻找的线索。"
      },
      "on one's own": {
        "en": "A single score cannot tell the whole story on its own.",
        "tip": "its 对应 a single score，强调只靠这一个分数。"
      },
      "come into effect": {
        "en": "The new rules will come into effect in June.",
        "tip": "规则作主语，表示从何时起开始生效。"
      },
      "fall short of sth": {
        "en": "The system fell short of our expectations.",
        "tip": "of 后给出未达到的标准。"
      },
      "pit sb. / sth. against sb. / sth.": {
        "en": "The contest pitted two teams against each other.",
        "tip": "把参赛双方放到同一场较量中。"
      },
      "at large": {
        "en": "The decision affects society at large.",
        "tip": "at large 放在 society 后面，指整个社会。"
      },
      "be hard-pressed to do sth": {
        "en": "Small clinics would be hard-pressed to cover the cost.",
        "tip": "后接 to 加动词原形，表示做某事很困难。"
      }
    },
    "pair": {
      "words": [
        "imbalanced",
        "unbiased"
      ],
      "question": "数据的构成和判断的公正性怎样区分？",
      "example": "If the sample is imbalanced, can we trust the result to be unbiased?",
      "note": "样本中不同群体的比例失衡，用 imbalanced。问判断是否不带偏见，用 unbiased。两个词都有否定前缀，但它们评价的对象不同。"
    }
  },
  "u7": {
    "question": "发现了可疑信号，离确认存在生命还有多远？",
    "route": [
      {
        "start": 1,
        "label": "1–3 看直接观测为何困难"
      },
      {
        "start": 4,
        "label": "4–5 找从数据到推论的步骤"
      },
      {
        "start": 6,
        "label": "6–9 留意结论的保留语气"
      }
    ],
    "bridge": "深海机器人能抵达研究对象附近，遥远行星只能靠间接线索判断。比较两篇分别能得到什么证据，再决定结论能说多满。",
    "focus": [
      {
        "n": 2,
        "word": "formidable",
        "form": "formidable",
        "chunk": "quite formidable",
        "meaning": "相当困难",
        "note": "先找 much smaller and dimmer，再读 making their direct observation …。making 引出前面事实造成的结果，形容词评价的是直接观测这件事。",
        "practice": {
          "sentence": "The handwriting has almost faded away, making the task of reading the diary ____.",
          "hint": "making 后说的是字迹消退给阅读造成的结果。",
          "answer": "formidable",
          "choices": {
            "routine": "routine 指例行的，不能说明为什么强调字迹几乎消失。",
            "effortless": "effortless 是毫不费力，与字迹消退的结果相反。",
            "formidable": "字迹几乎消失，辨认文字就成了艰巨的任务。"
          }
        }
      },
      {
        "n": 4,
        "word": "deduce",
        "form": "deduce",
        "chunk": "deduce the potential presence",
        "meaning": "推断可能存在",
        "note": "From this 指回前文的观测结果。暂时去掉插入语 in principle（理论上），读 we can deduce …。potential 又给结论加了一层限制，证据只支持可能性。",
        "practice": {
          "sentence": "From the wet umbrellas by the door, I could ____ that it had been raining, although I had never looked outside.",
          "hint": "没有亲眼看见下雨，湿伞扮演什么角色？",
          "answer": "deduce",
          "choices": {
            "request": "request 表示提出要求，不能要求过去已经发生一场雨。",
            "witness": "witness 是亲眼见证，和没有看过窗外不符。",
            "deduce": "由湿伞这一证据推到下过雨的结论，常写 deduce … from …。"
          }
        }
      },
      {
        "n": 8,
        "word": "prudent",
        "form": "prudent",
        "chunk": "must still be prudent",
        "meaning": "仍须保持谨慎",
        "note": "But … still 让前面的积极结果打了折扣。because 后的 confound 指干扰判断。读到这种因果句，先找可能造成误判的因素，再判断作者态度。",
        "practice": {
          "sentence": "A faulty sensor could explain the signal. It would be ____ to check it again before announcing a discovery.",
          "hint": "有另一种解释时，复核体现怎样的判断？",
          "answer": "prudent",
          "choices": {
            "prudent": "could 说明误差尚未排除，公布前再查是谨慎的做法。",
            "reckless": "reckless 指鲁莽，和先检查再公布相反。",
            "pointless": "pointless 指无意义，设备可能有故障恰好说明复核有用。"
          }
        }
      }
    ],
    "examples": {
      "zero in on sth": {
        "en": "The researchers zeroed in on one unusual signal.",
        "tip": "从众多信号中把注意力集中到一个，on 后接目标。"
      }
    },
    "pair": {
      "words": [
        "bulky",
        "unwieldy"
      ],
      "question": "两种“笨重”分别在说什么？",
      "example": "The bulky shell made the robot unwieldy in narrow spaces.",
      "note": "bulky 强调体积大，unwieldy 强调难操控。made A B 表示“使 A 变得 B”，把外壳的特点和使用时的困难连起来。"
    }
  },
  "u8": {
    "question": "为什么要把观测站建在这座山下？",
    "route": [
      {
        "start": 1,
        "label": "1–4 跟随参观者进入地下"
      },
      {
        "start": 5,
        "label": "5–8 找信号来源和干扰"
      },
      {
        "start": 9,
        "label": "9–12 归纳选址的几个理由"
      }
    ],
    "bridge": "第一篇问大型科研项目值不值得投入。第二篇给出一个具体项目，留意哪些工程选择会直接影响观测效果。",
    "focus": [
      {
        "n": 3,
        "word": "anticipation",
        "form": "anticipation",
        "chunk": "waited in anticipation",
        "meaning": "满怀期待地等候",
        "note": "After 后面的 donning 和 passing 并列，都是等待前做的准备。读到逗号后才出现主干 we waited。in anticipation 补上等待时的心情。",
        "practice": {
          "sentence": "Excited to see their first image from space, the students waited in ____ as the screen lit up.",
          "hint": "开头的 Excited 已经告诉你等待时的情绪。",
          "answer": "anticipation",
          "choices": {
            "despair": "despair 表示绝望，与 excited 冲突。",
            "anticipation": "图像还没出现，大家兴奋地等着看，正是期待。",
            "dread": "dread 指对坏事即将发生的恐惧，和期待看到第一张照片的兴奋不符。"
          }
        }
      },
      {
        "n": 8,
        "word": "interference",
        "form": "interference",
        "chunk": "interference from cosmic rays",
        "meaning": "宇宙射线造成的干扰",
        "note": "先读 rocks … serve as a shield，岩石起屏障作用。against 引出要挡住什么，from 再指出干扰从何而来。沿着两个介词就能复原因果关系。",
        "practice": {
          "sentence": "The radio buzzed near the motor. Moving it away reduced the ____ from the motor.",
          "hint": "声音随距离改变，电机给收音机带来了什么？",
          "answer": "interference",
          "choices": {
            "interference": "不需要的杂音妨碍接收，from the motor 指明干扰源。",
            "permission": "permission 指许可，电机并不负责批准事情。",
            "anticipation": "anticipation 是对将来事情的期待，不能描述杂音。"
          }
        }
      },
      {
        "n": 12,
        "word": "proximity",
        "form": "proximity",
        "chunk": "proximity to nuclear power sources",
        "meaning": "靠近核电站",
        "note": "先找 will make it …，向前数出 size、shielded environment 和 proximity 三个并列原因。to 引出离谁近。回看第 8 段，还要考虑距离是否合适、是否等距。",
        "practice": {
          "sentence": "Just a two-minute walk from the station, the hotel is popular for its ____ to public transport.",
          "hint": "two-minute walk 给出了哪一种空间关系？",
          "answer": "proximity",
          "choices": {
            "proximity": "步行只要两分钟说明离车站近，常用 proximity to 加地点。",
            "opposition": "opposition to 表示反对，步行时间不能说明态度。",
            "contribution": "contribution to 指贡献，句中没有讲酒店做过什么。"
          }
        }
      }
    ],
    "examples": {
      "in crude terms": {
        "en": "In crude terms, the detector looks for tiny flashes of light.",
        "tip": "句首先提醒听者，接下来是简化的说法。"
      },
      "be on track": {
        "en": "The team is on track to finish the detector this year.",
        "tip": "to 后接预期完成的事，表示进度符合计划。"
      }
    },
    "pair": {
      "words": [
        "endeavor",
        "spin-off"
      ],
      "question": "研究原本想做什么，后来又带来了什么？",
      "example": "The scientific endeavor produced an unexpected spin-off that people now use every day.",
      "note": "endeavor 是有目标的努力或事业，spin-off 是在这个过程中产生的附带成果。unexpected 提示你寻找计划之外的收获。"
    }
  }
};
