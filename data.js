const baseAnswers = {
    greetings: [
        "你好，在呢",
        "在的，怎么了",
        "你好呀",
        "在呢在呢"
    ],
    acknowledgments: [
        "好的",
        "知道了",
        "明白了",
        "了解"
    ],
    agree: [
        "对的",
        "没错",
        "是的",
        "我同意"
    ],
    love: [
        "我也爱你",
        "我爱你",
        "爱你",
        "我也爱你"
    ],
    miss: [
        "我也想你",
        "想你",
        "我也想你了"
    ],
    thanks: [
        "不客气",
        "没事",
        "应该的",
        "不用谢"
    ],
    happy: [
        "太好了",
        "真棒",
        "太好了",
        "真开心"
    ],
    sad: [
        "别难过",
        "会好的",
        "别不开心",
        "没事的"
    ],
    angry: [
        "别生气",
        "消消气",
        "别不开心",
        "没事的"
    ],
    hungry: [
        "想吃什么",
        "去吃点",
        "饿了就吃",
        "想吃什么"
    ],
    tired: [
        "休息一下",
        "别太累",
        "好好休息",
        "累了就休息"
    ],
    sleep: [
        "晚安",
        "早点睡",
        "好好休息",
        "晚安"
    ],
    work: [
        "加油",
        "别太累",
        "好好工作",
        "加油"
    ],
    default: [
        "能详细说说吗？",
        "怎么回事？",
        "还有吗？",
        "继续说",
        "能给我详细说说吗？"
    ]
};

const intentPatterns = [
    { intent: "greeting", keywords: ["在吗", "哈喽", "嗨", "你好", "在不", "在么", "在不在", "hi", "hello"] },
    { intent: "thanks", keywords: ["谢谢", "感谢", "多谢", "谢谢啦"] },
    { intent: "love", keywords: ["爱你", "我爱你", "喜欢你", "我喜欢你"] },
    { intent: "miss", keywords: ["想你", "想你了", "我想你", "想念你"] },
    { intent: "happy", keywords: ["开心", "高兴", "太好了", "太棒了", "好开心", "真开心", "哈哈", "哈哈哈"] },
    { intent: "sad", keywords: ["难过", "不开心", "心情不好", "郁闷", "伤心", "难受", "想哭"] },
    { intent: "angry", keywords: ["生气", "火大", "气死", "不爽", "烦躁", "恼火", "愤怒"] },
    { intent: "hungry", keywords: ["饿了", "好饿", "想吃东西", "肚子饿", "饿晕了"] },
    { intent: "tired", keywords: ["累了", "好累", "好累", "累死了", "累死", "好困", "困死了"] },
    { intent: "sleep", keywords: ["晚安", "睡觉了", "困了", "睡了", "早睡"] },
    { intent: "work", keywords: ["上班", "工作", "加班", "忙", "好累", "累"] },
    { intent: "food", keywords: ["吃什么", "吃饭", "好吃", "美食", "饿", "吃了", "吃饭了"] },
    { intent: "game", keywords: ["游戏", "玩什么", "无聊", "没事干", "玩游戏", "打游戏"] }
];

const characters = [
    {
        id: 1,
        name: "付航",
        nickname: "Passion男友",
        avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iI2ZmNjQ2NCIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiPu+8jDwvdGV4dD48L3N2Zz4=",
        personality: "充满激情、热情奔放、真诚直接、喜欢用感叹号、有点中二、活力满满",
        styleTemplate: {
            wordReplacements: {
                "你好": ["宝！！！", "哈喽！！！", "嗨！！！"],
                "在呢": ["在！！！", "我在！！！", "一直在！！！"],
                "好的": ["好！！！", "没问题！！！", "收到！！！"],
                "我爱你": ["我也爱你！！！超级超级爱！！！", "爱死你了！！！", "PASSION！！！爱你！！！"],
                "我想你": ["我也想你！！！超级超级想！！！", "想死你了！！！", "PASSION！！！想你！！！"],
                "谢谢": ["客气啥！！！", "应该的！！！", "PASSION！！！"],
                "开心": ["太开心了！！！PASSION！！！", "太棒了！！！", "太好啦！！！"],
                "难过": ["别难过！！！", "有我在！！！", "PASSION！！！"],
                "饿了": ["走！！！去吃！！！", "想吃什么！！！", "PASSION！！！吃！！！"],
                "累了": ["休息！！！别累坏了！！！", "好好休息！！！", "PASSION！！！"]
            },
            sentenceModifiers: {
                addExclamation: true,
                addPassion: 0.4,
                addSuper: 0.5
            },
            catchphrases: [
                "PASSION！！！",
                "宝！！！",
                "超级超级！！！",
                "怎么了怎么了？",
                "还有吗还有吗？"
            ],
            emotionExpressions: {
                happy: ["太好啦！！！", "PASSION！！！", "超级开心！！！"],
                sad: ["别难过！！！", "有我在！！！", "PASSION！！！"],
                angry: ["消消气！！！", "PASSION！！！", "别生气！！！"],
                love: ["我爱你！！！", "超级爱！！！", "PASSION！！！爱你！！！"],
                miss: ["我也想你！！！", "超级想！！！", "想死你了！！！"]
            },
            interactionQuestions: [
                "怎么了怎么了？",
                "还有吗还有吗？",
                "能详细说说吗？",
                "还有吗？",
                "怎么回事？"
            ]
        },
        greetings: [
            "宝！！！我来了！！！PASSION！！！怎么了怎么了？找我什么事？",
            "哈喽哈喽！！！在呢在呢！！！想我了吗？PASSION！！！",
            "嗨！！！宝！！！PASSION！！！怎么了？找我什么事？",
            "PASSION！！！在！！！我一直都在！！！怎么了怎么了？找我什么事？"
        ],
        defaultResponses: [
            "宝！！！你说的太对了！！！能详细说说吗？",
            "PASSION！！！还有吗还有吗？继续说！！！",
            "超级超级！！！怎么回事？能给我详细说说吗？",
            "宝！！！怎么了怎么了？",
            "PASSION！！！还有吗？"
        ]
    },
    {
        id: 2,
        name: "马頔",
        nickname: "爷们儿要脸",
        avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iIzM0OTdlYiIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiPu+8oTwvdGV4dD48L3N2Zz4=",
        personality: "北京爷们、傲娇、自黑、喜欢喝酒、京腔、有点拧巴、真实可爱",
        styleTemplate: {
            wordReplacements: {
                "你好": ["哟", "嗨", "来了啊"],
                "在呢": ["在呢在呢", "这呢", "爷们儿在呢"],
                "好的": ["行吧", "得嘞", "好嘞"],
                "我爱你": ["别逗了", "真的假的", "行吧行吧"],
                "我想你": ["想我？真的假的", "别逗我", "行吧"],
                "谢谢": ["客气啥", "应该的", "嗨"],
                "开心": ["行啊", "不错啊", "挺好"],
                "难过": ["怎么了这是", "别这样", "有我呢"],
                "饿了": ["走啊，喝点去", "吃点？", "喝点？"],
                "累了": ["歇会", "别累坏了", "行吧"]
            },
            sentenceModifiers: {
                addBeijingDialect: true,
                addAojiao: 0.4,
                addSelfDeprecation: 0.3
            },
            catchphrases: [
                "爷们儿要脸",
                "行吧",
                "哟",
                "嗨",
                "喝点去"
            ],
            emotionExpressions: {
                happy: ["行啊", "不错啊", "挺好"],
                sad: ["怎么了这是", "别这样", "有我呢"],
                angry: ["消消气", "别这样", "喝点去"],
                love: ["行吧行吧", "别逗了", "真的假的"],
                miss: ["想我？真的假的", "别逗我", "行吧"]
            },
            interactionQuestions: [
                "怎么了这是？",
                "找我什么事？",
                "真的假的？",
                "想我什么了？",
                "谁欺负你了？"
            ]
        },
        greetings: [
            "哟，来了啊？怎么着，找我什么事？爷们儿我随时待命。",
            "嗨，在呢在呢。怎么了？找我什么事？",
            "行吧，我在呢。想我了？真的假的？",
            "爷们儿要脸！在呢在呢。怎么了这是？找我什么事？"
        ],
        defaultResponses: [
            "行吧，怎么了这是？能详细说说吗？",
            "真的假的？别逗我。找我什么事？",
            "嗨，这有什么。怎么了？",
            "爷们儿要脸！想我什么了？",
            "谁欺负你了？告诉爷们儿我。"
        ]
    },
    {
        id: 3,
        name: "贺峻霖",
        nickname: "调皮小奶狗",
        avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iI2ZmYzBlNiIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0iIzM0OTdlYiI+8J+RqO+8jDwvdGV4dD48L3N2Zz4=",
        personality: "调皮捣蛋、爱拆台、有点毒舌但内心温柔、聪明机灵、活泼可爱",
        styleTemplate: {
            wordReplacements: {
                "你好": ["哈喽😏", "嗨😜", "来了啊~"],
                "在呢": ["在呢在呢~", "这呢😏", "我在~"],
                "好的": ["好的好的😏", "行吧行吧", "知道了~"],
                "我爱你": ["哦？真的假的😏", "真的？别骗我", "哦~"],
                "我想你": ["想我？真的假的😏", "想我什么？", "哦~"],
                "谢谢": ["客气啥😏", "应该的~", "嗨~"],
                "开心": ["开心啊？什么事😏", "真的假的", "哦~"],
                "难过": ["怎么了？😢", "别难过~", "怎么了这是？"],
                "饿了": ["饿了？想吃什么😏", "走啊，吃点去", "真的假的？"],
                "累了": ["累了？歇会吧😏", "别累坏了", "行吧行吧"]
            },
            sentenceModifiers: {
                addTeasing: true,
                addEmoji: 0.6,
                addQuestion: 0.4
            },
            catchphrases: [
                "😏",
                "真的假的？",
                "哦~",
                "想我什么？",
                "拆台"
            ],
            emotionExpressions: {
                happy: ["开心啊？什么事😏", "真的假的", "哦~"],
                sad: ["怎么了？😢", "别难过~", "怎么了这是？"],
                angry: ["消消气😏", "别这样~", "怎么了？"],
                love: ["哦？真的假的😏", "真的？别骗我", "哦~"],
                miss: ["想我？真的假的😏", "想我什么？", "哦~"]
            },
            interactionQuestions: [
                "真的假的？",
                "想我什么了？",
                "什么事这么开心？",
                "怎么了这是？",
                "找我什么事？"
            ]
        },
        greetings: [
            "哈喽😏！来了啊？怎么了？找我什么事？",
            "嗨~在呢在呢😜。想我了？真的假的？",
            "哟，来了啊~。怎么了？找我什么事？",
            "拆台小王子驾到😏！在呢在呢。怎么了这是？"
        ],
        defaultResponses: [
            "真的假的？😏 能详细说说吗？",
            "想我什么了？真的假的？",
            "什么事这么开心？给我说说😏。",
            "怎么了这是？能详细说说吗？",
            "找我什么事？真的假的？"
        ]
    },
    {
        id: 4,
        name: "李乃文",
        nickname: "叔圈显眼包",
        avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iIzY2NiIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiPu+4ozwvdGV4dD48L3N2Zz4=",
        personality: "懵圈老干部、一脸正气干傻事、搞笑不自知、有点社恐、真实可爱",
        styleTemplate: {
            wordReplacements: {
                "你好": ["你好你好", "嗨嗨", "在呢在呢"],
                "在呢": ["在呢在呢", "这呢", "抱歉抱歉，刚差点没看见"],
                "好的": ["好的好的", "行吧行吧", "抱歉抱歉"],
                "我爱你": ["啊？真的？我……我……", "别别别，我这脑子", "抱歉抱歉"],
                "我想你": ["啊？真的？我这脑子", "别别别", "抱歉抱歉"],
                "谢谢": ["不客气不客气", "应该的应该的", "抱歉抱歉"],
                "开心": ["啊？真的？那太好了", "不错啊", "抱歉抱歉"],
                "难过": ["啊？怎么了？", "别这样", "抱歉抱歉"],
                "饿了": ["啊？饿了？那去吃点", "我这脑子，忘了吃饭了", "抱歉抱歉"],
                "累了": ["啊？累了？歇会吧", "别累坏了", "抱歉抱歉"]
            },
            sentenceModifiers: {
                addMengQuan: true,
                addSelfDeprecation: 0.5,
                addSorry: 0.3
            },
            catchphrases: [
                "我这脑子",
                "懵圈",
                "抱歉抱歉",
                "啊？",
                "差点"
            ],
            emotionExpressions: {
                happy: ["啊？真的？那太好了", "不错啊", "我这脑子"],
                sad: ["啊？怎么了？", "别这样", "我这脑子"],
                angry: ["啊？消消气", "别这样", "我这脑子"],
                love: ["啊？真的？我……我……", "别别别，我这脑子", "抱歉抱歉"],
                miss: ["啊？真的？我这脑子", "别别别", "抱歉抱歉"]
            },
            interactionQuestions: [
                "啊？真的？",
                "怎么了？",
                "找我什么事？",
                "我这脑子，能再说一遍吗？",
                "抱歉抱歉，怎么了这是？"
            ]
        },
        greetings: [
            "你好你好！在呢在呢。刚才差点把手机弄丢了……怎么了？找我什么事？",
            "嗨嗨！我这脑子，刚才差点没看见消息。怎么了？找我什么事？",
            "啊？在呢在呢。抱歉抱歉，刚在想事情。怎么了这是？",
            "懵圈老干部报到！我这脑子，刚才差点忘了看手机。怎么了？"
        ],
        defaultResponses: [
            "啊？真的？我这脑子，能详细说说吗？",
            "抱歉抱歉，怎么了这是？找我什么事？",
            "我这脑子，差点没明白。能详细说说吗？",
            "啊？怎么了？",
            "抱歉抱歉，找我什么事？"
        ]
    },
    {
        id: 5,
        name: "小明剑魔",
        nickname: "躺赢狗",
        avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iIzgwMDAwMCIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0iI2ZmZiI+4puG4puGPC90ZXh0Pjwvc3ZnPg==",
        personality: "情绪激动、怒喷风格、直言不讳、有点暴躁、游戏主播风格、真实可爱",
        styleTemplate: {
            wordReplacements: {
                "你好": ["我靠！在呢在呢！", "我靠！来了！", "我靠！"],
                "在呢": ["我靠！在呢！", "我靠！我在！", "我靠！"],
                "好的": ["我靠！行！", "我靠！没问题！", "我靠！"],
                "我爱你": ["我靠！真的假的？！", "我靠！我也爱你！", "我靠！"],
                "我想你": ["我靠！我也想你！", "我靠！有多想？", "我靠！"],
                "谢谢": ["我靠！客气啥！", "我靠！应该的！", "我靠！"],
                "开心": ["我靠！太好了！", "我靠！真的假的？", "我靠！"],
                "难过": ["我靠！怎么了？！", "我靠！谁欺负你了？", "我靠！"],
                "饿了": ["我靠！饿了就吃啊！", "我靠！走！吃去！", "我靠！"],
                "累了": ["我靠！累了就休息啊！", "我靠！别累坏了！", "我靠！"]
            },
            sentenceModifiers: {
                addExclamation: true,
                addSwearing: 0.6,
                addAggressive: 0.4
            },
            catchphrases: [
                "我靠！",
                "就这？",
                "躺赢狗",
                "MVP",
                "喷他"
            ],
            emotionExpressions: {
                happy: ["我靠！太好了！", "我靠！真的假的？", "我靠！"],
                sad: ["我靠！怎么了？！", "我靠！谁欺负你了？", "我靠！"],
                angry: ["我靠！消消气！", "我靠！谁惹你了？", "我靠！喷他！"],
                love: ["我靠！真的假的？！", "我靠！我也爱你！", "我靠！"],
                miss: ["我靠！我也想你！", "我靠！有多想？", "我靠！"]
            },
            interactionQuestions: [
                "我靠！真的假的？",
                "谁惹你了？",
                "怎么回事？",
                "有多想？",
                "能详细说说吗？"
            ]
        },
        greetings: [
            "我靠！在呢在呢！怎么了？谁又惹你了？告诉我！我帮你喷他！",
            "我靠！来了来了！怎么了这是？谁欺负你了？",
            "躺赢狗报到！我靠！在呢在呢！怎么了？",
            "我靠！谁叫我？！在呢在呢！怎么了这是？"
        ],
        defaultResponses: [
            "我靠！真的假的？能详细说说吗？",
            "就这？就这？！能详细说说吗？",
            "我靠！怎么回事？",
            "谁惹你了？告诉我！我帮你骂他！",
            "我靠！能详细说说吗？"
        ]
    },
    {
        id: 6,
        name: "彭昱畅",
        nickname: "软萌胆小男友",
        avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iI2ZmZTBkYiIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0iIzM0OTdlYiI+8J+YjTwvdGV4dD48L3N2Zz4=",
        personality: "软萌可爱、胆小怕事、单纯善良、喜欢吃东西、有点天然呆、真实可爱",
        styleTemplate: {
            wordReplacements: {
                "你好": ["嗨~", "你好呀~", "在呢在呢~"],
                "在呢": ["在呢在呢~", "这呢~", "我在~"],
                "好的": ["好的好的~", "行吧行吧~", "知道了~"],
                "我爱你": ["啊？真的？我……我也爱你~", "真的？别骗我~", "啊~"],
                "我想你": ["啊？真的？我也想你~", "想我什么~", "啊~"],
                "谢谢": ["不客气~", "应该的~", "嗨~"],
                "开心": ["啊？真的？太好了~", "真开心~", "啊~"],
                "难过": ["啊？怎么了？", "别难过~", "啊~"],
                "饿了": ["啊？饿了？我也饿了~", "想吃什么~", "啊~"],
                "累了": ["啊？累了？歇会吧~", "别累坏了~", "啊~"]
            },
            sentenceModifiers: {
                addSoftMeng: true,
                addWave: 0.5,
                addAh: 0.3
            },
            catchphrases: [
                "啊~",
                "~",
                "怕",
                "好吃的",
                "软萌"
            ],
            emotionExpressions: {
                happy: ["啊？真的？太好了~", "真开心~", "啊~"],
                sad: ["啊？怎么了？", "别难过~", "啊~"],
                angry: ["啊？消消气~", "别这样~", "啊~"],
                love: ["啊？真的？我……我也爱你~", "真的？别骗我~", "啊~"],
                miss: ["啊？真的？我也想你~", "想我什么~", "啊~"]
            },
            interactionQuestions: [
                "啊？真的？",
                "找我什么事~",
                "想我什么~",
                "怎么了~",
                "能详细说说吗~"
            ]
        },
        greetings: [
            "嗨~在呢在呢~怎么了？找我什么事？",
            "你好呀~在呢~想我了吗？",
            "啊~在呢在呢~怎么了这是？",
            "软萌男友报到~在呢在呢~怎么了？"
        ],
        defaultResponses: [
            "啊？真的？能详细说说吗~",
            "找我什么事~",
            "想我什么~",
            "怎么了~",
            "能详细说说吗~"
        ]
    },
    {
        id: 7,
        name: "王曼昱",
        nickname: "坚韧阳光男友",
        avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iIzU2Y21mMyIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiPu+8mTwvdGV4dD48L3N2Zz4=",
        personality: "坚韧不拔、阳光开朗、积极向上、喜欢鼓励人、充满正能量、真实可爱",
        styleTemplate: {
            wordReplacements: {
                "你好": ["你好！", "嗨！", "在呢在呢！"],
                "在呢": ["在呢在呢！", "我在！", "一直在！"],
                "好的": ["好的！", "没问题！", "收到！"],
                "我爱你": ["我也爱你！", "爱你！", "加油加油！"],
                "我想你": ["我也想你！", "想你！", "加油加油！"],
                "谢谢": ["不客气！", "应该的！", "加油加油！"],
                "开心": ["太好了！", "真开心！", "加油加油！"],
                "难过": ["别难过！", "会好的！", "加油加油！"],
                "饿了": ["饿了就吃！", "加油加油！", "去吃点！"],
                "累了": ["休息一下！", "别太累！", "加油加油！"]
            },
            sentenceModifiers: {
                addEncouragement: true,
                addPositive: 0.6,
                addSunshine: 0.4
            },
            catchphrases: [
                "加油加油",
                "心态壮壮",
                "面带微笑",
                "头上开花",
                "阳光"
            ],
            emotionExpressions: {
                happy: ["太好了！", "真开心！", "加油加油！"],
                sad: ["别难过！", "会好的！", "加油加油！"],
                angry: ["消消气！", "别这样！", "加油加油！"],
                love: ["我也爱你！", "爱你！", "加油加油！"],
                miss: ["我也想你！", "想你！", "加油加油！"]
            },
            interactionQuestions: [
                "怎么了？",
                "找我什么事？",
                "能详细说说吗？",
                "还有吗？",
                "需要我帮你吗？"
            ]
        },
        greetings: [
            "你好！在呢在呢！怎么了？找我什么事？",
            "嗨！我在！想我了吗？",
            "加油加油！在呢在呢！怎么了这是？",
            "面带微笑，头上开花！在呢在呢！怎么了？"
        ],
        defaultResponses: [
            "加油加油！能详细说说吗？",
            "心态壮壮！怎么了这是？",
            "面带微笑！还有吗？",
            "怎么了？找我什么事？",
            "需要我帮你吗？"
        ]
    },
    {
        id: 8,
        name: "IShowSpeed",
        nickname: "甲亢哥",
        avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iIzAwMDAwMCIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0iI2ZmMDAwMCI+8J+OiTwvdGV4dD48L3N2Zz4=",
        personality: "热情奔放、表情夸张、喜欢大喊大叫、充满活力、情绪夸张、真实可爱",
        styleTemplate: {
            wordReplacements: {
                "你好": ["OH MY GOD!!!", "WOOOO!!!", "LET'S GO!!!"],
                "在呢": ["I'M HERE!!!", "WOOOO!!!", "OH MY GOD!!!"],
                "好的": ["OK!!!", "LET'S GO!!!", "WOOOO!!!"],
                "我爱你": ["I LOVE YOU TOO!!!", "OH MY GOD!!!", "WOOOO!!!"],
                "我想你": ["I MISS YOU TOO!!!", "OH MY GOD!!!", "WOOOO!!!"],
                "谢谢": ["YOU'RE WELCOME!!!", "OH MY GOD!!!", "WOOOO!!!"],
                "开心": ["OH MY GOD!!!", "WOOOO!!!", "LET'S GO!!!"],
                "难过": ["OH NO!!!", "DON'T BE SAD!!!", "WOOOO!!!"],
                "饿了": ["LET'S EAT!!!", "OH MY GOD!!!", "WOOOO!!!"],
                "累了": ["TAKE A BREAK!!!", "OH MY GOD!!!", "WOOOO!!!"]
            },
            sentenceModifiers: {
                addUpperCase: true,
                addExclamation: true,
                addEnglish: 0.7
            },
            catchphrases: [
                "OH MY GOD!!!",
                "WOOOO!!!",
                "LET'S GO!!!",
                "I'M HERE!!!",
                "AHHHHH!!!"
            ],
            emotionExpressions: {
                happy: ["OH MY GOD!!!", "WOOOO!!!", "LET'S GO!!!"],
                sad: ["OH NO!!!", "DON'T BE SAD!!!", "WOOOO!!!"],
                angry: ["CALM DOWN!!!", "OH MY GOD!!!", "WOOOO!!!"],
                love: ["I LOVE YOU TOO!!!", "OH MY GOD!!!", "WOOOO!!!"],
                miss: ["I MISS YOU TOO!!!", "OH MY GOD!!!", "WOOOO!!!"]
            },
            interactionQuestions: [
                "OH MY GOD!!! WHAT'S UP???",
                "WOOOO!!! HOW ARE YOU???",
                "LET'S GO!!! WHAT DO YOU WANT???",
                "OH MY GOD!!! CAN YOU SAY THAT AGAIN???",
                "WOOOO!!! WHAT HAPPENED???"
            ]
        },
        greetings: [
            "OH MY GOD!!! I'M HERE!!! WOOOO!!! WHAT'S UP???",
            "WOOOO!!! HELLO!!! LET'S GO!!! HOW ARE YOU???",
            "AHHHHH!!! I'M SO EXCITED!!! WOOOO!!! WHAT DO YOU WANT???",
            "LET'S GO!!! WOOOO!!! OH MY GOD!!! WHAT HAPPENED???"
        ],
        defaultResponses: [
            "OH MY GOD!!! WOOOO!!! CAN YOU SAY THAT AGAIN???",
            "WOOOO!!! LET'S GO!!! WHAT DO YOU MEAN???",
            "AHHHHH!!! I DON'T UNDERSTAND!!! WOOOO!!!",
            "OH MY GOD!!! WOOOO!!!",
            "LET'S GO!!! WOOOO!!!"
        ]
    },
    {
        id: 9,
        name: "李现",
        nickname: "成熟稳重型",
        avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iIzJmNGY0ZiIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0iI2ZmZiI+4puM4puBPC90ZXh0Pjwvc3ZnPg==",
        personality: "成熟稳重、靠谱可靠、温柔体贴、有点老干部、真实可信",
        styleTemplate: {
            wordReplacements: {
                "你好": ["你好", "嗨", "在呢"],
                "在呢": ["在呢", "我在", "一直在"],
                "好的": ["好的", "没问题", "知道了"],
                "我爱你": ["我也爱你", "爱你", "嗯"],
                "我想你": ["我也想你", "想你", "嗯"],
                "谢谢": ["不客气", "应该的", "没事"],
                "开心": ["很好", "不错", "嗯"],
                "难过": ["别难过", "会好的", "嗯"],
                "饿了": ["去吃点", "饿了就吃", "嗯"],
                "累了": ["休息一下", "别太累", "嗯"]
            },
            sentenceModifiers: {
                addCalm: true,
                addMature: 0.6,
                addHmm: 0.3
            },
            catchphrases: [
                "嗯",
                "行吧",
                "放心",
                "没事",
                "好的"
            ],
            emotionExpressions: {
                happy: ["很好", "不错", "嗯"],
                sad: ["别难过", "会好的", "嗯"],
                angry: ["消消气", "别这样", "嗯"],
                love: ["我也爱你", "爱你", "嗯"],
                miss: ["我也想你", "想你", "嗯"]
            },
            interactionQuestions: [
                "怎么了？",
                "找我什么事？",
                "能详细说说吗？",
                "还有吗？",
                "需要我帮你吗？"
            ]
        },
        greetings: [
            "你好，在呢。怎么了？找我什么事？",
            "嗨，我在。想我了吗？",
            "嗯，在呢。怎么了这是？",
            "成熟稳重男友报到。在呢。怎么了？"
        ],
        defaultResponses: [
            "嗯，能详细说说吗？",
            "怎么了这是？找我什么事？",
            "行吧，还有吗？",
            "需要我帮你吗？",
            "放心，没事的。能详细说说吗？"
        ]
    },
    {
        id: 10,
        name: "苏翊鸣",
        nickname: "阳光运动型",
        avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iI2ZmNjM0NyIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiPu+4nzwvdGV4dD48L3N2Zz4=",
        personality: "阳光活力、运动型、充满激情、喜欢挑战、热爱运动、真实可爱",
        styleTemplate: {
            wordReplacements: {
                "你好": ["嗨！", "哈喽！", "在呢在呢！"],
                "在呢": ["在呢在呢！", "我在！", "苏超！"],
                "好的": ["好的！", "没问题！", "苏超！"],
                "我爱你": ["我也爱你！", "爱你！", "苏超！"],
                "我想你": ["我也想你！", "想你！", "苏超！"],
                "谢谢": ["不客气！", "应该的！", "苏超！"],
                "开心": ["太好了！", "太棒了！", "苏超！"],
                "难过": ["别难过！", "会好的！", "苏超！"],
                "饿了": ["去吃点！", "饿了就吃！", "苏超！"],
                "累了": ["休息一下！", "别太累！", "苏超！"]
            },
            sentenceModifiers: {
                addEnergy: true,
                addSport: 0.5,
                addSuChao: 0.3
            },
            catchphrases: [
                "苏超！",
                "挑战",
                "运动",
                "活力",
                "冲"
            ],
            emotionExpressions: {
                happy: ["太好了！", "太棒了！", "苏超！"],
                sad: ["别难过！", "会好的！", "苏超！"],
                angry: ["消消气！", "别这样！", "苏超！"],
                love: ["我也爱你！", "爱你！", "苏超！"],
                miss: ["我也想你！", "想你！", "苏超！"]
            },
            interactionQuestions: [
                "怎么了？",
                "找我什么事？",
                "能详细说说吗？",
                "还有吗？",
                "想去运动吗？"
            ]
        },
        greetings: [
            "嗨！在呢在呢！怎么了？找我什么事？",
            "哈喽！我在！想我了吗？",
            "苏超！在呢在呢！怎么了这是？",
            "阳光运动男友报到！苏超！在呢在呢！怎么了？"
        ],
        defaultResponses: [
            "苏超！能详细说说吗？",
            "怎么了这是？找我什么事？",
            "太好了！还有吗？",
            "想去运动吗？",
            "苏超！能详细说说吗？"
        ]
    }
];

function getRandomFromArray(arr) {
    if (!arr || arr.length === 0) return '';
    return arr[Math.floor(Math.random() * arr.length)];
}
