// Single source of truth for the site's content. Keep it consistent with the CVs.

export const SITE_URL = "https://usmanawan-portfolio.netlify.app";

export const person = {
  name: "Muhammad Usman Awan",
  shortName: "Usman Awan",
  role: "AI/ML Engineer & Full-Stack Developer",
  extra: "with iOS development experience",
  current: "Associate Software Engineer at QBatch",
  location: "Faisalabad, Pakistan",
  email: "muawan125@gmail.com",
  github: "https://github.com/Usman-Ifty",
  linkedin: "https://www.linkedin.com/in/usman-awan-a85877359/",
  summary:
    "AI/ML engineer and full-stack developer with iOS experience. Associate Software Engineer at QBatch, open to remote roles.",
};

export const cvs = [
  {
    key: "ai",
    label: "AI/ML Engineer",
    note: "RAG, fine-tuning, vision and MLOps projects first.",
    file: "/cv/Usman_Awan_AI_ML_Engineer.pdf",
    preview: "/img/cv/AI_ML_Engineer.jpg",
  },
  {
    key: "web",
    label: "Full-Stack Developer",
    note: "Web platforms, APIs and client work first.",
    file: "/cv/Usman_Awan_Full_Stack_Developer.pdf",
    preview: "/img/cv/Full_Stack_Developer.jpg",
  },
  {
    key: "ios",
    label: "iOS Developer",
    note: "SwiftUI apps and Apple frameworks first.",
    file: "/cv/Usman_Awan_iOS_Developer.pdf",
    preview: "/img/cv/iOS_Developer.jpg",
  },
];

export const tracks = [
  {
    key: "ai",
    title: "AI / ML engineering",
    text: "Retrieval pipelines, transformer fine-tuning and vision models, taken through to an API.",
    tools: ["PyTorch", "Hugging Face", "RAG", "Qdrant", "MLflow", "DVC"],
    href: "/work/youtube-sentiment-mlops",
    cta: "See the MLOps case study",
  },
  {
    key: "web",
    title: "Full-stack development",
    text: "React and Next.js interfaces on Node.js, FastAPI and Django APIs, with auth, payments and real time.",
    tools: ["TypeScript", "React", "Next.js", "Node.js", "FastAPI", "MongoDB"],
    href: "/work/lab2home-ai-healthcare",
    cta: "See the Lab2Home case study",
  },
  {
    key: "ios",
    title: "Native iOS",
    text: "SwiftUI apps with StoreKit 2, widgets, Live Activities, Apple Watch sync and on-device processing.",
    tools: ["SwiftUI", "StoreKit 2", "WidgetKit", "ActivityKit", "XCTest"],
    href: "/#apps",
    cta: "See the apps",
  },
] as const;

export const experience = [
  {
    role: "Associate Software Engineer",
    org: "QBatch",
    period: "18 Aug 2026 – Present",
    current: true,
    points: [
      "Develop the iOS apps Litenly and Reset in SwiftUI, with automated tests.",
      "Built a role-based ticketing application with FastAPI and React, and Django REST services with Stripe payments.",
    ],
  },
  {
    role: "Freelance Full-Stack Developer",
    org: "Self-employed, remote",
    period: "2023 – 2026",
    points: [
      "Built MERN applications for clients: REST APIs, MongoDB data models, JWT authentication and React interfaces.",
    ],
  },
  {
    role: "Full Stack Development Intern",
    org: "CodeAlpha, remote",
    period: "Jun 2026 – Sep 2026",
    points: ["Completed a remote internship building full-stack web applications."],
  },
  {
    // Exact job title is unconfirmed (CVs and LinkedIn differ), so none is stated.
    role: "Content writing internship",
    org: "Wapexp, Faisalabad",
    period: "2023",
    points: ["SEO content in WordPress with keyword research and structured metadata."],
  },
];

export const apps = [
  {
    name: "Litenly",
    tagline: "Photo, video and PDF compressor",
    status: "On the App Store",
    points: [
      "On-device processing with AVFoundation, PDFKit and Photos, including progress, cancellation and recovery.",
      "SQLite storage, SwiftUI editor, history and settings screens, StoreKit 2 purchases.",
    ],
    link: "https://apps.apple.com/us/app/litenly-photo-video-compressor/id6839120950",
  },
  {
    name: "Reset",
    tagline: "App for quitting nicotine",
    status: "Built at QBatch",
    points: [
      "Home Screen widgets, Live Activities and an Apple Watch companion synced with WatchConnectivity.",
      "Progress charts, StoreKit 2 purchases and automated tests.",
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Swift", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TanStack Query"] },
  { group: "Backend", items: ["Node.js", "Express", "FastAPI", "Django REST", "Socket.io", "JWT"] },
  { group: "AI / ML", items: ["PyTorch", "Hugging Face", "scikit-learn", "RAG", "Qdrant", "Pinecone"] },
  { group: "Apple", items: ["SwiftUI", "StoreKit 2", "WidgetKit", "ActivityKit", "WatchConnectivity", "XCTest"] },
  { group: "Data and tools", items: ["MongoDB", "Redis", "Docker", "MLflow", "DVC", "AWS EC2", "Git"] },
];

export const education = {
  degree: "BS Computer Science",
  school: "FAST-NUCES, Faisalabad",
  period: "2022 – June 2026",
  grade: "CGPA 3.00 / 4.00",
};

export const leadership = {
  role: "President",
  org: "FAST Videography Society",
  period: "2022 – 2025",
  text: "Led teams covering campus events; as Advisor, mentored student leaders on event planning and media strategy.",
};

export const certificates: { name: string; issuer: string; image?: string }[] = [
  { name: "MongoDB Python Developer Path", issuer: "MongoDB University · 2026", image: "/certificates/mongodb-python-developer.jpg" },
  { name: "Intro to Machine Learning", issuer: "Kaggle · 2026", image: "/certificates/kaggle-intro-ml.jpg" },
  { name: "Python Programming", issuer: "Kaggle · 2026", image: "/certificates/kaggle-python.jpg" },
  { name: "Introduction to SQL", issuer: "Kaggle · 2026", image: "/certificates/kaggle-intro-sql.jpg" },
  { name: "Certificate of Appreciation", issuer: "ICIT 2023" },
  { name: "Certificate of Appreciation", issuer: "ICIT 2024" },
  { name: "Certificate of Recognition", issuer: "Daira '25" },
  { name: "1st Place, Reels Competition", issuer: "FAST-NUCES CFD" },
  { name: "Certificate of Participation, Reels Competition", issuer: "Feuding Fankar 3.0" },
];
