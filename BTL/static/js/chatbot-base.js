// Shared chatbot engine. The *-chatbot.js data files add their prepared answers to window.chatbotConfigs.
//
// Order for every message: crisis check, then prepared answers for suggested questions,
// then Gemini (if the server has a key), then the closest prepared answer.
(function () {
    const AI_TIMEOUT_MS = 35000;
    const HISTORY_LENGTH = 20;

    const TEXT = {
        en: {
            input: 'Type your question',
            typing: 'Writing',
            fallback: "I don't have a prepared answer for that yet. I can help with ADHD, autism, social anxiety, sleep, school, friends, screens and strong emotions. You could try one of these:",
            unavailable: "I couldn't reach the AI assistant just now. Please send your question again in a moment, or try one of these:",
            crisis: "I'm really glad you told me. You deserve help from a real person right now.\n\n"
                + 'If you or someone else is in danger, call your local emergency number now, or go to the nearest hospital. '
                + 'Please also tell an adult or someone you trust, and stay with them.\n\n'
                + 'You can find a free, confidential helpline in your country here:',
        },
        ar: {
            input: 'اكتب سؤالك',
            typing: 'يكتب',
            fallback: 'ليس لدي إجابة معدّة عن هذا السؤال بعد. يمكنني المساعدة في فرط الحركة والتوحد والقلق الاجتماعي والنوم والمدرسة والأصدقاء والشاشات والمشاعر القوية. جرّب أحد هذه الأسئلة:',
            unavailable: 'تعذّر الوصول إلى مساعد الذكاء الاصطناعي الآن. أعد إرسال سؤالك بعد قليل، أو جرّب أحد هذه الأسئلة:',
            crisis: 'شكرًا لأنك أخبرتني. أنت تستحق مساعدة شخص حقيقي الآن.\n\n'
                + 'إذا كنت أنت أو أي شخص آخر في خطر، فاتصل برقم الطوارئ المحلي فورًا أو توجه إلى أقرب مستشفى. '
                + 'أخبر أيضًا شخصًا بالغًا أو شخصًا تثق به وابقَ معه.\n\n'
                + 'يمكنك العثور على خط مساعدة مجاني وسري في بلدك هنا:',
        },
    };

    const SMALL_TALK = [
        {
            id: 'greeting',
            match: /^(hi|hello|hey|good (morning|afternoon|evening)|bonjour|salut|salam|aslema|مرحبا|اهلا|عسلامة|السلام عليكم|صباح الخير|مساء الخير)( there| بك| وسهلا)?$/,
            answer: {
                en: "Hello! It's good to have you here. What would you like to talk about?",
                ar: 'أهلًا بك! يسعدني وجودك هنا. عمّ تود أن نتحدث؟',
            },
        },
        {
            id: 'thanks',
            match: /^(ok |okay )?(thanks|thank you|thx|merci|شكرا|يعطيك الصحة)( so much| a lot| very much| جزيلا| لك)?$/,
            answer: {
                en: "You're welcome! I'm here if you have any other questions.",
                ar: 'على الرحب والسعة! أنا هنا إذا كانت لديك أسئلة أخرى.',
            },
        },
    ];

    const MENTIONS = {
        adhd: /\badhd\b|\badd\b|hyperactiv|فرط (ال)?(حركة|نشاط)/,
        autism: /autis|asperger|\basd\b|توحد/,
        anxiety: /anxi|\bshy|قلق|خجول|الخجل/,
    };

    const CRISIS = new RegExp([
        'suicid', '\\bkill(ing)? (my|him|her|them)sel(f|ves)', '\\bend(ing)? (my|his|her|their) life',
        '\\bwants? to die\\b', "\\bdon'?t want to (live|be alive)\\b", '\\bself[- ]?harm', 'better off dead',
        '\\b(hurt|harm|cut)(s|ing|ting)? (my|him|her|them)sel(f|ves)',
        '(envie de|veu[xt]) mourir', '(me|se) (tuer|faire du mal)\\b', '\\bn(h|7)eb nmout\\b',
        'انتحار', 'انتحر', 'ينتحر', 'تنتحر', '(اقتل|يقتل|تقتل|قتل|اوذي|اؤذي|يؤذي|تؤذي|ايذاء|اذي) (نفس|النفس)',
        '(اريد|يريد|تريد) ان (اموت|يموت|تموت)', 'لا اريد ان اعيش', '(انهاء|انهي) حيات', 'نحب نموت', 'نقتل روحي',
    ].join('|'));

    // Lower-case, straighten quotes, drop Arabic diacritics, unify alef forms, trim punctuation.
    function normalize(text) {
        return text.toLowerCase()
            .replace(/[‘’]/g, "'")
            .replace(/[ً-ْـ]/g, '')
            .replace(/[أإآ]/g, 'ا')
            .replace(/[?؟!.,،]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    const isCrisis = text => CRISIS.test(normalize(text));

    const findQuestion = text => Object.values(window.chatbotConfigs).flatMap(config => config.intents)
        .find(({ question }) => question && [question.en, question.ar].some(q => normalize(q) === normalize(text)));

    // Intents are listed from most to least specific, so the first match wins. Everyday subjects come
    // before the topics, whose last patterns ("help", "manage") are broad. A question that names
    // another topic is answered from that topic, not from the one the page is about.
    function findIntent(text, pageTopic) {
        const exact = findQuestion(text);
        if (exact) return exact;
        const clean = normalize(text);
        const configs = window.chatbotConfigs;
        const named = Object.keys(MENTIONS).filter(topic => MENTIONS[topic].test(clean));
        const topic = named.length && !named.includes(pageTopic) ? named[0] : pageTopic;
        const intent = [...SMALL_TALK, ...configs.general.intents, ...configs[topic].intents]
            .find(({ match }) => match.test(clean));
        // "Tell me about autism"
        if (!intent && named.length && clean.split(' ').length <= 4) {
            return configs[topic].intents.find(({ id }) => id === 'definition');
        }
        return intent;
    }

    window.chatbotLogic = { isCrisis, findQuestion, findIntent };

    function initChatbot() {
        const chat = document.getElementById('chat');
        if (!chat) return;

        const topic = chat.dataset.topic;
        const config = window.chatbotConfigs[topic];
        const form = document.getElementById('chat-form');
        const input = document.getElementById('user-input');
        const sendBtn = document.getElementById('send-button');
        const messages = document.getElementById('chat-messages');
        const aiEnabled = chat.dataset.ai === 'true';
        const history = [];
        const answered = new Set();
        let busy = false;

        const pageLanguage = () => (document.documentElement.lang === 'ar' ? 'ar' : 'en');

        function languageOf(text) {
            if (/[؀-ۿ]/.test(text)) return 'ar';
            return /[a-z]/i.test(text) ? 'en' : pageLanguage();
        }

        function add(el) {
            messages.appendChild(el);
            messages.scrollTop = messages.scrollHeight;
            return el;
        }

        function addMessage(text, sender) {
            const el = document.createElement('div');
            const lang = languageOf(text);
            el.className = `message ${sender}-message`;
            el.dir = lang === 'ar' ? 'rtl' : 'ltr';
            // Latin letters can also be French or a dialect, so only Arabic script is labelled.
            if (lang === 'ar') el.lang = 'ar';
            el.textContent = text;
            return add(el);
        }

        function addSuggestions(lang) {
            // Reversed: topic lists run from specific to general, and readers want the general ones first.
            const unused = intents => intents.filter(i => i.question && !answered.has(i.id));
            const intents = [
                ...unused(config.intents).reverse().slice(0, 2),
                ...unused(window.chatbotConfigs.general.intents).slice(0, 2),
            ];
            const box = document.createElement('div');
            box.className = 'chat-suggestions';
            box.dir = lang === 'ar' ? 'rtl' : 'ltr';
            intents.forEach(intent => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.textContent = intent.question[lang];
                btn.addEventListener('click', () => {
                    send(intent.question[lang]);
                    input.focus({ preventScroll: true });
                });
                box.appendChild(btn);
            });
            if (intents.length) add(box);
        }

        function showTyping() {
            const el = document.createElement('div');
            el.className = 'typing';
            el.textContent = TEXT[pageLanguage()].typing;
            return add(el);
        }

        async function askAI(message, lang) {
            const response = await fetch(chat.dataset.api, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': form.elements.csrfmiddlewaretoken.value,
                },
                body: JSON.stringify({ message, topic, language: lang, history: history.slice(-HISTORY_LENGTH) }),
                signal: AbortSignal.timeout(AI_TIMEOUT_MS),
            });
            if (!response.ok) throw new Error(`Chat API returned ${response.status}`);
            // Plain text is requested, but models still slip in bold markers
            return (await response.json()).response.replaceAll('**', '');
        }

        // Returns the reply, and whether to offer suggested questions under it.
        async function answer(message, lang) {
            let intent = findQuestion(message);
            let aiFailed = false;
            if (!intent && aiEnabled) {
                try {
                    return { reply: await askAI(message, lang), suggest: false };
                } catch (error) {
                    aiFailed = true;
                    console.warn('AI chat unavailable, using prepared answers.', error);
                }
            } else {
                await new Promise(resolve => setTimeout(resolve, 400));
            }
            intent = intent || findIntent(message, topic);
            if (!intent) return { reply: TEXT[lang][aiFailed ? 'unavailable' : 'fallback'], suggest: true, failed: true };
            answered.add(intent.id);
            return { reply: intent.answer[lang], suggest: true };
        }

        async function send(text) {
            const message = text.trim();
            if (!message || busy) return;
            const lang = languageOf(message);
            messages.querySelector('.chat-suggestions')?.remove();
            addMessage(message, 'user');

            // Crisis messages get a fixed reply and are never sent to a third party.
            if (isCrisis(message)) {
                const link = document.createElement('a');
                link.href = 'https://findahelpline.com';
                link.target = '_blank';
                link.rel = 'noopener';
                link.textContent = 'findahelpline.com';
                addMessage(`${TEXT[lang].crisis} `, 'bot').appendChild(link);
                messages.scrollTop = messages.scrollHeight;
                return;
            }

            busy = sendBtn.disabled = true;
            const typing = showTyping();
            try {
                const { reply, suggest, failed } = await answer(message, lang);
                typing.remove();
                const bubble = addMessage(reply, 'bot');
                if (!failed) history.push({ role: 'user', text: message }, { role: 'bot', text: reply });
                if (suggest) addSuggestions(lang);
                // Long answers are read from their first line
                messages.scrollTop = bubble.offsetTop - messages.offsetTop - 16;
            } finally {
                typing.remove();
                busy = sendBtn.disabled = false;
            }
        }

        function applyLanguage() {
            const lang = pageLanguage();
            input.placeholder = TEXT[lang].input;
            // Restart the greeting in the new language unless a conversation is under way.
            if (!messages.querySelector('.user-message')) {
                messages.replaceChildren();
                addMessage(config.greeting[lang], 'bot');
                addSuggestions(lang);
                messages.scrollTop = 0;
            }
        }

        applyLanguage();
        window.addEventListener('languageChanged', applyLanguage);

        form.addEventListener('submit', e => {
            e.preventDefault();
            if (busy) return;
            send(input.value);
            input.value = '';
        });
        // Enter sends, Shift+Enter adds a line, and Enter that confirms an input-method word does neither.
        input.addEventListener('keydown', e => {
            if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
            e.preventDefault();
            if (!e.repeat) form.requestSubmit();
        });
    }

    document.addEventListener('DOMContentLoaded', initChatbot);
})();
