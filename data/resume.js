export const profile = {
  name: "Aditya Kumar Mishra",
  role: "AI Developer & Python Software Engineer",
  location: "Noida, Uttar Pradesh",
  email: "mishraaditya2018@gmail.com",
  linkedin: "https://linkedin.com/in/aditya-kumar-mishra-",
  github: "https://github.com/Aditya10009",
  summary:
    "AI Developer and Python Software Engineer with hands-on experience building GenAI, RAG, and LLM-powered applications. Currently at SquareYards, architecting intelligent backend systems using LangChain, LangGraph, and Python. Proficient in developing scalable REST APIs with FastAPI, building interactive data applications with Streamlit, and deploying containerized solutions via Docker and Git. Proven ability to own the end-to-end development lifecycle, transforming unstructured data into actionable, high-performance business solutions.",
};

export const stats = [
  { to: 90, suf: "%", l: "manual reporting effort cut" },
  { to: 300, suf: "+", l: "campus ambassadors tracked" },
  { to: 3, suf: "", l: "GenAI & data systems shipped" },
  { to: 0, pre: "₹", suf: "", l: "Jira licence cost after migration" },
];

export const experience = [
  {
    role: "Software Engineer (AI Developer)",
    company: "SquareYards Pvt. Ltd.",
    note: "Urban Money Platform",
    period: "Jan 2026 — Present",
    tags: ["LangChain", "LangGraph", "FastAPI", "Docker", "OpenProject"],
    points: [
      "Engineer GenAI and RAG (Retrieval-Augmented Generation) pipelines using LangChain and LangGraph to automate complex financial document processing and loan workflows on the Urban Money platform.",
      "Develop and deploy scalable AI backend services using Python and FastAPI, containerizing applications with Docker for seamless deployment and high-performance execution.",
      "Spearheaded the end-to-end in-house deployment of OpenProject to replace Jira across the organization, executing complete data migration of historical projects, tickets, and workflows while eliminating recurring third-party licensing costs.",
    ],
  },
  {
    role: "Data Analyst / Python Developer",
    company: "GeeksforGeeks",
    note: "",
    period: "Jun 2025 — Nov 2025",
    tags: ["Python", "SQL", "Dashboards", "Automation"],
    points: [
      "Automated complex reporting workflows using advanced Python scripts and SQL queries, reducing manual reporting effort by 90% and streamlining business operations.",
      "Designed interactive dashboards to track the performance of 300+ Campus Ambassadors and monitor key leadership KPIs, driving data-informed engineering decisions.",
    ],
  },
];

export const projects = [
  {
    title: "GenAI Document Intelligence & RAG System",
    stack: ["Python", "LangChain", "FastAPI", "Docker"],
    flow: ["PDF", "OCR", "LangChain", "RAG", "FastAPI"],
    points: [
      "Built an intelligent document parsing system using LangChain, Python, and OCR to convert complex, multilingual PDFs into structured Excel sheets.",
      "Implemented a robust RAG architecture to allow natural language querying of financial documents, served securely via a FastAPI backend and containerized using Docker.",
    ],
  },
  {
    title: "LLM-Powered Career Roadmap Generator",
    stack: ["Python", "LangGraph", "Streamlit", "GenAI"],
    flow: ["User input", "LangGraph", "Gemini", "Streamlit"],
    points: [
      "Developed a GenAI application using LangGraph and Google Gemini API to generate personalized learning paths and career recommendations based on user inputs.",
      "Built an intuitive, interactive frontend using Streamlit to deliver dynamic, context-aware AI recommendations directly to users.",
    ],
  },
  {
    title: "Automated Real Estate Data Intelligence Scraper",
    stack: ["Python", "SQL", "Git"],
    flow: ["Portal", "Scraper", "ETL", "PostgreSQL"],
    points: [
      "Architected a high-speed Python web scraper to dynamically navigate JavaScript-heavy real estate portals and bypass basic bot protections.",
      "Managed source code via Git and designed an automated ETL pipeline to clean, format, and store scraped data directly into a PostgreSQL database.",
    ],
  },
];

export const skills = [
  {
    g: "AI & GenAI",
    items: ["Large Language Models (LLMs)", "RAG", "LangChain", "LangGraph", "Google Gemini API", "Prompt Engineering"],
  },
  { g: "Programming & Backend", items: ["Python", "FastAPI", "SQL", "REST APIs", "System Architecture"] },
  {
    g: "Tools & DevOps",
    items: ["Docker", "Git", "GitHub", "Streamlit", "OpenProject", "Jira Migration", "VS Code"],
  },
  {
    g: "Data & Machine Learning",
    items: ["Machine Learning", "OCR (Tesseract)", "NLP", "Pandas", "NumPy", "ETL Processes", "Data Migration"],
  },
  {
    g: "Soft Skills",
    items: ["Problem Solving", "Requirement Gathering", "End-to-End Ownership", "Cross-functional Collaboration"],
  },
];

export const education = [
  {
    t: "Bachelor of Technology in Computer Science and Engineering",
    s: "Noida Institute of Engineering and Technology, Greater Noida",
    y: "2022 — 2026",
    x: "Machine Learning · Database Management Systems · Software Engineering · Data Structures",
  },
  { t: "CBSE Class XII (Senior Secondary)", s: "", y: "2022", x: "" },
  { t: "CBSE Class X (Secondary)", s: "", y: "2020", x: "" },
];

// Order of sides in the book. Leaf k = sides[2k] (front) + sides[2k+1] (back)
export const chapters = [
  { id: "cover", label: "Cover" },
  { id: "portrait", label: "Contents" },
  { id: "about", label: "Prologue" },
  { id: "exp1", label: "SquareYards" },
  { id: "exp2", label: "GeeksforGeeks" },
  { id: "p1", label: "RAG System" },
  { id: "p2", label: "Roadmap AI" },
  { id: "p3", label: "Scraper" },
  { id: "skills", label: "Skills" },
  { id: "edu", label: "Education" },
  { id: "contact", label: "Contact" },
  { id: "end", label: "The End" },
];
