export const links = {
  github: "https://github.com/utsav1103",
  linkedin: "https://www.linkedin.com/in/utsav-vaghela11",
  x: "https://x.com/utsavu858",
  email: "utsavu858@gmail.com",
} as const;
export const archive = [
  {
    name: "School Management System",
    url: "https://github.com/utsav1103/School_Management_System",
  },
  {
    name: "AI Resume Analyzer",
    url: "https://github.com/utsav1103/ai-resume-analyzer",
  },
  {
    name: "SELLIFY",
    url: "https://github.com/utsav1103/SELLIFY",
  },
  {
    name: "3D Portfolio",
    url: "https://github.com/utsav1103/Portfolio3d",
  },
  {
    name: "AI Writing Assistant",
    url: "https://github.com/utsav1103/AI_writing_assistant",
  },
  {
    name: "Chat App",
    url: "https://github.com/utsav1103/ub_chat_app",
  },
  {
    name: "Blogging Web App",
    url: "https://github.com/utsav1103/Web_dev_basic/tree/afe7aeb28aa81fc405c7276e7995a20acbdc5101/Projects/Blog-project",
  },
  {
    name: "Favorite Places",
    url: "https://github.com/utsav1103/favorite_places_app",
  },
] as const;
export const featured = [
  {
    name: "FraudGuard-AI",
    kind: "fraud",
    tools: ["Python", "XGBoost", "FastAPI"],
    description:
      "Detecting payment fraud and tracking how transaction patterns change over time.",
    challenge:
      "Only 8,213 of the 6.36 million simulated payments in PaySim are fraudulent. A model could miss every one of them and still get over 99% accuracy.",
    approach:
      "I split the data by time and compared precision and recall at different alert thresholds. The drift monitor checks for changes in incoming payments that could affect the model’s performance.",
    outcome:
      "A fraud scoring API and monitoring workflow for simulated payments.",
  },
  {
    name: "ResearchMind",
    kind: "research",
    tools: ["React", "FastAPI", "PostgreSQL"],
    description:
      "A workspace for collecting research papers and asking questions about their contents.",
    challenge:
      "My papers were scattered across browser tabs and download folders. I wanted to keep related PDFs together and ask questions across them.",
    approach:
      "I built a React interface for a personal research library. A FastAPI backend processes PDFs and connects the workspace to PostgreSQL. The retrieval step finds relevant passages for each question.",
    outcome:
      "A searchable library that connects questions to passages in research papers.",
  },
] as const;
export const education = [
  [
    "Aug 2026 – Present",
    "PGCP in Artificial Intelligence",
    "C-DAC ACTS, Bengaluru",
  ],
  [
    "2024 – 2026",
    "M.Sc. Computer Science",
    "Govt. Arts & Science P.G. College, Ratlam",
  ],
  [
    "2021 – 2024",
    "B.Sc. Computer Science",
    "Govt. Arts & Science P.G. College, Ratlam",
  ],
] as const;
export const skills = [
  ["AI & data", "Python, scikit-learn, Pandas, PyTorch, XGBoost"],
  ["Web", "Next.js, React, Three.js, Node.js, FastAPI"],
  ["Databases", "PostgreSQL, MongoDB, MySQL"],
  ["Tools", "Git, Docker, Podman, Linux, Jupyter"],
] as const;
