// Case study content. Every statement comes from the linked repository or the CVs.

export type Track = "web" | "ai" | "ios";

export type Shot = { src: string; alt: string; width: number; height: number; caption: string };

export type Project = {
  slug: string;
  title: string;
  headline: string;
  kind: string;
  track: Track;
  summary: string;
  /** Short verified facts shown as large figures. */
  facts: { value: string; label: string }[];
  stack: string[];
  repo: { label: string; url: string }[];
  live?: string;
  shot?: Shot;
  /** Used instead of a screenshot when the project has no user interface to show. */
  visual?: "mae" | "rag";
  gallery?: Shot[];
  problem: string;
  flow: { title: string; text: string }[];
  built: string[];
  decisions: { title: string; text: string }[];
  result: string;
};

const gh = (repo: string) => `https://github.com/Usman-Ifty/${repo}`;

export const projects: Project[] = [
  {
    slug: "lab2home-ai-healthcare",
    title: "Lab2Home",
    headline: "Lab tests at home, and a report you can understand",
    kind: "Healthcare platform · Final-year project",
    track: "web",
    summary:
      "Book lab tests with home sample collection, then read AI-assisted explanations of the report.",
    facts: [
      { value: "4", label: "user roles with their own dashboards" },
      { value: "3", label: "services: web app, API and AI service" },
    ],
    stack: ["React", "TypeScript", "Express", "MongoDB", "Socket.io", "FastAPI", "Gemini", "Pinecone", "Jest"],
    repo: [
      { label: "Platform code", url: gh("lab2home-healthcare-platform") },
      { label: "Backend code", url: gh("lab2home-backend") },
    ],
    live: "https://lab2home.netlify.app/",
    shot: {
      src: "/img/projects/lab2home.jpg",
      alt: "Lab2Home home page with booking actions",
      width: 1280,
      height: 800,
      caption: "The public home page of the deployed web app.",
    },
    problem:
      "Lab testing usually means travelling to a laboratory and receiving a report full of numbers that are hard to interpret.",
    flow: [
      { title: "Book", text: "A patient picks a test and asks for home sample collection." },
      { title: "Collect", text: "A phlebotomist collects the sample; the lab processes it." },
      { title: "Read", text: "Gemini Vision extracts test names, values and units from the report." },
      { title: "Match", text: "Each value is matched to a reference range, with Pinecone search as a fallback." },
      { title: "Explain", text: "The patient gets a status and a plain-language note per test." },
    ],
    built: [
      "Separate dashboards for patients, laboratories, phlebotomists and administrators.",
      "Test booking, home sample collection, report delivery and a medical supplies marketplace.",
      "JWT authentication, admin approval, real-time chat, notifications and PayFast payments.",
      "Jest tests for the main API flows, from sign-up and booking to payments.",
    ],
    decisions: [
      {
        title: "Code decides the status, not the model",
        text: "The model reads the report and writes the note. Whether a value is Good, Needs Attention or Critical is computed against reference ranges in ordinary code.",
      },
      {
        title: "Exact match first, semantic search second",
        text: "Test names vary between laboratories. Known names and aliases are matched directly; vector search handles the rest.",
      },
      {
        title: "A note even when the model fails",
        text: "If note generation is unavailable, a rule-based note is returned for each status.",
      },
    ],
    result: "A working web platform, deployed and publicly reachable.",
  },
  {
    slug: "youtube-sentiment-mlops",
    title: "YouTube Sentiment MLOps",
    headline: "From raw comments to a deployed DistilBERT service",
    kind: "NLP · MLOps · Two-person project",
    track: "ai",
    summary:
      "Three-class sentiment for YouTube comments, from training and tracking to a deployed API and Chrome extension.",
    facts: [
      { value: "0.86", label: "recorded test F1 score" },
      { value: "80K+", label: "records in the merged dataset" },
    ],
    stack: ["DistilBERT", "PyTorch", "Hugging Face", "MLflow", "DVC", "Docker", "Flask", "AWS EC2"],
    repo: [{ label: "Code", url: gh("yt-sentiment-mlops") }],
    shot: {
      src: "/img/projects/yt-extension.jpg",
      alt: "Chrome extension popup with a Run Sentiment Scan button",
      width: 360,
      height: 310,
      caption: "The Chrome extension popup, before a scan.",
    },
    problem: "Comment sections move too fast to judge audience reaction by reading them.",
    flow: [
      { title: "Prepare", text: "Merge sources, normalise slang and emoji, tokenise." },
      { title: "Train", text: "Fine-tune DistilBERT with class weights; log runs in MLflow." },
      { title: "Promote", text: "A DVC stage records which model version goes to production." },
      { title: "Serve", text: "A Flask API in Docker, deployed to AWS EC2." },
      { title: "Use", text: "The Chrome extension sends page comments and labels them." },
    ],
    built: [
      "Fine-tuned DistilBERT for negative, neutral and positive sentiment, with one teammate.",
      "Built a reproducible preprocess, train and promote pipeline with DVC.",
      "Tracked experiments with MLflow.",
      "Served the model through a Dockerised Flask API and a Chrome extension.",
    ],
    decisions: [
      {
        title: "DistilBERT over full BERT",
        text: "A smaller encoder keeps CPU inference practical on a small cloud instance.",
      },
      {
        title: "Fixing domain drift with data",
        text: "The first model struggled with internet slang, so the second was trained on a larger merged dataset with a slang normalisation step.",
      },
      {
        title: "Weighted loss for imbalance",
        text: "Class weights keep the less frequent sentiments from being ignored during training.",
      },
    ],
    result: "Recorded test F1 score of 0.86.",
  },
  {
    slug: "clinical-rag-system",
    title: "Clinical RAG",
    headline: "Retrieval over clinical notes and diagnostic knowledge graphs",
    kind: "Retrieval-augmented generation · Research prototype",
    track: "ai",
    summary: "Grounds a language model in retrieved clinical notes and diagnostic knowledge before it answers.",
    facts: [
      { value: "2", label: "vector collections searched per query" },
      { value: "1024", label: "dimension embeddings, cosine distance" },
    ],
    stack: ["Python", "Qdrant", "Jina embeddings v4", "Gemini 2.0 Flash", "Flask"],
    repo: [{ label: "Code", url: gh("clinical-RAG-diReCT") }],
    visual: "rag",
    problem: "A language model needs the right clinical evidence in front of it before it can reason about a case.",
    flow: [
      { title: "Parse", text: "Read MIMIC-IV-Ext DiReCT annotations and their diagnostic chains." },
      { title: "Index", text: "Embed notes and knowledge graphs into separate Qdrant collections." },
      { title: "Retrieve", text: "For each query, take the closest notes and the closest knowledge entries." },
      { title: "Generate", text: "Gemini answers from that context, with evidence and differentials." },
      { title: "Evaluate", text: "precision@k and recall@k measure what retrieval returns." },
    ],
    built: [
      "Parsed nested DiReCT annotations into observations, rationales and diagnostic chains.",
      "Indexed notes and knowledge graphs separately with Jina embeddings.",
      "Exposed querying and status through a small Flask API and web page.",
      "Added precision@k and recall@k evaluation code.",
    ],
    decisions: [
      {
        title: "Two collections instead of one",
        text: "Patient notes and general diagnostic knowledge answer different questions, so each is retrieved on its own and both reach the prompt.",
      },
      {
        title: "Retrieval can run without generation",
        text: "The pipeline can return the retrieved context alone, which makes retrieval easy to inspect.",
      },
    ],
    result: "A research prototype. It is not a medical tool.",
  },
  {
    slug: "masked-autoencoder-mae",
    title: "Masked Autoencoder",
    headline: "Rebuilding images with three quarters of them missing",
    kind: "Computer vision · Self-supervised learning",
    track: "ai",
    summary: "A vision transformer that learns by rebuilding images with 75% of their patches hidden.",
    facts: [
      { value: "100.4M", label: "parameters, written in PyTorch" },
      { value: "26.08", label: "dB average PSNR over 50 samples" },
    ],
    stack: ["PyTorch", "Vision Transformer", "Gradio", "Kaggle T4 × 2"],
    repo: [{ label: "Code", url: gh("mae-self-supervised-learning") }],
    visual: "mae",
    gallery: [
      {
        src: "/img/projects/mae-loss.jpg",
        alt: "Training and validation loss falling over 40 epochs",
        width: 1400,
        height: 620,
        caption: "Loss on masked patches over 40 epochs. Best validation loss 0.3079 at epoch 38.",
      },
    ],
    problem: "Learn useful image features without any labels.",
    flow: [
      { title: "Patch", text: "A 224 × 224 image becomes 196 patches of 16 × 16." },
      { title: "Mask", text: "75% are removed at random, leaving 49 visible." },
      { title: "Encode", text: "A ViT-Base encoder (85.6M) sees only the visible patches." },
      { title: "Decode", text: "A ViT-Small decoder (14.8M) fills the gaps with mask tokens." },
      { title: "Score", text: "Loss is measured only on the patches the model never saw." },
    ],
    built: [
      "Implemented the encoder and decoder from scratch using PyTorch layers.",
      "Trained for 40 epochs on 100,000 TinyImageNet images across two GPUs.",
      "Added checkpointing that resumes after an interrupted session.",
      "Added an interactive Gradio demo.",
    ],
    decisions: [
      {
        title: "Asymmetric encoder and decoder",
        text: "The large encoder processes a quarter of the patches, so most of the compute goes into learning the representation.",
      },
      {
        title: "Built to survive session limits",
        text: "Two checkpoints are kept so a stopped training session continues where it left off.",
      },
    ],
    result: "PSNR 26.08 ± 3.18 dB and SSIM 0.787 ± 0.083 across 50 evaluation samples.",
  },
  {
    slug: "resumatch-ai-resume-screener",
    title: "ResuMatch",
    headline: "Where a resume matches a job, and where it does not",
    kind: "Full-stack AI tool",
    track: "web",
    summary: "Compares a PDF resume with a job description and reports the match and missing skills.",
    facts: [],
    stack: ["React", "Node.js", "Express", "MongoDB", "Groq", "Llama 3.3 70B", "JWT"],
    repo: [{ label: "Code", url: gh("resumatch-ai-resume-screener") }],
    shot: {
      src: "/img/projects/resumatch.jpg",
      alt: "ResuMatch sign-in form",
      width: 900,
      height: 600,
      caption: "Sign-in screen from the repository's built client.",
    },
    problem: "Matching a resume to a job description by hand is slow and inconsistent.",
    flow: [
      { title: "Upload", text: "A signed-in user sends a PDF and a job description." },
      { title: "Extract", text: "The server reads the text from the PDF." },
      { title: "Compare", text: "Llama 3.3 70B scores it against a fixed rubric and returns JSON." },
      { title: "Keep", text: "The result is saved to that user's history." },
    ],
    built: [
      "Server-side PDF text extraction with input validation.",
      "Match score, matched and missing skills, suggestions, a cover letter draft and a learning roadmap.",
      "JWT-protected analysis history for each user.",
    ],
    decisions: [
      {
        title: "A written scoring rubric",
        text: "The prompt fixes the weight of skills, experience, domain and format, and uses a low temperature to keep scores steadier.",
      },
    ],
    result: "Returns a match score with matched and missing skills.",
  },
  {
    slug: "aquagrow-store",
    title: "AquaGrow Store",
    headline: "A storefront for a student-built irrigation product",
    kind: "E-commerce front end",
    track: "web",
    summary: "Storefront for a smart irrigation product, with Stripe Checkout priced in Pakistani rupees.",
    facts: [],
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Stripe"],
    repo: [{ label: "Code", url: gh("aquagrow-store") }],
    shot: {
      src: "/img/projects/aquagrow.jpg",
      alt: "AquaGrow store home page reading Smart Irrigation for Modern Life",
      width: 1280,
      height: 640,
      caption: "The store home page, run locally from the repository.",
    },
    problem: "A hardware project needed somewhere to present and sell its product.",
    flow: [
      { title: "Browse", text: "Product pages for each smart pot model." },
      { title: "Collect", text: "Cart and wishlist held in React context." },
      { title: "Pay", text: "A server route creates a Stripe Checkout session in PKR." },
    ],
    built: ["Product catalogue, product pages, cart and wishlist.", "Stripe Checkout priced in Pakistani rupees."],
    decisions: [
      {
        title: "Payment keys stay on the server",
        text: "The secret key is read from the environment inside the checkout route and never reaches the browser.",
      },
    ],
    result: "A working storefront codebase.",
  },
];

export const moreProjects: { title: string; text: string; track: Track; url: string }[] = [
  {
    title: "Hybrid Ticket Retrieval",
    text: "TF-IDF and GloVe pooling written from scratch, combined to rank similar support tickets.",
    track: "ai",
    url: gh("hybrid-semantic-retrieval-intelligence-system-hsris"),
  },
  {
    title: "T5 Text Summarization",
    text: "News summarization fine-tuned on CNN/DailyMail, with a Streamlit demo.",
    track: "ai",
    url: gh("encoder-decoder-text-summarization"),
  },
  {
    title: "BERT Sentiment Classifier",
    text: "Three-class customer sentiment with a Streamlit interface.",
    track: "ai",
    url: gh("Encoder-Only-BERT-Sentiment-Classification"),
  },
];
