/**
 * Arabic Localization Data for Omar Mohamed's Portfolio
 * Professional, authentic Arabic translation for all engineering profiles,
 * production case studies, academic honors, and skill taxonomies.
 */

export const arabicPersonalInfo = {
    name: "عمر محمد عبد السلام",
    fullName: "عمر محمد عبد السلام",
    title: "مهندس حاسب | ذكاء اصطناعي وتعلم الآلة | نماذج اللغة التوليدية (LLMs & RAG) | هندسة MLOps والسحابة",
    tagline: "مهندس حاسب وباحث ماجستير (معدل 4.0 / 4.0) ذو خبرة عملية عميقة في بناء وتشغيل أنظمة LLM و RAG والتعرف على الصوت وإدارتها في بيئات الإنتاج الحية.",
    summary: "مهندس حاسب وباحث ماجستير (معدل 4.0 / 4.0 في الأكاديمية العربية) متخصص في نقل نماذج الذكاء الاصطناعي من المرحلة البحثية إلى بيئات الإنتاج السحابية الموثوقة. حاصل على شهادة مهندس نظم معتمد من Red Hat (RHCSA)، وأدار بنى تحتية مؤتمتة وعالية التوافر.",
    location: "الإسكندرية، مصر (متاح للعمل عن بُعد ولعقود التوظيف عالمياً)",
    resume: "/resumes/Omar Mohamed Abdelsalam-DevOps-Resume.pdf",
    researchInterests: [
        "تعلم الآلة التطبيقي",
        "الذكاء الاصطناعي التوليدي",
        "الأنظمة المحادثية متعددة اللغات",
        "نماذج اللغة التوليدية (LLMs & RAG)",
        "هندسة العمليات السحابية (MLOps)"
    ]
};

export const arabicExperiences = [
    {
        title: "مهندس MLOps والبنية التحتية للذكاء الاصطناعي",
        company: "PlayerHub.GG",
        logo: "/images/companies/playerhub.png",
        link: "https://www.playerhub.gg/en",
        location: "دبي، الإمارات",
        period: "سبتمبر 2026 – الآن",
        type: "دوام كامل، عن بُعد",
        achievements: [
            "هندسة بنية تحتية عالية التوافر بنسبة 99.9% لأكثر من 10,000 مستخدم نشط يومياً، مع موازنة أحمال HAProxy وتكرار قواعد بيانات MariaDB وتخزين مؤقت عبر Redis يستوعب 60% من الاستعلامات بزمن استجابة أقل من 10ms، مما وفّر أكثر من 15,000 دولار أمريكي سنوياً في تكاليف السحابة.",
            "قيادة عمليات النشر والتشغيل لأنظمة وكلاء الذكاء الاصطناعي وخطوط استخراج البيانات وبيئات الإنتاج عبر Docker و Kubernetes وخطوط CI/CD مع خدمات التعافي الذاتي (autoheal/smartheal).",
            "مركزية المراقبة والتتبع باستخدام Prometheus و Grafana و Loki/Promtail لمتابعة زمن الاستجابة وجودة التكرار بدقة عالية."
        ]
    },
    {
        title: "مدرب برمجة وذكاء اصطناعي",
        company: "EYouth",
        logo: "/images/companies/eyouth.png",
        certificate: "/images/certifications/EY-DECI26-1086_-_Omar_Mohamed_Abdelsalam_Bassiouny_Gad.webp",
        link: "https://eyouthlearning.com/en",
        location: "مصر",
        period: "أبريل 2026 – سبتمبر 2026",
        type: "دوام جزئي، عن بُعد",
        achievements: [
            "تدريس البرمجة المتقدمة بلغة Python ومفاهيم الذكاء الاصطناعي التوليدي والروبوتات لمئات الطلاب مع مشاريع تطبيقية عملية وتوجيه تقني مستمر."
        ]
    },
    {
        title: "مرشد تقني متطوع",
        company: "جامعة بوليتكنك فلسطين",
        logo: "/images/companies/ppu.png",
        link: "https://www.ppu.edu/",
        location: "فلسطين",
        period: "2025 – 2026",
        type: "تطوعي، عن بُعد",
        achievements: [
            "تقديم الإرشاد التقني لفريق بحثي جامعي لتطوير نظام تعلم عميق لتشخيص أمراض شبكية العين عبر صور OCT، مع توثيق التقدير رسمياً في رسالة التخرج الأكاديمية المنشورة."
        ]
    },
    {
        title: "مهندس برمجيات وDevOps",
        company: "ChloroMaster",
        logo: "/images/companies/chloromaster.png",
        link: "https://chloromaster.com/",
        location: "الإسكندرية، مصر",
        period: "يونيو 2025 – أبريل 2026",
        type: "دوام جزئي، عن بُعد",
        achievements: [
            "تصميم وبناء البنية التحتية السحابية الكاملة على AWS باستخدام Kubernetes و Terraform وحاويات Docker لنظام مراقبة وتعقيم المياه الذكي.",
            "إدارة الأسرار والتشفير عبر HashiCorp Vault، وإجراء فحص أمني مستمر للحاويات باستخدام Trivy لضمان أعلى معايير الأمان المؤسسي."
        ]
    },
    {
        title: "مدرب بايثون وذكاء اصطناعي",
        company: "Black Horse Courses",
        logo: "/images/companies/blackhorse.png",
        link: "#",
        location: "الإسكندرية، مصر",
        period: "يناير 2025 – ديسمبر 2025",
        type: "دوام جزئي، حضوري",
        achievements: [
            "تدريب أكثر من 50 طالباً على البرمجة التطبيقية وخوارزميات تعلم الآلة بنسبة رضا بلغت 95%، وقيادة الطلاب لبناء نماذج تصنيف وتنبؤ حقيقية."
        ]
    }
];

export const arabicInternships = [
    {
        title: "متدرب هندسة الذكاء الاصطناعي وتعلم الآلة",
        company: "CliniSoft",
        logo: "/images/companies/clinisoft.png",
        certificate: "/images/certifications/Clinisoft-certificate.webp",
        link: "https://clinisoft.org/",
        location: "الإسكندرية، مصر",
        period: "أبريل 2026 – أغسطس 2026",
        type: "دوام كامل، حضوري",
        achievements: [
            "تطوير حلول ذكاء اصطناعي طبية باستخدام Faster-Whisper المكمم (int8) ونماذج لغوية مكيفة، بزمن نسخ 1.15 ثانية وتخفيض استهلاك ذاكرة بطاقات GPU بنسبة 68% (من 3.1 GB إلى 980 MB).",
            "بناء خطوط استخلاص البيانات السريرية بنماذج Pydantic، مما خفّض زمن كتابة التقارير الطبية بنسبة 70% (من 18.0 دقيقة إلى 5.4 دقيقة للكشف) ووفّر للعيادات أكثر من 45,000 دولار أمريكي سنوياً لكل 10 أطباء مع التزام كامل بمعايير سرية البيانات الطبية HIPAA.",
            "بناء وخدمة خدمات مصغرة عالية السرعة وموثوقة عبر FastAPI وتخزين مؤقت عبر Redis للتعامل مع الأحمال المتزامنة دون تسريب للبيانات."
        ]
    },
    {
        title: "متدرب هندسة DevOps والبنية التحتية",
        company: "مبادرة رواد مصر الرقمية (DEPI)",
        logo: "/images/companies/depi.png",
        certificate: "/images/certifications/DEPI-R1-certified-devops-omar-mohamed-abdelsalam.webp",
        link: "https://depi.gov.eg/",
        location: "الإسكندرية، مصر",
        period: "أبريل 2024 – أكتوبر 2024",
        type: "دوام جزئي، هجين",
        achievements: [
            "تسليم 5 مشاريع DevOps متكاملة باستخدام Terraform و Ansible وخطوط CI/CD، مما سرّع وتيرة النشر بنسبة 40%.",
            "نشر بنى تحتية سحابية وعناقيد Kubernetes بمعدل جاهزية 99.5% على منصة AWS (EC2, S3, VPC).",
            "تعزيز أمان الحاويات وتشفير الأسرار المؤسسية باستخدام HashiCorp Vault وفحص الثغرات عبر Trivy."
        ]
    },
    {
        title: "متدرب ذكاء اصطناعي ومعالجة لغات طبيعية",
        company: "الشركة المصرية للاتصالات (Telecom Egypt)",
        logo: "/images/companies/telecom-egypt.png",
        certificate: "/images/certifications/we-certified-artificial-intelligence.webp",
        link: "https://te.eg/",
        location: "الإسكندرية، مصر",
        period: "يوليو 2024 – أغسطس 2024",
        type: "دوام جزئي، حضوري",
        achievements: [
            "بناء خطوط معالجة اللغات الطبيعية (NLP) وتطوير روبوت محادثة ذكي وتصنيف النصوص باستخدام PyTorch و Hugging Face.",
            "تطوير واستخراج الميزات الصوتية ومعالجة البيانات النصية الضخمة لخدمات الدعم الآلي."
        ]
    },
    {
        title: "متدرب إدارة أنظمة وشبكات",
        company: "معهد تكنولوجيا المعلومات (ITI)",
        logo: "/images/companies/iti.png",
        certificate: "/images/certifications/ITI-certified-system-administration.webp",
        link: "https://iti.gov.eg/",
        location: "الإسكندرية، مصر",
        period: "يوليو 2023 – أغسطس 2023",
        type: "دوام كامل، حضوري",
        achievements: [
            "إدارة وتأمين خوادم Red Hat Enterprise Linux و Ubuntu، وإعداد خدمات الشبكات (DNS, DHCP, SSH).",
            "أتمتة المهام الروتينية ومراقبة موارد الخوادم باستخدام سكريبتات Bash البرمجية المتقدمة."
        ]
    }
];

export const arabicEducation = [
    {
        degree: "ماجستير العلوم في هندسة الحاسب",
        institution: "الأكاديمية العربية للعلوم والتكنولوجيا والنقل البحري (AASTMT)",
        logo: "/images/companies/aastmt.png",
        location: "الإسكندرية، مصر",
        period: "فبراير 2026 – الآن",
        gpa: "المعدل التراكمي: 4.0 / 4.0 (امتياز مع مرتبة الشرف)",
        highlights: "أبحاث متقدمة في تعلم الآلة التطبيقي، نماذج اللغة الكبيرة (LLMs)، واسترجاع المعلومات المعزز بالتوليد (RAG)، والأنظمة المحادثية متعددة اللغات."
    },
    {
        degree: "دبلومة هندسة البرمجيات المكثفة (ICC)",
        institution: "معهد تكنولوجيا المعلومات (ITI)",
        logo: "/images/companies/iti.png",
        location: "الإسكندرية، مصر",
        period: "مارس 2025 – أغسطس 2025",
        highlights: "برنامج مكثف متقدم في الحوسبة الموزعة، هندسة البرمجيات، الشبكات العصبية الاصطناعية، والتعرف على الأنماط."
    },
    {
        degree: "بكالوريوس هندسة الحاسب",
        institution: "المعهد العالي للهندسة والتكنولوجيا (BHI)",
        logo: "/images/companies/bhi.png",
        link: "https://bhi47.com/",
        location: "البحيرة، مصر",
        period: "سبتمبر 2019 – يوليو 2024",
        gpa: "التقدير: جيد جداً (B+) مع مرتبة الشرف (معدل 3.2 / 4.0)",
        project: "HistoryVerse — دليل المتاحف الذكي بالواقع المعزز والذكاء الاصطناعي (تقدير امتياز مرتفع +A)",
        bookId: "graduation"
    }
];

export const arabicLanguages = [
    { name: "العربية", level: "اللغة الأم (طلاقة كاملة)" },
    { name: "الإنجليزية", level: "طلاقة مهنية وتقنية كاملة" },
    { name: "الألمانية", level: "مستوى مبتدئ (A1)" }
];

export const arabicDevopsData = {
    personalInfo: {
        title: "مهندس MLOps وهندسة السحابة وDevOps",
        tagline: "مهندس DevOps و MLOps معتمد من Red Hat (RHCSA) متخصص في بناء بنى تحتية سحابية مرنة ومؤتمتة وقابلة للتوسع لمنصات الذكاء الاصطناعي والمؤسسات.",
        resume: "/resumes/Omar Mohamed Abdelsalam-DevOps-Resume.pdf"
    },
    aboutMe: [
        "مهندس DevOps و MLOps معتمد من Red Hat (RHCSA) وباحث ماجستير في هندسة الحاسب (معدل 4.0 / 4.0 في الأكاديمية العربية للعلوم والتكنولوجيا) ذو خبرة عملية في تصميم بنى تحتية سحابية آمنة وعالية التوافر وأتمتة مسارات CI/CD.",
        "أشغل حالياً منصب مهندس MLOps والبنية التحتية للذكاء الاصطناعي في شركة PlayerHub.GG بدبي، حيث أدير عمليات نشر وتشغيل وكلاء الذكاء الاصطناعي والبنية السحابية ذاتية التعافي. كما قمت سابقاً ببناء المنصة السحابية الكاملة لـ ChloroMaster باستخدام Kubernetes و Terraform و Vault و Prometheus.",
        "معتمد كمسؤول نظم من Red Hat (RHCSA) ومطور سحابي من Huawei (HCCDA)، مع خبرة واسعة في أدوات Terraform و Ansible و Docker و Kubernetes و AWS والاعتمادية الإنتاجية."
    ],
    skills: {
        "منصات MLOps والسحابة": ["AWS (Fargate, EC2, S3, VPC)", "Azure", "GCP", "Huawei Cloud (HCCDA)", "VMware"],
        "الحاويات وإدارة العناقيد": ["Docker", "Kubernetes", "Helm", "K3s", "Docker Compose"],
        "البنية التحتية ككود (IaC)": ["Terraform", "Ansible", "CloudFormation"],
        "التكامل والتسليم المستمر (CI/CD)": ["GitHub Actions", "Jenkins", "GitOps (ArgoCD)", "Rolling Deployments"],
        "الأمان وإدارة الأسرار": ["HashiCorp Vault", "Trivy", "Snyk", "SSL/TLS Hardening", "RBAC"],
        "المراقبة والتتبع والرؤية": ["Prometheus", "Grafana", "Loki / Promtail", "Langfuse", "MLflow"],
        "قواعد البيانات والجاهزية العالية": ["HAProxy", "MariaDB Primary+Replica", "Redis Cluster", "PostgreSQL", "MongoDB"],
        "أنظمة التشغيل والبرمجة النصية": ["Linux (RHEL, Ubuntu, Debian)", "Bash", "Python", "PowerShell", "Git"]
    },
    softSkills: {
        "القيادة والتوجيه": ["قيادة الفرق التقنية", "الإرشاد والتوجيه (50+ طالباً)", "مشاركة المعرفة المؤسسية", "تنسيق وإدارة المشاريع"],
        "التواصل": ["التوثيق المعماري الدقيق", "التعاون بين الفرق المتعددة", "التواصل مع أصحاب المصلحة", "إدارة اتصالات الاستجابة للحوادث"],
        "حل المشكلات": ["تحليل الأسباب الجذرية (RCA)", "استكشاف أخطاء الإنتاج وإصلاحها", "تصميم المعماريات عالية التوافر", "اتخاذ القرارات الحرجة"],
        "المرونة والتطور": ["سرعة التعلم واستيعاب التقنيات", "التطوير المستمر للكفاءة", "المرونة عبر السحب المتعددة", "تصميم النظم المقاومة للأعطال"]
    }
};

export const arabicMlnlpData = {
    personalInfo: {
        title: "مهندس ذكاء اصطناعي وتعلم الآلة",
        tagline: "باحث ماجستير (معدل 4.0 / 4.0) ومهندس ذكاء اصطناعي متخصص في نماذج اللغة الكبيرة (LLMs & RAG) والتعرف الصوتي والرؤية الحاسوبية وهندسة الإنتاج.",
        resume: "/resumes/Omar Mohamed Abdelsalam-AI-Resume.pdf"
    },
    aboutMe: [
        "خريج هندسة حاسب وباحث ماجستير (بمعدل ممتاز 4.0 / 4.0 في الأكاديمية العربية للعلوم والتكنولوجيا) ذو خبرة تطبيقية في بناء أنظمة LLM و RAG ومعالجة اللغات الطبيعية (NLP) ونماذج الصوت وتشغيلها بموثوقية في بيئات الإنتاج الحية.",
        "أعمل حالياً كمهندس MLOps والبنية التحتية للذكاء الاصطناعي في شركة PlayerHub.GG بدبي، وعملت سابقاً كمهندس ذكاء اصطناعي وتعلم آلة في CliniSoft حيث طوّرت نماذج ذكاء اصطناعي طبية مؤتمتة للتوثيق السريري. أجمع بين الأسس العلمية المتينة لتعلم الآلة والهندسة السحابية الصارمة.",
        "مبتكر مشروع HistoryVerse (مشروع التخرج، بتقدير امتياز مرتفع +A)، وهي منصة متاحف بالذكاء الاصطناعي والواقع المعزز منشورة على AWS Fargate بدقة تعرف بلغت 90-96% ونظام RAG عبر ChromaDB و 204 اختبارات مؤتمتة ناجحة."
    ],
    skills: {
        "نماذج اللغة والذكاء الاصطناعي التوليدي": [
            "أنظمة RAG (الاسترجاع المعزز بالتوليد)",
            "الوكلاء متعددو المهام (Multi-agent Systems)",
            "بروتوكول MCP (Model Context Protocol)",
            "LangChain",
            "LlamaIndex",
            "ChromaDB",
            "FAISS",
            "التخصيص الدقيق (LoRA Fine-tuning)",
            "تكميم النماذج (GPTQ Quantization)",
            "واجهة برمجة تطبيقات Gemini",
            "واجهة برمجة تطبيقات OpenAI",
            "Llama 3 / Ollama"
        ],
        "تعلم الآلة ومعالجة اللغات (ML & NLP)": [
            "PyTorch",
            "TensorFlow",
            "Scikit-learn",
            "Hugging Face Transformers",
            "Diffusers",
            "spaCy",
            "NLTK",
            "YOLOv5",
            "Faster-Whisper (التعرف على الصوت)",
            "Google Text-to-Speech (gTTS)",
            "معالجة الصوت (Librosa)"
        ],
        "عمليات النماذج والتقييم (LLMOps)": [
            "MLflow",
            "Langfuse (تتبع استدعاءات النماذج)",
            "تقييم النظم Ragas",
            "Pydantic (تدقيق البيانات)",
            "pytest (الاختبارات المؤتمتة)"
        ],
        "البنية التحتية وهندسة MLOps": [
            "FastAPI",
            "Docker",
            "Kubernetes",
            "AWS (Fargate, S3, EC2)",
            "Azure",
            "GCP",
            "GitHub Actions CI/CD",
            "Terraform",
            "Ansible",
            "Prometheus & Grafana"
        ],
        "لغات البرمجة وقواعد البيانات": [
            "Python",
            "C++",
            "Java",
            "Bash",
            "PostgreSQL",
            "MariaDB",
            "Redis",
            "MongoDB",
            "SQLAlchemy"
        ]
    },
    softSkills: {
        "المهارات القيادية": ["إدارة الفرق التقنية", "الإرشاد الأكاديمي والتقني", "توجيه وتدريب الطلاب", "إدارة دورة حياة مشاريع الذكاء الاصطناعي"],
        "التواصل": ["العروض التقنية المتقدمة", "كتابة ونشر الأبحاث العلمية", "التعاون بين الفرق الطبية والتقنية", "توثيق النماذج والمعماريات"],
        "التفكير التحليلي": ["تقييم النماذج الإحصائية", "التحقق من الهلوسة ودقة RAG", "تحسين كفاءة الاستدلال", "تجريد المشكلات المعقدة"],
        "الابتكار والبحث": ["متابعة أحدث أوراق أبحاث الذكاء الاصطناعي", "تصميم الحلول الإبداعية", "الدمج بين الذكاء الاصطناعي والواقع المعزز", "التعلم الذاتي المستمر"]
    }
};

export const arabicVolunteering = [
    {
        title: "مرشد تقني عن بُعد (عمل تطوعي)",
        company: "جامعة بوليتكنك فلسطين",
        logo: "/images/companies/ppu.png",
        link: "https://www.ppu.edu/",
        location: "فلسطين",
        period: "2025 – 2026",
        type: "تطوعي، عن بُعد",
        badge: "شكر رسمي في أطروحة التخرج",
        achievements: [
            "تقديم الإرشاد الهندسي والاستشاري لفريق بحثي جامعي في تطوير نظام ذكاء اصطناعي للتشخيص الطبي لشبكية العين باستخدام التعلم العميق (Retinal OCT).",
            "الحصول على إشادة وتكريم رسمي في أطروحة التخرج الأكاديمية المنشورة تقديراً للدعم الفني وتقييم النماذج ونقل الخبرات التقنية."
        ]
    }
];

export const arabicDevopsProjects = [
    {
        title: "PlayerHub.GG — بنية تحتية سحابية لمنصة ألعاب وأنظمة MLOps",
        description: "بنية تحتية حية متكاملة لبيئة إنتاج منصة ألعاب ونظم الذكاء الاصطناعي. تصميم بنية حاويات سحابية مرنة تشمل Nginx Edge، و PHP-FPM (Laravel)، وتوجيه ذكي للقراءة عبر HAProxy، ومزامنة قواعد بيانات MariaDB (Primary-Replica)، وعناقيد تخزين مؤقت مستقلة عبر Redis. تكامل مع أنظمة المراقبة الشاملة (Prometheus, Grafana, Loki/Promtail)، وحاويات التعافي الذاتي التلقائي (autoheal, smartheal)، واختبارات الفوضى بـ Toxiproxy، ومسارات نشر CI/CD مستمرة دون أي توقف.",
        tech: ["Docker", "Kubernetes", "Nginx", "HAProxy", "MariaDB", "Redis", "Prometheus", "Grafana", "Loki", "GitHub Actions"],
        github: "",
        link: "https://www.playerhub.gg/en"
    },
    {
        title: "ChloroMaster — منصة سحابية للخدمات المصغرة في الإنتاج",
        description: "منصة مؤسسية متكاملة لإدارة الكيماويات والقطاع الزراعي منشورة على سحابة AWS. هندسة معمارية الخدمات المصغرة على Kubernetes باستخدام البنية التحتية ككود (Terraform IaC) المعيارية، وأتمتة مسارات CI/CD عبر GitHub Actions مع إدارة الأسرار الأمنية المشفرة بـ HashiCorp Vault، وفحص الثغرات بـ Trivy، مع مراقبة وتنبيهات حية 24/7 عبر Prometheus و Grafana.",
        tech: ["AWS", "Kubernetes", "Docker", "Terraform", "GitHub Actions", "HashiCorp Vault", "Trivy", "Prometheus", "Grafana"],
        github: "",
        link: "https://chloromaster.com/"
    },
    {
        title: "HistoryVerse — بنية تحتية معيارية بـ Terraform على AWS Fargate",
        description: "البنية التحتية السحابية لمشروع التخرج (الحاصل على تقدير امتياز +A). تصميم بيئة سحابية معيارية بـ Terraform لنشر نظام الذكاء الاصطناعي متعدد الوكلاء على AWS Fargate، مع إعداد التوسع الأفقي التلقائي، وتتبع المسارات الموزعة عبر Langfuse، وتشغيل 204 فحوصات تكامل آلية ناجحة في مسار CI/CD.",
        tech: ["AWS Fargate", "Terraform", "Docker", "Langfuse", "Pydantic", "pytest", "GitHub Actions"],
        github: "https://github.com/omarMohamedo-o/HistoryVerse",
        link: "#"
    },
    {
        title: "منصة تصويت سحابية أصلية بالخدمات المصغرة",
        description: "تطبيق تصويت بالخدمات المصغرة بمعايير الإنتاج منشور على Kubernetes مع أتمتة كاملة لـ CI/CD وتجهيز البنية التحتية. يشتمل على حاويات مصغرة، وبنية تحتية بـ Terraform، ومسارات GitHub Actions، وحزم Helm، ومراقبة عبر Prometheus/Grafana، وفحص أمني شامل بـ Snyk.",
        tech: ["Kubernetes", "Docker", "Terraform", "GitHub Actions", "Helm", "PostgreSQL", "Redis"],
        github: "https://github.com/omarMohamedo-o/Cloud-Native-Microservices-Voting-App.git",
        link: "#"
    },
    {
        title: "تطبيق مهام متعدد العقد مدفوع بنهج GitOps",
        description: "تطبيق متكامل منشور على عنقود Kubernetes K3s ثلاثي العقد باستخدام التسليم المستمر بمنهجية GitOps. يشمل أتمتة الإعداد بـ Ansible، والنشر التعريفي عبر ArgoCD، وتكوين الخدمات بـ Docker Compose، والتكامل الآمن مع MongoDB Atlas.",
        tech: ["K3s", "ArgoCD", "Ansible", "Docker Compose", "MongoDB", "GitHub Actions"],
        github: "https://github.com/omarMohamedo-o/GitOps-Driven-Multi-Node-Todo-Application.git",
        link: "#"
    },
    {
        title: "مسار تكامل وتسليم مستمر (CI/CD) سحابي حديث",
        description: "مسار DevOps متكامل لبناء وتغليف ونشر التطبيقات السحابية عبر تدفقات عمل مؤتمتة بالكامل. يتضمن تحسين صور Docker، وأتمتة دورة حياة CI/CD، وإدارة شبكات الحاويات، وتطبيق أفضل ممارسات التسليم المؤتمت دون تدخل يدوي.",
        tech: ["Docker", "CI/CD", "GitHub Actions", "Containers", "DevOps"],
        github: "https://github.com/omarMohamedo-o/cloud-native-devops-pipeline.git",
        link: "#"
    }
];

export const arabicMlnlpProjects = [
    {
        title: "HistoryVerse — مرشد متاحف ذكي ومتعدد اللغات بالذكاء الاصطناعي والواقع المعزز",
        description: "مشروع التخرج (بتقدير امتياز +A) — منصة متكاملة لاستكشاف المتاحف بنظم الوكلاء الأذكياء والواقع المعزز. دقة تعرف على الآثار بلغت 90-96% باستخدام YOLOv5 ومحولات الرؤية (ViT)، مع أكثر من 25 واجهة برمجية وتوجيه ديناميكي للنماذج (Gemini, OpenAI, Llama)، ونظام RAG عبر ChromaDB، وصوت تفاعلي متعدد اللغات (Whisper, Google TTS)، ومجسمات ARCore ثلاثية الأبعاد، مع 204 فحوصات برمجية ناجحة ونشر على AWS Fargate.",
        tech: ["YOLOv5", "Transformers", "RAG", "ChromaDB", "LangChain", "Whisper", "ARCore", "FastAPI", "AWS Fargate", "Terraform", "Langfuse", "Ragas"],
        github: "https://github.com/omarMohamedo-o/HistoryVerse",
        link: "#"
    },
    {
        title: "مسار تدريب وتخصيص نماذج SDXL LoRA – مسجد السلطان حسن",
        description: "بناء وتجهيز مجموعة بيانات معمارية متخصصة مع توصيف دقيق للصور، وتدريب نماذج التوليد الصوري Stable Diffusion XL LoRA عبر مكتبة Hugging Face Diffusers (rank 32, fp16). تتبع تحسين المعاملات الفائقة وتقارب دالة الخسارة بـ MLflow في بيئة Docker Compose قابلة لإعادة الإنتاج بدقة.",
        tech: ["SDXL", "LoRA", "Hugging Face Diffusers", "PyTorch", "MLflow", "Docker Compose", "Computer Vision"],
        github: "https://github.com/omarMohamedo-o/sdxl-lora-finetuning",
        link: "#"
    },
    {
        title: "CliniSoft — الذكاء الاصطناعي الطبي والتوثيق السريري الصوتي",
        description: "حل ذكاء اصطناعي طبي للإنتاج يعتمد على نماذج اللغة الكبيرة (LLMs) ومعالجة اللغات الطبيعية (NLP) ونماذج الصوت لأتمتة كتابة التقارير والتوثيق السريري للأطباء. تم نشره عبر خدمات FastAPI المصغرة مع فحص صارم للبيانات بـ Pydantic، وحاويات Docker، ومراقبة مستمرة للأداء في بيئة العمل.",
        tech: ["FastAPI", "LLMs", "NLP", "Faster-Whisper", "Docker", "MLOps", "Pydantic"],
        github: "",
        link: "https://clinisoft.org/"
    },
    {
        title: "PlayerHub.GG — عمليات وكلاء الذكاء الاصطناعي والبنية التحتية",
        description: "إدارة عمليات وتشغيل وكلاء الذكاء الاصطناعي المستقلين وخطوط استخراج البيانات والبنية السحابية عالية التوافر لمنصة PlayerHub.GG. تطبيق مسارات CI/CD مؤتمتة، ومركزية المراقبة وسجلات التشغيل (Loki, Grafana)، ومهام التعافي الذاتي للخدمات.",
        tech: ["Docker", "Kubernetes", "AI Agents", "Python", "CI/CD", "Prometheus", "Grafana"],
        github: "",
        link: "https://www.playerhub.gg/en"
    },
    {
        title: "MORA — المساعد الذكي التفاعلي ونظام RAG المتعدد الوسائط",
        description: "وكيل ذكاء اصطناعي تفاعلي مبني بتقنية RAG خصيصاً لهذه المحفظة الهندسية. يتميز باسترجاع سياقي عميق لمشاريع وخبرات ومهارات وسيرة عمر المهنية، مع إمكانية التوليف الصوتي وتحليل الصور ومحادثة ذكية مدعومة بنماذج Gemini مع نظام محلي بديل.",
        tech: ["RAG", "LangChain", "Gemini API", "ChromaDB", "FastAPI", "React", "Web Speech"],
        github: "https://github.com/omarMohamedo-o/omar-prtofilo",
        link: "#"
    },
    {
        title: "التنبؤ بمغادرة عملاء الاتصالات والتحليلات البيانية",
        description: "مسار تعلم آلي متكامل للتنبؤ بمعدل دوران عملاء قطاع الاتصالات باستخدام المصنفات التجميعية (Ensemble Classifiers). تحقيق دقة 92% مع هندسة متقدمة للمتغيرات، وضبط دقيق للمعاملات الفائقة، وتحليل قابلية التفسير باستخدام خوارزمية SHAP.",
        tech: ["Scikit-learn", "XGBoost", "Pandas", "SHAP", "Matplotlib", "Python"],
        github: "",
        link: "#"
    }
];
