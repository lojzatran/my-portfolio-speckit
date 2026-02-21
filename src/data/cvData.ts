// src/data/cvData.ts
// CV content for Lam Tran — structured from cv.pdf

export interface Profile {
  name: string;
  title: string;
  about: string;
  avatar: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  years: string;
}

export interface Skill {
  name: string;
}

export interface Project {
  title: string;
  description: string;
  link: string;
  techStack: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string; // URL
  github: string; // URL
  resumeDownload: string;
}

export interface CVData {
  profile: Profile;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: Skill[];
  projects: Project[];
  contact: ContactInfo;
}

const cvData: CVData = {
  profile: {
    name: "Lam Tran",
    title: "Software Developer",
    about: `I am a software developer with over 10 years of experience in the software development industry. I am currently focused on backend technologies, but in the past I've worked as a full-stack developer as well. I have experience with many different technologies around Java and Node.js web ecosystems. Outside of my work as a developer, I also teach various IT courses for a Czech NGO, Czechitas (e.g., JavaScript, React, testing, SQL). I studied at the University of Economics in Prague and therefore have a background in economics and finance as well. I speak fluently Czech, English, and Vietnamese. I also have basic knowledge of German, as I lived in Munich, Germany, for 6 years.`,
    avatar: "/profile.jpg",
  },

  experience: [
    {
      company: "IP Fabric, Inc.",
      role: "Senior Backend Developer",
      startDate: "April 2025",
      endDate: "December 2025",
      description: [
        "Implemented new customer-requested features and contributed to resolving security issues that enabled the company to acquire new clients.",
        "Communicated cross-functionally with other teams to complete tasks effectively.",
      ],
    },
    {
      company: "commercetools GmbH",
      role: "Software Developer",
      startDate: "September 2015",
      endDate: "April 2025",
      description: [
        "Participated in the development of e-commerce systems for various customers (e.g., AUDI, Carhartt), mainly as a backend developer.",
        "Moved to a new tooling team; primary focus on Java and JavaScript SDKs and a new observability tool.",
        "Interviewed candidates and helped new developers onboard and grow.",
      ],
    },
  ],

  education: [
    {
      institution: "University of Economics in Prague",
      degree: "Master's degree in Information Systems and Technologies",
      years: "2008 – 2014",
    },
    {
      institution: "University of Queensland, Brisbane",
      degree: "Exchange student — one semester",
      years: "2013",
    },
  ],

  skills: [
    { name: "Java" },
    { name: "JavaScript" },
    { name: "Node.js" },
    { name: "TypeScript" },
    { name: "Spring" },
    { name: "Kubernetes" },
    { name: "Docker" },
    { name: "OpenTelemetry" },
    { name: "React" },
    { name: "SQL" },
    { name: "Testing" },
  ],

  projects: [
    {
      title: "commercetools Adyen Integration",
      description:
        "Integration between commercetools platform and the Adyen payment platform.",
      link: "https://github.com/commercetools/commercetools-adyen-integration",
      techStack: ["Node.js"],
    },
    {
      title: "commercetools TypeScript SDK",
      description:
        "Official TypeScript SDK for the commercetools commerce platform.",
      link: "https://github.com/commercetools/commercetools-sdk-typescript",
      techStack: ["Node.js", "TypeScript"],
    },
    {
      title: "ara.cz",
      description: "Web page for travellers. A Grails-based travel portal.",
      link: "https://ara.cz",
      techStack: ["Grails"],
    },
  ],

  contact: {
    email: "lojzatran@gmail.com",
    phone: "+420 775 096 467",
    linkedin: "https://www.linkedin.com/in/lojzatran",
    github: "https://github.com/lojzatran",
    resumeDownload: "/cv.pdf",
  },
};

export default cvData;
