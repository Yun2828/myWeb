export type RoleFocus = "software-engineering" | "ai-ml" | "retrieval-research";
export type ContentStatus = "completed" | "ongoing" | "proposed" | "in-development";

export const roleFocuses: { id: RoleFocus; label: string }[] = [
  { id: "software-engineering", label: "Software Engineering" },
  { id: "ai-ml", label: "AI / Machine Learning" },
  { id: "retrieval-research", label: "Retrieval Research" },
];

export type PortfolioItem = { roles: RoleFocus[] };

export const professionalIdentity = "Applied AI · Machine Learning · Software Engineering";
export const professionalIntroduction = "Fourth-year Computer Science student working across applied AI, machine learning, and software systems.";
export const researchQuestion = "How can neural architectures and learning algorithms be designed to preserve task-relevant semantic information while minimizing computational costs?";

export const researchInterests = [
  { name: "Mathematical and Algorithmic Foundations", values: ["Mathematical foundations of machine learning", "Learning algorithms", "Optimization", "Training objectives", "Statistical learning", "Algorithmic design"], roles: ["ai-ml", "retrieval-research"] as RoleFocus[] },
  { name: "Neural Representation Learning", values: ["Text embeddings", "Semantic information preservation", "Contextualization", "Representation quality", "Information recoverability", "Pooling and compression", "Representation uncertainty"], roles: ["ai-ml", "retrieval-research"] as RoleFocus[] },
  { name: "Neural Architectures", values: ["Transformer architectures", "Self-attention", "Token-mixing mechanisms", "Computationally efficient neural architectures"], roles: ["ai-ml", "retrieval-research"] as RoleFocus[] },
  { name: "Computational Efficiency", values: ["Efficient inference", "Computational trade-offs", "Memory efficiency", "Adaptive computational resource allocation", "Model evaluation"], roles: ["ai-ml", "retrieval-research"] as RoleFocus[] },
  { name: "Applied AI and Software Systems", values: ["Semantic retrieval", "Recommendation systems", "LLM evaluation", "Distributed systems", "Software architecture", "Reliable data pipelines", "AI-assisted software engineering"], roles: ["software-engineering", "ai-ml", "retrieval-research"] as RoleFocus[] },
];

export type ResearchItem = { project: string; role: string; institution: string; dates: string; advisor: string; status: ContentStatus; summary: string; highlights: string[]; detailGroups: { label: string; items: string[] }[]; tags: string[]; roles: RoleFocus[] };

export const research: ResearchItem[] = [
  {
    role: "Technical Lead & AI Researcher", project: "Session Scout", institution: "Cal Poly College of Engineering", dates: "April 2026–Present", advisor: "Professor Puneet Agarwal", status: "ongoing",
    summary: "An AI-powered decision-support system that helps conference attendees discover relevant presentations and construct personalized, conflict-free schedules.",
    highlights: ["Designed the full-stack architecture and selected the technology stack.", "Built semantic search and ranking with text embeddings and similarity scoring.", "Created a conflict-aware algorithm that builds schedules without overlapping sessions.", "Led a three-person team and evaluated five retrieval approaches across 5,116 presentations."],
    detailGroups: [
      { label: "Individual contributions", items: ["Established the development and research roadmap.", "Defined feature requirements, acceptance criteria, architectural constraints, and development responsibilities.", "Implemented document upload functionality and semantic retrieval and ranking functionality.", "Applied spec-driven development and AI-assisted implementation while reviewing generated code and maintaining separation of concerns.", "Collaborated on GitHub Actions CI/CD."] },
      { label: "Methodology", items: ["Compared BGE-small-en-v1.5, all-MiniLM-L6-v2, all-MiniLM-L12-v2, and a TF-IDF baseline.", "Used LLM-generated relevance judgments with partial human review, Precision@5, NDCG@5, end-to-end runtime, false-positive analysis, and representation granularity experiments.", "Compared whole-document embeddings, section-based segmentation, overlapping chunks, hybrid similarity aggregation, and model-dependent retrieval behavior."] },
      { label: "Held-out benchmark results", items: ["BGE-small achieved 98.4% Precision@5 and approximately 0.9558 NDCG@5.", "TF-IDF achieved 91.2% Precision@5 and approximately 0.9149 NDCG@5.", "BGE-small produced two false positives compared with eleven for TF-IDF.", "MiniLM-L12 achieved 96.0% Precision@5 and completed end-to-end evaluation in approximately 28.81 seconds, compared with 67.55 seconds for BGE-small.", "MiniLM-L12 reduced end-to-end evaluation runtime by approximately 57.3%, with a 2.4 percentage-point decrease in Precision@5."] },
    ],
    tags: ["FastAPI", "Python", "Next.js", "React", "TypeScript", "PostgreSQL", "AWS", "Docker", "Hugging Face", "Sentence Transformers", "Embeddings", "Vector similarity", "Retrieval evaluation", "Containerized Deployment", "Cloud Architecture", "CI/CD", "LLM-based evaluation", "Automated testing", "Acceptance criteria", "Semantic Search", "Information Retrieval", "Text Embeddings", "Recommendation Systems", "Ranking Algorithms", "NLP", "Document Extraction", "Web Scraping", "Scheduling Algorithms"], roles: ["software-engineering", "ai-ml", "retrieval-research"],
  },
  {
    role: "Independent Study", project: "Neural Representation Learning", institution: "Cal Poly College of Engineering", dates: "August 2026–Present", advisor: "Professor Maria Pantoja", status: "ongoing",
    summary: "An independent study of how machine-learning models represent meaning, with a focus on embeddings, transformers, and efficient retrieval.",
    highlights: ["Implemented Word2Vec and GloVe from scratch in Python.", "Studied embedding objectives, transformer architectures, and neural retrieval.", "Used PyTorch and Sentence Transformers, including model fine-tuning.", "Explored how model design affects meaning and computational cost."],
    detailGroups: [{ label: "Study focus", items: ["Mathematical foundations of embedding algorithms.", "Learning objectives and representation mechanisms.", "Transformer architectures and neural retrieval."] }, { label: "Implementation", items: ["Implemented Word2Vec and GloVe from scratch using Python.", "Worked with PyTorch and Sentence Transformers, including model fine-tuning."] }],
    tags: ["Representation Learning", "Word2Vec", "GloVe", "PyTorch", "Sentence Transformers", "Neural Retrieval"], roles: ["ai-ml", "retrieval-research"],
  },
  {
    role: "Proposed/Ongoing Research", project: "Efficient Neural Retrieval", institution: "Cal Poly College of Engineering", dates: "Ongoing", advisor: "Professor Maria Pantoja", status: "proposed",
    summary: "A proposed study of how search systems balance result quality, memory use, and response time.",
    highlights: ["Designing repeatable tests for dense-retrieval systems.", "Using Recall@k and NDCG@k to measure search quality.", "Studying when faster search causes meaningful losses in ranking quality."],
    detailGroups: [{ label: "Research direction", items: ["Relate retrieval effectiveness to index memory usage and query latency.", "Distinguish planned experiments from completed results."] }],
    tags: ["Neural Retrieval", "Recall@k", "NDCG@k", "Efficiency", "Evaluation"], roles: ["retrieval-research"],
  },
  {
    role: "Machine Learning Research Assistant", project: "Belonging Beyond Boundaries", institution: "Cal Poly College of Engineering", dates: "October 2025–March 2026", advisor: "Professor Sumona Mukhopadhyay", status: "completed",
    summary: "Built an EEG preprocessing pipeline to remove recording artifacts from survey responses.",
    highlights: ["Found that short recordings did not provide enough data for reliable independent component analysis.", "Combined recordings from each participant before cleaning them.", "Recovered the individual survey segments after preprocessing.", "Processed 2,605 recordings from 60 participants without fallback cleaning methods."],
    detailGroups: [{ label: "Methodological contribution", items: ["Implemented the preprocessing pipeline using Python and MNE.", "Used participant-level concatenation to provide more observations for ICA estimation, then recovered individual question-level segments.", "Successful processing does not by itself establish improved signal quality or universal superiority of the method."] }],
    tags: ["Python", "EEG", "MNE", "ICA", "Signal Processing", "Data Pipelines"], roles: ["ai-ml", "retrieval-research"],
  },
];

export const skills = [
  { name: "Programming Languages", values: ["Python", "Java", "TypeScript", "JavaScript", "C", "C++", "SQL"], roles: ["software-engineering", "ai-ml"] as RoleFocus[] },
  { name: "AI & Machine Learning", values: ["PyTorch", "TensorFlow", "scikit-learn", "Sentence Transformers", "Hugging Face", "NLP", "Embeddings", "Recommendation Systems", "Neural Retrieval", "pandas", "NumPy", "MNE"], roles: ["ai-ml", "retrieval-research"] as RoleFocus[] },
  { name: "Generative AI & LLM Engineering", values: ["OpenAI API", "Claude API", "Gemini API", "AWS Bedrock", "LangChain", "LLM-based evaluation"], roles: ["software-engineering", "ai-ml"] as RoleFocus[] },
  { name: "AI-Assisted Software Development", values: ["Claude Code", "OpenAI Codex", "Kiro", "AGENTS.md", "Spec-driven development", "Acceptance criteria"], roles: ["software-engineering", "ai-ml"] as RoleFocus[] },
  { name: "Frontend Development", values: ["React", "Next.js", "Svelte"], roles: ["software-engineering"] as RoleFocus[] },
  { name: "Backend & Software Engineering", values: ["FastAPI", "Java Play Framework", "Spring Boot", "Spring", "Express.js", "REST APIs", "MVC", "Microservices", "Automated testing", "Software architecture", "RabbitMQ", "Spring Cloud Config"], roles: ["software-engineering"] as RoleFocus[] },
  { name: "Databases & Vector Search", values: ["PostgreSQL", "MySQL", "MongoDB", "pgvector", "Pinecone", "ChromaDB", "Vector similarity", "Retrieval evaluation"], roles: ["software-engineering", "ai-ml", "retrieval-research"] as RoleFocus[] },
  { name: "Cloud & DevOps", values: ["AWS", "AWS CDK", "Cloud Architecture", "Docker", "Containerized Deployment", "Azure", "Git", "GitHub Actions", "CI/CD"], roles: ["software-engineering"] as RoleFocus[] },
];

export const experience = [
  { role: "Software Developer", organization: "Team fEMR", dates: "August 2026–December 2026", summary: "Built a Java service that gives devices persistent UUID-based identities inside a distributed system.", highlights: ["Added database storage, retrieval, configuration handling, and dependency injection.", "Made stored identities take priority over environment-based defaults.", "Wrote technical specifications, diagrams, unit tests, and integration tests.", "Contributed to MySQL integration, AWS CDK work, and automated testing."], tags: ["Java", "Java Play Framework", "MySQL", "pgvector", "AWS CDK", "MVC", "Software architecture", "Containerized Deployment", "Automated testing", "Acceptance criteria", "Dependency Injection", "Testing", "Agile", "Git"], roles: ["software-engineering"] as RoleFocus[] },
  { role: "Web Developer", organization: "California Polytechnic State University", dates: "January 2026–Present", summary: "Build accessible websites and web interfaces for Cal Poly projects.", highlights: ["Use semantic HTML, accessible navigation, clear headings, alt text, and readable color contrast.", "Collaborated on an AI-powered accessibility dashboard covering more than 4,000 Cal Poly courses.", "Support educational accessibility and cross-functional product development."], tags: ["Accessibility", "WCAG", "Web Development", "AWS"], roles: ["software-engineering"] as RoleFocus[] },
  { role: "Software Group Lead", organization: "Abbott × Society of Women Engineers", dates: "October 2025–May 2026", summary: "Led software work for an Arduino-based medical-device clip-closing mechanism.", highlights: ["Contributed to microcontroller software and hardware integration.", "Explored simpler control methods to improve actuation consistency."], tags: ["Arduino", "Embedded Systems", "Hardware Integration"], roles: ["software-engineering"] as RoleFocus[] },
];

export const teaching = { role: "Computer Science Tutor", organization: "Mt. San Antonio College · Private Tutoring", dates: "August 2024–July 2025", summary: "Tutored more than 200 students across data structures, algorithms, object-oriented programming, and programming fundamentals, with over five years of tutoring experience.", highlights: ["Collaborated with faculty to identify recurring student difficulties.", "Developed targeted explanations and problem-solving approaches.", "Mentored Burmese students navigating educational opportunities in the United States."], tags: ["Teaching", "Mentorship", "Data Structures", "Algorithms", "Object-Oriented Programming"] };

export const githubRepositoriesUrl = "https://github.com/Yun2828";
export const linkedinUrl = "https://www.linkedin.com/in/yun-waddy-oo";
export const contactEmail = "yunwaddyoo01@gmail.com";
export const youtubeUrl = "";
export const sessionScoutResults = [
  { label: "BGE-small", value: "98.4%", context: "Precision@5 on 25 held-out research-interest queries", evidenceType: "experimental" as const },
  { label: "MiniLM-L12", value: "96.0%", context: "Precision@5 on the same held-out evaluation", evidenceType: "experimental" as const },
  { label: "TF-IDF", value: "91.2%", context: "Precision@5 baseline", evidenceType: "experimental" as const },
];

export const projects = [
  { title: "Semantic Book Recommender", category: "AI / Machine Learning", description: "A book search tool that recommends titles by meaning, not just exact keywords.", highlights: ["Used embeddings and cosine similarity to compare book content.", "Added zero-shot classification for book categories.", "Reached 78% classification accuracy and reduced query latency by 60%."], technologies: ["Python", "NLP", "LangChain", "OpenAI API", "Pinecone", "Embeddings", "Cosine Similarity", "Semantic Search", "Zero-Shot Classification", "Model Evaluation", "Gradio", "pandas", "NumPy"], github: "https://github.com/Yun2828/Semantic-Book-Recommender", roles: ["ai-ml", "retrieval-research"] as RoleFocus[] },
  { title: "Malicious URL Analyzer", category: "AI / Machine Learning", description: "A web tool that checks URLs for phishing signals and returns an interpretable risk score.", highlights: ["Combined rule-based checks with Logistic Regression and Random Forest models.", "Identified more than 10 phishing indicators.", "Displayed risk factors so users can understand the result."], technologies: ["Python", "Streamlit", "Machine Learning", "Logistic Regression", "Random Forest", "Binary Classification", "Feature Engineering", "Explainable Predictions", "Model Evaluation"], github: "https://github.com/Yun2828/malicious-urls-analyzer", roles: ["ai-ml"] as RoleFocus[] },
  { title: "Stock Price Predictor", category: "AI / Machine Learning", description: "An LSTM model that estimates stock-price trends from historical market data.", highlights: ["Analyzed data from nine companies.", "Used the previous 60 trading days to predict the next value.", "Applied dropout and Adam optimization to reduce overfitting."], technologies: ["Python", "TensorFlow", "Keras", "Deep Learning", "LSTM", "Time-Series Forecasting", "Feature Engineering", "Model Training", "Dropout Regularization", "Adam Optimization", "pandas", "NumPy", "scikit-learn"], github: "https://github.com/Yun2828/Stock-Price-Prediction", roles: ["ai-ml"] as RoleFocus[] },
  { title: "Credit Card Fraud Detector", category: "AI / Machine Learning", description: "A Random Forest model that flags potentially fraudulent transactions in an imbalanced dataset.", highlights: ["Reached 97.47% precision and an 87.01% F1 score.", "Evaluated false positives and false negatives with a confusion matrix.", "Focused on finding fraud without overwhelming users with false alerts."], technologies: ["Python", "scikit-learn", "Random Forest", "Fraud Detection", "Imbalanced Classification", "Precision and Recall", "F1 Score", "Confusion Matrix", "Feature Engineering", "pandas", "NumPy"], github: "https://github.com/Yun2828/Credit-Card-Fraud-Detection", roles: ["ai-ml"] as RoleFocus[] },
  { title: "Markr", category: "Software Engineering", description: "A full-stack notes app for storing images, labels, and user-specific content.", highlights: ["Built the note workflow across the frontend, API, and database.", "Added authenticated editing and user-scoped data.", "Connected the React interface to an Express and MongoDB backend."], technologies: ["React", "JavaScript", "Express.js", "Node.js", "MongoDB", "REST APIs", "Full-Stack Development", "Authentication", "CRUD Operations", "Azure", "Cloud Architecture", "GitHub Actions", "CI/CD", "Automated testing"], github: "https://github.com/307-group/notes-app", roles: ["software-engineering"] as RoleFocus[] },
  { title: "Real-time Chat Rooms", category: "Software Engineering", description: "A browser chat app where messages appear instantly for connected users.", highlights: ["Used Socket.IO for live, two-way communication.", "Added Express routes for the backend.", "Updated messages without requiring a page reload."], technologies: ["JavaScript", "Node.js", "Express", "Socket.IO", "Real-Time Communication", "WebSockets", "REST APIs", "Event-Driven Architecture", "HTML", "CSS"], github: "https://github.com/Yun2828/Real-Time-Chat-Rooms", roles: ["software-engineering"] as RoleFocus[] },
  { title: "FitnessIQ", category: "Software Engineering", status: "In Development", description: "A fitness platform for tracking workouts and planning nutrition with AI-assisted recommendations.", highlights: ["Designed four backend services with Spring Boot and MySQL.", "Used RabbitMQ for communication between services.", "Used Spring Cloud Config for shared configuration.", "Added Gemini API support for personalized recommendations."], technologies: ["Java", "Spring", "Spring Boot", "MVC", "React", "Microservices", "Distributed Systems", "REST APIs", "MySQL", "RabbitMQ", "Event-Driven Architecture", "Spring Cloud Config", "Gemini API", "Docker", "AWS"], github: "https://github.com/Yun2828/FitnessIQ", roles: ["software-engineering", "ai-ml"] as RoleFocus[] },
  { title: "Poly-Sheets", category: "Software Engineering", status: "Completed", description: "A collaborative spreadsheet application developed as a CSC 3001 team project.", highlights: ["Developed a TypeScript monorepo spanning a Svelte client, Express server, shared types, sheet services, and formula packages.", "Implemented spreadsheet cell editing, REST API routes, WebSocket synchronization, and formula evaluation across service boundaries."], technologies: ["TypeScript", "Svelte", "Vite", "Express.js", "REST APIs", "WebSockets", "Formula Evaluation", "Spreadsheet Systems", "Monorepo"], roles: ["software-engineering"] as RoleFocus[] },
];

export const openSourceContributions = [{ title: "Daft", dates: "June 2026–July 2026", description: "Contributed compatibility aliases to Daft, a distributed data-processing engine with a Python interface.", technologies: ["Python", "Rust-backed Python", "API Compatibility"], github: "https://github.com/Yun2828/Daft", roles: ["software-engineering"] as RoleFocus[] }];

export type Activity = { event: string; date?: string; title?: string; description?: string; highlights: string[]; technologies: string[]; github?: string; devpost?: string; image?: string; images?: string[]; imageAlt?: string; reflection?: string; roles: RoleFocus[] };

export const activities: Activity[] = [
  { event: "AWS AI Summer Camp", title: "Accessibility VPAT Assessment", description: "Prototyped a workflow that uses AWS Bedrock to review accessibility documents and organize findings for human follow-up.", highlights: ["Classified findings as Ready, Denied, Human Review Required, or TAAP Required.", "Kept a human reviewer in the decision process."], technologies: ["Python", "AWS Bedrock", "PyMuPDF", "Pytest", "Spec-driven development"], images: ["/images/events/aws-ai-camp-discussion.png", "/images/events/aws-ai-camp-collaboration.png", "/images/events/aws-ai-camp-group.jpg"], imageAlt: "AWS AI Summer Camp photo", roles: ["ai-ml", "software-engineering"] as RoleFocus[] },
  { event: "Cal Hacks 2025", title: "GradPath", description: "An AI-powered platform that helps graduates plan careers and connect with relevant peers.", highlights: ["Built an LLM-powered peer-matching workflow using cosine similarity.", "Generated actionable subtasks from larger career goals.", "Added community chat and one-to-one messaging concepts."], technologies: ["React", "Python", "FastAPI", "ChromaDB", "Sentence Transformers", "Toolhouse AI"], github: "https://github.com/vincent3477/GraduateSupportApp", devpost: "https://devpost.com/software/new-graduate-support", imageAlt: "GradPath project interface", roles: ["software-engineering", "ai-ml"] as RoleFocus[] },
  { event: "Gemini 3 Hackathon", title: "FindMySpot", description: "A privacy-first map app that recommends nearby places using crowd levels, activity, and Gemini-powered search.", highlights: ["Created privacy-first, real-time crowd visualizations.", "Added activity-based discovery for restaurants, parks, libraries, and study spots.", "Integrated Gemini-powered search and recommendations."], technologies: ["TypeScript", "JavaScript", "Tailwind CSS", "Google Gemini API"], devpost: "https://devpost.com/software/findmyspot-zkmyin", imageAlt: "FindMySpot project image", roles: ["ai-ml", "software-engineering"] as RoleFocus[] },
  { event: "KiroHacks", title: "Constraint IQ", description: "An AI-assisted tool that checks engineering drawings for manufacturing issues before production.", highlights: ["Analyzed engineering drawings for manufacturing-readiness issues.", "Connected upload, parsing, analysis, and visualization into one workflow.", "Focused on reducing rework, material waste, and production delays."], technologies: ["React", "Python", "FastAPI", "Docker", "Gemini API", "Kiro", "Spec-driven development"], devpost: "https://devpost.com/software/constraint-iq", imageAlt: "Constraint IQ project image", roles: ["software-engineering", "ai-ml"] as RoleFocus[] },
];

export const events: Activity[] = [
  { event: "Google I/O 2026", date: "2026", title: "Google I/O 2026", description: "Invited to attend Google’s flagship developer conference through its invitation-only, in-person experience at Shoreline Amphitheatre, exploring emerging technologies in artificial intelligence and software development.", highlights: [], technologies: [], images: ["/images/events/google-io-photo-booth.jpg", "/images/events/google-io-android.jpg", "/images/events/google-io-latte.jpg", "/images/events/google-io-antigravity.jpg"], imageAlt: "Google I/O 2026 event photo", roles: ["ai-ml", "software-engineering"] as RoleFocus[] },
  { event: "AI Symposium 2025", date: "2025", title: "AI Symposium 2025", description: "Presented Session Scout at Cal Poly's 2025 AI Symposium.", highlights: [], technologies: [], image: "/images/events/ai-symposium.jpeg", imageAlt: "AI Symposium 2025 industry panel", roles: ["ai-ml", "retrieval-research"] as RoleFocus[] },
  { event: "INFORMS Annual Meeting 2026", date: "2026", title: "INFORMS Annual Meeting 2026", description: "Presented Session Scout at the 2026 INFORMS Annual Meeting in San Francisco, California.", highlights: [], technologies: [], imageAlt: "INFORMS Annual Meeting 2026 event photo", roles: ["ai-ml", "retrieval-research"] as RoleFocus[] },
];

export const presentations = [
  { title: "Session Scout: An AI-Based Decision Support Tool for Discovering Relevant Conference Presentations", venue: "2026 INFORMS Annual Meeting", location: "San Francisco, California", authors: ["Puneet Agarwal", "T. Erb", "A. Hill", "Yun Waddy Oo"], status: "Presented", manuscript: "Two co-authored manuscripts in preparation", roles: ["retrieval-research", "ai-ml"] as RoleFocus[] },
  { title: "Session Scout", venue: "Cal Poly AI Symposium 2026", location: "Cal Poly", authors: ["Yun Waddy Oo"], status: "Presented", manuscript: "", roles: ["retrieval-research", "ai-ml"] as RoleFocus[] },
];

export const certifications = [
  { title: "Data Science and ML Fundamentals Certificate", topics: ["Python", "pandas", "Unsupervised Learning", "Clustering", "Classification", "Regression", "Prediction"], roles: ["ai-ml"] as RoleFocus[] },
  { title: "AI / Machine Learning Certificate", topics: ["Python", "NLP", "LLMs", "LangChain", "Pinecone", "Speech Recognition"], roles: ["ai-ml", "retrieval-research"] as RoleFocus[] },
  { title: "AWS AI Practitioner Certificate", topics: ["Foundation Model Optimization", "AI Security", "Compliance", "Governance", "Generative AI Solutions"], roles: ["ai-ml", "software-engineering"] as RoleFocus[] },
];

export const education = { school: "California Polytechnic State University, San Luis Obispo", degree: "B.S. Computer Science", dates: "2025–2027", expectedGraduation: "May 2027", coursework: ["Algorithms", "Data Structures", "Operating Systems", "Systems Programming", "Artificial Intelligence", "Machine Learning", "Distributed Systems", "Database Systems", "Software Engineering", "Knowledge Discovery from Data"], affiliations: ["Google Developer Program", "Society of Women Engineers", "Women in Software and Hardware", "CodePath", "Hack Your Summer"], roles: ["software-engineering", "ai-ml", "retrieval-research"] as RoleFocus[] };
export const additionalEducation = { school: "Mt. San Antonio College", degree: "Associate Degree in Mathematics with Honors", dates: "Graduated June 2025" };
export const focusKeywords = ["Semantic Retrieval", "Representation Learning", "Recommendation Systems", "Software Architecture", "Data Pipelines", "Applied AI"];
export const technicalNotes = { title: "Technical Notes", description: "An extensible space for future articles on representation learning, retrieval evaluation, software systems, and AI-assisted engineering.", status: "Coming soon" };
export const cvSection = { title: "CV / Resume", description: "The portfolio content is structured to support a focused CV or resume for software engineering, applied AI, machine learning, and research opportunities.", status: "Resume content available through the contact link" };

export type ConstellationInterest = { id: string; label: string; description: string; primary?: boolean };
export type ConstellationWork = { id: string; label: string; sourceType: "research" | "project" | "experience" | "open-source"; sourceKey: string; interestIds: string[]; position: { x: number; y: number } };

export const constellationInterests: ConstellationInterest[] = [
  { id: "representation-learning", label: "Neural Representation Learning", description: "How learned representations preserve and recover task-relevant semantic information.", primary: true },
  { id: "machine-learning", label: "Machine Learning", description: "Learning algorithms, objectives, evaluation, and applied intelligent systems.", primary: true },
  { id: "computational-efficiency", label: "Computational Efficiency", description: "The trade-offs among ranking quality, inference time, memory use, and computational resources.", primary: true },
  { id: "software-systems", label: "Software Systems", description: "Reliable architectures, data pipelines, distributed services, and maintainable software.", primary: true },
  { id: "mathematical-foundations", label: "Mathematical Foundations", description: "Mathematical and statistical ideas underlying learning algorithms and representations." },
  { id: "learning-algorithms", label: "Learning Algorithms", description: "Training objectives, optimization, and algorithmic design." },
  { id: "optimization", label: "Optimization", description: "Designing objectives and procedures that make learning effective and efficient." },
  { id: "neural-architectures", label: "Neural Architectures", description: "Architectural mechanisms for learning useful representations." },
  { id: "transformers", label: "Transformer Architectures", description: "Self-attention and token-mixing mechanisms for contextual representations." },
  { id: "self-attention", label: "Self-Attention", description: "Contextual interaction between tokens in neural representations." },
  { id: "semantic-retrieval", label: "Semantic Retrieval", description: "Retrieving and ranking information according to semantic relevance." },
  { id: "embedding-models", label: "Embedding Models", description: "Embedding algorithms and model choices for semantic comparison." },
  { id: "information-preservation", label: "Information Preservation", description: "Preserving meaning through pooling, compression, segmentation, and representation choices." },
  { id: "efficient-inference", label: "Efficient Inference", description: "Reducing runtime and resource use while retaining useful model behavior." },
  { id: "ai-evaluation", label: "AI Evaluation", description: "Controlled experiments, relevance judgments, ranking metrics, and error analysis." },
  { id: "distributed-systems", label: "Distributed Systems", description: "Services, persistence, communication, and coordination across system components." },
  { id: "data-engineering", label: "Data Engineering", description: "Reliable data processing, storage, pipelines, and database integration." },
  { id: "software-architecture", label: "Software Architecture", description: "System boundaries, interfaces, requirements, and maintainable implementation decisions." },
];

export const constellationWork: ConstellationWork[] = [
  { id: "session-scout", label: "Session Scout", sourceType: "research", sourceKey: "Session Scout", interestIds: ["representation-learning", "semantic-retrieval", "embedding-models", "computational-efficiency", "ai-evaluation", "software-architecture"], position: { x: 49, y: 34 } },
  { id: "neural-representation-learning", label: "Word2Vec and GloVe", sourceType: "research", sourceKey: "Neural Representation Learning", interestIds: ["representation-learning", "mathematical-foundations", "learning-algorithms", "embedding-models", "neural-architectures"], position: { x: 28, y: 28 } },
  { id: "efficient-neural-retrieval", label: "Efficient Neural Retrieval", sourceType: "research", sourceKey: "Efficient Neural Retrieval", interestIds: ["semantic-retrieval", "computational-efficiency", "efficient-inference", "ai-evaluation", "information-preservation"], position: { x: 72, y: 25 } },
  { id: "eeg-research", label: "EEG Research", sourceType: "research", sourceKey: "Belonging Beyond Boundaries", interestIds: ["machine-learning", "data-engineering", "ai-evaluation", "software-architecture"], position: { x: 80, y: 70 } },
  { id: "team-femr", label: "Team fEMR", sourceType: "experience", sourceKey: "Team fEMR", interestIds: ["software-systems", "distributed-systems", "data-engineering", "software-architecture"], position: { x: 26, y: 70 } },
  { id: "web-developer", label: "Accessibility Dashboard", sourceType: "experience", sourceKey: "California Polytechnic State University", interestIds: ["software-systems", "software-architecture", "data-engineering", "machine-learning"], position: { x: 17, y: 50 } },
  { id: "daft", label: "Daft", sourceType: "open-source", sourceKey: "Daft", interestIds: ["software-systems", "distributed-systems", "software-architecture", "data-engineering"], position: { x: 84, y: 48 } },
  { id: "semantic-book-recommender", label: "Semantic Book Recommender", sourceType: "project", sourceKey: "Semantic Book Recommender", interestIds: ["representation-learning", "semantic-retrieval", "embedding-models", "machine-learning"], position: { x: 34, y: 84 } },
  { id: "fitness-iq", label: "FitnessIQ", sourceType: "project", sourceKey: "FitnessIQ", interestIds: ["software-systems", "software-architecture", "distributed-systems", "machine-learning"], position: { x: 68, y: 84 } },
  { id: "poly-sheets", label: "Poly-Sheets", sourceType: "project", sourceKey: "Poly-Sheets", interestIds: ["software-systems", "software-architecture", "distributed-systems", "data-engineering"], position: { x: 50, y: 92 } },
  { id: "markr", label: "Markr", sourceType: "project", sourceKey: "Markr", interestIds: ["software-systems", "software-architecture", "data-engineering"], position: { x: 14, y: 86 } },
  { id: "real-time-chat", label: "Real-time Chat Rooms", sourceType: "project", sourceKey: "Real-time Chat Rooms", interestIds: ["software-systems", "distributed-systems", "software-architecture"], position: { x: 87, y: 86 } },
  { id: "semantic-book-recommender-project", label: "Malicious URL Analyzer", sourceType: "project", sourceKey: "Malicious URL Analyzer", interestIds: ["machine-learning", "ai-evaluation", "software-architecture"], position: { x: 10, y: 34 } },
  { id: "stock-price-predictor", label: "Stock Price Predictor", sourceType: "project", sourceKey: "Stock Price Predictor", interestIds: ["machine-learning", "neural-architectures", "ai-evaluation"], position: { x: 90, y: 30 } },
  { id: "fraud-detector", label: "Credit Card Fraud Detector", sourceType: "project", sourceKey: "Credit Card Fraud Detector", interestIds: ["machine-learning", "ai-evaluation", "data-engineering"], position: { x: 8, y: 64 } },
];

export type CredentialCategory = "certification" | "award" | "honor" | "training";
export type Credential = { id: string; title: string; category: CredentialCategory; issuer: string; date?: string; description?: string; skills?: string[]; review?: string };

export const credentials: Credential[] = [
  { id: "aws-ai-practitioner", title: "AWS AI Practitioner Certificate", category: "certification", issuer: "AWS", description: "Credential title and credential type require confirmation before publishing.", skills: ["Foundation Model Optimization", "AI Security", "Compliance", "Governance", "Generative AI"] },
  { id: "edx-ai-ml", title: "AI / Machine Learning Certificate", category: "certification", issuer: "edX", description: "Coursework covering Python, natural language processing, machine learning, and applied AI." },
  { id: "edx-data-science", title: "Data Science and ML Fundamentals Certificate", category: "certification", issuer: "edX", description: "Coursework covering Python, data analysis, classification, regression, clustering, and unsupervised learning." },
  { id: "technical-interview-prep", title: "Technical Interview Preparation", category: "training", issuer: "CodePath", description: "Algorithms, technical problem-solving, and interview preparation." },
  { id: "mep-scholarship", title: "MEP Scholarship Award", category: "award", issuer: "Cal Poly" },
  { id: "undergraduate-research-stipend", title: "College of Engineering Undergraduate Research Stipend", category: "award", issuer: "Cal Poly" },
  { id: "stem-tutor-award", title: "STEM Tutor Award", category: "award", issuer: "TERC, Mt. San Antonio College" },
  { id: "organizational-leadership-award", title: "Organizational Leadership Award", category: "award", issuer: "LEAD Program, Mt. San Antonio College" },
  { id: "personal-leadership-award", title: "Personal Leadership Award", category: "award", issuer: "LEAD Program, Mt. San Antonio College" },
  { id: "outstanding-student-award", title: "Outstanding Student Award", category: "award", issuer: "Rakhine National Association" },
  { id: "cal-poly-deans-list", title: "Dean's List", category: "honor", issuer: "Cal Poly", description: "Academic honor received for two consecutive quarters." },
  { id: "msac-presidents-list", title: "President's List", category: "honor", issuer: "Mt. San Antonio College", description: "Academic honor received across multiple semesters." },
  { id: "student-distinction-nominee", title: "Student of Distinction Nominee", category: "honor", issuer: "Mt. San Antonio College", date: "2025", description: "Nomination; not a received award." },
  { id: "myanmar-mathematics-score", title: "Second-Highest National Mathematics Score Tier", category: "honor", issuer: "Myanmar Matriculation Examination" },
  { id: "stem-academic-distinction", title: "STEM Academic Distinction", category: "honor", issuer: "TTC Myanmar", description: "Academic distinction received for three consecutive years." },
];

export type ActivityCategory = "conference" | "presentation" | "hackathon" | "program" | "community";
export type PortfolioActivity = {
  id: string;
  title: string;
  category: ActivityCategory;
  date?: string;
  location?: string;
  role?: string;
  description: string;
  stats?: { value: string; label: string }[];
  video?: { src: string; poster?: string; alt: string };
  application?: string;
  collaboration?: string;
  projectDescription?: string;
  technicalDetails?: string;
  teamName?: string;
  officialUrl?: string;
  officialConferenceUrl?: string;
  highlights?: string[];
  technologies?: string[];
  relatedProjectId?: string;
  relatedCredentialId?: string;
  github?: string;
  devpost?: string;
  media?: { src: string; alt: string; caption?: string }[];
};

export const portfolioActivities: PortfolioActivity[] = [
  { id: "aws-ai-summer-camp", title: "AWS AI Summer Camp", category: "program", date: "2026", role: "Selected Participant & Project Presenter", description: "Selected through a competitive CSU-wide application process. Collaborated with a five-person team spanning computer science, biological science, and social science.", stats: [{ value: "1,000+", label: "Applicants" }, { value: "68", label: "Cohort participants" }], teamName: "SLO Motion, Fast Report", projectDescription: "Developed and presented an AI-assisted VPAT assessment solution for Sonoma State University.", technicalDetails: "Developed a desktop workflow that extracts VPAT content from PDF, DOCX, and plain-text files, applies evidence-based accessibility scoring, generates a PDF report, and uses AWS Bedrock for rubric-based verdict generation with deterministic fallback rules.", officialUrl: "https://dxhub.calpoly.edu/ai-summer-camp-archive/2026-csu-ai-summer-camp-projects/slo-motion-fast-report-csu/", application: "AI-Assisted Accessibility Assessment", highlights: ["Automated document extraction and accessibility scoring.", "Generated rubric-based assessments using AWS Bedrock.", "Designed a human-in-the-loop review workflow."], technologies: ["Python", "AWS Bedrock", "PyMuPDF", "Pytest"], relatedProjectId: "accessibility-vpat-assessment", media: [{ src: "/images/events/aws-ai-camp-discussion.png", alt: "AWS AI Summer Camp discussion" }, { src: "/images/events/aws-ai-camp-collaboration.png", alt: "AWS AI Summer Camp collaboration" }, { src: "/images/events/aws-ai-camp-group.jpg", alt: "AWS AI Summer Camp group" }] },
  { id: "informs-2026", title: "INFORMS Annual Meeting 2026", category: "presentation", date: "2026", location: "San Francisco, California", description: "Presented Session Scout, an AI tool that helps conference attendees find relevant presentations and build personalized schedules.", application: "Session Scout", highlights: ["Presentation: Session Scout: An AI-Based Decision Support Tool for Discovering Relevant Conference Presentations."], video: { src: "/images/events/informs-presentation.mp4", poster: "/images/events/informs-yun-presenting.jpg", alt: "Yun presenting Session Scout at the INFORMS Annual Meeting" }, officialConferenceUrl: "https://submissions.mirasmart.com/InformsAnnual2026/Itinerary/PresentationDetail.aspx?evdid=1169", relatedProjectId: "session-scout", media: [{ src: "/images/events/informs-yun-presenting.jpg", alt: "Yun presenting Session Scout at the INFORMS Annual Meeting" }, { src: "/images/events/informs-group-photo.jpg", alt: "INFORMS Annual Meeting group photo" }, { src: "/images/events/informs-cal-poly-group.jpg", alt: "Cal Poly group at the INFORMS Annual Meeting" }] },
  { id: "cal-poly-ai-symposium-2026", title: "Cal Poly AI Symposium 2026", category: "presentation", date: "2026", description: "Presented Session Scout and its use of semantic search, recommendations, and schedule planning.", application: "Session Scout", relatedProjectId: "session-scout", media: [{ src: "/images/events/ai-symposium.jpeg", alt: "Cal Poly AI Symposium 2026" }] },
  { id: "google-io-2026", title: "Google I/O 2026", category: "conference", date: "2026", location: "Mountain View, California", role: "Invited Attendee", description: "Invited to attend Google’s flagship developer conference through its invitation-only, in-person experience at Shoreline Amphitheatre, exploring emerging technologies in artificial intelligence and software development.", media: [{ src: "/images/events/google-io-photo-booth.jpg", alt: "Google I/O 2026 photo booth" }, { src: "/images/events/google-io-android.jpg", alt: "Google I/O 2026 Android display" }, { src: "/images/events/google-io-latte.jpg", alt: "Google I/O 2026 event photo" }, { src: "/images/events/google-io-antigravity.jpg", alt: "Google I/O 2026 event photo" }] },
  { id: "cal-hacks-2025", title: "Cal Hacks 2025", category: "hackathon", date: "2025", description: "Built GradPath, an AI platform that helps graduates plan careers, break goals into tasks, and connect with relevant peers.", application: "GradPath", highlights: ["Matched peers by shared interests using semantic similarity.", "Turned broad career goals into smaller tasks.", "Added community and one-to-one communication concepts."], technologies: ["React", "Python", "FastAPI", "ChromaDB", "Sentence Transformers", "Toolhouse AI"], relatedProjectId: "gradpath", github: "https://github.com/vincent3477/GraduateSupportApp", devpost: "https://devpost.com/software/new-graduate-support" },
  { id: "gemini-3-hackathon", title: "Gemini 3 Hackathon", category: "hackathon", date: "2025", description: "Built FindMySpot, a privacy-first map that recommends nearby places using crowd levels, activity, and AI-powered search.", application: "FindMySpot", highlights: ["Visualized crowd levels.", "Recommended restaurants, parks, libraries, and study spots.", "Added Gemini-powered search and recommendations."], technologies: ["TypeScript", "JavaScript", "Tailwind CSS", "Google Gemini API"], relatedProjectId: "findmyspot", devpost: "https://devpost.com/software/findmyspot-zkmyin" },
  { id: "kirohacks", title: "KiroHacks", category: "hackathon", date: "2025", description: "Built Constraint IQ, an AI-assisted tool that checks engineering drawings for manufacturing-readiness issues before production.", application: "Constraint IQ", highlights: ["Accepted engineering drawing uploads.", "Parsed documents and analyzed potential issues.", "Visualized manufacturing-related findings."], technologies: ["React", "Python", "FastAPI", "Docker", "Gemini API", "Kiro"], relatedProjectId: "constraint-iq", devpost: "https://devpost.com/software/constraint-iq" },
  { id: "society-women-engineers", title: "Society of Women Engineers", category: "community", date: "2025", description: "Professional affiliation and engineering collaboration, including participation in the Abbott industry project.", application: "Abbott × Society of Women Engineers", relatedProjectId: "team-femr" },
  { id: "women-software-hardware", title: "Women in Software and Hardware", category: "community", date: "2025", description: "Student organization affiliation." },
  { id: "google-developer-program", title: "Google Developer Program", category: "community", date: "2025", description: "A developer community for learning Google technologies, completing hands-on learning paths, earning skill badges, sharing projects, and connecting with other developers." },
  { id: "codepath", title: "CodePath", category: "program", date: "2025", description: "Completed technical interview preparation focused on algorithms and problem-solving.", relatedCredentialId: "technical-interview-prep" },
  { id: "hack-your-summer", title: "Hack Your Summer", category: "program", date: "2026", description: "Program affiliation listed in the portfolio." },
  { id: "ucla-leadership-conference", title: "UCLA Leadership Conference", category: "conference", date: "2024", description: "Leadership-focused professional development." },
];

export const activityProjectRecords = [
  { title: "GradPath", category: "AI / Machine Learning", description: "An AI platform that helps graduates plan careers, break goals into tasks, and connect with relevant peers.", highlights: ["Matched peers by shared interests using semantic similarity.", "Turned broad career goals into smaller tasks.", "Added community and one-to-one communication concepts."], technologies: ["React", "Python", "FastAPI", "ChromaDB", "Vector Search", "Sentence Transformers", "Semantic Similarity", "LLM Integration", "Recommendation Systems", "Toolhouse AI"], github: "https://github.com/vincent3477/GraduateSupportApp", devpost: "https://devpost.com/software/new-graduate-support", roles: ["ai-ml", "software-engineering"] as RoleFocus[] },
  { title: "FindMySpot", category: "AI / Machine Learning", description: "A privacy-first map that recommends nearby places using crowd levels, activity, and AI-powered search.", highlights: ["Visualized crowd levels.", "Recommended restaurants, parks, libraries, and study spots.", "Added Gemini-powered search and recommendations."], technologies: ["TypeScript", "JavaScript", "Tailwind CSS", "Google Gemini API", "AI Search", "Recommendation Systems", "Real-Time Data Visualization", "Privacy-First Design", "Responsive Web Development"], devpost: "https://devpost.com/software/findmyspot-zkmyin", roles: ["ai-ml", "software-engineering"] as RoleFocus[] },
  { title: "Constraint IQ", category: "AI / Machine Learning", description: "An AI-assisted tool that checks engineering drawings for manufacturing-readiness issues before production.", highlights: ["Accepted engineering drawing uploads.", "Parsed documents and analyzed potential issues.", "Visualized manufacturing-related findings."], technologies: ["React", "Python", "FastAPI", "Document Processing", "AI-Assisted Analysis", "REST APIs", "Docker", "Gemini API", "Kiro", "Spec-driven development"], devpost: "https://devpost.com/software/constraint-iq", roles: ["ai-ml", "software-engineering"] as RoleFocus[] },
  { title: "Accessibility VPAT Assessment", category: "AI / Machine Learning", description: "An AI-assisted workflow for reviewing accessibility documents and organizing findings for human follow-up.", highlights: ["Classified findings as Ready, Denied, Human Review Required, or TAAP Required.", "Kept final decisions with a human reviewer."], technologies: ["Python", "AWS Bedrock", "Generative AI", "Document Processing", "PyMuPDF", "Human-in-the-Loop Review", "Classification Workflows", "Pytest", "Spec-driven development"], roles: ["ai-ml", "software-engineering"] as RoleFocus[] },
];

export const activityWorkNodes: ConstellationWork[] = activityProjectRecords.map((project) => ({ id: project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), label: project.title, sourceType: "project", sourceKey: project.title, interestIds: ["machine-learning", "software-architecture"], position: { x: 50, y: 50 } }));
