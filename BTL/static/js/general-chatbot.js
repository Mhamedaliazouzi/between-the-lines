// Everyday family questions, answered on every topic page. Same format as the topic files.
(window.chatbotConfigs ??= {}).general = {
    intents: [
        {
            id: 'sleep',
            question: { en: 'My child has trouble sleeping. What can I do?', ar: 'طفلي يعاني من صعوبة في النوم، ماذا أفعل؟' },
            match: /\bsleep|insomnia|bedtime|nightmare|النوم|ينام|تنام|نوم|كوابيس|الارق/,
            answer: {
                en: 'Try these for two weeks:\n• Keep the same bedtime and wake-up time, weekends included.\n• Turn screens off an hour before bed.\n• Follow the same short routine each night: wash, pajamas, story, lights out.\n• Keep the room dark, quiet and cool.\n• Let your child talk about worries earlier in the evening, not in bed.\n\nSee a doctor if your child snores loudly, is exhausted during the day, or nothing changes.',
                ar: 'جرّب هذه الخطوات لمدة أسبوعين:\n• ثبّت موعد النوم والاستيقاظ، حتى في عطلة نهاية الأسبوع.\n• أطفئ الشاشات قبل النوم بساعة.\n• كرّر الروتين القصير نفسه كل ليلة: الاغتسال، ملابس النوم، قصة، ثم إطفاء الضوء.\n• اجعل الغرفة مظلمة وهادئة ومعتدلة البرودة.\n• دع طفلك يتحدث عن مخاوفه في وقت أبكر من المساء، لا في السرير.\n\nاستشر طبيبًا إذا كان طفلك يشخر بصوت عالٍ، أو يبدو مرهقًا خلال النهار، أو لم يتغير شيء.',
            },
        },
        {
            id: 'screens',
            question: { en: 'How much screen time is okay?', ar: 'كم من الوقت أمام الشاشات يُعد مناسبًا؟' },
            match: /screens?\b|\bphones?\b(?! call)|tablet|video ?games?|youtube|tiktok|الشاش|الهاتف|هاتف|الالعاب الالكترونية|العاب الفيديو|يوتيوب|تيك توك/,
            answer: {
                en: 'The World Health Organization advises no screens for babies under 1 and at most one hour a day from ages 2 to 4. For older children there is no single number. What matters is that screens do not push out sleep, movement, homework and time together.\n\nWhat helps:\n• Agree on the rules together and write them down.\n• Keep meals and bedrooms screen-free.\n• Give a five-minute warning before stopping.\n• Follow the same rules yourself.',
                ar: 'توصي منظمة الصحة العالمية بعدم تعريض الأطفال دون السنة للشاشات، وبساعة واحدة يوميًا كحد أقصى من عمر سنتين إلى أربع سنوات. أما الأطفال الأكبر فلا يوجد رقم واحد يناسب الجميع. المهم ألا تأخذ الشاشات مكان النوم والحركة والواجبات والوقت العائلي.\n\nما الذي يساعد:\n• اتفقوا على القواعد معًا واكتبوها.\n• اجعلوا وقت الطعام وغرف النوم بلا شاشات.\n• نبّه طفلك قبل خمس دقائق من التوقف.\n• التزم أنت أيضًا بالقواعد نفسها.',
            },
        },
        {
            id: 'bullying',
            question: { en: 'My child is being bullied. What should I do?', ar: 'طفلي يتعرض للتنمر، ماذا أفعل؟' },
            match: /bull(y|ied|ies)|mak(e|es|ing) fun of|teas(e|es|ed|ing)\b|picked on|تنمر|يسخرون|يسخر|يضايقون/,
            answer: {
                en: 'Start by listening calmly, and say clearly: "This is not your fault, and I will help you."\n\nThen:\n• Write down what happened, when, where and who saw it. Save messages or screenshots.\n• Ask the school for a meeting, and ask what they will do and by when.\n• Practise a short reply with your child, such as "Stop that", then walking away to an adult.\n• Do not tell your child to hit back, and do not confront the other child yourself.\n\nIf there are threats or violence, contact the school and the authorities straight away.',
                ar: 'ابدأ بالاستماع بهدوء، وقل بوضوح: «هذا ليس خطأك، وسأساعدك».\n\nبعد ذلك:\n• دوّن ما حدث ومتى وأين ومن رآه، واحتفظ بالرسائل أو الصور.\n• اطلب اجتماعًا مع المدرسة، واسأل عما ستفعله ومتى.\n• تدرّب مع طفلك على رد قصير مثل «توقف»، ثم الابتعاد والتوجه إلى شخص بالغ.\n• لا تطلب من طفلك أن يرد بالضرب، ولا تواجه الطفل الآخر بنفسك.\n\nإذا كانت هناك تهديدات أو عنف، فتواصل فورًا مع المدرسة والجهات المختصة.',
            },
        },
        {
            id: 'meltdowns',
            question: { en: 'How do I handle tantrums and anger?', ar: 'كيف أتعامل مع نوبات الغضب؟' },
            match: /tantrum|meltdown|\bang(er|ry)\b|outburst|scream|yell|aggressi|غضب|يغضب|عصبي|يصرخ|الصراخ|عدواني/,
            answer: {
                en: 'During the outburst:\n• Stay close and speak slowly, in very few words.\n• Make the space safe and reduce noise and light.\n• Save explanations for later. A flooded brain cannot take them in.\n\nOnce calm:\n• Name the feeling: "You were angry because the game stopped."\n• Look for the trigger. Hunger, tiredness, noise and sudden changes are common ones.\n• Agree on what to do next time, such as a quiet corner or squeezing a pillow.\n\nGet professional advice if outbursts are frequent, or if someone gets hurt.',
                ar: 'أثناء النوبة:\n• ابقَ قريبًا وتحدث ببطء وبكلمات قليلة جدًا.\n• اجعل المكان آمنًا وخفف الضوضاء والإضاءة.\n• أجّل الشرح إلى وقت لاحق، فالطفل لا يستطيع استيعابه في تلك اللحظة.\n\nبعد أن يهدأ:\n• سمِّ الشعور: «غضبت لأن اللعبة توقفت».\n• ابحث عن السبب. الجوع والتعب والضوضاء والتغيير المفاجئ أسباب شائعة.\n• اتفقا على ما ستفعلانه في المرة القادمة، مثل ركن هادئ أو الضغط على وسادة.\n\nاستشر مختصًا إذا تكررت النوبات كثيرًا أو تعرض أحد للأذى.',
            },
        },
        {
            id: 'school',
            question: { en: 'How can I help my child at school?', ar: 'كيف أساعد طفلي في المدرسة؟' },
            match: /school|homework|teacher|classroom|\bexams?\b|\bgrades?\b|stud(y|ying)|مدرسة|المدرسه|الواجبات|واجب|معلم|القسم|امتحان|الدراسة|يدرس/,
            answer: {
                en: 'With the teacher:\n• Share what helps at home and ask what they see in class.\n• Ask for small adjustments: a seat near the front, written instructions, extra time, short breaks.\n\nAt home:\n• Do homework at the same time and place each day.\n• Work for 10 to 20 minutes, then take a short break.\n• Split big tasks into small steps and tick them off.\n• Praise the effort, not only the grade.\n\nIf your child refuses school or struggles for weeks, ask for a meeting with the school psychologist.',
                ar: 'مع المعلم:\n• أخبره بما يفيد في المنزل، واسأله عما يلاحظه في الصف.\n• اطلب تعديلات بسيطة: مقعد في الأمام، تعليمات مكتوبة، وقت إضافي، فترات راحة قصيرة.\n\nفي المنزل:\n• خصصوا وقتًا ومكانًا ثابتين للواجبات.\n• العمل من 10 إلى 20 دقيقة ثم استراحة قصيرة.\n• قسّم المهام الكبيرة إلى خطوات صغيرة.\n• امدح الجهد لا العلامة فقط.\n\nإذا رفض طفلك المدرسة أو استمرت الصعوبات أسابيع، فاطلب لقاء الأخصائي النفسي في المدرسة.',
            },
        },
        {
            id: 'friends',
            question: { en: 'How can my child make friends?', ar: 'كيف يمكن لطفلي تكوين صداقات؟' },
            match: /friend|lonely|loneliness|صديق|اصدقاء|صداقات|صداقة|الوحدة|وحيد/,
            answer: {
                en: 'One good friend is enough, so start small:\n• Invite one child for a short visit, with an activity already planned.\n• Choose clubs built on what your child loves. Shared interests make talking easier.\n• Practise at home: how to say hello, join a game or ask a question.\n• Talk afterwards about one thing that went well.\n\nSome children are happy with few friends. Step in when your child feels lonely or left out.',
                ar: 'صديق واحد جيد يكفي، لذا ابدأ بخطوات صغيرة:\n• ادعُ طفلًا واحدًا لزيارة قصيرة مع نشاط محضّر مسبقًا.\n• اختر أنشطة تناسب ما يحبه طفلك، فالاهتمامات المشتركة تسهّل الحديث.\n• تدرّبا في المنزل على إلقاء التحية والانضمام إلى لعبة وطرح سؤال.\n• تحدثا بعدها عن شيء واحد سار بشكل جيد.\n\nبعض الأطفال سعداء بعدد قليل من الأصدقاء. تدخّل عندما يشعر طفلك بالوحدة أو الإقصاء.',
            },
        },
        {
            id: 'sadness',
            question: { en: 'My child seems sad. When should I worry?', ar: 'يبدو طفلي حزينًا، متى يجب أن أقلق؟' },
            match: /\bsad(ness)?\b|depress|unhappy|\bcr(y|ies|ying)\b|حزين|الحزن|اكتئاب|مكتئب|يبكي|البكاء/,
            answer: {
                en: 'Sadness after a hard event is normal. See a doctor or psychologist if it lasts more than two weeks, or if your child stops enjoying favourite things, sleeps or eats very differently, or withdraws from everyone.\n\nMeanwhile, open the conversation gently: "You have seemed sad lately. I would like to understand." Then listen without rushing to fix it.\n\nIf your child talks about dying or hurting themselves, get help the same day.',
                ar: 'الحزن بعد حدث صعب أمر طبيعي. استشر طبيبًا أو أخصائيًا نفسيًا إذا استمر أكثر من أسبوعين، أو إذا فقد طفلك متعته بما يحب، أو تغير نومه أو أكله كثيرًا، أو انعزل عن الجميع.\n\nفي هذه الأثناء، افتح الحديث بلطف: «لاحظت أنك حزين مؤخرًا وأود أن أفهم». ثم استمع دون استعجال الحلول.\n\nإذا تحدث طفلك عن الموت أو إيذاء نفسه، فاطلب المساعدة في اليوم نفسه.',
            },
        },
        {
            id: 'food',
            question: { en: 'My child is a picky eater. What helps?', ar: 'طفلي انتقائي في الأكل، ما الذي يساعد؟' },
            match: /\beat(s|ing|er)?\b|\bfoods?\b|\bmeals?\b|\bdiets?\b|nutrition|sugar|الاكل|ياكل|طعام|الطعام|تغذية|السكر/,
            answer: {
                en: '• Offer one new food beside two familiar ones, and leave it without pressure.\n• Keep offering it. Many children need ten tries or more.\n• Let your child help to shop, wash and cook.\n• Keep regular meal times and avoid snacks just before.\n• Do not use dessert as a reward.\n\nIf your child is losing weight, gags often, or eats only a handful of foods, see a doctor. Strong reactions to texture or smell can be sensory.',
                ar: '• قدّم طعامًا جديدًا واحدًا إلى جانب طعامين مألوفين، واتركه دون ضغط.\n• كرّر تقديمه، فكثير من الأطفال يحتاجون إلى عشر محاولات أو أكثر.\n• دع طفلك يشارك في التسوق والغسل والطبخ.\n• حافظ على مواعيد ثابتة للوجبات وتجنب الأكل الخفيف قبلها.\n• لا تستخدم الحلوى كمكافأة.\n\nاستشر طبيبًا إذا كان طفلك يفقد وزنه، أو يتقيأ كثيرًا عند الأكل، أو يقتصر على أصناف قليلة جدًا. وقد تكون ردود الفعل القوية تجاه الملمس أو الرائحة حسية.',
            },
        },
        {
            id: 'siblings',
            question: { en: 'How do I handle fights between siblings?', ar: 'كيف أتعامل مع الشجار بين الإخوة؟' },
            match: /sibling|\b(brother|sister)s?\b|jealous|الاخوة|اخوته|اخوه|اخيه|اخته|الغيرة|يغار/,
            answer: {
                en: '• Step in only when it gets hurtful. Otherwise, let them try to solve it.\n• Do not look for who started it. Ask each child what they need.\n• Avoid comparing them, even as a compliment.\n• Give each child ten minutes alone with you, as often as you can.\n\nIf one child needs more support, explain why in simple words: "Fair means everyone gets what they need, not the same thing."',
                ar: '• تدخّل فقط عندما يصبح الشجار مؤذيًا، وإلا فدعهم يحاولون حله.\n• لا تبحث عمن بدأ، بل اسأل كل طفل عما يحتاجه.\n• تجنب المقارنة بينهم حتى على سبيل المديح.\n• خصص لكل طفل عشر دقائق بمفرده معك كلما أمكن.\n\nإذا كان أحدهم يحتاج إلى دعم أكبر، فاشرح السبب ببساطة: «العدل أن يحصل كل واحد على ما يحتاجه، لا على الشيء نفسه».',
            },
        },
        {
            id: 'parent-stress',
            question: { en: 'I feel exhausted as a parent. What can I do?', ar: 'أشعر بالإرهاق كوالد، ماذا أفعل؟' },
            match: /exhaust|burn(ed|t)? ?out|overwhelmed as|\bi('m| am| feel) (so |very |really )?(tired|stressed|overwhelmed)|bad (parent|mother|father|mom|dad)|مرهق|ارهاق|الارهاق|تعبت|انا تعبان|متعبة|ام سيئة|اب سيئ/,
            answer: {
                en: 'This is hard work, and feeling worn out does not make you a bad parent.\n\nFor today: pick one thing that can wait and let it go. Ask one specific person for one specific thing, such as "Can you take him on Saturday morning?"\n\nFor this month: protect a fixed hour each week that is yours, and talk with other parents in a similar situation.\n\nIf you feel low most days, or fear losing control, please speak to a doctor or psychologist. Looking after yourself helps your child too.',
                ar: 'ما تقوم به صعب فعلًا، والشعور بالإرهاق لا يجعلك والدًا سيئًا.\n\nلهذا اليوم: اختر أمرًا واحدًا يمكن تأجيله واتركه. واطلب من شخص محدد شيئًا محددًا، مثل: «هل يمكنك أن تبقى معه صباح السبت؟»\n\nلهذا الشهر: خصص ساعة ثابتة أسبوعيًا لنفسك، وتحدث مع آباء وأمهات يعيشون وضعًا مشابهًا.\n\nإذا كنت تشعر بالحزن معظم الأيام أو تخشى فقدان السيطرة، فتحدث إلى طبيب أو أخصائي نفسي. اعتناؤك بنفسك يساعد طفلك أيضًا.',
            },
        },
        {
            id: 'panic',
            question: { en: 'How can I calm down quickly?', ar: 'كيف يمكنني أن أهدأ بسرعة؟' },
            match: /calm (down|myself|me)|panic|breath(e|ing)|اهدا|تهدئة|هلع|تنفس/,
            answer: {
                en: 'Try this now:\n1. Breathe in through your nose while you count to 4.\n2. Breathe out slowly while you count to 6. Repeat five times.\n3. Look around and name 5 things you see, 4 you can touch, 3 you hear, 2 you smell and 1 you taste.\n\nPanic feels frightening, but it usually peaks within minutes and then fades. If you have chest pain, faint, or this is new for you, get medical help.',
                ar: 'جرّب هذا الآن:\n1. خذ نفسًا من أنفك وأنت تعد حتى 4.\n2. أخرجه ببطء وأنت تعد حتى 6. كرر ذلك خمس مرات.\n3. انظر حولك وسمِّ 5 أشياء تراها، و4 تلمسها، و3 تسمعها، و2 تشمهما، وشيئًا واحدًا تتذوقه.\n\nنوبة الهلع مخيفة، لكنها تبلغ ذروتها عادة خلال دقائق ثم تتراجع. اطلب مساعدة طبية إذا شعرت بألم في الصدر أو أُغمي عليك أو كانت هذه أول مرة.',
            },
        },
        {
            id: 'professional',
            question: { en: 'When should we see a professional?', ar: 'متى يجب أن نستشير مختصًا؟' },
            match: /(see|find|need|visit|consult|talk to) (a |an |the )?(professional|doctor|psychologist|psychiatrist|specialist|therapist)|متى (يجب )?(ان )?(نستشير|استشير|ازور)|اخصائي|طبيب نفس/,
            answer: {
                en: 'Book an appointment when a difficulty lasts for several weeks, shows up in more than one place (home, school, with friends), or stops your child from learning, sleeping or enjoying life.\n\nStart with your paediatrician or family doctor. Bring notes on what you see, when it started and what helps, plus a word from the teacher if you can.\n\nYou can also watch the short videos from the specialists on this site.',
                ar: 'احجز موعدًا عندما تستمر الصعوبة عدة أسابيع، أو تظهر في أكثر من مكان (المنزل والمدرسة ومع الأصدقاء)، أو تمنع طفلك من التعلم أو النوم أو الاستمتاع بحياته.\n\nابدأ بطبيب الأطفال أو طبيب العائلة. دوّن ما تلاحظه ومتى بدأ وما الذي يساعد، وأحضر ملاحظة من المعلم إن أمكن.\n\nيمكنك أيضًا مشاهدة المقاطع القصيرة للمختصين على هذا الموقع.',
            },
        },
    ],
};
