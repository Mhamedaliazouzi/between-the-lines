// Autism chatbot content. Intents go from most to least specific: the first match wins.
// Patterns run on normalized text: lower case, no punctuation, every alef written as ا.
(window.chatbotConfigs ??= {}).autism = {
    greeting: {
        en: "Hello! I'm here to help with questions about autism. Pick a question below or type your own.",
        ar: 'مرحبًا! أنا هنا للمساعدة في الأسئلة المتعلقة بالتوحد. اختر سؤالًا أو اكتب سؤالك.',
    },
    intents: [
        {
            id: 'groups',
            question: { en: 'Are there support groups for autism?', ar: 'هل هناك مجموعات دعم للتوحد؟' },
            match: /support groups?|communit(y|ies)|find help|مجموعات? (ال)?دعم|مجتمع/,
            answer: {
                en: 'Support groups include Autism Speaks, the Autism Society and local organizations, both online and in-person.',
                ar: 'تشمل مجموعات الدعم Autism Speaks وجمعية التوحد والمنظمات المحلية، سواء عبر الإنترنت أو شخصيًا.',
            },
        },
        {
            id: 'adults',
            question: { en: 'Can adults be diagnosed with autism?', ar: 'هل يمكن تشخيص البالغين بالتوحد؟' },
            match: /\badult(s|hood)?\b|بالغ|الكبار/,
            answer: {
                en: 'Yes, adults can be diagnosed. Many receive diagnoses later in life, and support is available.',
                ar: 'نعم، يمكن تشخيص البالغين. يتلقى الكثيرون التشخيص في وقت لاحق من الحياة، والدعم متاح.',
            },
        },
        {
            id: 'diagnosis',
            question: { en: 'How is autism diagnosed?', ar: 'كيف يتم تشخيص التوحد؟' },
            match: /diagnos|\btest(s|ed|ing)?\b|assess|evaluat|screening|تشخيص|فحص|تقييم/,
            answer: {
                en: 'Diagnosis involves developmental screening, evaluation of social communication, and assessment of repetitive behaviors by multiple professionals.',
                ar: 'يتضمن التشخيص فحص النمو، وتقييم التواصل الاجتماعي، وتقييم السلوكيات المتكررة من قبل عدة مختصين.',
            },
        },
        {
            id: 'sensory',
            match: /sensory|sensitiv|overwhelm|loud|nois(e|y)|حسي|حساسي|ارهاق|ضوضاء/,
            answer: {
                en: 'For sensory needs:\n• Identify triggers\n• Create sensory-friendly spaces\n• Use noise-canceling headphones',
                ar: 'للاحتياجات الحسية:\n• حدد المحفزات\n• صمم مساحات صديقة للحواس\n• استخدم سماعات عازلة للضوضاء',
            },
        },
        {
            id: 'routine',
            match: /routine|\bchang(e|es|ing)\b|transition|schedule|روتين|تغيير|انتقال|جداول/,
            answer: {
                en: 'Manage transitions with:\n• Visual schedules\n• Advance warnings\n• Transition objects',
                ar: 'إدارة التغييرات باستخدام:\n• جداول بصرية\n• تحذيرات مسبقة\n• أشياء انتقالية',
            },
        },
        {
            id: 'interests',
            match: /special(ized)? interest|hyperfocus|obsess|اهتمام|فرط التركيز/,
            answer: {
                en: 'Special interests can:\n• Build skills\n• Create careers\n• Provide enjoyment',
                ar: 'يمكن للاهتمامات المتخصصة أن:\n• تبني المهارات\n• تخلق مسارات مهنية\n• توفر متعة',
            },
        },
        {
            id: 'signs',
            question: { en: 'What are the signs of autism?', ar: 'ما هي علامات التوحد؟' },
            match: /symptom|\bsigns?\b|اعراض|علامات/,
            answer: {
                en: 'Common signs include social communication challenges, repetitive behaviors, sensory sensitivities, specialized interests, and unique learning patterns.',
                ar: 'تشمل العلامات الشائعة تحديات التواصل الاجتماعي، والسلوكيات المتكررة، والحساسية الحسية، والاهتمامات المتخصصة، وأنماط التعلم الفريدة.',
            },
        },
        {
            id: 'therapies',
            question: { en: 'What therapies are available for autism?', ar: 'ما هي العلاجات المتاحة للتوحد؟' },
            match: /therap|treat|intervention|\bcured?\b|medic(ation|ine)|علاج|دواء|ادوية|ادويه/,
            answer: {
                en: 'Therapies may include ABA, speech therapy, occupational therapy, and sensory integration. A specialist can help you choose what fits the person.',
                ar: 'قد تشمل العلاجات تحليل السلوك التطبيقي، وعلاج النطق، والعلاج الوظيفي، والتكامل الحسي. يمكن للمختص مساعدتك في اختيار ما يناسب الشخص.',
            },
        },
        {
            id: 'social',
            match: /social|communicat|interact|friends|اجتماعي|تواصل|تفاعل|اصدقاء/,
            answer: {
                en: 'Social strategies:\n• Social skills training\n• Visual supports\n• Social stories\n• Role-playing',
                ar: 'استراتيجيات اجتماعية:\n• تدريب المهارات الاجتماعية\n• دعم بصري\n• قصص اجتماعية\n• لعب الأدوار',
            },
        },
        {
            id: 'supporting',
            question: { en: 'How can I support someone with autism?', ar: 'كيف يمكنني دعم شخص مصاب بالتوحد؟' },
            match: /support|\bhelp|care for|manag|\bcop(e|ing)\b|deal with|دعم|مساعدة|اساعد|التعامل|اتعامل/,
            answer: {
                en: 'Be patient, use clear communication, respect sensory needs, and encourage their interests.',
                ar: 'كن صبورًا، واستخدم تواصلًا واضحًا، واحترم الاحتياجات الحسية، وشجع اهتماماته.',
            },
        },
        {
            id: 'definition',
            question: { en: 'What is autism?', ar: 'ما هو التوحد؟' },
            match: /(what('s| is)?|define|meaning of|explain) (autism|asd)|^(autism|asd)$|(ما هو|معنى|تعريف) (اضطراب طيف )?التوحد|^التوحد$/,
            answer: {
                en: "Autism, or Autism Spectrum Disorder (ASD), is a neurodevelopmental condition that affects how people communicate, interact, and experience the world. It is called a 'spectrum' because it includes a wide range of strengths and challenges.",
                ar: "التوحد، أو اضطراب طيف التوحد، هو حالة عصبية نمائية تؤثر على كيفية تواصل الناس وتفاعلهم وتجربتهم للعالم. يطلق عليه اسم 'طيف' لأنه يشمل مجموعة واسعة من نقاط القوة والتحديات.",
            },
        },
    ],
};
