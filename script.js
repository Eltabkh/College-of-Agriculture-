// تهيئة AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// ========== بيانات الموقع ==========

// بيانات الأقسام العلمية (8 أقسام)
const departmentsData = [
    {
        id: 1,
        title: "قسم الإنتاج النباتي",
        fullTitle: "قسم الإنتاج النباتي",
        description: "يهتم بدراسة المحاصيل الحقلية والبستانية وتحسين إنتاجيتها",
        longDesc: "يهتم قسم الإنتاج النباتي بدراسة المحاصيل الحقلية والبستانية وتحسين إنتاجيتها وجودتها باستخدام أحدث التقنيات الزراعية. يشمل مجالات المحاصيل والخضر والفاكهة والنباتات الطبية والعطرية. يضم القسم نخبة من الأساتذة والباحثين المتخصصين ويساهم في تطوير القطاع الزراعي من خلال الأبحاث والاستشارات.",
        image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600",
        students: 250,
        labs: 5,
        courses: 15,
        staff: 12,
        achievements: 25,
        features: ["معامل مجهزة بأحدث الأجهزة", "مزرعة تجريبية", "بنك بذور", "مركز استشارات"],
        coursesList: ["إنتاج المحاصيل", "إنتاج الخضر", "إنتاج الفاكهة", "النباتات الطبية", "وراثة النبات", "فسيولوجيا النبات", "تقنيات الزراعة", "إنتاج البذور"],
        staffList: [
            { name: "أ.د. أحمد محمد", title: "أستاذ إنتاج محاصيل" },
            { name: "أ.د. فاطمة علي", title: "أستاذ وراثة نبات" },
            { name: "د. خالد حسين", title: "مدرس فسيولوجيا نبات" }
        ],
        images: [
            "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600",
            "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600",
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600"
        ]
    },
    {
        id: 2,
        title: "قسم الإنتاج الحيواني",
        fullTitle: "قسم الإنتاج الحيواني",
        description: "تربية وتحسين السلالات الحيوانية وإنتاج اللحوم والألبان",
        longDesc: "متخصص في تربية وتحسين السلالات الحيوانية وإنتاج اللحوم والألبان والدواجن والأسماك، مع مزرعة تعليمية وإنتاجية متكاملة. يهدف القسم إلى تخريج كوادر قادرة على تطوير الثروة الحيوانية.",
        image: "https://argaamplus.s3.amazonaws.com/7e1efe06-45b1-437b-835d-2038a7b6c223.jpg",
        students: 200,
        labs: 4,
        courses: 12,
        staff: 10,
        achievements: 20,
        features: ["مزرعة إنتاج حيواني متكاملة", "وحدة إنتاج ألبان", "مفرخات دواجن", "معامل تغذية متطورة"],
        coursesList: ["تربية الحيوان", "تغذية الحيوان", "إنتاج الألبان", "إنتاج الدواجن", "إنتاج الأسماك", "تحسين السلالات", "صحة ورعاية الحيوان", "تكنولوجيا اللحوم"],
        staffList: [
            { name: "أ.د. محمود عبدالله", title: "أستاذ تربية حيوان" },
            { name: "أ.د. سعاد إبراهيم", title: "أستاذ تغذية حيوان" },
            { name: "د. عمر حسن", title: "مدرس إنتاج دواجن" }
        ],
        images: [
            "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600",
            "https://images.unsplash.com/photo-1584555613477-f31c80565b4d?w=600",
            "https://images.unsplash.com/photo-1488521787991-aba00f0325d4?w=600"
        ]
    },
    {
        id: 3,
        title: "قسم الأراضي والمياه",
        fullTitle: "قسم الأراضي والمياه",
        description: "دراسة خواص التربة وإدارة الموارد المائية",
        longDesc: "يهتم بدراسة خواص التربة الفيزيائية والكيميائية، وتقييم صلاحيتها للزراعة، وإدارة الموارد المائية بكفاءة، وتطوير نظم الري الحديثة. يقدم القسم استشارات للمزارعين حول استصلاح الأراضي.",
        image: "https://b.aun.edu.eg/agriculture/sites/default/files/2021-01/%D8%A7%D9%84%D8%A7%D8%B1%D8%A7%D8%B6%D9%89%20%D9%88%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%D8%A9.jpg2_.jpg",
        students: 180,
        labs: 6,
        courses: 14,
        staff: 11,
        achievements: 22,
        features: ["معامل تحليل تربة ومياه", "محطة أبحاث ري", "نظم معلومات جغرافية", "استشعار عن بعد"],
        coursesList: ["فيزياء التربة", "كيمياء التربة", "خصوبة التربة", "إدارة الموارد المائية", "نظم الري الحديثة", "صرف الأراضي", "تلوث التربة والمياه", "استصلاح الأراضي"],
        staffList: [
            { name: "أ.د. محمد السيد", title: "أستاذ خصوبة تربة" },
            { name: "أ.د. نادية حسن", title: "أستاذ إدارة مياه" },
            { name: "د. عمرو خالد", title: "مدرس فيزياء تربة" }
        ],
        images: [
            "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600",
            "https://images.unsplash.com/photo-1584555613477-f31c80565b4d?w=600",
            "https://images.unsplash.com/photo-1488521787991-aba00f0325d4?w=600"
        ]
    },
    {
        id: 4,
        title: "قسم وقاية النبات",
        fullTitle: "قسم وقاية النبات",
        description: "مكافحة الآفات والأمراض التي تصيب النباتات",
        longDesc: "يهتم بدراسة وتشخيص الأمراض النباتية والآفات التي تصيب المحاصيل، وتطوير طرق مكافحة آمنة وفعالة باستخدام المكافحة الحيوية والمتكاملة. يضم معامل متخصصة في الحشرات والأمراض.",
        image: "https://cdn.internews.dz/wp-content/uploads/2025/10/pngtree-ecological-concept-human-hands-shielding-small-green-plant-life-photo-image_26459288.jpg",
        students: 190,
        labs: 4,
        courses: 13,
        staff: 9,
        achievements: 18,
        features: ["معمل أمراض نبات", "معمل حشرات اقتصادية", "معمل مبيدات", "مشتل وقاية"],
        coursesList: ["أمراض النبات", "الحشرات الاقتصادية", "مبيدات الآفات", "مكافحة حيوية", "أكاروس", "نيماتودا", "تشخيص الآفات", "مقاومة الآفات"],
        staffList: [
            { name: "أ.د. خالد أحمد", title: "أستاذ أمراض نبات" },
            { name: "أ.د. هناء محمود", title: "أستاذ حشرات" },
            { name: "د. محمد علي", title: "مدرس مبيدات" }
        ],
        images: [
            "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600",
            "https://images.unsplash.com/photo-1584555613477-f31c80565b4d?w=600",
            "https://images.unsplash.com/photo-1488521787991-aba00f0325d4?w=600"
        ]
    },
    {
        id: 5,
        title: "قسم علوم وتكنولوجيا الأغذية",
        fullTitle: "قسم علوم وتكنولوجيا الأغذية",
        description: "تصنيع الأغذية والألبان وضمان جودتها",
        longDesc: "يهتم بتدريس وتطوير تقنيات تصنيع الأغذية والألبان ومنتجاتها المختلفة، وضمان جودتها وسلامتها وفق المعايير العالمية. يضم مصنعاً تجريبياً للألبان.",
        image: "https://safatr.com/wp-content/uploads/2024/07/Food-Engineering-1.jpeg",
        students: 160,
        labs: 3,
        courses: 11,
        staff: 8,
        achievements: 15,
        features: ["معمل تصنيع ألبان", "معمل ميكروبيولوجي", "معمل تحليل أغذية", "وحدة جودة وسلامة"],
        coursesList: ["كيمياء الأغذية", "ميكروبيولوجيا الأغذية", "تصنيع الألبان", "تصنيع اللحوم", "جودة وسلامة الغذاء", "تكنولوجيا التخمرات", "تصنيع الفواكه والخضر", "تعبئة وتغليف"],
        staffList: [
            { name: "أ.د. أحمد مصطفى", title: "أستاذ كيمياء أغذية" },
            { name: "أ.د. منى عبدالحميد", title: "أستاذ ميكروبيولوجيا" },
            { name: "د. محمود شعبان", title: "مدرس تصنيع ألبان" }
        ],
        images: [
            "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600",
            "https://images.unsplash.com/photo-1584555613477-f31c80565b4d?w=600",
            "https://images.unsplash.com/photo-1488521787991-aba00f0325d4?w=600"
        ]
    },
    {
        id: 6,
        title: "قسم الاقتصاد الزراعي",
        fullTitle: "قسم الاقتصاد الزراعي",
        description: "دراسة الجوانب الاقتصادية والتسويقية للمنتجات الزراعية",
        longDesc: "يهتم بدراسة الجوانب الاقتصادية والإدارية والتسويقية للمنتجات الزراعية، وإدارة المشروعات الزراعية، والسياسات الزراعية. يقدم استشارات في دراسات الجدوى.",
        image: "https://images.for9a.com/thumb/max-760-auto-85-jpeg/t/3372-1737525325704.jpg",
        students: 220,
        labs: 2,
        courses: 16,
        staff: 14,
        achievements: 30,
        features: ["معمل اقتصاد زراعي", "معمل إحصاء", "وحدة دراسات جدوى", "مركز استشارات"],
        coursesList: ["مبادئ الاقتصاد", "إدارة المشروعات الزراعية", "تسويق زراعي", "محاسبة زراعية", "سياسات زراعية", "إحصاء حيوي", "اقتصاديات الإنتاج", "تمويل زراعي"],
        staffList: [
            { name: "أ.د. ياسر عبدالرحمن", title: "أستاذ اقتصاد زراعي" },
            { name: "أ.د. هدى مصطفى", title: "أستاذ تسويق" },
            { name: "د. أحمد كمال", title: "مدرس إدارة مشروعات" }
        ],
        images: [
            "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600",
            "https://images.unsplash.com/photo-1584555613477-f31c80565b4d?w=600",
            "https://images.unsplash.com/photo-1488521787991-aba00f0325d4?w=600"
        ]
    },
    {
        id: 7,
        title: "قسم الهندسة الزراعية",
        fullTitle: "قسم الهندسة الزراعية",
        description: "تصميم وتطوير الآلات والأنظمة الزراعية",
        longDesc: "يهتم بتصميم وتطوير الآلات والمعدات الزراعية، وأنظمة الري الحديثة، وميكنة العمليات الزراعية، وتصنيع المنتجات الزراعية. يضم ورشاً متكاملة.",
        image: "https://studyinegy.com/wp-content/uploads/2025/03/%D8%AF%D8%B1%D8%A7%D8%B3%D8%A9-%D8%A7%D9%84%D9%87%D9%86%D8%AF%D8%B3%D8%A9-%D8%A7%D9%84%D8%B2%D8%B1%D8%A7%D8%B9%D9%8A%D8%A9-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1-1.webp",
        students: 200,
        labs: 5,
        courses: 14,
        staff: 13,
        achievements: 28,
        features: ["معمل آلات زراعية", "معمل نظم ري", "معمل قوى زراعية", "ورشة ميكانيكا", "معمل تصنيع"],
        coursesList: ["آلات زراعية", "نظم الري الحديثة", "قوى زراعية", "تصنيع زراعي", "ميكنة زراعية", "هيدروليكا", "صيانة الآلات", "تخطيط المزارع"],
        staffList: [
            { name: "أ.د. محمد عبدالفتاح", title: "أستاذ آلات زراعية" },
            { name: "أ.د. عبير محمد", title: "أستاذ نظم ري" },
            { name: "د. كريم أحمد", title: "مدرس تصنيع زراعي" }
        ],
        images: [
            "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600",
            "https://images.unsplash.com/photo-1584555613477-f31c80565b4d?w=600",
            "https://images.unsplash.com/photo-1488521787991-aba00f0325d4?w=600"
        ]
    },
    {
        id: 8,
        title: "قسم التكنولوجيا الحيوية",
        fullTitle: "قسم التكنولوجيا الحيوية الزراعية",
        description: "تطبيقات البيولوجيا الجزيئية والهندسة الوراثية في الزراعة",
        longDesc: "يهتم بتطبيقات البيولوجيا الجزيئية والهندسة الوراثية في تحسين المحاصيل ومقاومة الأمراض وإنتاج مركبات حيوية ذات قيمة. يضم معامل متطورة للهندسة الوراثية.",
        image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b2a?w=600",
        students: 150,
        labs: 4,
        courses: 12,
        staff: 9,
        achievements: 18,
        features: ["معمل بيولوجيا جزيئية", "معمل زراعة أنسجة", "معمل تحليل وراثي", "معمل بروتينات"],
        coursesList: ["بيولوجيا جزيئية", "هندسة وراثية", "زراعة أنسجة نباتية", "كيمياء حيوية", "ميكروبيولوجيا تطبيقية", "تكنولوجيا حيوية", "تكنولوجيا النانو", "علامات وراثية"],
        staffList: [
            { name: "أ.د. هاني محمود", title: "أستاذ بيولوجيا جزيئية" },
            { name: "أ.د. داليا كمال", title: "أستاذ زراعة أنسجة" },
            { name: "د. شريف أحمد", title: "مدرس هندسة وراثية" }
        ],
        images: [
            "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600",
            "https://images.unsplash.com/photo-1584555613477-f31c80565b4d?w=600",
            "https://images.unsplash.com/photo-1488521787991-aba00f0325d4?w=600"
        ]
    }
];

// بيانات المنشآت والمرافق (بالصور الجديدة)
const facilitiesData = [
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-rMbk36rCuT_Bgx8HVCAIDWfEESK3SN72rK6LMsG-iSlzesHb4iYr6F0&s=10",
        title: "مكتبة الكلية المركزية",
        description: "تضم أكثر من 50,000 كتاب ومرجع علمي، ومخطوطات نادرة."
    },
    {
        image: "https://egy-map.com/uploads/projects/photos/1825-photo-16033629095f91605da6c31.jpg",
        title: "المزرعة البحثية",
        description: "مساحة 300 فدان لتجارب الإنتاج النباتي والحيواني."
    },
    {
        image: "https://www.alquds.co.uk/wp-content/uploads/2019/11/20191106010423afpp-afp_1ls0af.h-e1573031839264.jpg",
        title: "مصنع الألبان التجريبي",
        description: "خط إنتاج متكامل لتصنيع الألبان ومنتجاتها."
    },
    {
        image: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?w=600",
        title: "مدرج حفناوي",
        description: "مدرج رئيسي بالكلية مبني على الطراز الإيطالي."
    },
    {
        image: "https://images.unsplash.com/photo-1581093458791-9c8c7f8c3d5a?w=600",
        title: "معامل الأقسام العلمية",
        description: "15 معملاً بحثياً مجهزاً بأحدث التقنيات."
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStWl036puSOzbO6KLlLxUvwlhbsRmwsTfrsYsgXlTBLyKnx-TMTK5ARLo&s=10",
        title: "الصوب الزراعية",
        description: "صوب متطورة لإنتاج الخضر والفاكهة خارج مواسمها الطبيعية."
    }
];

// بيانات الأبحاث (مع تفاصيل كاملة)
const researchData = [
    {
        id: 1,
        title: "تحسين إنتاجية القمح باستخدام التكنولوجيا الحيوية",
        author: "د. أحمد محمد وآخرون",
        date: "2025",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600",
        summary: "دراسة تأثير التعديل الوراثي على مقاومة القمح للأمراض وزيادة الإنتاجية.",
        fullText: "تم في هذا البحث استخدام تقنيات التعديل الوراثي لإدخال جينات مقاومة للأمراض الفطرية في أصناف القمح المحلية. أظهرت النتائج تحسناً في مقاومة النبات بنسبة 70% وزيادة في الإنتاجية بنسبة 25%. تم نشر البحث في مجلة علمية محكمة.",
        journal: "مجلة العلوم الزراعية",
        doi: "10.1234/agri.2025.001"
    },
    {
        id: 2,
        title: "تطوير سلالات أبقار محلية",
        author: "د. فاطمة علي وآخرون",
        date: "2025",
        image: "https://images.unsplash.com/photo-1527153818091-1a9638521e2a?w=600",
        summary: "برنامج تحسين وراثي لزيادة إنتاج اللحوم والألبان في السلالات المصرية.",
        fullText: "استخدم برنامج التربية انتقاء الصفات الوراثية المرتبطة بإنتاج الحليب واللحم. تم تحسين إنتاج الحليب بنسبة 18% ووزن العجول عند الفطام بنسبة 15%. يهدف المشروع إلى تقليل استيراد السلالات الأجنبية.",
        journal: "مجلة الإنتاج الحيواني",
        doi: "10.1234/livestock.2025.002"
    },
    {
        id: 3,
        title: "معالجة مياه الصرف الزراعي",
        author: "د. خالد حسين وآخرون",
        date: "2024",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600",
        summary: "تقنيات حديثة منخفضة التكلفة لإعادة استخدام المياه في الزراعة.",
        fullText: "طور البحث نظام ترشيح حيوي باستخدام النباتات المائية والبكتيريا لتنقية مياه الصرف الزراعي. أظهر النظام كفاءة في إزالة 90% من الملوثات، ويمكن استخدام المياه المعالجة في ري المحاصيل غير الغذائية.",
        journal: "مجلة الموارد المائية",
        doi: "10.1234/water.2024.003"
    },
    {
        id: 4,
        title: "المكافحة الحيوية لآفات النخيل",
        author: "د. سعاد إبراهيم وآخرون",
        date: "2024",
        image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600",
        summary: "استخدام الأعداء الحيوية لمكافحة سوسة النخيل الحمراء.",
        fullText: "تم عزل وتكثير المفترسات الطبيعية لسوسة النخيل مثل بعض أنواع الخنافس والدبابير. أظهرت التجارب الحقلية انخفاضاً في أعداد السوسة بنسبة 85% مع الحفاظ على التوازن البيئي.",
        journal: "مجلة وقاية النبات",
        doi: "10.1234/plant.2024.004"
    }
];

// بيانات الأخبار والفعاليات (مع روابط خارجية)
const newsData = [
    {
        title: "المؤتمر الدولي للبيولوجيا الجزيئية والوراثة في النبات",
        date: "3-5 نوفمبر 2025",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
        summary: "تنظم كلية الزراعة المؤتمر الدولي بالتعاون مع الهيئة الألمانية للتبادل العلمي (DAAD) ومعهد IPK Gatersleben الألماني. يناقش المؤتمر أحدث التطورات في مجالات تنوع النباتات، التكنولوجيا الحيوية، علوم الأوميكس، ومقاومة الإجهاد البيئي.",
        link: "http://agr.cu.edu.eg/",
        category: "مؤتمر دولي"
    },
    {
        title: "كلية الزراعة تحصل على شهادة الأيزو الدولية للمرة الثانية",
        date: "23 فبراير 2026",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600",
        summary: "أعلن رئيس جامعة القاهرة حصول كلية الزراعة على شهادة الأيزو الدولية ISO 9001 لنظام إدارة الجودة، وتجديد شهادة ISO 21001 الخاصة بنظام إدارة المؤسسات التعليمية للعام الثاني على التوالي.",
        link: "https://cu.edu.eg/",
        category: "إنجاز"
    },
    {
        title: "المؤتمر الدولي الأول للذكاء الاصطناعي بجامعة القاهرة",
        date: "18-19 أكتوبر 2025",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600",
        summary: "تحت رعاية رئيس مجلس الوزراء، وبمشاركة واسعة من الوزراء والخبراء، وبالتعاون مع اليونسكو والأمم المتحدة. يناقش تطبيقات الذكاء الاصطناعي في الزراعة والصناعة والبحث العلمي.",
        link: "http://agr.cu.edu.eg/",
        category: "مؤتمر"
    },
    {
        title: "برنامج ماجستير جديد في التكنولوجيا الحيوية الزراعية",
        date: "يناير 2026",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600",
        summary: "تعلن كلية الزراعة عن فتح باب التقديم لبرنامج ماجستير جديد في التكنولوجيا الحيوية الزراعية بالتعاون مع جامعات أوروبية.",
        link: "https://egecmena.com/",
        category: "برنامج جديد"
    }
];

// ========== دوال تحميل المحتوى ==========

function loadDepartments() {
    const grid = document.getElementById('departmentsGrid');
    if (!grid) return;

    departmentsData.forEach(dept => {
        const card = document.createElement('div');
        card.className = 'dept-card';
        card.innerHTML = `
            <div class="dept-image">
                <img src="${dept.image}" alt="${dept.fullTitle}" onerror="this.src='https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600'">
            </div>
            <div class="dept-content">
                <h3>${dept.fullTitle}</h3>
                <p>${dept.description}</p>
                <div class="dept-meta">
                    <span><i class="fas fa-users"></i> ${dept.students}</span>
                    <span><i class="fas fa-flask"></i> ${dept.labs}</span>
                </div>
                <button class="dept-btn" onclick="showDepartmentModal(${dept.id})">
                    عرض التفاصيل <i class="fas fa-arrow-left"></i>
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function loadFacilities() {
    const grid = document.getElementById('facilitiesGrid');
    if (!grid) return;

    facilitiesData.forEach(facility => {
        const card = document.createElement('div');
        card.className = 'facility-card';
        card.innerHTML = `
            <img src="${facility.image}" alt="${facility.title}" onerror="this.src='https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=600'">
            <div class="facility-overlay">
                <h3>${facility.title}</h3>
                <p>${facility.description}</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

function loadResearch() {
    const grid = document.getElementById('researchGrid');
    if (!grid) return;

    researchData.forEach(research => {
        const card = document.createElement('div');
        card.className = 'research-card';
        card.innerHTML = `
            <div class="research-image">
                <img src="${research.image}" alt="${research.title}" onerror="this.src='https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600'">
            </div>
            <div class="research-content">
                <h3>${research.title}</h3>
                <div class="research-meta">
                    <span><i class="fas fa-user"></i> ${research.author}</span>
                    <span><i class="fas fa-calendar"></i> ${research.date}</span>
                </div>
                <p>${research.summary}</p>
                <a class="research-link" onclick="showResearchModal(${research.id})">
                    قراءة المزيد <i class="fas fa-arrow-left"></i>
                </a>
            </div>
        `;
        grid.appendChild(card);
    });
}

function loadNews() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;

    newsData.forEach(news => {
        const card = document.createElement('div');
        card.className = 'news-card';
        card.innerHTML = `
            <div class="news-image">
                <img src="${news.image}" alt="${news.title}" onerror="this.src='https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600'">
                <span class="news-tag">${news.category}</span>
            </div>
            <div class="news-content">
                <span class="news-date"><i class="fas fa-calendar"></i> ${news.date}</span>
                <h3>${news.title}</h3>
                <p>${news.summary}</p>
                <a href="${news.link}" target="_blank" class="news-link">
                    قراءة المزيد <i class="fas fa-arrow-left"></i>
                </a>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ========== دوال النوافذ المنبثقة (مودال) ==========

function showDepartmentModal(id) {
    const dept = departmentsData.find(d => d.id === id);
    if (!dept) return;

    const modal = document.getElementById('departmentModal');
    document.getElementById('modalTitle').innerText = dept.fullTitle;

    let html = `<div class="dept-detail">`;

    // نبذة عن القسم
    html += `<div class="dept-detail-section"><h3>نبذة عن القسم</h3><p>${dept.longDesc}</p></div>`;

    // إحصائيات
    html += `<div class="dept-detail-section"><h3>إحصائيات القسم</h3>`;
    html += `<div class="stats-mini" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:10px 0;">`;
    html += `<div class="stat-mini" style="background:var(--light);padding:10px;border-radius:var(--radius);text-align:center;"><i class="fas fa-users"></i> <strong>${dept.students}</strong> طالب</div>`;
    html += `<div class="stat-mini" style="background:var(--light);padding:10px;border-radius:var(--radius);text-align:center;"><i class="fas fa-flask"></i> <strong>${dept.labs}</strong> معمل</div>`;
    html += `<div class="stat-mini" style="background:var(--light);padding:10px;border-radius:var(--radius);text-align:center;"><i class="fas fa-book"></i> <strong>${dept.courses}</strong> مادة</div>`;
    html += `<div class="stat-mini" style="background:var(--light);padding:10px;border-radius:var(--radius);text-align:center;"><i class="fas fa-chalkboard-teacher"></i> <strong>${dept.staff}</strong> عضو تدريس</div>`;
    html += `</div></div>`;

    // المقررات الدراسية
    html += `<div class="dept-detail-section"><h3>المقررات الدراسية</h3>`;
    html += `<div class="courses-list" style="display:flex;flex-wrap:wrap;gap:8px;">`;
    dept.coursesList.forEach(course => {
        html += `<span style="background:var(--light);padding:5px 12px;border-radius:20px;font-size:13px;">${course}</span>`;
    });
    html += `</div></div>`;

    // أعضاء هيئة التدريس
    html += `<div class="dept-detail-section"><h3>أعضاء هيئة التدريس</h3>`;
    html += `<div class="staff-list" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">`;
    dept.staffList.forEach(staff => {
        html += `<div style="background:var(--light);padding:10px;border-radius:var(--radius);text-align:center;">`;
        html += `<i class="fas fa-user-circle" style="color:var(--primary);font-size:24px;margin-bottom:5px;"></i>`;
        html += `<br><strong>${staff.name}</strong><br><small>${staff.title}</small>`;
        html += `</div>`;
    });
    html += `</div></div>`;

    // المميزات
    html += `<div class="dept-detail-section"><h3>المرافق والمميزات</h3>`;
    html += `<ul style="list-style:none;padding-right:0;">`;
    dept.features.forEach(feature => {
        html += `<li><i class="fas fa-check-circle" style="color:var(--primary); margin-left:8px;"></i>${feature}</li>`;
    });
    html += `</ul></div>`;

    html += `</div>`;

    document.getElementById('modalBody').innerHTML = html;
    modal.classList.add('active');
}

function showResearchModal(id) {
    const research = researchData.find(r => r.id === id);
    if (!research) return;

    const modal = document.getElementById('researchModal');
    document.getElementById('researchModalTitle').innerText = research.title;

    const html = `
        <div class="research-detail">
            <div style="color:var(--gray);margin-bottom:15px;">
                <span><i class="fas fa-user"></i> ${research.author}</span>
                <span style="margin-right:20px;"><i class="fas fa-calendar"></i> ${research.date}</span>
            </div>
            <div style="background:var(--light);padding:15px;border-radius:var(--radius);border-right:4px solid var(--primary);margin-bottom:15px;">
                <h4 style="color:var(--primary);margin-bottom:5px;">الملخص</h4>
                <p>${research.fullText}</p>
            </div>
            <p><strong>المجلة:</strong> ${research.journal}</p>
            <p><strong>DOI:</strong> ${research.doi}</p>
        </div>
    `;
    document.getElementById('researchModalBody').innerHTML = html;
    modal.classList.add('active');
}

function closeAllModals() {
    document.getElementById('departmentModal')?.classList.remove('active');
    document.getElementById('researchModal')?.classList.remove('active');
}

// ========== العدادات ==========

function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                let current = 0;
                const increment = target / 50;

                const update = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.round(current);
                        requestAnimationFrame(update);
                    } else {
                        counter.innerText = target;
                    }
                };
                update();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ========== تهيئة الصفحة ==========

document.addEventListener('DOMContentLoaded', () => {
    // تحميل المحتوى
    loadDepartments();
    loadFacilities();
    loadResearch();
    loadNews();

    // إخفاء شاشة التحميل بعد ثانيتين
    setTimeout(() => {
        document.getElementById('preloader').classList.add('fade-out');
        document.getElementById('siteWrapper').style.display = 'block';
        initCounters();
        document.body.style.overflow = 'auto';
    }, 2000);
});

// منع التمرير أثناء ظهور شاشة التحميل
document.body.style.overflow = 'hidden';

// ========== القائمة المنسدلة للجوال ==========

const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const overlay = document.getElementById('overlay');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (closeMenu) {
    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

if (overlay) {
    overlay.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// ========== زر العودة للأعلى ==========

const scrollBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== إغلاق النوافذ المنبثقة ==========

document.getElementById('modalClose')?.addEventListener('click', closeAllModals);
document.getElementById('modalCloseBtn')?.addEventListener('click', closeAllModals);
document.getElementById('researchModalClose')?.addEventListener('click', closeAllModals);
document.getElementById('researchModalCloseBtn')?.addEventListener('click', closeAllModals);

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeAllModals();
    }
});

// ========== معالجة النماذج ==========

document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
    e.target.reset();
});

document.querySelector('.newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('تم الاشتراك في النشرة البريدية بنجاح!');
    e.target.reset();
});

// زر البحث (تجريبي)
document.getElementById('searchBtn')?.addEventListener('click', () => {
    alert('سيتم تفعيل البحث قريباً');
});

// جعل الدوال متاحة عالمياً لاستخدامها من HTML
window.showDepartmentModal = showDepartmentModal;
window.showResearchModal = showResearchModal;