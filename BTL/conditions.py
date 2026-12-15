"""Content of the three topic pages. Every text is an (English, Arabic) pair."""

CONDITIONS = {
    'adhd': {
        'doctor_topic': 'adhd',
        'name': ('ADHD', 'اضطراب فرط الحركة'),
        'full_name': ('Attention-Deficit/Hyperactivity Disorder', 'اضطراب نقص الانتباه وفرط النشاط'),
        'summary': (
            'A busy mind that finds it hard to focus, sit still or wait. It is not bad behavior, and it is not bad parenting.',
            'ذهن نشيط يصعب عليه التركيز أو الجلوس بهدوء أو الانتظار. ليس سوء سلوك، وليس خطأً في التربية.'),
        'signs_title': ('What it can look like', 'كيف قد يظهر'),
        'signs': [
            ('Inattention and difficulty focusing', 'عدم الانتباه وصعوبة التركيز'),
            ('Hyperactivity and restlessness', 'فرط النشاط وعدم الراحة'),
            ('Impulsive behavior', 'السلوك الاندفاعي'),
            ('Poor time management', 'ضعف إدارة الوقت'),
            ('Difficulty organizing tasks', 'صعوبة تنظيم المهام'),
            ('Frequent forgetfulness', 'النسيان المتكرر'),
        ],
        'support_title': ('What can help', 'ما الذي قد يساعد'),
        'support': [
            ('Behavioral therapy', 'العلاج السلوكي'),
            ('Stimulant medications (e.g., methylphenidate)', 'الأدوية المنشطة (مثل الميثيلفينيدات)'),
            ('Non-stimulant medications (e.g., atomoxetine)', 'الأدوية غير المنشطة (مثل الأتوموكسيتين)'),
            ('Cognitive Behavioral Therapy (CBT)', 'العلاج المعرفي السلوكي'),
            ('Time management tools', 'أدوات إدارة الوقت'),
            ('Regular exercise and nutrition', 'التمارين المنتظمة والتغذية'),
        ],
        'resources': [
            ('https://chadd.org', ('CHADD Organization', 'منظمة تشاد')),
            ('https://additudemag.com', ('ADDitude Magazine', 'مجلة أديتيود')),
            ('https://www.adhdfoundation.org', ('ADHD Foundation', 'مؤسسة اضطراب فرط الحركة')),
        ],
    },
    'anxiety': {
        'doctor_topic': 'social_anxiety',
        'name': ('Social anxiety', 'القلق الاجتماعي'),
        'full_name': ('Social Anxiety Disorder (SAD)', 'اضطراب القلق الاجتماعي'),
        'summary': (
            'More than shyness. A strong fear of being watched or judged that can make school, parties or a phone call feel impossible.',
            'أكثر من مجرد خجل. خوف شديد من نظرات الآخرين وأحكامهم قد يجعل المدرسة أو الحفلات أو مكالمة هاتفية تبدو مستحيلة.'),
        'signs_title': ('What it can look like', 'كيف قد يظهر'),
        'signs': [
            ('Fear of social situations', 'الخوف من المواقف الاجتماعية'),
            ('Physical symptoms (blushing, sweating)', 'الأعراض الجسدية (احمرار، تعرق)'),
            ('Avoidance behavior', 'سلوك التجنب'),
            ('Negative self-evaluation', 'التقييم السلبي للذات'),
            ('Fear of embarrassment', 'الخوف من الإحراج'),
            ('Difficulty speaking in public', 'صعوبة التحدث أمام الجمهور'),
        ],
        'support_title': ('What can help', 'ما الذي قد يساعد'),
        'support': [
            ('Cognitive Behavioral Therapy (CBT)', 'العلاج المعرفي السلوكي'),
            ('Exposure therapy', 'العلاج بالتعرض'),
            ('SSRI medications', 'مضادات الاكتئاب'),
            ('Mindfulness techniques', 'تقنيات اليقظة الذهنية'),
            ('Social skills training', 'تدريب المهارات الاجتماعية'),
            ('Support groups', 'مجموعات الدعم'),
        ],
        'resources': [
            ('https://adaa.org', ('ADAA', 'جمعية القلق والاكتئاب الأمريكية')),
            ('https://www.nimh.nih.gov', ('NIMH', 'المعهد الوطني للصحة العقلية')),
            ('https://www.anxietyuk.org.uk', ('Anxiety UK', 'جمعية القلق البريطانية')),
        ],
    },
    'autism': {
        'doctor_topic': 'autism',
        'name': ('Autism', 'التوحد'),
        'full_name': ('Autism Spectrum Disorder (ASD)', 'اضطراب طيف التوحد'),
        'summary': (
            'A different way of sensing, communicating and connecting. Every autistic child has their own strengths and their own needs.',
            'طريقة مختلفة في الإحساس والتواصل والارتباط بالآخرين. لكل طفل من ذوي التوحد نقاط قوته واحتياجاته الخاصة.'),
        'signs_title': ('What it can look like', 'كيف قد يظهر'),
        'signs': [
            ('Social communication challenges', 'تحديات التواصل الاجتماعي'),
            ('Repetitive behaviors', 'السلوكيات المتكررة'),
            ('Sensory sensitivities', 'الحساسية الحسية'),
            ('Specialized interests', 'الاهتمامات المتخصصة'),
            ('Difficulty with transitions', 'صعوبة في التغييرات'),
            ('Unique learning patterns', 'أنماط تعلم فريدة'),
        ],
        'support_title': ('What can help', 'ما الذي قد يساعد'),
        'support': [
            ('Applied Behavior Analysis (ABA)', 'تحليل السلوك التطبيقي'),
            ('Speech and language therapy', 'علاج النطق واللغة'),
            ('Occupational therapy', 'العلاج الوظيفي'),
            ('Social skills training', 'تدريب المهارات الاجتماعية'),
            ('Sensory integration therapy', 'علاج التكامل الحسي'),
            ('Visual supports and schedules', 'الدعم البصري والجداول'),
        ],
        'resources': [
            ('https://autismspeaks.org', ('Autism Speaks', 'أوتيزم سبيكس')),
            ('https://autism-society.org', ('Autism Society', 'جمعية التوحد')),
            ('https://www.autism.org.uk', ('National Autistic Society', 'الجمعية الوطنية للتوحد')),
        ],
    },
}
