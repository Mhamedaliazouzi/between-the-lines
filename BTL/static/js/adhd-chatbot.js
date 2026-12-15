// ADHD chatbot content. Intents go from most to least specific: the first match wins.
// Patterns run on normalized text: lower case, no punctuation, every alef written as ا.
(window.chatbotConfigs ??= {}).adhd = {
    greeting: {
        en: "Hello! I'm here to help with questions about ADHD. Pick a question below or type your own.",
        ar: 'مرحبًا! أنا هنا للمساعدة في الأسئلة المتعلقة باضطراب فرط الحركة. اختر سؤالًا أو اكتب سؤالك.',
    },
    intents: [
        {
            id: 'groups',
            question: { en: 'Are there support groups for ADHD?', ar: 'هل هناك مجموعات دعم لاضطراب فرط الحركة؟' },
            match: /support groups?|communit(y|ies)|find help|مجموعات? (ال)?دعم|مجتمع/,
            answer: {
                en: 'There are many ADHD support groups and communities, both online and in-person. Examples include CHADD, ADDitude, and local organizations.',
                ar: 'هناك العديد من مجموعات ومجتمعات دعم اضطراب فرط الحركة، سواء عبر الإنترنت أو شخصيًا. تشمل الأمثلة CHADD، وADDitude، والمنظمات المحلية.',
            },
        },
        {
            id: 'adults',
            question: { en: 'Can adults have ADHD?', ar: 'هل يمكن أن يعاني البالغون من اضطراب فرط الحركة؟' },
            match: /\badult(s|hood)?\b|grow out of|بالغ|الكبار/,
            answer: {
                en: 'Yes, ADHD can persist into adulthood. Many adults with ADHD may not have been diagnosed as children and may experience different challenges in work and relationships.',
                ar: 'نعم، يمكن أن يستمر اضطراب فرط الحركة حتى مرحلة البلوغ. قد لا يكون العديد من البالغين المصابين باضطراب فرط الحركة قد تم تشخيصهم في مرحلة الطفولة وقد يواجهون تحديات مختلفة في العمل والعلاقات.',
            },
        },
        {
            id: 'diagnosis',
            question: { en: 'How is ADHD diagnosed?', ar: 'كيف يتم تشخيص اضطراب فرط الحركة؟' },
            match: /diagnos|\btest(s|ed|ing)?\b|assess|evaluat|تشخيص|اختبار|تقييم/,
            answer: {
                en: 'ADHD diagnosis involves comprehensive evaluation including medical history, behavioral assessments, symptom checklists, and input from multiple sources (parents, teachers, etc.).',
                ar: 'يتضمن تشخيص اضطراب فرط الحركة تقييمًا شاملاً يشمل التاريخ الطبي، والتقييمات السلوكية، وقوائم مراجعة الأعراض، ومدخلات من مصادر متعددة (الآباء، المعلمين، إلخ).',
            },
        },
        {
            id: 'symptoms',
            question: { en: 'What are the symptoms of ADHD?', ar: 'ما هي أعراض اضطراب فرط الحركة؟' },
            match: /symptom|\bsigns?\b|اعراض|علامات/,
            answer: {
                en: 'Common ADHD symptoms include inattention, hyperactivity, impulsivity, poor time management, difficulty organizing tasks, and frequent forgetfulness.',
                ar: 'تشمل أعراض اضطراب فرط الحركة الشائعة عدم الانتباه، وفرط النشاط، والاندفاعية، وضعف إدارة الوقت، وصعوبة تنظيم المهام، والنسيان المتكرر.',
            },
        },
        {
            id: 'treatment',
            question: { en: 'What treatments are available for ADHD?', ar: 'ما هي العلاجات المتاحة لاضطراب فرط الحركة؟' },
            match: /treat|medic(ation|ine)|\bmeds\b|therap|\bcured?\b|علاج|دواء|ادويه|ادوية/,
            answer: {
                en: 'ADHD treatments may include behavioral therapy, stimulant medications (e.g., methylphenidate), non-stimulant medications (e.g., atomoxetine), CBT, time management tools, and lifestyle changes. A doctor can help you choose what fits.',
                ar: 'قد تشمل علاجات اضطراب فرط الحركة العلاج السلوكي، والأدوية المنشطة (مثل الميثيلفينيدات)، والأدوية غير المنشطة (مثل الأتوموكسيتين)، والعلاج المعرفي السلوكي، وأدوات إدارة الوقت، والتغييرات في نمط الحياة. يمكن للطبيب مساعدتك في اختيار ما يناسب.',
            },
        },
        {
            id: 'managing',
            question: { en: 'How can I manage ADHD?', ar: 'كيف يمكنني إدارة اضطراب فرط الحركة؟' },
            match: /manag|\bcop(e|ing)\b|deal with|handle|\bhelp|support|ادارة|اداره|التعامل|اتعامل|مساعدة|اساعد/,
            answer: {
                en: 'To manage ADHD: use organizational tools, create routines, break tasks into smaller steps, minimize distractions, exercise regularly, and consider therapy or medication if needed.',
                ar: 'لإدارة اضطراب فرط الحركة: استخدم أدوات التنظيم، وابتكر روتينًا، وقسم المهام إلى خطوات أصغر، وقلل من المشتتات، ومارس التمارين بانتظام، وفكر في العلاج أو الدواء إذا لزم الأمر.',
            },
        },
        {
            id: 'definition',
            question: { en: 'What is ADHD?', ar: 'ما هو اضطراب فرط الحركة؟' },
            match: /(what('s| is| does)?|define|meaning of|explain) adhd|adhd (mean|stand)|^adhd$|(ما هو|معنى|تعريف) اضطراب فرط|^(اضطراب )?فرط الحركة$/,
            answer: {
                en: 'ADHD (Attention-Deficit/Hyperactivity Disorder) is a neurodevelopmental disorder characterized by persistent patterns of inattention, hyperactivity, and impulsivity that interfere with daily functioning and development.',
                ar: 'اضطراب فرط الحركة ونقص الانتباه هو اضطراب عصبي نمائي يتميز بأنماط مستمرة من عدم الانتباه وفرط النشاط والاندفاعية التي تتداخل مع الأداء اليومي والنمو.',
            },
        },
    ],
};
