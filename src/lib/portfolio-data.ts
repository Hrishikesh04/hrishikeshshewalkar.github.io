const bmwBuilding = `${import.meta.env.BASE_URL}images/munich-bmw-building.jpeg`;
const marienplatz = `${import.meta.env.BASE_URL}images/munich-marienplatz.jpeg`;
const bmwOffice = `${import.meta.env.BASE_URL}images/munich-bmw-dcm-office.jpeg`;

export const resumeUrl = `${import.meta.env.BASE_URL}Hrishikesh_Update_Resume.pdf`;

export const aiLearningTopics = [
  "Prompt engineering",
  "Self-healing framework for automation",
  "Hands-on experience with LLM models",
] as const;

export const certifications = [
  {
    title: "ISTQB Certification",
    category: "Software testing",
    date: "Valid from 2024",
    description: "Professional certification in software testing.",
  },
  {
    title: "Business Intelligence Analyst course",
    category: "Business intelligence",
    date: "2020",
    description: "Udemy Certified",
  },
  {
    title: "Tableau 2020",
    category: "Data visualization",
    date: "2020",
    description: "Hands-on training on Tableau for data science.",
  },
] as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Domain", href: "/domain-expertise" },
  { label: "Experience", href: "/experience" },
  { label: "Certifications", href: "/certifications" },
  { label: "International", href: "/international-experience" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
] as const;

export const skillGroups = [
  {
    title: "Automation & application testing",
    description: "Hands-on testing expertise across enterprise PLM environments.",
    skills: [
      "Test Automation",
      "UFT Automation",
      "CATIA V5 Testing",
      "3DEXPERIENCE (V6) Testing",
    ],
  },
  {
    title: "Quality & release assurance",
    description: "Structured validation that supports confident production releases.",
    skills: [
      "Quality Engineering",
      "Release Validation",
      "Smoke Testing",
    ],
  },
  {
    title: "Planning & collaboration",
    description: "Coordination and communication across technical and business teams.",
    skills: [
      "Test Planning and Coordination",
      "Stakeholder Communication",
      "GitHub Actions exposure",
    ],
  },
] as const;

export const domains = [
  {
    title: "Product Lifecycle Management (PLM)",
    description:
      "Quality assurance within enterprise PLM applications, with validation aligned to application and release needs.",
  },
  {
    title: "CATIA V5",
    description:
      "Testing experience focused on CATIA V5 within the broader product lifecycle landscape.",
  },
  {
    title: "3DEXPERIENCE",
    description:
      "Testing experience with 3DEXPERIENCE (V6) applications and associated enterprise workflows.",
  },
  {
    title: "Enterprise Application Testing",
    description:
      "Test planning, automation, smoke testing, and validation for enterprise application environments.",
  },
  {
    title: "Production Release Support",
    description:
      "Release readiness, smoke test coordination, and validation support for critical production releases.",
  },
] as const;

export const professionalExperience = [
  {
    company: "BMW TechWorks India",
    role: "Assistant Manager – Quality Engineering & Automation",
    period: "Oct 2025 – Present",
    location: "Pune, Maharashtra, India",
    responsibilities: [
      "Lead the strategic selection and implementation of automation tools – Playwright, Selenium, and UFT – to align with modern web and enterprise application architectures, ensuring long-term framework scalability.",
      "Architect and maintain scalable, multi-language test automation frameworks using Java, JavaScript, and TypeScript, achieving 90%+ script reusability and high stability across product releases.",
      "Spearhead the end-to-end migration of legacy UFT automation suites to modern stacks (Playwright/Selenium), reducing test execution time by ~40% and significantly lowering infrastructure licensing costs.",
      "Orchestrated the seamless integration of automated test suites into CI/CD pipelines (Jenkins, GitHub Actions), enabling continuous testing and same-day production deployments.",
      "Provide technical leadership through structured code reviews, pair programming, and enforcement of standardized design patterns including Page Object Model (POM) and SOLID principles across a team of 10+ engineers.",
      "Drive a culture of quality engineering excellence by conducting test design workshops, mentoring junior and mid-level QA engineers, and establishing org-wide automation standards.",
    ],
  },
  {
    company: "Dassault Systèmes",
    role: "Research & Development Specialist – Quality Assurance",
    period: "Jun 2021 – Oct 2025",
    location: "",
    responsibilities: [
      "Designed, developed, and scaled robust automation frameworks for complex R&D product suites using Selenium WebDriver, Cypress, and WebdriverIO (JavaScript), supporting cross-browser and cross-platform test coverage.",
      "Implemented BDD-based automation pipelines using Cucumber and TestNG, improving test traceability, enabling non-technical stakeholders to co-author acceptance scenarios, and reducing ambiguity in requirements.",
      "Built comprehensive API automation test suites using RestAssured and Postman, achieving full regression coverage for RESTful microservices and surfacing integration defects early in the SDLC.",
      "Rolled out cloud-based parallel test execution on BrowserStack and Sauce Labs across 30+ browser/OS combinations, eliminating on-premise infrastructure dependency and accelerating feedback loops.",
      "Championed Agile/Scrum QA ceremonies – sprint planning, retrospectives, and daily standups – ensuring QA deliverables were tightly aligned with development velocity and product milestones.",
      "Drove a shift-left testing strategy across product teams, embedding automated quality checks earlier in the development lifecycle and measurably reducing late-stage defect discovery.",
      "Collaborated with global cross-functional teams including developers, product managers, and release engineers to define and enforce quality gates throughout the release pipeline.",
    ],
  },
  {
    company: "NUCLEON AI PRIVATE LIMITED",
    role: "Business Analyst – QA",
    period: "Jan 2021 – Jun 2021",
    location: "Pune, Maharashtra, India",
    responsibilities: [
      "Served as the bridge between business stakeholders and QA engineering teams, translating product requirements into detailed, actionable test plans, test cases, and acceptance criteria for AI-driven SaaS products.",
      "Performed functional, regression, and exploratory testing on AI-powered product features, managing the full defect lifecycle from discovery through root cause analysis and resolution verification.",
      "Collaborated with product managers and developers to refine user stories, identify edge cases, and ensure complete coverage of business-critical workflows prior to production release.",
    ],
  },
  {
    company: "HDFC Bank Limited",
    role: "MBA Intern – Digitalization Project",
    period: "May 2019 – Jul 2019",
    location: "Chinchwad, Maharashtra, India",
    responsibilities: [
      "Contributed to the bank’s internal Digitalization initiative, analyzing existing manual workflows and identifying opportunities for digital process transformation across retail banking operations.",
      "Produced documentation and presentations supporting the adoption of digital tools, collaborating with cross-functional stakeholders to ensure alignment with compliance and operational requirements.",
    ],
  },
  {
    company: "Tata Consultancy Services",
    role: "Software QA Engineer",
    period: "Aug 2016 – Jul 2018",
    location: "Mumbai, Maharashtra, India",
    responsibilities: [
      "Developed and maintained automated regression test suites using Selenium WebDriver with Java and TestNG for large-scale enterprise banking and financial applications, ensuring high release confidence.",
      "Executed comprehensive functional, integration, system, and regression test cycles; consistently delivered zero-defect releases through rigorous defect analysis, triage, and root cause investigation.",
      "Collaborated within cross-functional Agile teams of 20+ members, driving sprint-level test planning, test execution, and real-time defect reporting through JIRA across multiple concurrent releases.",
      "Authored detailed test plans, test cases, and test summary reports aligned with project requirements, contributing to a well-documented and auditable QA process for enterprise clients.",
    ],
  },
] as const;

export const experienceHighlights = [
  {
    title: "Critical production releases",
    description:
      "Supported critical production releases with a focus on quality and readiness.",
  },
  {
    title: "Cross-application smoke testing",
    description:
      "Coordinated smoke testing activities across multiple applications.",
  },
  {
    title: "Business collaboration",
    description:
      "Worked closely with business stakeholders and application owners.",
  },
  {
    title: "Validation leadership",
    description:
      "Led test validation efforts and release readiness activities.",
  },
  {
    title: "Automation contribution",
    description:
      "Contributed to automation initiatives using UFT.",
  },
] as const;

export const internationalVisits = [
  {
    name: "BMW Headquarters",
    location: "Munich, Germany",
    description:
      "Visited BMW Headquarters during the Munich business trip.",
  },
  {
    name: "BMW Office Munich",
    location: "Munich, Germany",
    description:
      "Visited the BMW office in Munich as part of the international experience.",
  },
  {
    name: "Marienplatz",
    location: "Munich, Germany",
    description:
      "Visited Marienplatz, Munich’s central square, during the trip.",
  },
  {
    name: "Salzburg",
    location: "Austria",
    description:
      "Visited Salzburg, Austria, alongside the Munich international experience.",
  },
] as const;

export const internationalPhotos = [
  {
    title: "Iconic BMW building",
    location: "Munich, Germany",
    caption:
      "The iconic BMW building in Munich, photographed at night.",
    alt: "The illuminated BMW building in Munich at night",
    src: bmwBuilding,
  },
  {
    title: "Marienplatz",
    location: "Munich, Germany",
    caption:
      "A visit to Marienplatz, one of Munich’s famous spots.",
    alt: "Hrishikesh Sanjayrao Shewalkar at Marienplatz in front of Munich’s historic architecture",
    src: marienplatz,
  },
  {
    title: "BMW DCM office",
    location: "Munich, Germany",
    caption:
      "In front of the BMW DCM office during my Munich trip.",
    alt: "Hrishikesh Sanjayrao Shewalkar standing in front of the BMW DCM office",
    src: bmwOffice,
  },
] as const;

export const contactDetails = {
  whatsapp: "+918600753553",
  email: "Shewalkar.akshay123@gmail.com",
  linkedin: "https://www.linkedin.com/in/hrishikesh-sanjayrao-shewalkar-42545286",
  // Placeholder until the real Instagram username is supplied.
  instagram: "your-instagram-username",
} as const;
