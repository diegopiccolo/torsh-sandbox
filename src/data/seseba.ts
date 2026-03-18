export type Stage = "getting-started" | "on-the-way" | "arriving";

export const STAGE_LABELS: Record<Stage, string> = {
  "getting-started": "Getting Started",
  "on-the-way": "On the Way",
  arriving: "Arriving",
};

export const STAGE_COLORS: Record<Stage, string> = {
  "getting-started": "#FF7F30",
  "on-the-way": "#3DA8B6",
  arriving: "#57A84C",
};

export const STAGE_EMOJI: Record<Stage, string> = {
  "getting-started": "🌱",
  "on-the-way": "🚀",
  arriving: "🏆",
};

export interface LevelDescription {
  stage: Stage;
  description: string;
}

export interface Strategy {
  id: string;
  name: string;
  currentStage: Stage;
  levels: LevelDescription[];
}

export interface DomainSnapshot {
  month: string;
  score: number;
}

export interface Domain {
  id: string;
  name: string;
  stage: Stage;
  currentScore: number;
  previousScore: number;
  progress: number;
  history: DomainSnapshot[];
  strategies: Strategy[];
}

export const DOMAINS: Domain[] = [
  {
    id: "d1", name: "Gathering Information",
    stage: "on-the-way", currentScore: 3, previousScore: 2, progress: 60,
    history: [
      { month: "Oct", score: 1 }, { month: "Nov", score: 2 },
      { month: "Dec", score: 2 }, { month: "Jan", score: 3 },
      { month: "Feb", score: 3 }, { month: "Mar", score: 3 },
    ],
    strategies: [
      {
        id: "s1-1", name: "Home Language Assessment",
        currentStage: "on-the-way",
        levels: [
          { stage: "getting-started", description: "Teacher is aware of students' home languages but has not yet gathered formal data on language proficiency or use." },
          { stage: "on-the-way", description: "Teacher uses informal assessments and family conversations to learn about students' language abilities at home and school." },
          { stage: "arriving", description: "Teacher systematically collects and documents home language data, using it to inform instruction and grouping decisions." },
        ],
      },
      {
        id: "s1-2", name: "Family Background Surveys",
        currentStage: "on-the-way",
        levels: [
          { stage: "getting-started", description: "Teacher sends a generic intake form at the beginning of the year without bilingual-specific questions." },
          { stage: "on-the-way", description: "Teacher has developed culturally responsive surveys that ask about language use, cultural practices, and family goals." },
          { stage: "arriving", description: "Teacher regularly updates family profiles and uses the data to personalize learning experiences throughout the year." },
        ],
      },
      {
        id: "s1-3", name: "Observation of Language Use",
        currentStage: "arriving",
        levels: [
          { stage: "getting-started", description: "Teacher notices when students use their home language but does not document or analyze patterns." },
          { stage: "on-the-way", description: "Teacher records language observations during free play and structured activities to track bilingual development." },
          { stage: "arriving", description: "Teacher maintains a running record of language use across contexts and shares findings with families and specialists." },
        ],
      },
    ],
  },
  {
    id: "d2", name: "Family Engagement",
    stage: "getting-started", currentScore: 2, previousScore: 1, progress: 25,
    history: [
      { month: "Oct", score: 1 }, { month: "Nov", score: 1 },
      { month: "Dec", score: 1 }, { month: "Jan", score: 2 },
      { month: "Feb", score: 2 }, { month: "Mar", score: 2 },
    ],
    strategies: [
      {
        id: "s2-1", name: "Communication with Families",
        currentStage: "getting-started",
        levels: [
          { stage: "getting-started", description: "Teacher communicates with families primarily in English using standard school templates." },
          { stage: "on-the-way", description: "Teacher provides bilingual communications and invites families to share in their preferred language." },
          { stage: "arriving", description: "Teacher maintains ongoing bilingual dialogue with families, co-creating communication norms that respect cultural preferences." },
        ],
      },
      {
        id: "s2-2", name: "Family Participation in Learning",
        currentStage: "getting-started",
        levels: [
          { stage: "getting-started", description: "Families are invited to school events but participation is passive (attending performances, open house)." },
          { stage: "on-the-way", description: "Teacher creates opportunities for families to contribute cultural knowledge and home language resources to the classroom." },
          { stage: "arriving", description: "Families are active partners in curriculum design, regularly sharing stories, traditions, and language expertise with students." },
        ],
      },
    ],
  },
  {
    id: "d3", name: "Classroom Environment & Materials",
    stage: "on-the-way", currentScore: 3, previousScore: 2, progress: 55,
    history: [
      { month: "Oct", score: 1 }, { month: "Nov", score: 2 },
      { month: "Dec", score: 2 }, { month: "Jan", score: 3 },
      { month: "Feb", score: 3 }, { month: "Mar", score: 3 },
    ],
    strategies: [
      {
        id: "s3-1", name: "Bilingual Signage & Labels",
        currentStage: "on-the-way",
        levels: [
          { stage: "getting-started", description: "Classroom has English-only labels and signage on materials and learning areas." },
          { stage: "on-the-way", description: "Key areas and materials are labeled in both English and students' home languages with student involvement." },
          { stage: "arriving", description: "The entire classroom reflects multilingual identity with student-created bilingual labels, signs, and environmental print." },
        ],
      },
      {
        id: "s3-2", name: "Culturally Relevant Materials",
        currentStage: "on-the-way",
        levels: [
          { stage: "getting-started", description: "Classroom library and materials primarily represent mainstream culture with few bilingual resources." },
          { stage: "on-the-way", description: "Teacher has added bilingual books, culturally diverse toys, and materials that reflect students' backgrounds." },
          { stage: "arriving", description: "Materials are curated with families' input, representing all students' cultures, and rotated seasonally to reflect community events." },
        ],
      },
      {
        id: "s3-3", name: "Language-Rich Environment",
        currentStage: "arriving",
        levels: [
          { stage: "getting-started", description: "Classroom has standard word walls and print in English only." },
          { stage: "on-the-way", description: "Multiple languages are visible in word walls, anchor charts, and student work displays." },
          { stage: "arriving", description: "The environment actively promotes translanguaging with multilingual word walls, cognate charts, and language comparison displays." },
        ],
      },
    ],
  },
  {
    id: "d4", name: "Planned Activities",
    stage: "getting-started", currentScore: 2, previousScore: 1, progress: 20,
    history: [
      { month: "Oct", score: 1 }, { month: "Nov", score: 1 },
      { month: "Dec", score: 1 }, { month: "Jan", score: 1 },
      { month: "Feb", score: 2 }, { month: "Mar", score: 2 },
    ],
    strategies: [
      {
        id: "s4-1", name: "Bilingual Activity Planning",
        currentStage: "getting-started",
        levels: [
          { stage: "getting-started", description: "Activities are planned in English with occasional translation of key vocabulary." },
          { stage: "on-the-way", description: "Teacher intentionally plans activities that use both languages as resources for learning." },
          { stage: "arriving", description: "All activities are designed with bilingual scaffolds, and students choose which language to use for different learning goals." },
        ],
      },
      {
        id: "s4-2", name: "Language Integration in Lessons",
        currentStage: "getting-started",
        levels: [
          { stage: "getting-started", description: "Home language is allowed but not actively incorporated into lesson plans." },
          { stage: "on-the-way", description: "Lessons include planned moments for home language use: partner talk, journaling, or vocabulary bridges." },
          { stage: "arriving", description: "Teacher designs lessons where both languages serve as vehicles for content learning, with explicit language objectives in each." },
        ],
      },
    ],
  },
  {
    id: "d5", name: "Social-Emotional Supports",
    stage: "arriving", currentScore: 5, previousScore: 4, progress: 85,
    history: [
      { month: "Oct", score: 2 }, { month: "Nov", score: 3 },
      { month: "Dec", score: 3 }, { month: "Jan", score: 4 },
      { month: "Feb", score: 4 }, { month: "Mar", score: 5 },
    ],
    strategies: [
      {
        id: "s5-1", name: "Identity Affirmation",
        currentStage: "arriving",
        levels: [
          { stage: "getting-started", description: "Teacher acknowledges students' cultural backgrounds but does not actively affirm bilingual identity." },
          { stage: "on-the-way", description: "Teacher regularly celebrates students' bilingual abilities and creates space for cultural sharing." },
          { stage: "arriving", description: "Bilingual identity is woven into daily classroom life through naming practices, cultural calendars, and identity texts." },
        ],
      },
      {
        id: "s5-2", name: "Peer Social Support",
        currentStage: "arriving",
        levels: [
          { stage: "getting-started", description: "Students are seated without consideration of language pairing or social support needs." },
          { stage: "on-the-way", description: "Teacher strategically pairs bilingual peers for support during transitions and challenging activities." },
          { stage: "arriving", description: "A buddy system and peer mentoring structure ensure every emergent bilingual has social-emotional support throughout the day." },
        ],
      },
      {
        id: "s5-3", name: "Emotional Vocabulary Development",
        currentStage: "on-the-way",
        levels: [
          { stage: "getting-started", description: "Emotional vocabulary instruction is conducted in English only." },
          { stage: "on-the-way", description: "Teacher introduces feelings words in multiple languages and encourages students to express emotions in any language." },
          { stage: "arriving", description: "Classroom has a multilingual emotion wall, and students fluently navigate emotional expression across languages with teacher modeling." },
        ],
      },
    ],
  },
  {
    id: "d6", name: "Language & Literacy Supports",
    stage: "on-the-way", currentScore: 3, previousScore: 2, progress: 65,
    history: [
      { month: "Oct", score: 1 }, { month: "Nov", score: 2 },
      { month: "Dec", score: 2 }, { month: "Jan", score: 3 },
      { month: "Feb", score: 3 }, { month: "Mar", score: 3 },
    ],
    strategies: [
      {
        id: "s6-1", name: "Oral Language Development",
        currentStage: "on-the-way",
        levels: [
          { stage: "getting-started", description: "Oral language instruction focuses on English with limited structured talk time for emergent bilinguals." },
          { stage: "on-the-way", description: "Teacher provides structured oral language activities that leverage both languages: storytelling, partner shares, choral reading." },
          { stage: "arriving", description: "Rich oral language opportunities span the day, with explicit modeling of academic language in both languages." },
        ],
      },
      {
        id: "s6-2", name: "Reading in Multiple Languages",
        currentStage: "on-the-way",
        levels: [
          { stage: "getting-started", description: "Reading instruction and materials are in English; home language reading is not supported in class." },
          { stage: "on-the-way", description: "Teacher includes bilingual books in read-alouds and independent reading, encouraging cross-language connections." },
          { stage: "arriving", description: "Students read across languages daily, with teacher guiding explicit transfer of reading strategies between languages." },
        ],
      },
      {
        id: "s6-3", name: "Writing Support Across Languages",
        currentStage: "getting-started",
        levels: [
          { stage: "getting-started", description: "Writing activities are conducted in English; students may use home language for brainstorming informally." },
          { stage: "on-the-way", description: "Teacher encourages bilingual writing (journals, labels, stories) and provides bilingual writing models." },
          { stage: "arriving", description: "Students produce polished bilingual texts, with explicit instruction on transferable writing skills across languages." },
        ],
      },
    ],
  },
];

export const MODULES = [
  {
    id: "m1", number: 1, title: "Research and Practices",
    description: "SESEBA framework fundamentals and research on bilingual acquisition.",
    estimatedTime: "30 min", status: "completed" as const, progress: 100,
    image: "/images/Course.png",
    units: [
      { id: "u1-1", title: "SESEBA Overview", type: "video", duration: "8 min", completed: true },
      { id: "u1-2", title: "Research Evidence", type: "reading", duration: "15 min", completed: true },
      { id: "u1-3", title: "Knowledge Check", type: "quiz", duration: "7 min", completed: true },
    ],
  },
  {
    id: "m2", number: 2, title: "Family Engagement",
    description: "Practical strategies to build partnerships with families of emergent bilingual students.",
    estimatedTime: "30 min", status: "in-progress" as const, progress: 40,
    image: "/images/Practice.png",
    units: [
      { id: "u2-1", title: "Why Family Engagement Matters", type: "video", duration: "12 min", completed: true },
      { id: "u2-2", title: "Classroom Strategies", type: "reading", duration: "10 min", completed: false },
      { id: "u2-3", title: "Practice Reflection", type: "practice", duration: "8 min", completed: false },
    ],
  },
  {
    id: "m3", number: 3, title: "Classroom Environment & Materials",
    description: "Organizing the physical environment to support bilingual students.",
    estimatedTime: "30 min", status: "locked" as const, progress: 0,
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800",
    units: [],
  },
  {
    id: "m4", number: 4, title: "Planned Activities",
    description: "Planning intentional activities for bilingual development.",
    estimatedTime: "30 min", status: "locked" as const, progress: 0,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
    units: [],
  },
  {
    id: "m5", number: 5, title: "Oral Language Development",
    description: "Building rich oral language environments that support emergent bilinguals across home and academic language.",
    estimatedTime: "35 min", status: "locked" as const, progress: 0,
    image: "https://images.unsplash.com/photo-1544531585-9847b68c8c86?w=800",
    units: [],
  },
  {
    id: "m6", number: 6, title: "Literacy Development",
    description: "Connecting reading and writing instruction to students' bilingual assets and language repertoires.",
    estimatedTime: "35 min", status: "locked" as const, progress: 0,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800",
    units: [],
  },
  {
    id: "m7", number: 7, title: "Assessment & Data Use",
    description: "Using formative and summative assessment strategies that honor bilingual students' full linguistic repertoire.",
    estimatedTime: "30 min", status: "locked" as const, progress: 0,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    units: [],
  },
  {
    id: "m8", number: 8, title: "Instructional Strategies",
    description: "Applying evidence-based bilingual instructional strategies that scaffold content and language simultaneously.",
    estimatedTime: "40 min", status: "locked" as const, progress: 0,
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
    units: [],
  },
  {
    id: "m9", number: 9, title: "Cultural Responsiveness",
    description: "Integrating students' cultural identities and community knowledge into daily instruction and classroom culture.",
    estimatedTime: "30 min", status: "locked" as const, progress: 0,
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800",
    units: [],
  },
  {
    id: "m10", number: 10, title: "Professional Collaboration",
    description: "Building collaborative professional learning communities focused on bilingual student success.",
    estimatedTime: "25 min", status: "locked" as const, progress: 0,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
    units: [],
  },
];

export const PROFESSOR = {
  name: "Alex Figueras",
  avatar: "https://i.pravatar.cc/150?img=47",
  streak: 12,
  totalProgress: 35,
  modulesCompleted: 4,
  totalModules: 12,
  estimatedTimeRemaining: "3h 42min",
  averageScore: 3.0,
  averageScorePrevious: 2.0,
};

export const BADGES = [
  { id: "b1", label: "First Reflection", icon: "🌱", earned: true },
  { id: "b2", label: "7-Day Streak", icon: "🔥", earned: true },
  { id: "b3", label: "Module 1 Complete", icon: "🏆", earned: true },
  { id: "b4", label: "Video Uploaded", icon: "🎬", earned: false },
];

export const AI_SUGGESTIONS: Record<string, string[]> = {
  d2: [
    "Send a bilingual note to families this week — that alone can move your score from 2 to 3.",
    "Organize an informal 15-minute meeting after class. Bilingual families respond better to short, casual check-ins.",
    "Include a word in the student's home language in your daily communications. Families notice and feel more included.",
  ],
  d4: [
    "Plan one activity per week that uses the student's home language as a resource, not a barrier.",
    "Document your planning with a photo of the board — that already counts as evidence for level 3.",
  ],
  default: [
    "Record one observation this week about this domain. Small, consistent notes build progress faster than sporadic long sessions.",
    "Share a strategy with a colleague — teaching consolidates learning and moves you to the next level.",
  ],
};

export const DOMAIN_IMAGES: Record<string, string> = {
  d1: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600",
  d2: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600",
  d3: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600",
  d4: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600",
  d5: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600",
  d6: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600",
};

export const MONTHLY_DATA = [
  { month: "Oct", score: 1.3 }, { month: "Nov", score: 1.8 },
  { month: "Dec", score: 1.8 }, { month: "Jan", score: 2.7 },
  { month: "Feb", score: 3.0 }, { month: "Mar", score: 3.0 },
];

export const QUARTERLY_DATA = [
  { month: "Q3 2025", score: 1.3 },
  { month: "Q4 2025", score: 1.8 },
  { month: "Q1 2026", score: 3.0 },
];
