export const RESUME_LINK = "https://docs.google.com/document/d/14whOBrmCklPlwmIumzJENtggw4LRebGi/edit?usp=sharing&ouid=101540506680974970019&rtpof=true&sd=true";

export const heroContent = {
  greeting: "Hi, my name is",
  name: "Ritesh Pashikanti",
  emoji: "👋",
  intro:
    "AI/ML Developer focused on intelligent applications and practical software solutions. Outside of tech, I enjoy gaming, anime, and discovering new things.",
  highlight:
    "", 
  callToAction: "Always on the lookout for new, exciting opportunities! Feel free to",
  linkText: "reach out",
};

export const ASSETS = {
  marqueeBannerPng: "https://2tbvn4haj0.ufs.sh/f/jTupBFNKiwOdYQmj72MQnJx6waY0mdLOvijU4ZgC9fyrzhDB",
  noiseLight: "https://2tbvn4haj0.ufs.sh/f/jTupBFNKiwOdIOeZYna9fZUb5QXuMdGaP9yYqsJ6mljEhpAI",
};

export const aboutContent = {
  paragraphs: [
    "Hi, I'm Ritesh, an AI/ML student and developer from Hyderabad.",
    "I enjoy building intelligent applications, automation workflows, and software that solves practical problems. What started as an interest in Python and machine learning gradually evolved into a passion for creating complete products—from training models to building the systems around them.",
    "I'm naturally curious and love understanding how things work, whether it's a new technology, a complex problem, or an interesting idea. Outside of tech, I spend my time gaming, watching anime, and learning about whatever catches my attention next.",
  ],
  tags: ["Python", "Machine Learning", "Automation", "Gaming", "Anime"],
};

export interface ProjectItem {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  link: string;
  githubLink?: string;
  techStack?: string[];
}


export const experienceOverview = {
  focusAreas: ["Machine Learning", "NLP", "Automation", "Software Development"],
  primaryStack: ["Python", "Java", "SQL", "Scikit-learn", "Pandas", "NumPy"],
  tools: ["Docker", "Kubernetes", "MLflow", "ArgoCD", "Git", "GitHub", "Jupyter"],
};

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  duration: string;
  type?: string;
  description: string;
  link: string;
  highlights?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "360digitmg-trainee",
    title: "Data Science Trainee",
    company: "AISPRY & 360DigiTMG",
    duration: "Dec 2025 – Apr 2026",
    description:
      "Worked on biomedical data analysis and machine learning workflows, processing datasets containing 1,000+ records. Built predictive models, performed data preprocessing and feature engineering, and achieved 94.2% accuracy with a 0.97 AUC using Logistic Regression.",
    link: "https://360digitmg.com/",
    highlights: ["94.2% accuracy", "0.97 AUC", "1,000+ records", "Logistic Regression"],
  },
  {
    id: "ea-virtual",
    title: "Software Engineering Virtual Experience",
    company: "Electronic Arts (EA)",
    duration: "Nov 2024",
    description:
      "Completed a software engineering simulation focused on game development workflows. Designed feature proposals, implemented game object classes, improved inventory systems, and resolved live software bugs while applying software engineering best practices.",
    link: "https://www.ea.com/",
    highlights: ["Feature Proposal" ,"Game Object Class","Inventory System","Live Bugfix"],

  },
];

export const projects: ProjectItem[] = [
  {
    id: "sentinel-net",
    imageSrc: "/images/project_sentinel_net.png",
    imageAlt: "Sentinel Net – network threat detection dashboard",
    title: "Sentinel Net",
    description:
      "Built an end-to-end phishing detection platform that identifies malicious domains using machine learning. The system automates data processing, model training, and deployment through a production-ready ML pipeline, exposing predictions via a REST API.",
    link: "https://sentinelnet-twz9.onrender.com/",
    githubLink: "https://github.com/strengthFTW/SentinelNet",
    techStack: ["Python", "FastAPI", "Scikit-learn", "Docker", "Kubernetes", "MLflow", "ArgoCD"]
  },
  {
    id: "scriptoria",
    imageSrc: "/images/project_scriptoria.png",
    imageAlt: "Scriptoria – AI screenplay generation",
    title: "Scriptoria",
    description:
      "Developed an AI-assisted writing platform that transforms story ideas into structured three-act screenplays. By combining NLP techniques with large language models, Scriptoria generates formatted narrative drafts in minutes.",
    link: "https://scriptoria-s0wd.onrender.com/",
    githubLink: "https://github.com/strengthFTW/Scriptoria",
    techStack: ["React", "Flask", "Supabase", "LLM APIs", "NLP"]
  },
  {
    id: "game-feature-prioritization",
    imageSrc: "/images/project_game_nlp.png",
    imageAlt: "Game Feature Prioritization Engine dashboard",
    title: "Game Feature Prioritization Engine",
    description:
      "Designed a review analytics engine that processes thousands of player reviews to uncover recurring issues and sentiment trends. The system categorizes feedback and ranks improvements, helping teams prioritize updates.",
    link: "https://feature-rank.vercel.app/",
    githubLink: "https://github.com/strengthFTW/Game-Feature---Prioritization-Engine",
    techStack: ["Python", "Pandas", "Scikit-learn", "NLP", "TF-IDF"]
  },
];



export interface MarqueeRepo {
  name: string;
  language: string;
  githubUrl: string;
}

export const marqueeRepos: MarqueeRepo[] = [
  { name: "Scriptoria", language: "JavaScript", githubUrl: "https://github.com/strengthFTW/Scriptoria" },
  { name: "RepLock", language: "Python", githubUrl: "https://github.com/strengthFTW/RepLock" },
  { name: "SentinelNet", language: "Python", githubUrl: "https://github.com/strengthFTW/SentinelNet" },
  { name: "Closet-Randomizer", language: "Node.js", githubUrl: "https://github.com/strengthFTW/Closet-Randomizer" },
  { name: "CalisteniX", language: "JavaScript", githubUrl: "https://github.com/strengthFTW/CalisteniX" },
];

export const musicContent = {
  title: "My Café",
  artist: "Spotify Playlist",
  description: "A collection of songs I've been listening to recently.",
  playlistUrl:
    "https://open.spotify.com/playlist/1tRinCfxquho1oIqhA2gOy?si=n-jwwmh6QdaAUa19p5vqkw",
};

export const resumeData = {
  education: {
    preview: "B.Tech AI/ML • CGPA 8.44",
    title: "B.Tech in Computer Science (Artificial Intelligence & Machine Learning)",
    duration: "2023 – Present",
    institution: "Marri Laxman Reddy Institute of Technology and Management",
    cgpa: "CGPA: 8.44 / 10",
  },
  achievements: {
    preview: "Cisco Top 10 • Gold Medal",
    title: "Top 10 – Cisco NetAcad Riders (APJC Region)",
    description: "Ranked 10th among 1,000+ participants and awarded a Gold Medal for technical excellence.",
  },
  certifications: {
    preview: "5 Featured Certifications",
    items: [
      { name: "Oracle Generative AI Professional", image: "images/oracle.png", link: "https://education.oracle.com/oracle-generative-ai-professional-certificate/otn/product/507823" },
      { name: "Cisco NetAcad Riders", image: "images/cisco.png", link: "https://web.cvent.com/survey/certificate/928d2a35-f1b6-4c5d-b1d3-842264641967?r=2bab7f44-04ce-4c1f-8756-5cc6c87fec7e&code=NetRiders+Gold+Certificate" },
      { name: "IBM Ai Agent-Architect", image: "images/ibm.png", link: "https://skills.yourlearning.ibm.com/certificate/share/e823db83a8ewogICJsZWFybmVyQ05VTSIgOiAiNTAxNTQ1OFJFRyIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIiwKICAib2JqZWN0SWQiIDogIlBMQU4tM0I3MzQ3RTZEM0MwIgp98990ea6fe8-10" },
      { name: "AWS Cloud Practitioner Essentials", image: "images/aws.png", link: "https://coursera.org/share/e55f93a5690fe56c5a9b5974c320cced" },
      { name: "Electronic Arts Software Engineering Job Simulation", image: "images/ea.png", link: "https://www.theforage.com/simulations/electronic-arts/software-engineering-awbf/completed" }
    ]
  },
  beyondTech: {
    preview: "YouTube Creator • 1.3k+ Subscribers",
    description: "Outside of development, I enjoy gaming, anime, and exploring new technologies."
  }
};

export const menuItems = [
  { href: "#Experience", text: "Experience" },
  { href: "#Projects", text: "Projects" },
  {
    href: "#Resume",
    text: "Resume",
    isExternal: false,
  },
  { href: "#Contact", text: "Contact" },
];

export const footerLinks = [
  {
    href: "https://linkedin.com/in/ritesh-pashikanti",
    text: "LinkedIn",
  },
  {
    href: "mailto:riteshpashikantii@gmail.com",
    text: "Email",
  },
  {
    href: "https://github.com/strengthFTW",
    text: "GitHub",
  },
];
