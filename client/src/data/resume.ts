/**
 * Resume content — the single source for both the /resume page and the
 * downloadable PDF. Edit here and both update together.
 */

export const PORTFOLIO_URL = "https://cecedesignsportfolio.netlify.app";

/** Adds a `ref` tag so visits from a QR code can be told apart in analytics. */
export function portfolioUrlWithRef(ref: string) {
  return `${PORTFOLIO_URL}/?ref=${encodeURIComponent(ref)}`;
}

export const profile = {
  name: "Cherice Heron",
  headline: "AI Product Designer | UX/UI Designer | AI Solutions Architect",
  location: "New York, NY",
  email: "ChericeHeron@gmail.com",
  phone: "(646) 806-1204",
  phoneHref: "tel:6468061204",
  github: "https://github.com/CurlyCre8ive",
  linkedin: "https://www.linkedin.com/in/chericeheron",
  portfolio: PORTFOLIO_URL,
};

export const summary =
  "AI Product Designer specializing in compliant, accessibility-first UI with expert skills in research and design principles, product management, AI implementation and ethical AI design. Led AI and consumer product builds that transform complex data into usable experiences while maintaining clear boundaries around risk, interpretation, and trust.";

export const skills = {
  design: ["UX UI Design", "User Research and Analysis", "Product Strategy", "Compliance and Regulation"],
  development: ["HTML and CSS", "VS Code", "GitHub", "Claude Code", "Codex"],
  tools: ["Figma", "Large Language Models", "Optimal Workshop", "Maze", "UsabilityHub", "Canva", "Aider", "Pinecone"],
};

export type Job = {
  title: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
};

export const experience: Job[] = [
  {
    title: "Assistant Director",
    company: "Wayside Out-Reach Development Inc.",
    location: "NY",
    period: "2021 – 2024",
    achievements: [
      "Managed program operations, documentation, and compliance while supporting recreational and educational services for seniors",
      "Maintained funding records, synthesized reports, and coordinated support services including entitlement counseling and crisis referrals",
    ],
  },
  {
    title: "Support Services Planner",
    company: "Job Path",
    location: "NY",
    period: "2019 – 2021",
    achievements: [
      "Provided supportive care for individuals with intellectual and developmental disabilities in alignment with OPWDD guidelines",
      "Supported daily living, safety, and treatment plans while promoting independence and well being",
      "Built trust with clients and supported engagement in daily routines and community activities",
    ],
  },
  {
    title: "Retail Sales Associate",
    company: "American's Best",
    location: "NY",
    period: "2018 – 2019",
    achievements: [
      "Educated patients on eyewear options, lens care, and frame selection based on prescriptions and lifestyle needs",
      "Supported patient experience by dispensing glasses, managing appointments, verifying insurance, and addressing questions",
      "Conducted vision tests and maintained accurate prescription and diagnostic records to support clinical workflows",
    ],
  },
  {
    title: "Hiring Manager",
    company: "Paging Zone",
    location: "NY",
    period: "2017 – 2018",
    achievements: [
      "Managed high volume recruitment across multiple locations for entry level and management roles within wireless retail",
      "Identified qualified candidates and supported the hiring process from approval through onboarding",
      "Partnered with hiring managers to align hiring needs and coordinated interviews to ensure strong candidate fit",
    ],
  },
];

export const education = [
  { program: "AI Native Program", institution: "Pursuit", location: "New York, NY", year: "2025" },
  { program: "UX/UI Design", institution: "Springboard", location: "New York, NY", year: "2023" },
  { program: "Biology", institution: "City College of New York", location: "New York, NY", year: "2015" },
  { program: "Anthropology", institution: "Hunter College", location: "New York, NY", year: "2010" },
];

export type FeaturedItem = { name: string; href: string };

export const featuredBuilds: FeaturedItem[] = [
  { name: "Nephra", href: "https://nephra-production.up.railway.app/auth" },
  { name: "Pursuit Connection OS", href: "https://connectionos.vercel.app" },
];

export const featuredDesigns: FeaturedItem[] = [
  { name: "Influencer CRM", href: "https://www.figma.com/proto/P7CFHupP8gjnQlTDUl0E6R/1V1-Me-Frames?node-id=1-1015&p=f&t=kKh5C1k4HFk6FveG-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1" },
  { name: "My Makeup Bag", href: "https://www.figma.com/proto/mLU5fl7zKiiqdQR0cuojyS/My-Makeup-Bag-Prototype?node-id=95-2150&t=MkHqGgaIilkdP5Jx-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1" },
];

export const RESUME_PDF_FILENAME = "Cherice_Heron_Resume.pdf";
