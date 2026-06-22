// Central content source for the portfolio.
// Edit the values below — everything on the page reads from here.
// Fields wrapped in [brackets] or marked TODO are placeholders to replace.

export interface Profile {
  name: string;
  tagline: string;
  headline: string;
  location: string;
  email: string;
}

export interface About {
  bio: string[];
  currentlyExploring: string;
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  dates: string;
  bullets: string[];
}

export interface Project {
  title: string;
  subtitle?: string;
  dates?: string;
  description?: string;
  bullets?: string[];
  tech?: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Education {
  school: string;
  location: string;
  degree: string;
  dates: string;
  coursework: string;
}

export interface Contact {
  email: string;
  linkedin: string;
  github: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export const profile: Profile = {
  name: "Subhavi Somesula",
  tagline: "Explore my work, my interests, and what excites me.",
  headline:
    "Econometrics & Quantitative Analysis | Computer & Information Science",
  location: "Atlanta,GA",
  email: "subhavisomesula@gmail.com",
};

export const about: About = {
  bio: [
    "I am a recent Economics and Computer Information Systems graduate, focused on the intersection of artificial intelligence, cybersecurity, and quantitative analysis. I enjoy solving problems where economic thinking and technical execution come together to drive smarter decisions and real world impact.",
  ],
  currentlyExploring:
    "Currently exploring: how AI and cybersecurity intersect in real-world risk management, and where quantitative thinking can shape the next wave of consumer tech.",
};

export const experience: Experience[] = [
  {
    company: "Georgia Institute of Technology",
    role: "Undergraduate Researcher",
    location: "Atlanta, GA",
    dates: "August 2025 — Present",
    bullets: [
      "Assisted in developing a machine learning framework for multi-region neural data analysis by combining Gaussian processes with state-space models",
      "Applied neural network-based methods and approximate optimization (AO) techniques to improve scalability and inference accuracy",
      "Enhanced expertise in ML model design, statistical inference, and computational neuroscience, bridging advanced algorithms with real-world neural data",
    ],
  },
  {
    company: "Cognizant",
    role: "Cybersecurity/AI Intern",
    location: "Denver, Colorado",
    dates: "June 2025 — August 2025",
    bullets: [
      "Designed and implemented cyber risk dashboards to monitor vulnerabilities and track key security metrics, improving threat visibility for stakeholders",
      "Applied AI techniques to enhance anomaly detection, facilitating early identification of potential cyber threats",
      "Collaborated with the Cybersecurity & Technology Risk Management team to analyze risk artifacts and recommend mitigation strategies",
    ],
  },
  {
    company: "Women in Technology (WIT) - Atlanta, GA",
    role: "VP of Membership - Leadership Shadow",
    location: "Atlanta, GA",
    dates: "September 2025 — Present",
    bullets: [
      "Supported membership engagement initiatives by assisting with outreach, onboarding, and retention efforts",
      "Assisted with tracking membership data and identifying opportunities to improve participation and engagement",
      "Gained exposure to organizational leadership, stakeholder communication, and strategic planning within a professional technology-focused organization",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Gift Intelligence Engine",
    description:
      "A full-stack AI-powered gift recommendation app. Users describe a recipient's personality, interests, life situation, and budget through a multi-step form; the app uses the Anthropic API to generate six personalized gift suggestions, each with reasoning, price, where to buy, and a 'wow factor' score. Designed with a luxury editorial aesthetic — deep forest green, champagne gold, cream — built and shipped solo from idea to production.",
    tech: ["Next.js", "Tailwind CSS", "Anthropic API", "Vercel"],
    liveUrl: "https://gift-intelligence-engine.vercel.app",
    repoUrl: "",
  },
  {
    title: "Multi-Region Neural Data Modeling",
    description:
      "Georgia Tech research project. Worked on a hands-on research project involving machine learning analysis of neural datasets, contributing to data preparation and exploratory analysis. Assisted with executing and testing existing modeling approaches to observe model behavior and performance trends. Wrote and modified small Python scripts to support experimentation, including adjusting parameters and examining model outputs.",
    tech: ["Python", "Gaussian Processes", "State-Space Models"],
    liveUrl: "",
    repoUrl: "",
    dates: "August 2025 — Present",
  },
  {
    title: "Cyber Shield Initiative Project",
    description:
      "Completed an in-depth 5-month course covering cyber security essentials, with hands-on experience in data protection strategies, predictive modeling, and machine learning algorithms. Conducted advanced testing and vulnerability assessments within a VirtualBox environment using industry-standard tools to identify, analyze, and mitigate security weaknesses across a network. Enhanced network security by configuring firewalls and implementing encryption protocols to protect against cyber threats and ensure data security.",
    tech: ["VirtualBox", "Network Security", "Encryption"],
    liveUrl: "",
    repoUrl: "",
    dates: "November 2023 — April 2024",
  },
];

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Python", "R", "Java", "JavaScript", "TypeScript"],
  },
  {
    category: "Tools, Data & Security",
    items: [
      "SQL",
      "Pandas",
      "Tableau",
      "Data Analysis & Modeling",
      "UI/UX",
      "Cybersecurity & GenAI",
    ],
  },
  {
    category: "Affiliations",
    items: ["Women in Technology (WIT)", "Georgia Tech Research"],
  },
];

export const education: Education[] = [
  {
    school: "Georgia State University",
    location: "Atlanta, GA",
    degree: "B.S. in Economics & Computer / Information Science",
    dates: "August 2022 — May 2026",
    coursework:
      "Generative AI, Cybersecurity, Managing With AI, Programming, Data Science, Computer Information Systems, Mathematical Economics, Business Communication & Professional Development, Econometrics, Statistics",
  },
];

export const contact: Contact = {
  email: "subhavisomesula@gmail.com",
  linkedin: "https://www.linkedin.com/in/subhavisomesula/",
  github: "https://github.com/SubhaviSomesula",
};

export const nav: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
