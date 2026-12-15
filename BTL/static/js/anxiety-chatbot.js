// Social anxiety chatbot content. Intents go from most to least specific: the first match wins.
// Patterns run on normalized text: lower case, no punctuation, every alef written as ا.
(window.chatbotConfigs ??= {}).anxiety = {
    greeting: {
        en: "Hello! I'm here to help with questions about social anxiety. Pick a question below or type your own.",
        ar: 'مرحبًا! أنا هنا للمساعدة في الأسئلة المتعلقة بالقلق الاجتماعي. اختر سؤالًا أو اكتب سؤالك.',
    },
    intents: [
        {
            id: 'groups',
            question: { en: 'Are there support groups for social anxiety?', ar: 'هل هناك مجموعات دعم للقلق الاجتماعي؟' },
            match: /support groups?|communit(y|ies)|find help|مجموعات? (ال)?دعم|مجتمع/,
            answer: {
                en: 'There are many social anxiety support groups and communities, both online and in-person. Good starting points include ADAA, Anxiety UK, and local mental health organizations.',
                ar: 'هناك العديد من مجموعات ومجتمعات دعم القلق الاجتماعي، سواء عبر الإنترنت أو شخصيًا. من نقاط البداية الجيدة جمعية القلق والاكتئاب الأمريكية، وجمعية القلق البريطانية، والمنظمات المحلية للصحة العقلية.',
            },
        },
        {
            id: 'causes',
            question: { en: 'What causes social anxiety?', ar: 'ما هي أسباب القلق الاجتماعي؟' },
            match: /\bcaus|\breasons?\b|\bwhy\b|trigger|اسباب|سبب|لماذا/,
            answer: {
                en: 'Social anxiety can be caused by a combination of factors including genetics, brain structure, negative experiences, learned behavior, and environmental factors.',
                ar: 'يمكن أن يكون القلق الاجتماعي ناتجًا عن مجموعة من العوامل بما في ذلك الوراثة، وبنية الدماغ، والتجارب السلبية، والسلوك المكتسب، والعوامل البيئية.',
            },
        },
        {
            id: 'symptoms',
            question: { en: 'What are the symptoms of social anxiety?', ar: 'ما هي أعراض القلق الاجتماعي؟' },
            match: /symptom|\bsigns?\b|blush|sweat|اعراض|علامات/,
            answer: {
                en: 'Common symptoms include fear of social situations, physical symptoms (blushing, sweating), avoidance behavior, negative self-evaluation, fear of embarrassment, and difficulty speaking in public.',
                ar: 'تشمل الأعراض الشائعة الخوف من المواقف الاجتماعية، والأعراض الجسدية (احمرار، تعرق)، وسلوك التجنب، والتقييم السلبي للذات، والخوف من الإحراج، وصعوبة التحدث أمام الجمهور.',
            },
        },
        {
            id: 'recovery',
            question: { en: 'Can social anxiety be cured?', ar: 'هل يمكن الشفاء من القلق الاجتماعي؟' },
            match: /\bcured?\b|recover|go away|get(ting)? better|شفاء|يختفي/,
            answer: {
                en: "While social anxiety can be effectively managed, it's important to understand that recovery is a process. With proper treatment and support, many people learn to manage their symptoms and lead fulfilling lives.",
                ar: 'بينما يمكن إدارة القلق الاجتماعي بشكل فعال، من المهم فهم أن الشفاء هو عملية. مع العلاج والدعم المناسبين، يتعلم العديد من الأشخاص إدارة أعراضهم والعيش حياة مُرضية.',
            },
        },
        {
            id: 'treatment',
            question: { en: 'How is social anxiety treated?', ar: 'كيف يتم علاج القلق الاجتماعي؟' },
            match: /treat|medic(ation|ine)|\bmeds\b|therap|علاج|دواء|ادويه|ادوية/,
            answer: {
                en: 'Treatment options include Cognitive Behavioral Therapy (CBT), exposure therapy, SSRI medications, mindfulness techniques, social skills training, and support groups. A professional can help you choose what fits.',
                ar: 'تشمل خيارات العلاج العلاج المعرفي السلوكي، والعلاج بالتعرض، ومضادات الاكتئاب، وتقنيات اليقظة الذهنية، وتدريب المهارات الاجتماعية، ومجموعات الدعم. يمكن للمختص مساعدتك في اختيار ما يناسب.',
            },
        },
        {
            id: 'overcome',
            question: { en: 'How can I overcome social anxiety?', ar: 'كيف يمكنني التغلب على القلق الاجتماعي؟' },
            match: /overcome|manag|\bcop(e|ing)\b|deal with|handle|\bhelp|support|تغلب|التعامل|اتعامل|ادارة|اداره|مساعدة|اساعد/,
            answer: {
                en: 'To overcome social anxiety: practice gradual exposure to social situations, learn relaxation techniques, challenge negative thoughts, develop social skills, and seek professional help if needed.',
                ar: 'للتغلب على القلق الاجتماعي: تدرب على التعرض التدريجي للمواقف الاجتماعية، وتعلم تقنيات الاسترخاء، وتحدَّ الأفكار السلبية، وطور المهارات الاجتماعية، واطلب المساعدة المهنية إذا لزم الأمر.',
            },
        },
        {
            id: 'definition',
            question: { en: 'What is social anxiety?', ar: 'ما هو القلق الاجتماعي؟' },
            match: /(what('s| is)?|define|meaning of|explain) social anxiety|^social anxiety$|(ما هو|معنى|تعريف) القلق الاجتماعي|^القلق الاجتماعي$/,
            answer: {
                en: 'Social anxiety disorder (SAD) is a mental health condition characterized by intense fear and anxiety in social situations. People with social anxiety often worry about being judged, embarrassed, or humiliated in social interactions.',
                ar: 'اضطراب القلق الاجتماعي هو حالة صحية عقلية تتميز بالخوف والقلق الشديد في المواقف الاجتماعية. غالبًا ما يقلق الأشخاص المصابون بالقلق الاجتماعي من الحكم عليهم أو الإحراج أو الإهانة في التفاعلات الاجتماعية.',
            },
        },
    ],
};
