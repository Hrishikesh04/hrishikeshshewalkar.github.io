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
    skills: ["Quality Engineering", "Release Validation", "Smoke Testing"],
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

export const experienceHighlights = [
  {
    title: "Critical production releases",
    description: "Supported critical production releases with a focus on quality and readiness.",
  },
  {
    title: "Cross-application smoke testing",
    description: "Coordinated smoke testing activities across multiple applications.",
  },
  {
    title: "Business collaboration",
    description: "Worked closely with business stakeholders and application owners.",
  },
  {
    title: "Validation leadership",
    description: "Led test validation efforts and release readiness activities.",
  },
  {
    title: "Automation contribution",
    description: "Contributed to automation initiatives using UFT.",
  },
] as const;

export const internationalVisits = [
  {
    name: "BMW Headquarters",
    location: "Munich, Germany",
    description: "Visited BMW Headquarters during the Munich business trip.",
  },
  {
    name: "BMW Office Munich",
    location: "Munich, Germany",
    description: "Visited the BMW office in Munich as part of the international experience.",
  },
  {
    name: "Marienplatz",
    location: "Munich, Germany",
    description: "Visited Marienplatz, Munich’s central square, during the trip.",
  },
  {
    name: "Salzburg",
    location: "Austria",
    description: "Visited Salzburg, Austria, alongside the Munich international experience.",
  },
] as const;

export const contactDetails = {
  email: "",
  linkedin: "",
} as const;
