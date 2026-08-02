import type { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Button, Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Muhammad Usman",
  lastName: "Awan",
  name: "Muhammad Usman Awan",
  role: "Full-Stack Developer (MERN/Next.js) — AI/ML & NLP Engineer",
  avatar: "/images/profile_pic.png",
  email: "muawan125@gmail.com",
  phone: "+92-334-9660651",
  location: "Asia/Karachi",
  displayLocation: "Faisalabad, Pakistan (Open to Remote & On-site)",
  languages: ["English", "Urdu"],
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about AI, ML, and Web Development</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Usman-Ifty",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/usman-awan-a85877359/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "Email 2",
    icon: "email",
    link: "mailto:usmanawan.dev@gmail.com",
    essential: false,
  },
  {
    name: "Phone",
    icon: "phone",
    link: "tel:+923349660651",
    essential: false,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role} focused on production-ready web systems, real-time apps, and modern AI/ML pipelines.`,
  headline: <>Building Scalable Web Platforms & Intelligent AI Systems</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Lab2Home</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured Work (Live Platform)
        </Text>
      </Row>
    ),
    href: "https://lab2home.netlify.app",
  },
  subline: (
    <>
      Muhammad Usman Awan — CS graduate (June 2026, CGPA: 3.00/4.00) from{" "}
      <Text as="span" size="xl" weight="strong">
        FAST-NUCES
      </Text>
      , specializing in scalable REST APIs, real-time multi-user systems, transformer fine-tuning, Retrieval-Augmented Generation (RAG), and MLOps deployment.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.displayLocation}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I’m Muhammad Usman Awan, a CS graduate from FAST-NUCES, graduating in June 2026. I build modern web applications and AI-powered products that are practical, scalable, and useful in the real world.
        <br />
        <br />
        My work focuses on full-stack development with React, Next.js, Node.js, and MongoDB, along with real-time systems using WebSockets and WebRTC. I also enjoy working on AI and NLP projects, from transformer fine-tuning to RAG systems and deployment pipelines that actually go live.
        <br />
        <br />
        I like turning ideas into products, whether that means building a real-time collaboration platform, a production-ready backend, or an intelligent application that helps users make better decisions.
        <br />
        <br />
        <Row gap="12" wrap>
          <Button
            href="/Usman_Awan_Web_Engineer.pdf"
            prefixIcon="link"
            label="Download Web Engineer CV"
            size="s"
            variant="secondary"
          />
          <Button
            href="/Usman_Awan_AI_Engineer.pdf"
            prefixIcon="link"
            label="Download AI/ML Engineer CV"
            size="s"
            variant="secondary"
          />
          <Button
            href="https://github.com/Usman-Ifty"
            prefixIcon="github"
            label="GitHub Profile"
            size="s"
            variant="secondary"
          />
          <Button
            href="https://www.linkedin.com/in/usman-awan-a85877359/"
            prefixIcon="linkedin"
            label="LinkedIn Profile"
            size="s"
            variant="secondary"
          />
          <Button
            href="https://lab2home.netlify.app/"
            prefixIcon="link"
            label="Lab2Home (Live)"
            size="s"
            variant="secondary"
          />
        </Row>
      </>
    ),
  },
  work: {
    display: true,
    title: "Professional Experience",
    experiences: [
      {
        company: "CodeAlpha",
        timeframe: "June 2026 – Present",
        role: "Full Stack Development Intern (Remote)",
        achievements: [
          <span key="codealpha-1">
            Engineered a <strong>Real-Time Communication App</strong> featuring WebRTC multi-user video calling, screen sharing, and an interactive live whiteboard.
          </span>,
          <span key="codealpha-2">
            Built a <strong>Project Management Tool</strong> with Socket.io live boards for real-time task synchronization.
          </span>,
          <span key="codealpha-3">
            Developed an <strong>E-commerce Store</strong> with product catalog, shopping cart, order processing, and JWT authentication.
          </span>,
          <span key="codealpha-4">
            Created a <strong>Social Media Platform</strong> with user profiles, post feeds, comments, and a like/follow engagement system.
          </span>,
        ],
        images: [],
      },
      {
        company: "Self-Employed",
        timeframe: "2023 – 2026",
        role: "Freelance Full-Stack & AI/ML Developer (Remote)",
        achievements: [
          <span key="freelance-1">
            Delivered full-stack MERN applications for clients: RESTful API design, MongoDB schema modeling, JWT auth, and responsive React UIs.
          </span>,
          <span key="freelance-2">
            Integrated AI/ML outputs into production web systems — NLP pipelines, fine-tuned transformer models, and containerized deployment via Vercel, Railway, and Render.
          </span>,
        ],
        images: [],
      },
      {
        company: "FAST Videography Society",
        timeframe: "2022 – 2025",
        role: "Advisor (Former President) — FAST-NUCES",
        achievements: [
          <span key="fast-1">
            Mentored student leadership on event planning, media strategy, and production workflows.
          </span>,
          <span key="fast-2">
            Led campus-wide media coverage for technical and cultural events.
          </span>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education & Certifications",
    institutions: [
      {
        name: "National University of Computer and Emerging Sciences (FAST-NUCES)",
        description: <>BS in Computer Science — CGPA: 3.00 / 4.00 (2022 – June 2026) | Faisalabad, PK</>,
      },
      {
        name: "MongoDB Python Developer Path",
        description: <>MongoDB University (2026)</>,
      },
      {
        name: "Python Programming",
        description: <>Kaggle (2026)</>,
      },
      {
        name: "Introduction to SQL",
        description: <>Kaggle (2026)</>,
      },
    ],
    images: [
      { src: "/MongoDB Python Developer Path.png", alt: "MongoDB Python Developer Path certificate", width: 16, height: 9 },
      { src: "/Muhammad Usman Awan - Python.png", alt: "Python certificate", width: 16, height: 9 },
      { src: "/Muhammad Usman Awan - Intro to SQL.png", alt: "Intro to SQL certificate", width: 16, height: 9 },
      { src: "/Muhammad Usman Awan - Intro to Machine Learning.png", alt: "Intro to Machine Learning certificate", width: 16, height: 9 },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Frontend Development",
        description: (
          <>React.js, Next.js 14 (App Router, SSR), React Native, Tailwind CSS, Shadcn/ui, TypeScript, HTML5, CSS3</>
        ),
        tags: [
          { name: "React.js", icon: "react" },
          { name: "Next.js 14", icon: "nextjs" },
          { name: "React Native" },
          { name: "TypeScript" },
          { name: "Tailwind CSS" },
        ],
        images: [],
      },
      {
        title: "Backend Architecture & Real-Time APIs",
        description: (
          <>Node.js, Express.js, Nest.js, REST APIs, Socket.io, WebSockets, WebRTC, JWT Auth, NextAuth.js, Bcrypt, Nodemailer, Multer</>
        ),
        tags: [
          { name: "Node.js", icon: "node" },
          { name: "Express.js" },
          { name: "Nest.js" },
          { name: "Socket.io" },
          { name: "WebRTC" },
          { name: "JWT Auth" },
        ],
        images: [],
      },
      {
        title: "AI / ML, NLP & LLMs",
        description: (
          <>Python, PyTorch, Scikit-learn, Pandas, NumPy, HuggingFace Transformers, BERT, T5, GPT-2, LLaMA, MAE, RAG, FAISS, Dense Embeddings, OpenAI API, Groq API</>
        ),
        tags: [
          { name: "Python", icon: "python" },
          { name: "PyTorch", icon: "pytorch" },
          { name: "HuggingFace" },
          { name: "RAG & FAISS" },
          { name: "LLaMA 3" },
          { name: "Groq API" },
        ],
        images: [],
      },
      {
        title: "Databases, MLOps & Infrastructure",
        description: (
          <>MongoDB, Mongoose, MySQL, PostgreSQL, TypeORM, Docker, MLflow, DVC, AWS EC2, Flask, FastAPI, Streamlit, Gradio, Git, Postman, Vercel, Railway, Render, Cloudinary</>
        ),
        tags: [
          { name: "MongoDB", icon: "mongodb" },
          { name: "PostgreSQL" },
          { name: "Docker" },
          { name: "MLflow" },
          { name: "AWS EC2" },
        ],
        images: [],
      },
      {
        title: "Other",
        description: <>Python, SQL, OpenAPI, MVC Architecture, RBAC, Media Streaming</>,
        tags: [{ name: "OpenAPI" }, { name: "RBAC" }, { name: "MVC" }],
        images: [],
      },
      {
        title: "Leadership & Achievements",
        description: (
          <>ICIT 2023 & 2024 — Certificates of Appreciation | Daira&apos;25 — Certificate of Recognition | 1st Place — Reels Competition (FAST-NUCES CFD)</>
        ),
        tags: [{ name: "ICIT 2023 & 2024" }, { name: "Daira'25" }, { name: "1st Place Reels Competition" }],
        images: [],
      },
    ],
  },
  projects: {
    display: true,
    title: "Featured Projects",
    items: [
      {
        title: "Lab2Home (FYP)",
        description:
          "Cross-platform healthcare app (web + mobile) with RBAC, PayFast payments, and an NLP-powered lab report summarization pipeline.",
        images: [{ src: "/lab2home.png", alt: "Lab2Home", width: 16, height: 9 }],
        link: "https://lab2home.netlify.app/",
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["Live Platform", "React", "React Native", "Node.js", "MongoDB", "NLP"],
      },
      {
        title: "HireBoard — Job Board & Applicant Tracker",
        description:
          "SSR job portal with NextAuth.js (Google OAuth + credentials), Cloudinary PDF uploads, Nodemailer alerts, and an admin dashboard.",
        images: [{ src: "/images/projects/hireboard/cover.png", alt: "HireBoard", width: 16, height: 9 }],
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["Next.js 14", "NextAuth", "MongoDB", "Cloudinary"],
      },
      {
        title: "ResuMatch — AI Resume Screener",
        description:
          "Server-side PDF extraction + LLaMA 3 70B via Groq returning structured JSON match scores and skill gap analysis.",
        images: [{ src: "/images/projects/resumatch/cover.png", alt: "ResuMatch", width: 16, height: 9 }],
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["React", "Node.js", "LLaMA 3", "Groq API", "MongoDB"],
      },
      {
        title: "TaskFlow — Multi-Tenant Project Management API",
        description:
          "Multi-tenant backend with workspace isolation, RBAC (owner/admin/member), DTO validation, and Swagger/OpenAPI documentation.",
        images: [{ src: "/images/projects/taskflow/cover.png", alt: "TaskFlow", width: 16, height: 9 }],
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["Nest.js", "TypeScript", "MySQL", "TypeORM", "Swagger"],
      },
      {
        title: "YouTube Sentiment MLOps Platform",
        description:
          "DistilBERT fine-tuned on 80K+ records with MLflow tracking, DVC versioning, AWS EC2 deployment, and a Chrome extension.",
        images: [{ src: "/images/projects/youtube-sentiment/cover.png", alt: "YouTube Sentiment", width: 16, height: 9 }],
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["PyTorch", "MLflow", "DVC", "Docker", "AWS EC2"],
      },
      {
        title: "Clinical RAG System",
        description:
          "RAG pipeline over clinical documents using dense vector embeddings and FAISS semantic search for medical reasoning tasks.",
        images: [{ src: "/images/projects/clinical-rag/cover.png", alt: "Clinical RAG", width: 16, height: 9 }],
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["Python", "HuggingFace", "FAISS", "RAG"],
      },
      {
        title: "Project Management Tool",
        description:
          "Trello-style tool with group projects, task assignment, in-task comments, and real-time board sync via Socket.io WebSockets.",
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["React", "Node.js", "MongoDB", "Socket.io"],
      },
      {
        title: "E-commerce Store",
        description:
          "Full-stack store with product listings, cart and order flows, an admin dashboard, and JWT-secured API routes.",
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      },
      {
        title: "Social Media Platform",
        description:
          "User profiles, posts/comments, like/follow systems, JWT auth, and MongoDB relational data modeling.",
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["React", "Node.js", "Express", "MongoDB"],
      },
      {
        title: "Masked Autoencoder (MAE)",
        description:
          "From-scratch PyTorch MAE for self-supervised visual representation learning on TinyImageNet with an interactive Gradio demo.",
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["PyTorch", "Vision Transformer", "Gradio"],
      },
      {
        title: "GPT-2 Pseudocode-to-Code Generation",
        description:
          "Fine-tuned GPT-2 (decoder-only) for translating structured pseudocode into executable Python.",
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["PyTorch", "HuggingFace", "GPT-2", "Causal LM"],
      },
      {
        title: "Urdu Conversational Chatbot",
        description:
          "Transformer-based Urdu chatbot built from scratch with multi-head self-attention, deployed via Streamlit.",
        githubLink: "https://github.com/Usman-Ifty",
        tags: ["PyTorch", "Transformers", "Streamlit"],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about AI, Engineering, and Tech...",
  description: `Read what ${person.name} has been working on recently`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Full-Stack and AI/ML projects by ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
