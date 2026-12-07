export type Course = {
  level: string;
  title: string;
  shortTitle: string;
  description: string;
  audience: string;
  topics: string[];
  outcome: string;
  label: string;
};
export const japaneseLanguageCourses: Course[] = [
  {
    level: "N5",
    title: "Foundation Japanese",
    shortTitle: "JLPT N5",
    label: "YOUR FIRST STEP",
    description:
      "Start from zero. Build a strong foundation in the language and discover the joy of your first Japanese conversation.",
    audience: "Complete beginners. No previous Japanese study is needed.",
    topics: [
      "Hiragana & katakana",
      "Essential vocabulary & basic kanji",
      "Core grammar patterns",
      "Everyday conversation",
      "Reading & listening fundamentals",
      "An introduction to Japanese culture",
    ],
    outcome:
      "Understand simple expressions, introduce yourself, and build the foundation for N4 study.",
  },
  {
    level: "N4",
    title: "Everyday Japanese",
    shortTitle: "JLPT N4",
    label: "KEEP THE CONVERSATION GOING",
    description:
      "Connect what you know. Expand your vocabulary and grow more comfortable using Japanese in everyday situations.",
    audience:
      "Learners who have completed N5 or have equivalent foundational knowledge.",
    topics: [
      "Expanded vocabulary & kanji",
      "Elementary grammar",
      "Reading comprehension",
      "Listening in everyday situations",
      "Practical speaking exercises",
      "Review & exam practice",
    ],
    outcome:
      "Read familiar everyday material and follow simple conversations while preparing to progress to N3.",
  },
  {
    level: "N3",
    title: "Confident Japanese",
    shortTitle: "JLPT N3",
    label: "GO A LITTLE FURTHER",
    description:
      "Find your voice. Bridge the gap to intermediate Japanese for richer conversations, further study, and working life.",
    audience:
      "Learners with N4 knowledge who are ready to move into intermediate Japanese.",
    topics: [
      "Intermediate grammar",
      "Broader vocabulary & kanji",
      "Longer reading passages",
      "Listening comprehension",
      "Practical & workplace communication",
      "Exam-focused exercises",
    ],
    outcome:
      "Develop intermediate comprehension and express yourself in a wider range of everyday situations.",
  },
];
export const preparationCourses: Course[] = [
  {
    level: "JLPT",
    title: "JLPT Preparation",
    shortTitle: "JLPT preparation",
    label: "PREPARE WITH PURPOSE",
    description:
      "Turn your knowledge into an exam plan with structured review, practice questions, and focused language work.",
    audience:
      "Learners preparing for the Japanese-Language Proficiency Test at N5, N4, or N3.",
    topics: [
      "Grammar review",
      "Vocabulary & kanji revision",
      "Reading strategies",
      "Listening exercises",
      "Timed practice",
      "Review of areas for improvement",
    ],
    outcome:
      "Know which skills need attention and approach your chosen JLPT level with a structured study plan.",
  },
  {
    level: "JFT",
    title: "JFT-Basic Preparation",
    shortTitle: "JFT-Basic enquiry",
    label: "JAPANESE FOR DAILY LIFE",
    description:
      "Explore preparation for Japanese communication in everyday situations, with a focus on the JFT-Basic format.",
    audience:
      "Learners interested in JFT-Basic. Contact the institute to discuss preparation availability.",
    topics: [
      "Script & vocabulary",
      "Conversation & expression",
      "Listening comprehension",
      "Reading comprehension",
      "Everyday scenarios",
      "Test-format familiarisation",
    ],
    outcome:
      "Understand the exam’s areas of study and the language skills to work on before taking the test.",
  },
  {
    level: "SSW",
    title: "SSW & Skills Preparation",
    shortTitle: "SSW pathway enquiry",
    label: "CONNECT LANGUAGE WITH WORK",
    description:
      "Explore the language and sector-specific preparation relevant to a Specified Skilled Worker pathway.",
    audience:
      "Learners considering work in Japan. Ask about current sector and preparation options.",
    topics: [
      "Workplace vocabulary",
      "Sector-specific language",
      "Skills assessment overview",
      "Safety & communication",
      "Interview preparation",
      "Workplace etiquette",
    ],
    outcome:
      "Identify the language and skills preparation relevant to your intended sector. Employment and visa eligibility are assessed separately.",
  },
  {
    level: "TITP",
    title: "TITP & Japan Readiness",
    shortTitle: "TITP pathway enquiry",
    label: "UNDERSTAND THE NEXT STEP",
    description:
      "Discuss language learning and cultural preparation for technical training and daily life in Japan.",
    audience:
      "Learners exploring a technical training route. Ask about current pathway requirements and availability.",
    topics: [
      "Everyday Japanese",
      "Workplace expressions",
      "Cultural expectations",
      "Practical communication",
      "Interview practice",
      "Living in Japan",
    ],
    outcome:
      "Build an informed language preparation plan and confirm current requirements before making an application.",
  },
  {
    level: "会話",
    title: "Interview & Communication",
    shortTitle: "Interview & communication enquiry",
    label: "MAKE YOURSELF UNDERSTOOD",
    description:
      "Bring your Japanese into real situations, from introducing yourself in an interview to navigating a new workplace.",
    audience:
      "Learners seeking practical speaking support. Ask about sessions suited to your level.",
    topics: [
      "Self-introductions",
      "Interview question practice",
      "Polite expressions",
      "Role-play conversations",
      "Business etiquette",
      "Daily life & culture",
    ],
    outcome:
      "Identify ways to communicate more clearly and prepare for common interview and workplace conversations.",
  },
];
export const enquiryOptions = [
  "General enquiry",
  ...japaneseLanguageCourses.map((course) => course.shortTitle),
  ...preparationCourses.map((course) => course.shortTitle),
  "Study in Japan enquiry",
  "Documentation & visa guidance enquiry",
  "Class schedule enquiry",
];
