
import type { Publication, BlogPost, CVSection, CVEntry, Manuscript, Patent, ConferenceCategory, AwardCategory, Skill, TeachingCourse } from '../types/content';

// --- EDITABLE CONTENT STARTS HERE ---

const WARWICK_WORKSHOP_MATERIAL_URL = "https://drive.google.com/file/d/1PRuHo6GPnmtcSPSW2tCLG9QOUxV-wkcj/view?usp=sharing";
const WARWICK_WORKSHOP_PROGRAM_URL = "/workshops/warwick-text-analytics-workshop.pptx";
const WARWICK_WORKSHOP_LINKS = [
  { label: "Material", href: WARWICK_WORKSHOP_MATERIAL_URL },
  { label: "Program", href: WARWICK_WORKSHOP_PROGRAM_URL },
];

export const PROFILE_DATA = {
  name: "Kibum Moon",
  title: "Ph.D. Candidate in Psychology",
  institution: "Georgetown University",
  email: "km1735@georgetown.edu",
  orcidId: "", // Set to empty to use manual publication list
  // The hero reads headline (large), affiliation (light), then bio (body text).
  headline: "I study human creativity and well-being as AI transforms how we live and work. Bringing a computational lens to experiments and large-scale data, I examine how ideas, language, and behavior change over time and across contexts.",
  affiliation: "I am a Ph.D. candidate in Psychology and an AI Fellow at Georgetown University, working with Dr. Kostadin Kushlev and Dr. Adam Green.",
  bio: "Integrating large-scale text analysis with behavioral experiments and longitudinal studies, my recent work examines what happens when people use AI to develop and express their ideas. While AI can make individual work feel and appear more creative, it often pulls people’s thinking toward similar ideas—making it harder to distinguish colorful wording from genuine originality. By uncovering these hidden trade-offs, I aim to understand how we can use AI to expand, rather than narrow, both individual and collective creative potential.",
  rotatingQuote: "",
  contactAddress: "Department of Psychology, Georgetown University, Washington, D.C.",
  cvUrl: "/kibum_moon_cv.pdf?v=b336a32d5565",
  lastUpdated: "Dec 22, 2026",
};

export const SOCIAL_LINKS = {
    email: `mailto:${PROFILE_DATA.email}`,
    website: "https://kibum-moon.github.io/",
    googleScholar: "https://scholar.google.co.kr/citations?user=IhNP0EkAAAAJ&hl=en",
    orcid: "",
    linkedIn: "",
    github: "",
    twitter: "",
};

export const RESEARCH_INTERESTS: string[] = [
  "AI & Human Creativity",
  "Computational Social Science",
  "Digital Well-Being & Mental Health",
  "Self, Culture & Relationships",
];

export const RESEARCH_PROGRAMS = [
  {
    id: "ai-collective-creativity",
    title: "AI and creativity",
    subtitle: "What happens to collective creativity when AI helps individuals generate ideas? I examine how generative systems reshape the diversity, originality, and evaluation of human creative work.",
    nextQuestion: "Under what conditions can AI enhance individual creativity while preserving collective diversity?",
    projects: [
      {
        publicationTitle: "The Link Between Diverse Words and Original Ideas Is Weakening in the AI-Era College Admissions",
        title: "Words and ideas in the AI era",
        description: "Whether increasingly diverse language still corresponds to increasingly original ideas.",
      },
      {
        publicationTitle: "Homogenizing Effect of Large Language Models (LLMs) on Creative Diversity: An Empirical Comparison of Human and ChatGPT Writing",
        title: "Collective creative diversity",
        description: "How individual gains from generative AI can accumulate into a narrower collective pool of ideas.",
      },
      {
        publicationTitle: "Good human thinking populates AI's semantic blind spots",
        title: "Human ideas in AI’s semantic blind spots",
        description: "AI can homogenize ideas. Does it miss valuable human ideas, or simply avoid low-quality ones? Our findings show that human ideas in AI’s semantic blind spots can be just as creative, high-quality, and effective.",
      },
      {
        publicationTitle: "Governing AI's Common Novelty to Sustain Scientific Innovation",
        title: "Governing AI for scientific innovation",
        description: "How can AI governance sustain scientific innovation in the face of AI’s common novelty?",
      },
      {
        publicationTitle: "The Persistence of Self-Preference Bias in LLM Evaluations of Creativity",
        title: "LLMs as creativity evaluators",
        description: "Whether language models judge creative work neutrally or retain preferences for their own outputs.",
      },
      {
        publicationTitle: "The Early Prediction Model of Student Performance Based on Deep Neural Network Using Massive LMS Log Data",
        title: "Predicting student performance",
        description: "Using deep learning on large-scale LMS logs to flag students who may struggle early in a course.",
      },
      {
        publicationTitle: "Development and Application of an AI-Powered Adaptive Course Recommender System in Higher Education: An Example from K University",
        title: "AI course recommendation",
        description: "Building and testing an adaptive AI system that recommends courses to university students.",
      },
    ],
  },
  {
    id: "digital-wellbeing",
    title: "Digital well-being",
    subtitle: "When does technology support well-being—and when does stepping away help? I study these questions through longitudinal evidence, field interventions, and emerging mental-health technologies.",
    nextQuestion: "",
    projects: [
      {
        publicationTitle: "Social Technology Use and Life Satisfaction in a Five-Wave Panel Study of U.S. Adults",
        title: "Social technology and life satisfaction",
        description: "A five-wave panel study testing whether social technology use predicts changes in life satisfaction among U.S. adults.",
      },
      {
        publicationTitle: "Time-Specific Digital Detox Interventions: Effects and Effectiveness Among College Students",
        title: "Digital detox interventions",
        description: "Whether time-specific breaks from digital technology improve affect and well-being among college students.",
      },
      {
        publicationTitle: "The Promise and Peril of Mental Health Apps",
        title: "Mental health apps",
        description: "The promise and risks of mental health apps as tools for scalable psychological support.",
      },
      {
        publicationTitle: "Online learning performance and engagement during the COVID-19 pandemic: Application of the dual-continua model of mental health",
        title: "Online learning and mental health",
        description: "How students' mental health related to their engagement and performance in online learning during the pandemic.",
      },
    ],
  },
  {
    id: "mental-health",
    title: "Mental health",
    subtitle: "What shapes mental health, and how can we measure it well? I study risk factors, emotion, and the validity of mental health measures across populations.",
    nextQuestion: "",
    projects: [
      {
        publicationTitle: "Comparative analysis of sleep physiology using qualitative and quantitative criteria for insomnia symptoms",
        title: "Sleep and insomnia",
        description: "Comparing qualitative and quantitative criteria for insomnia through sleep physiology.",
      },
      {
        publicationTitle: "Childhood Maltreatment and Suicide Attempts in Major Depression and Bipolar Disorders in South Korea: A prospective Nationwide Cohort Study",
        title: "Childhood maltreatment and suicide risk",
        description: "A nationwide cohort study of childhood maltreatment and suicide attempts in mood disorders.",
      },
      {
        publicationTitle: "Development and validation of COVID-19 Impact Scale",
        title: "Measuring COVID-19's impact",
        description: "Developing and validating a scale of the pandemic's psychological impact.",
      },
      {
        publicationTitle: "A Validation of the Korean Version of Adolescent Positive Mental Health Scale",
        title: "Adolescent positive mental health",
        description: "Validating a Korean scale of positive mental health for adolescents.",
      },
      {
        publicationTitle: "A Validation Study of Mental Health Two-Factor Model: In a Sexual Minority Population",
        title: "Two-factor model of mental health",
        description: "Testing the two-factor model of mental health in a sexual minority population.",
      },
      {
        publicationTitle: "The Relationship Between Borderline Personality Features and Affective Responses to Altering Emotional Context",
        title: "Borderline features and emotion",
        description: "How borderline personality features relate to emotional responses when the emotional context shifts.",
      },
      {
        publicationTitle: "Online learning performance and engagement during the COVID-19 pandemic: Application of the dual-continua model of mental health",
        title: "Online learning and mental health",
        description: "How students' mental health related to their engagement and performance in online learning during the pandemic.",
      },
      {
        publicationTitle: "The Promise and Peril of Mental Health Apps",
        title: "Mental health apps",
        description: "The promise and risks of mental health apps as tools for scalable psychological support.",
      },
    ],
  },
  {
    id: "culture-personality",
    title: "Culture and personality",
    subtitle: "How do culture and personality shape how we see ourselves and others? I study self-image, self-presentation, and relationships across cultures and personality traits.",
    nextQuestion: "",
    projects: [
      {
        publicationTitle: "Relational Compartmentalization: How Culture Keeps Our Social Worlds Apart",
        title: "Relational compartmentalization",
        description: "How culture shapes whether people keep their different social circles apart.",
      },
      {
        publicationTitle: "The passion paradox: Passion is valued more in collectivistic societies",
        title: "The passion paradox",
        description: "Why passion is valued more in collectivistic societies.",
      },
      {
        publicationTitle: "High-stake self-presentation is culturally accented",
        title: "Culturally accented self-presentation",
        description: "How cultural background shapes the way people present themselves in high-stakes settings.",
      },
      {
        publicationTitle: "The Mirror of Mind: Visualizing Mental Representations of Self Through Reverse Correlation",
        title: "Visualizing self-image",
        description: "Using reverse correlation to make people's mental image of themselves visible.",
      },
      {
        publicationTitle: "The Relationship between Mental Representations of Self and Social Evaluation: Examining the Validity and Usefulness of Visual Proxies of Self-Image",
        title: "Self-image and social evaluation",
        description: "Whether visual proxies of self-image relate to how people are evaluated by others.",
      },
      {
        publicationTitle: "Study Examines Difference between Communal Narcissism and Altruism in Korean College Students Using Close-Other Reports",
        title: "Communal narcissism and altruism",
        description: "Telling communal narcissism apart from genuine altruism using reports from close others.",
      },
      {
        publicationTitle: "The Effects of Ego Depletion and Psychological Burden on Fatigue in Everyday Life: Focusing on Narcissism",
        title: "Narcissism and everyday fatigue",
        description: "How ego depletion and psychological burden relate to fatigue, depending on narcissism.",
      },
      {
        publicationTitle: "The Relationship Between Borderline Personality Features and Affective Responses to Altering Emotional Context",
        title: "Borderline features and emotion",
        description: "How borderline personality features relate to emotional responses when the emotional context shifts.",
      },
    ],
  },
] as const;

// --- FULL CV DATA ---

export const EDUCATION_DATA: CVEntry[] = [
    {
        period: "Aug. 2022 – May 2027 (Expected)",
        title: "Ph.D. Candidate in Psychology",
        institution: "Georgetown University",
        location: "Washington, DC",
        details: "Advisor: Kostadin Kushlev, Ph.D. & Adam Green, Ph.D. (Co-Advising)",
    },
    {
        period: "Aug. 2022 – May 2024",
        title: "Master of Public Policy (MPP)",
        institution: "Georgetown University",
        location: "Washington, DC",
        details: [
          "Thesis title: Homogenizing effect of large language model on creativity: An empirical comparison of human and ChatGPT writing"
        ]
    },
    {
        period: "Sep. 2015 – Feb. 2018",
        title: "M.A. in Clinical and Counseling Psychology",
        institution: "Korea University",
        location: "Seoul, Korea",
        details: [
            "Thesis title: The Effect of Implicit Attitude Toward a Partner on Relationship Satisfaction and Relational Conflict",
            "Advisor: Young-gun Ko, Ph.D."
        ]
    },
    {
        period: "Mar. 2009 – Feb. 2015",
        title: "B.A. in Psychology & B.A. in Science Technology Studies (Double Major)",
        institution: "Korea University",
        location: "Seoul, Korea",
    },
    {
        period: "Feb. 2014 – May 2014",
        title: "Exchange student in the School of Psychology",
        institution: "University of New South Wales",
        location: "Sydney, Australia",
    },
];

export const PUBLICATIONS_DATA: Publication[] = [
  {
    title: "Governing AI's Common Novelty to Sustain Scientific Innovation",
    authors: ["Kizilcec, R. F.", "Alvero, A. J.", "Johnson, D. R.", "Lucas, B.", "Moon, K.", "Rafner, J.", "Sherson, J.", "Yin, Y.", "& Green, A. E."],
    venue: "Under revision at Science",
    year: 2026,
    link: "#",
    abstract: "",
    tags: ["AI", "Creativity"],
  },
  {
    title: "Good human thinking populates AI's semantic blind spots",
    authors: ["Moon, K.", "Johnson, D. R.", "Kushlev, K.", "Kleinmintz, O.", "Lira, B.", "Viskontas, I.", "Kaufman, J. C.", "Beaty, R. E.", "Patel, N.", "Wenger, E.", "Duckworth, A. L.", "& Green, A. E."],
    coFirstAuthors: ["Moon, K.", "Johnson, D. R."],
    venue: "arXiv preprint",
    year: 2026,
    link: "https://arxiv.org/abs/2610.17324",
    abstract: "",
    tags: ["AI", "Creativity", "Semantic Diversity"],
    image: "/covers/figure_blind_spots_edge.png?v=20261115",
    imageKind: "figure",
  },
  {
    title: "Relational Compartmentalization: How Culture Keeps Our Social Worlds Apart",
    authors: ["Wu, J.", "English, A.", "Zhou, X.", "Xu, Y.", "Brooks, C.", "Moon, K.", "& Chenstsova-Dutton, Y."],
    venue: "Personality and Social Psychology Bulletin",
    year: 2026,
    link: "https://doi.org/10.1177/01461672251404548",
    abstract: "",
    tags: ["Culture", "Social Relationships"],
    image: "/covers/Wu_et_al.___Relational_Compartmentalization_How_Culture_Keeps_Our_Social_Worlds_Apart.png"
  },
    {
    title: "The Promise and Peril of Mental Health Apps",
    authors: ["Kushlev, K.", "Moon, K.", "Harris, H.", "& Falgoust, G."],
    venue: "Policy Insights from the Behavioral and Brain Sciences",
    year: 2025,
    link: "https://doi.org/10.1177/23727322251405255",
    abstract: "",
    tags: ["Digital Well-being", "Policy", "Mobile App"],
    image: "/covers/Kushlev_et_al.___2023___The_Promise_and_Peril_of_Mental_Health_Apps.png"
  },

  {
    title: "Homogenizing Effect of Large Language Models (LLMs) on Creative Diversity: An Empirical Comparison of Human and ChatGPT Writing",
    authors: ["Moon, K.", "Green, A. E.", "& Kushlev, K."],
    venue: "Computers in Human Behavior: Artificial Humans, 100207",
    year: 2025,
    link: "https://doi.org/10.1016/j.chbah.2025.100207",
    abstract: "",
    tags: ["LLMs", "Creativity", "AI", "Higher Ed"],
    image: "/covers/figure_homogenizing_creative_diversity.png",
    imageKind: "figure",
    mediaCoverage: [
      { label: "New York Times", href: "https://www.nytimes.com/2026/05/27/opinion/writing-creativity-ai.html" },
    ],
  },
  {
    title: "Time-Specific Digital Detox Interventions: Effects and Effectiveness Among College Students",
    authors: ["King, D.", "Moon, K.", "& Kushlev, K."],
    venue: "Technology, Mind, and Behavior, 6(3)",
    year: 2025,
    link: "https://doi.org/10.1037/tmb0000173",
    abstract: "",
    tags: ["Digital Detox", "Well-being", "Intervention"],
    image: "/covers/figure_digital_detox_affect_balance.png",
    imageKind: "figure",
    mediaCoverage: [
      { label: "New York Times", href: "https://www.nytimes.com/interactive/2026/06/11/well/summer-challenge-phone-digital-detox-sleep.html" },
    ],
  },
  {
    title: "Comparative analysis of sleep physiology using qualitative and quantitative criteria for insomnia symptoms",
    authors: ["Lee, R.", "Larson, O.", "Dhaliwal, S.", "Moon, K.", "Gerardy, B.", "de Chazal, P.", "& Gehrman, P."],
    venue: "Sleep, zsae301",
    year: 2025,
    link: "https://doi.org/10.1093/sleep/zsae301",
    abstract: "",
    tags: ["Clinical Psychology", "Sleep"],
    image: "/covers/Lee_et_al.___2025___Comparative_analysis_of_sleep_physiology_using_qualitative_and_quantitative_criteria_for_insomnia_sy.png"
  },
  {
    title: "Childhood Maltreatment and Suicide Attempts in Major Depression and Bipolar Disorders in South Korea: A prospective Nationwide Cohort Study",
    authors: ["Kim, S.", "Dunn, N.", "Moon, K.", "Casement, M.D.", "Nam, Y.", "Yeom, J.", "Cho, C.H.", "& Lee, H.J."],
    venue: "Journal of Affective Disorders",
    year: 2024,
    link: "https://doi.org/10.1016/j.jad.2024.06.012",
    abstract: "",
    tags: ["Clinical Psychology", "Mental Health"],
    image: "/covers/Kim_et_al.___2024___Childhood_maltreatment_and_suicide_attempts_in_major_depression_and_bipolar_disorders_in_South_Korea.png"
  },
  {
    title: "Study Examines Difference between Communal Narcissism and Altruism in Korean College Students Using Close-Other Reports",
    authors: ["Kim, H.", "Kim, J.", "Moon, K.", "Jeong, J.", "& Ko, Y.G."],
    venue: "Korean Journal of Clinical Psychology, 42(3), 82-93",
    year: 2023,
    link: "https://www.researchgate.net/publication/373979434",
    abstract: "",
    tags: ["Social Psychology", "Narcissism"],
    image: "/covers/figure_narcissism_altruism_path_model.png",
    imageKind: "figure"
  },
  {
    title: "The Relationship between Mental Representations of Self and Social Evaluation: Examining the Validity and Usefulness of Visual Proxies of Self-Image",
    authors: ["Kim, J.", "Moon, K.", "Kim, S.", "Kim, H.", "& Ko, Y. G."],
    venue: "Frontiers in Psychology, 13, 8361",
    year: 2023,
    link: "https://doi.org/10.3389/fpsyg.2022.937905",
    abstract: "",
    tags: ["Self-Image", "Mental Representation"],
    image: "/covers/figure_self_social_evaluation_standard_cis.png",
    imageKind: "figure"
  },
  {
    title: "Online learning performance and engagement during the COVID-19 pandemic: Application of the dual-continua model of mental health",
    authors: ["Kim, J.", "Moon, K.", "Lee, J.", "Jeong, Y.", "Lee, S.", "& Ko, Y. G."],
    venue: "Frontiers in psychology, 4228",
    year: 2022,
    link: "https://doi.org/10.3389/fpsyg.2022.932777",
    abstract: "",
    tags: ["Online Learning", "COVID-19", "Mental Health", "Higher Ed"],
    image: "/covers/figure_online_learning_performance_engagement.png",
    imageKind: "figure"
  },
  {
    title: "Development and validation of COVID-19 Impact Scale",
    authors: ["Min, H.", "Kim, J.", "Moon, K.", "et al."],
    venue: "BMC Psychol 10, 88",
    year: 2022,
    link: "https://doi.org/10.1186/s40359-022-00793-w",
    abstract: "",
    tags: ["Scale Development", "Clinical Psychology"],
    image: "/covers/Min_et_al.___2022___Development_and_validation_of_COVID_19_Impact_Scale.png"
  },
  {
    title: "The Early Prediction Model of Student Performance Based on Deep Neural Network Using Massive LMS Log Data",
    authors: ["Moon, K.", "Kim, J.", "& Lee, J."],
    venue: "Journal of the Korea Contents Association",
    year: 2021,
    link: "https://doi.org/10.5392/JKCA.2021.21.10.001",
    abstract: "",
    tags: ["Deep Learning", "Prediction Model", "Higher Ed"],
    image: "/covers/figure_early_prediction_dnn_algorithm.png",
    imageKind: "figure"
  },
  {
    title: "Development and Application of an AI-Powered Adaptive Course Recommender System in Higher Education: An Example from K University",
    authors: ["Lee, J.", "Moon, K.", "Han, S.", "Lee, S.", "Kwon, H.", "& Han, J."],
    venue: "Journal of Educational Technology",
    year: 2021,
    link: "https://doi.org/10.17232/KSET.37.2.267",
    abstract: "",
    tags: ["AI", "Education", "Recommender System", "Higher Ed"],
    image: "/covers/figure_ai_recommender_data_hub.png",
    imageKind: "figure"
  },
  {
    title: "The Mirror of Mind: Visualizing Mental Representations of Self Through Reverse Correlation",
    authors: ["Moon, K.", "Kim, S.", "Kim, J.", "Kim, H.", "& Ko, Y."],
    venue: "Frontiers in Psychology, 11, 1149",
    year: 2020,
    link: "https://doi.org/10.3389/fpsyg.2020.01149",
    abstract: "",
    tags: ["Reverse Correlation", "Self-Image"],
    image: "/covers/figure_mirror_of_mind_average_self_cis.png",
    imageKind: "figure"
  },
  {
    title: "The Relationship Between Borderline Personality Features and Affective Responses to Altering Emotional Context",
    authors: ["Kim, S.", "Moon, K.", "Kim, J.", "& Ko, Y."],
    venue: "Current Psychology",
    year: 2020,
    link: "https://doi.org/10.1007/s12144-020-01077-5",
    abstract: "",
    tags: ["Clinical Psychology", "Personality"],
    image: "/covers/Kim_et_al.___2022___The_relationship_between_borderline_personality_features_and_affective_responses_to_altering_emotion.png"
  },
  {
    title: "A Validation of the Korean Version of Adolescent Positive Mental Health Scale",
    authors: ["Kim, J.", "Moon, K.", "& Ko, Y."],
    venue: "Korean Journal of Health Psychology, 25(4), 823-834",
    year: 2020,
    link: "https://doi.org/10.17315/kjhp.2020.25.4.012",
    abstract: "",
    tags: ["Clinical Psychology"],
    image: "/covers/Kim_Jin_Young_et_al.___2020___A_Validation_of_the_Korean_Version_of_Adolescent_Positive_Mental_Health_Scale_NEW.png"
  },
  {
    title: "The Effects of Ego Depletion and Psychological Burden on Fatigue in Everyday Life: Focusing on Narcissism",
    authors: ["Lee, S.", "Moon, K.", "& Ko, Y."],
    venue: "Korean Journal of Clinical Psychology, 38(1), 60-69",
    year: 2019,
    link: "https://doi.org/10.15842/kjcp.2019.38.1.005",
    abstract: "",
    tags: ["Narcissism", "Ego Depletion"],
    image: "/covers/Lee_et_al.___2019___The_Effects_of_Ego_Depletion_and_Psychological_Burden_on_Fatigue_in_Everyday_Life__Focusing_on_Narc.png"
  },
  {
    title: "A Validation Study of Mental Health Two-Factor Model: In a Sexual Minority Population",
    authors: ["Back, I.", "Moon, K.", "& Ko, Y."],
    venue: "The Korean Journal of Woman Psychology, 24(4), 403-422",
    year: 2019,
    link: "https://doi.org/10.18205/kpa.2019.24.4.004",
    abstract: "",
    tags: ["Clinical Psychology"],
    image: "/covers/A_Validation_Study_of_Mental_Health_Two_Factor_Model_In_a_Sexual_Minority_Population.png"
  },
  {
    title: "The Link Between Diverse Words and Original Ideas Is Weakening in the AI-Era College Admissions",
    authors: ["Moon, K.", "Kushlev, K.", "Bank, A.", "Lira, B.", "Viskontas, I.", "Kaufman, J. C.", "Johnson, D. R.", "Duckworth, A. L.", "Green, A. E."],
    venue: "Invited revision at Nature Communications",
    year: 2026,
    link: "https://www.psyarxiv.org/jsz58",
    abstract: "",
    tags: ["AI", "Creativity", "Higher Ed"],
    image: "/covers/semantic_disjunction_word_sentence_document.png",
    imageKind: "figure",
    mediaCoverage: [
      { label: "CNN", href: "https://www.youtube.com/watch?v=KDg9Ay4Xrk8" },
      { label: "New York Times", href: "https://www.nytimes.com/2026/05/27/opinion/writing-creativity-ai.html" },
      { label: "Georgetown News", href: "https://www.georgetown.edu/news/ai-human-creativity-research/" },
    ],
    resourceLinks: [
      { label: "OSF", href: "https://osf.io/yd94z/" },
    ],
  },
  {
    title: "The Persistence of Self-Preference Bias in LLM Evaluations of Creativity",
    authors: ["Tabatabaeian, S.", "Moon, K.", "Johnson, D.", "Kay, M. S.", "& Green, A. E."],
    venue: "Proceedings of the Annual Meeting of the Cognitive Science Society, 48",
    year: 2026,
    link: "https://escholarship.org/content/qt6nk8f4xn/qt6nk8f4xn.pdf",
    abstract: "",
    tags: ["AI", "Creativity", "LLMs"],
    image: "/covers/figure_self_preference_bias_llm_evaluations.png",
    imageKind: "figure",
  },
  {
    title: "Social Technology Use and Life Satisfaction in a Five-Wave Panel Study of U.S. Adults",
    authors: ["Kushlev, K.", "Moon, K.", "Motyl, M.", "Fast, N. J.", "Schroeder, J."],
    coFirstAuthors: ["Kushlev, K.", "Moon, K."],
    venue: "Nature Human Behaviour",
    year: 2026,
    link: "https://rdcu.be/aK3B88v4KA3a",
    abstract: "",
    tags: ["Digital Well-being"],
    image: "/covers/figure_social_technology_life_satisfaction.png",
    imageKind: "figure",
    mediaCoverage: [
      { label: "Phys.org", href: "https://phys.org/news/2026-09-longitudinal-survey-evidence-social-tech.html" },
    ],
  },
  {
    title: "The passion paradox: Passion is valued more in collectivistic societies",
    authors: ["Wu, J.", "Brooks, C.", "Zhang, R.", "Yuan, J.", "Amormino, P.", "Moon, K.", "Green, A. E.", "Chentsova-Dutton, Y."],
    venue: "Submitted to Social Psychology of Education",
    year: 2026,
    link: "https://doi.org/10.31234/osf.io/pytsa_v2",
    abstract: "",
    tags: ["Culture", "Higher Ed"],
    resourceLinks: [
      { label: "OSF", href: "https://osf.io/v5jc9/" },
    ],
  },
  {
    title: "High-stake self-presentation is culturally accented",
    authors: ["Wu, J.", "Moon, K.", "Green, A. E.", "Chentsova-Dutton, Y."],
    venue: "Under review at Cultural Diversity & Ethnic Minority Psychology",
    year: 2026,
    link: "https://doi.org/10.31234/osf.io/upnq8_v1",
    abstract: "",
    tags: ["Culture", "Self-Image", "Higher Ed"],
    resourceLinks: [
      { label: "OSF", href: "https://osf.io/k3we5/" },
    ],
  }
];

export const MANUSCRIPTS_DATA: Manuscript[] = [
    {
        authors: ["Moon, K.", "Kushlev, K.", "Bank, A.", "Lira, B.", "Viskontas, I.", "Kaufman, J. C.", "Johnson, D. R.", "Duckworth, A. L.", "Green, A. E."],
        title: "The Link Between Diverse Words and Original Ideas Is Weakening in the AI-Era College Admissions.",
        status: "invited revision at Nature Communications",
        link: "https://www.psyarxiv.org/jsz58"
    },
    {
        authors: ["Wu, J.", "Brooks, C.", "Zhang, R.", "Yuan, J.", "Amormino, P.", "Moon, K.", "Green, A. E.", "Chentsova-Dutton, Y."],
        title: "The passion paradox: Passion is valued more in collectivistic societies",
        status: "under review",
        link: "https://doi.org/10.31234/osf.io/pytsa_v2"
    },
    {
        authors: ["Wu, J.", "Moon, K.", "Green, A. E.", "Chentsova-Dutton, Y."],
        title: "High-stake self-presentation is culturally accented",
        status: "under review",
        link: "https://doi.org/10.31234/osf.io/upnq8_v1"
    }
];

export const PATENTS_DATA: Patent[] = [
    {
        inventors: ["Green, A. E.", "Johnson, D. R.", "Kleinmintz, O. M.", "Moon, K.", "Liu, Y."],
        year: 2026,
        title: "Generative Diversity System and Method.",
        id: "Application Number: PCT/US2026/015181"
    },
    {
        inventors: ["Moon, K.", "Lee, J.", "Lee, S.", "Han, S.", "Kwon, H.", "Han, J.", "Kim, G.T."],
        year: 2022,
        title: "System and Method for Recommending Related Courses Based on Graph Data and Recording Medium for Performing the Same.",
        id: "Patent Number: 10-2557827"
    },
    {
        inventors: ["Moon, K.", "Lee, J.", "Lee, S.", "Han, S.", "Kwon, H.", "Han, J.", "Kim, G.T."],
        year: 2022,
        title: "System and Method for Integrated Recommendation of Learning Activities Based on Keywords of Interest Using Academic Domain Embedding and Recording Medium for Performing the Same.",
        id: "Patent Number: 10-2540417"
    },
    {
        inventors: ["Moon, K.", "Lee, J.", "Lee, S.", "Han, S.", "Kwon, H.", "Han, J.", "Kim, G.T."],
        year: 2021,
        title: "System and Method for Recommendation Major Based on Keywords of Interests by Users and Computer Program for the Same.",
        id: "Patent Number: 10-2691360"
    },
    {
        inventors: ["Kim, G.T.", "Moon, K.", "Han, J.", "Kwon, H.", "Lee, S.", "Lee, J.", "Han, S."],
        year: 2021,
        title: "System and Method for Recommendation of Course Based on Course Similarity and Computer Program for the Same.",
        id: "Patent Number: 10-2375755"
    },
    {
        inventors: ["Lee, J.", "Moon, K.", "Han, S.", "Kwon, H.", "Han, J.", "Kim, G.T."],
        year: 2022,
        title: "Major Recommendation System and Major Recommendation Method Using Relationship-Based Knowledge Graph Embedding.",
        id: "Application Number: 10-2022-0028171"
    }
];

export const CONFERENCE_PRESENTATIONS_DATA: ConferenceCategory[] = [
    {
        category: "Conference Talks & Data Blitz",
        items: [
            { authors: ["Moon, K.", "Kushlev, K.", "Bank, A.", "Lira, B.", "Viskontas, I.", "Kaufman, J. C.", "Johnson, D. R.", "Duckworth, A. L.", "Green, A. E."], date: "2026, June 1-3", title: "The Creative Link Between Words and Ideas is Weakening in the AI Era.", conference: "Annual Conference of the Society for the Neuroscience of Creativity (SfNC)", location: "Philadelphia, PA." },
            { authors: ["Moon, K.", "Johnson, D.", "Beaty, R. E.", "Kushlev, K.", "Patterson, J. D.", "Green, A. E."], date: "2025, March 13-15", title: "AI Creativity Assessment and AI-driven Homogenization in College Admissions.", conference: "Annual Conference of The Society for the Psychology of Aesthetics, Creativity, and the Arts (Division 10 of the American Psychological Association)", location: "New Haven, CT." },
            { authors: ["Moon, K.", "Kushlev, K.", "Patterson, J. D.", "Beaty, R. E.", "Green, A. E."], date: "2024, April 11-12", title: "A Computational Approach to Creativity: Fostering Success and Equity in College Admissions.", conference: "Annual Conference of the Society for the Neuroscience of Creativity (SfNC)", location: "Toronto, Canada" },
            { authors: ["Moon, K.", "Patterson, J. D.", "Kushlev, K.", "Beaty, R. E.", "Green, A. E."], date: "2024, February 8", title: "A Computational Approach to Creativity: Fostering Success and Equity in College Admissions.", conference: "The Computational Social Psychology Preconference at the Annual Convention of the Society for Personality and Social Psychology", location: "San Diego, CA" },
            { authors: ["Kushlev, K.", "Castelo, N.", "King, D.", "Moon, K.", "Ward, A.", "Esterman, M.", "Reiner, P.", "Simon-Thomas, E., Wetchler, E., Heintzelman, S. J., & Layous, K."], date: "2025, February 20-22", title: "Does digital detox improve wellbeing? Insights from three field experiments.", conference: "Annual Meeting of the Society of Personality and Social Psychology", location: "Denver, CO." },
            { authors: ["Kleinmintz, O.", "Moon, K.", "Kushlev, K.", "Patterson, J. D.", "Beaty, R. E., Green, A. E."], date: "2023, Dec. 15", title: "Using Creativity to Select the Next Generation of College Students: A Computational Approach.", conference: "The International Society for the Study of Creativity and Innovation (ISSCI)", location: "virtual." },
            { authors: ["Kushlev, K.", "Moon, K.", "Green, A. E."], date: "2024, February 8-10", title: "Does ChatGPT promote or hinder human creativity?", conference: "Annual Convention of the Society for Personality and Social Psychology", location: "San Diego, CA." },
            { authors: ["Moon, K."], date: "2020", title: "The Impact of COVID-19 on Quality Education: Focusing on Socio-economic Disparity in Online Learning.", conference: "Oral presentation at the 3rd K.U. Innovation Forum", location: "Seoul, Republic of Korea" },
            { authors: ["Lee, J.", "Moon, K.", "Lee, S.", "Han, S.", "Han, J., & Kwon, H."], date: "2019", title: "Convergence in University Interdisciplinary Education.", conference: "Oral presentation at 2019 Korea Academy of Complexity Studies", location: "Seoul, Republic of Korea" },
            { authors: ["Park, K.", "Jung, S.", "Moon, K.", "Pyo, S., & Choi, K."], date: "2016", title: "Empirically Supported Treatments in Korea.", conference: "The 2016 Spring Conference of Korean Clinical Psychology Association", location: "Chuncheon, Korea" },
        ]
    },
    {
        category: "Posters",
        items: [
            { authors: ["Moon, K.", "Kushlev, K.", "Bank, A.", "Lira, B.", "Viskontas, I.", "Kaufman, J. C.", "Johnson, D. R.", "Duckworth, A. L.", "Green, A. E."], date: "2026, February 27", title: "LLM-Era College Admissions Essays Exhibit Paradoxical Semantic Trends.", conference: "Annual Convention of the Society for Personality and Social Psychology (SPSP)", location: "Chicago, IL." },
            { authors: ["Kahn, J.", "King, D.", "Moon, K.", "Kushlev, K."], date: "2026, February 26", title: "Digital detox: Effective or inconsequential?", conference: "Psychology of Media and Technology Preconference at the Annual Convention of the Society for Personality and Social Psychology (SPSP)", location: "Chicago, IL." },
            { authors: ["Moon, K.", "Kushlev, K.", "Patterson, J. D.", "Beaty, R. E.", "Green, A. E."], date: "2024, April 13-16", title: "A Computational Approach to Creativity: Fostering Success and Equity in College Admissions.", conference: "Annual Meeting of the Cognitive Neuroscience Society (CNS)", location: "Toronto, Canada." },
            { authors: ["Moon, K.", "Kronthal, E.", "Green, A. E.", "Kushlev, K."], date: "2024, April 11-12", title: "Human-Generated Content Achieves More Divergence in Aggregate than LLM-Generated Content: An Empirical Comparison of Human and ChatGPT Creativity.", conference: "Annual Conference of the Society for the Neuroscience of Creativity (SfNC)", location: "Toronto, Canada" },
            { authors: ["Moon, K.", "Kronthal, E.", "Green, A. E.", "Kushlev, K."], date: "2024, February 8-10", title: "Does ChatGPT promote or hinder human creativity?", conference: "Annual Convention of the Society for Personality and Social Psychology", location: "San Diego, CA." },
            { authors: ["Kim, S.", "Dunn, N.", "Moon, K.", "Casement, M.", "Yeom, J., Lee, H."], date: "2023, July 15", title: "The Longitudinal Relationship Between Childhood Trauma and Suicide Attempts Among Patients with Early Mood Disorders in South Korea.", conference: "2023 APA Division 45 Research Conference", location: "San Diego, CA." },
            { authors: ["Moon, K.", "Lee, S.", "Ko, Y.G., & Kushlev, K."], date: "2023, May 25-28", title: "Benefits of happiness on learning: Emotional well-being predicts GPA and online learning engagement during COVID-19.", conference: "The 2023 APS Annual Convention", location: "Washington, D.C., USA." },
            { authors: ["Moon, K.", "Lee, S.", "Ko, Y.G., & Kushlev, K."], date: "2023, Feb. 23", title: "Does happiness benefit learning? Emotional well-being predicts GPA and online learning engagement during COVID-19.", conference: "Happiness and Well-Being Preconference at the Annual Convention of the Society for Personality and Social Psychology", location: "Atlanta, GA." },
            { authors: ["Kim, S.", "Kim, J.", "Moon, K.", "Kang, W., Ko, Y."], date: "2021", title: "The Relationship between Meta-emotion and Mental Health.", conference: "The 2021 Spring Conference of Korean Clinical Psychology Association", location: "Seoul, South Korea" },
            { authors: ["Kim, D.", "Shin, W.", "Han., K.", "Lee, J.", "Moon, K.", "Lee, S.", "Han, S., Han, S."], date: "2020", title: "A system for recommending university liberal arts courses using collaborative filtering.", conference: "Short Paper at the 2020 Fall Conference of Korean Institute of Industrial Engineers", location: "Seoul, South Korea" },
            { authors: ["Kim, H.", "Moon, K.", "Kim, J., & Ko, Y."], date: "2020", title: "The Relationship Between Communal Narcissism and Altruism.", conference: "The 2020 Fall Conference of Korean Clinical Psychology Association", location: "Virtual" },
            { authors: ["Kim, J.", "Moon, K.", "Kim, S., & Ko, Y."], date: "2020", title: "Clinical Usefulness of Visualizing Mental Representations of Self through Reverse Correlation Method to Assess Depression and Anxiety.", conference: "The 2020 APS Annual Convention, Virtual Poster Showcase", location: "Virtual" },
            { authors: ["Kim, J.", "Moon, K.", "Park, J., Kim, S., & Ko., Y."], date: "2020", title: "The Relationship Between Mental Health and Belongingness Orientation of the Homeless.", conference: "The 2020 Spring Conference of Korean Clinical Psychology Association", location: "Virtual" },
            { authors: ["Moon, K.", "& Ko, Y."], date: "2018", title: "Facial Expression Accommodation Predicts Quality and Durability of Romantic Relationships.", conference: "The 30th APS Annual Convention", location: "San Francisco, CA. U.S." },
            { authors: ["Moon, K.", "Kim, H.", "Kim, S.", "Lee, C., & Ko, Y."], date: "2017", title: "Validation Study of the Korean version of the Balanced Index of Psychological Mindedness.", conference: "The 2017 Fall Conference of Korean Clinical Psychology Association", location: "Seoul, South Korea" },
        ]
    }
];

export const HONORS_AWARDS_DATA: AwardCategory[] = [
    {
        category: "Graduate",
        items: [
            { period: "2025", title: "Fellow in NSF-funded Summer Institute for Social and Personality Psychology (SISPP), Northwestern University", details: "Completed two weeks of training in Culture and Social-Personality Processes: Concepts, Methods, and Implications, led by Dr. Heejung Kim and Dr. Dov Cohen." },
            { period: "2023 - 2025", title: "Georgetown Psychology Conference Travel Grant" },
            { period: "2022 – present", title: "Ph.D. Fellowship, Georgetown University", details: "Full tuition and stipend" },
            { period: "2021", title: "Fulbright Scholarship (Offered, Declined)", details: "Principal Candidate for the 2022 Fulbright Graduate Student Program Award" },
            { period: "2015 – 2017", title: "Korea University Research Assistance Scholarship", details: "Full tuition for 4 semesters" },
        ]
    },
    {
        category: "Undergraduate",
        items: [
            { period: "2014", title: "(Merit-Based) Korea University Alumni Scholarships", details: "Full tuition -- Selected as 1 of 177 students at Korea University" },
            { period: "2013 Fall", title: "(Merit-Based) Choonpha Hwangchungha Scholarships", details: "Full tuition -- Selected as 1 of 6 students at Korea University" },
            { period: "2013 Spring", title: "(Merit-Based) Sung Ryun Scholarships", details: "Full tuition -- Selected as 1 of 65 students nationwide in South Korea" },
            { period: "2012, 2014", title: "(Merit-Based) Korea University Study Scholarships", details: "$1000 -- Awarded for high academic achievement." },
            { period: "2009", title: "(Merit-Based) Korea University Honors Scholarships", details: "35% of tuition -- Awarded for students in the top 5% of GPA in the Department." },
            { period: "2009 – 2014", title: "Korea University Semester High Honors", details: "Awarded for achieving higher GPAs (over 4.0 out 4.5), for 5 semesters" },
        ]
    }
];

export const RESEARCH_EXPERIENCE_DATA: CVEntry[] = [
    { period: "Jan. 2023 – Present", title: "Graduate Researcher", institution: "Laboratory for Relational Cognition – Georgetown University", details: "PI: Dr. Adam Green", link: "https://cng.georgetown.edu/" },
    { period: "Aug. 2022 – Present", title: "Graduate Researcher", institution: "Happy Tech Lab – Georgetown University", details: "PI: Dr. Kostadin Kushlev", link: "https://www.kushlev.com/lab" },
    { period: "Feb. 2019 – Sep. 2019", title: "Clinical Researcher", institution: "Student Counseling Center – Korea University" },
    { period: "Feb. 2019 – Sep. 2019", title: "Post-Master Research Associate", institution: "Mentoring Counseling Center – Korea University" },
    { period: "Sep. 2015 – Feb. 2018", title: "Master Student Researcher", institution: "The Happiness Lab – Korea University", details: "PI: Dr. Young-gun Ko" },
];

export const PROFESSIONAL_EXPERIENCE_DATA: CVEntry[] = [
    { period: "Oct. 2022 – Present", title: "Graduate Research Affiliate", institution: "Office of Assessment and Decision Support – Georgetown University", link: "https://oads.georgetown.edu/" },
    { period: "Jan. 2026 – Aug. 2026", title: "Consultant", institution: "Hupside", link: "https://www.hupside.com/" },
    { period: "Oct. 2019 – Feb. 2022", title: "Data Scientist", institution: "Data Hub Team, Office of Digital Information – Korea University" },
];

export const TEACHING_EXPERIENCE_DATA: CVEntry[] = [
    { period: "July 2026", title: "Human vs. AI: Analyzing Generative Diversity Using Semantic Embeddings – Workshop Instructor", institution: "University of Warwick", details: "Led a hands-on computational workshop where participants used semantic embeddings to map human and AI-generated response spaces and analyze generative diversity.", link: WARWICK_WORKSHOP_MATERIAL_URL, links: WARWICK_WORKSHOP_LINKS },
    { period: "Fall 2025", title: "AI & Data-Driven Psychology – Instructor of Record", institution: "Georgetown University", details: "Sole course designer; full enrollment (15 students); student evaluation: 4.86/5.", link: "https://docs.google.com/document/d/1u_52wXFUYPBY2xTKSl6iXBSoQxhcAYsv/edit?usp=sharing&ouid=114722874428676194609&rtpof=true&sd=true" },
    { period: "Spring 2025", title: "Digital Well-being – Teaching Tutorials", institution: "Georgetown University", details: "Connected research on everyday technology use with practical questions about attention, habits, and well-being." },
    { period: "Fall 2024", title: "Social Psychology – Teaching Fellow", institution: "Georgetown University" },
    { period: "Spring 2024", title: "Physiological Psychology – Teaching Fellow", institution: "Georgetown University" },
    { period: "Fall 2023", title: "Research Methods & Statistics – Recitation Instructor", institution: "Georgetown University" },
    { period: "Spring 2023", title: "Psychological Disorders – Teaching Fellow", institution: "Georgetown University" },
    { period: "Spring 2017 – 2019", title: "Life Designing and Self Understanding – Co-Instructor", institution: "Korea University" },
    { period: "2018 – 2020", title: "R Programming and Advanced Statistics Workshops – Main Instructor", institution: "Workshop Hosting" },
];

export const PROFESSIONAL_SKILLS_DATA: Skill[] = [
    { category: "Data Tools", list: "R, Python, SQL, JavaScript, Linux, Git, MATLAB" },
    { category: "Statistical Software", list: "SPSS, Stata, Mplus, jamovi" },
    { category: "Statistical Modeling", list: "Bayesian modeling, econometrics, structural equation modeling (SEM; RI-CLPM, APIM, factor analysis), multilevel modeling, generalized linear models, bootstrapping, micro-simulation" },
    { category: "AI & Computational Modeling", list: "Large language models (LLMs; prompt engineering, fine-tuning, transformer models, AI agents), classical NLP, deep learning, predictive modeling, time-series modeling, dimensionality reduction, graph analytics, recommender systems" },
    { category: "Visualization", list: "R Shiny, Plotly/Dash, Gephi, Tableau, Power BI" },
    { category: "Languages", list: "Korean (native), English (fluent), Japanese (intermediate)" },
];

// FIX: Add empty TEACHING_DATA to resolve import error in Teaching.tsx
export const TEACHING_DATA: TeachingCourse[] = [];


// --- DATA FOR MAIN PAGE ---

export const CV_DATA: CVSection[] = [
    {
        title: "Education",
        items: [
            { period: "2022 - 2027 (Exp.)", title: "Ph.D. in Psychology", institution: "Georgetown University" },
            { period: "2022 - 2024", title: "Master of Public Policy (MPP)", institution: "Georgetown University" },
            { period: "2015 - 2018", title: "M.A. in Clinical and Counseling Psychology", institution: "Korea University" },
            { period: "2009 - 2015", title: "B.A. in Psychology & Science Technology Studies", institution: "Korea University" },
        ]
    },
    {
        title: "Selected Research Experience",
        items: [
            { period: "Jan 2023 - Present", title: "Graduate Researcher", institution: "Laboratory for Relational Cognition – Georgetown University (PI: Dr. Adam Green)" },
            { period: "Aug 2022 - Present", title: "Graduate Researcher", institution: "Happy Tech Lab – Georgetown University (PI: Dr. Kostadin Kushlev)" },
            { period: "Feb 2019 - Sep 2019", title: "Clinical Researcher", institution: "Student Counseling Center – Korea University" },
        ]
    },
    {
        title: "Selected Teaching Experience",
        items: [
            { period: "July 2026", title: "Human vs. AI: Analyzing Generative Diversity Using Semantic Embeddings – Workshop Instructor", institution: "University of Warwick" },
            { period: "Fall 2025", title: "AI & Data-Driven Psychology – Instructor of Record", institution: "Georgetown University" },
            { period: "Spring 2025", title: "Digital Well-being – Teaching Tutorials", institution: "Georgetown University" },
            { period: "Fall 2024", title: "Social Psychology – Teaching Fellow", institution: "Georgetown University" },
        ]
    },
    {
        title: "Selected Honors & Awards",
        items: [
            { period: "2025", title: "Fellow in NSF-funded Summer Institute for Social and Personality Psychology (SISPP), Northwestern University" },
            { period: "2022 - present", title: "Ph.D. Fellowship, Georgetown University", institution: "Full tuition and stipend" },
            { period: "2021", title: "Fulbright Scholarship (Offered, Declined)", institution: "Principal Candidate for the 2022 Fulbright Graduate Student Program Award" },
            { period: "2015 - 2017", title: "Korea University Research Assistance Scholarship" },
        ]
    }
];

export const BLOG_DATA: BlogPost[] = [
  {
    eyebrow: "Presentation",
    title: "Semantic disjunction at Psychology of Technology 2026",
    date: "November 7, 2026",
    summary: "On November 7, I presented “Semantic disjunction: How generative AI makes individual work appear more creative while narrowing the diversity of human ideas” in the Datablitz session at the Psychology of Technology Conference at UC Berkeley’s Haas School of Business.",
    link: "https://www.psychoftech.org/2026-conference",
    image: "https://images.squarespace-cdn.com/content/v1/58dd832137c58106c9c86f71/60b68532-84bd-43b2-9c55-28fb7fd462e2/Conference%2Bimage.png?format=750w",
    imageAlt: "Psychology of Technology 2026 conference at UC Berkeley",
  },
  {
    eyebrow: "Preprint",
    title: "New preprint: Good human thinking populates AI’s semantic blind spots",
    date: "October 14, 2026",
    summary: "AI can homogenize ideas. Does it miss valuable human ideas, or simply avoid low-quality ones? Our findings show that human ideas in AI’s semantic blind spots can be just as creative, high-quality, and effective.",
    link: "https://arxiv.org/abs/2610.17324",
    image: "/covers/figure_blind_spots_edge.png?v=20261115",
    imageAlt: "EDGE components illustrated across human and AI responses in three tasks",
  },
  {
    eyebrow: "Fellowship",
    title: "Selected for Georgetown’s inaugural AI Fellows Program",
    date: "October 12, 2026",
    summary: "As an AI fellow, I'll work to integrate AI tools into classroom activities and coursework.",
    link: "https://www.georgetown.edu/artificial-intelligence/ai-fellows/",
    image: "/updates/georgetown-wordmark.jpg",
    imageAlt: "Georgetown University wordmark",
    imageFit: "contain",
  },
  {
    eyebrow: "Paper",
    title: "Social Technology Use and Life Satisfaction in a Five-Wave Panel Study of U.S. Adults",
    date: "August 28, 2026",
    summary: "Kosta and I are co-first authors on this paper, now published in Nature Human Behaviour.",
    link: "https://rdcu.be/aK3B88v4KA3a",
    image: "https://media.springernature.com/full/nature-cms/uploads/product/nathumbehav/header-e3536822626c69ce82d4c250369d92d9.svg",
    imageAlt: "Nature Human Behaviour journal logo"
  },

  {
    eyebrow: "Workshop",
    title: "Human vs. AI: Analyzing Generative Diversity Using Semantic Embeddings",
    date: "July 2026",
    summary: "At Warwick, I led a hands-on computational workshop where participants used semantic embeddings to map human and AI-generated response spaces and analyze generative diversity.",
    link: WARWICK_WORKSHOP_MATERIAL_URL,
    links: WARWICK_WORKSHOP_LINKS,
    image: "https://dam.assets.warwick.ac.uk/images/assets/header_wordmark_146x39.svg/Zz0yYjhiNTU5MjRhY2ExMWYwYjlkOTRlYzRjNDI3ZDU1Yg==",
    imageAlt: "University of Warwick wordmark"
  },

  {
    eyebrow: "Media",
    title: "Our research on AI and creativity featured on CNN",
    date: "June 2, 2026",
    summary: "My advisor, Adam E. Green, discussed our research on AI-era college admissions essays on CNN’s Quest Means Business.",
    link: "https://www.youtube.com/watch?v=KDg9Ay4Xrk8",
    links: [
      { label: "Watch on CNN", href: "https://www.youtube.com/watch?v=KDg9Ay4Xrk8" },
    ],
  },

  {
    eyebrow: "Conference",
    title: "The Creative Link Between Words and Ideas is Weakening in the AI Era",
    date: "June 1, 2026",
    summary: "I presented this work at SfNC2026: Liberty to Create in Philadelphia.",
    link: "https://www.tsfnc.org/sfnc2026-liberty-to-create-speaker-program",
    image: "https://images.squarespace-cdn.com/content/v1/5e59499653df9c045ea75fd2/810648d4-b294-4e73-8391-4c41d19c220a/Copy+of+SfNC2026+Square.gif?format=750w",
    imageAlt: "SfNC2026 Liberty to Create event thumbnail"
  },

  {
    eyebrow: "Media",
    title: "What 370,000 College Essays Tell Us About A.I.'s Effects on Creativity",
    date: "May 27, 2026",
    summary: "The New York Times featured two of my first-authored papers on AI-era creativity.",
    link: "https://www.nytimes.com/2026/05/27/opinion/writing-creativity-ai.html",
    links: [
      { label: "New York Times", href: "https://www.nytimes.com/2026/05/27/opinion/writing-creativity-ai.html" },
      { label: "Georgetown News", href: "https://www.georgetown.edu/news/ai-human-creativity-research/" },
    ],
    image: "https://static01.nyt.com/images/2026/05/27/opinion/27winthrop/27winthrop-facebookJumbo.jpg",
    imageAlt: "New York Times link preview image for the AI and creativity guest essay"
  },

  {
    eyebrow: "Paper",
    title: "How culture can keep social worlds apart",
    date: "January 18, 2026",
    summary: "A new PSPB paper looks at how culture can quietly shape the way our relationships stay separated or overlap.",
    link: "https://doi.org/10.1177/01461672251404548"
  },


  {
    eyebrow: "Feature",
    title: "A closer look at our AI and creativity work",
    date: "October 10, 2025",
    summary: "The Hoya featured our lab and some of the bigger questions we are asking about creativity in the age of AI.",
    link: "https://thehoya.com/science/lab-spotlight-green-lab-explores-benefits-of-creativity-impacts-of-ai/"
  },

  {
    eyebrow: "Paper",
    title: "Do LLMs narrow creative diversity?",
    date: "September 1, 2025",
    summary: "This paper compares human and ChatGPT writing and asks what may get flattened when many people rely on the same model.",
    link: "https://doi.org/10.1016/j.chbah.2025.100207"
  },

  {
    eyebrow: "Grant",
    title: "New support for AI and creativity research",
    date: "December 5, 2024",
    summary: "A new NSF-supported project is helping us study how AI might expand, narrow, or redirect human creativity.",
    link: "https://thehoya.com/news/campus-life/gu-professors-research-team-receives-2-5-million-grant/"
  }




];

export const HIGHLIGHTED_UPDATE_TITLES = [
  'Semantic disjunction at Psychology of Technology 2026',
  'New preprint: Good human thinking populates AI’s semantic blind spots',
  'Selected for Georgetown’s inaugural AI Fellows Program',
  'Social Technology Use and Life Satisfaction in a Five-Wave Panel Study of U.S. Adults',
  'Human vs. AI: Analyzing Generative Diversity Using Semantic Embeddings',
  'Our research on AI and creativity featured on CNN',
  "What 370,000 College Essays Tell Us About A.I.'s Effects on Creativity",
] as const;

// --- EDITABLE CONTENT ENDS HERE ---

// Featured work shown above Publications. Question and finding are short, plain-language summaries;
// image overrides the publication figure when a different one tells the story better.
export const FEATURED_WORK = [
  {
    publicationTitle: "The Link Between Diverse Words and Original Ideas Is Weakening in the AI-Era College Admissions",
    label: "Semantic disjunction",
    question: "Do more diverse words still mean more original ideas in the AI era?",
    finding: "In college admissions essays, the link between diverse wording and original ideas has weakened since generative AI arrived.",
  },
  {
    publicationTitle: "Good human thinking populates AI's semantic blind spots",
    label: "AI's blind spots",
    question: "When AI misses some human ideas, is it missing good ones or just avoiding weak ones?",
    finding: "Human ideas in AI's semantic blind spots are just as creative, high-quality, and effective as the ideas AI does produce.",
  },
  {
    publicationTitle: "Homogenizing Effect of Large Language Models (LLMs) on Creative Diversity: An Empirical Comparison of Human and ChatGPT Writing",
    label: "Diversity loss",
    image: "/covers/figure_homogenizing_diversity_growth_rate.png",
    question: "If many people write with the same model, what happens to the collective pool of ideas?",
    finding: "Using the diversity growth rate, we found that each additional human essay adds more new ideas than each additional GPT-4 essay, and the gap widens as more essays accumulate.",
  },
  {
    publicationTitle: "Social Technology Use and Life Satisfaction in a Five-Wave Panel Study of U.S. Adults",
    label: "Social technology",
    question: "Does using social technology change how satisfied people are with their lives over time?",
    finding: "Following U.S. adults across five waves, we separate within-person changes in social technology use from stable differences between people to test whether use predicts later life satisfaction.",
  },
] as const;
