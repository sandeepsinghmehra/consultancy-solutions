const COMPANY_NAME = "Sandeep AI Solutions";

const templateProjects = {
  static: {
    label: "Static Website Kit",
    downloads: [
      {
        id: "html",
        label: "HTML + CSS Template",
        zipUrl: "/downloads/ai-consultancy-static-template.zip",
        description: "Pure static template package with HTML, CSS, and JS for direct hosting.",
        quickStart: "Open index.html or deploy to Netlify/Vercel static hosting.",
      },
      {
        id: "nextjs",
        label: "Next.js App Template",
        zipUrl: "/downloads/ai-consultancy-nextjs-template.zip",
        description: "Next.js App Router starter with reusable sections and CTA blocks.",
        quickStart: "Unzip, run npm install, then npm run dev.",
      },
      {
        id: "react",
        label: "React App Template",
        zipUrl: "/downloads/ai-consultancy-react-template.zip",
        description: "React + Vite starter with the same UI flow adapted for SPA setup.",
        quickStart: "Unzip, run npm install, then npm run dev.",
      },
    ],
  },
  cms: {
    label: "CMS Preview Page",
    downloads: [
      {
        id: "html",
        label: "HTML + CSS CMS Template",
        zipUrl: "/downloads/ai-consultancy-cms-html-template.zip",
        description: "Static CMS-style editorial landing template with content blocks.",
        quickStart: "Open index.html and customize block sections.",
      },
      {
        id: "nextjs",
        label: "Next.js CMS Starter",
        zipUrl: "/downloads/ai-consultancy-cms-nextjs-template.zip",
        description: "Next.js CMS-oriented starter with editable block layout scaffolding.",
        quickStart: "Unzip, run npm install, then npm run dev.",
      },
      {
        id: "react",
        label: "React CMS Starter",
        zipUrl: "/downloads/ai-consultancy-cms-react-template.zip",
        description: "React + Vite CMS-focused starter for editorial dashboards and pages.",
        quickStart: "Unzip, run npm install, then npm run dev.",
      },
    ],
  },
  workspace: {
    label: "SaaS Workspace Preview",
    downloads: [
      {
        id: "html",
        label: "HTML + CSS Workspace Template",
        zipUrl: "/downloads/ai-consultancy-workspace-html-template.zip",
        description: "Static SaaS workspace shell template with billing and team sections.",
        quickStart: "Open index.html and tailor workspace data cards.",
      },
      {
        id: "nextjs",
        label: "Next.js Workspace Starter",
        zipUrl: "/downloads/ai-consultancy-workspace-nextjs-template.zip",
        description: "Next.js SaaS workspace starter for multi-page dashboard expansion.",
        quickStart: "Unzip, run npm install, then npm run dev.",
      },
      {
        id: "react",
        label: "React Workspace Starter",
        zipUrl: "/downloads/ai-consultancy-workspace-react-template.zip",
        description: "React + Vite workspace starter for interactive dashboard modules.",
        quickStart: "Unzip, run npm install, then npm run dev.",
      },
    ],
  },
} as const;

export type TemplateProjectId = keyof typeof templateProjects;

export const siteConfig = {
  companyName: COMPANY_NAME,
  companyShortName: COMPANY_NAME,
  logoMark: "SAI",
  branding: {
    logoPath: "/logo.svg",
    logoIconPath: "/logo-icon.svg",
    logoAlt: "Sandeep AI Solutions brand logo",
    faviconPath: "/favicon.svg",
  },
  companyDescriptor: "Systems Consultancy",
  siteUrl: "https://www.dummy-company.com",
  calendarUrl: "https://calendly.com/dummy-company/ai-consultation",
  email: "hello@dummy-company.com",
  founderProfile: {
    name: "Sandeep",
    role: "Founder & AI Solutions Consultant",
    // photoPath: "/founder-placeholder.svg",
    photoPath: "/sandeep-founder.png",
    photoAlt: "Photo of Sandeep, founder of Sandeep AI Solutions",
    summary:
      "Hands-on AI consultant focused on practical automation, scalable software systems, and high-impact digital delivery for growing teams.",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/solutions" },
    { label: "Marketplace", href: "/marketplace" },
    { label: "Insights", href: "/insights" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  metadata: {
    titleTemplate: "%s | Sandeep AI",
    defaultTitle: "Sandeep AI | Premium AI Consultancy & Digital Products",
    description:
      "Premium AI consultancy delivering AI-powered software, workflow automation, LLM integrations, and ready-to-deploy digital products for startups, agencies, and enterprises.",
    openGraphTitle: "Sandeep AI | Premium AI Consultancy",
    twitterTitle: "Sandeep AI | Premium AI Consultancy",
  },
  templateProjects,
} as const;
