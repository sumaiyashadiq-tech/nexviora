export type AgCatalogCourse = {
  title: string;
  slug: string;
  domainName: string;
  domainSlug: string;
};

export type AgCatalogDomain = {
  name: string;
  slug: string;
  courses: { title: string; slug: string }[];
};

export const AG_CATALOG_DOMAINS: AgCatalogDomain[] = [
  {
    "name": "Data Analytics & Business Intelligence",
    "slug": "data-analytics-business-intelligence",
    "courses": [
      {
        "title": "Data Analytics",
        "slug": "data-analytics"
      },
      {
        "title": "Business Analytics",
        "slug": "business-analytics"
      },
      {
        "title": "Advanced Excel",
        "slug": "advanced-excel"
      },
      {
        "title": "Power BI",
        "slug": "power-bi"
      },
      {
        "title": "Tableau",
        "slug": "tableau"
      },
      {
        "title": "MIS Reporting",
        "slug": "mis-reporting"
      },
      {
        "title": "Data Visualization",
        "slug": "data-visualization"
      },
      {
        "title": "Business Intelligence (BI)",
        "slug": "business-intelligence-bi"
      },
      {
        "title": "Data Storytelling",
        "slug": "data-storytelling"
      }
    ]
  },
  {
    "name": "UI/UX & Design",
    "slug": "ui-ux-design",
    "courses": [
      {
        "title": "UI Design",
        "slug": "ui-design"
      },
      {
        "title": "UX Design",
        "slug": "ux-design"
      },
      {
        "title": "UI/UX Design",
        "slug": "ui-ux-design"
      },
      {
        "title": "Figma",
        "slug": "figma"
      },
      {
        "title": "Graphic Design",
        "slug": "graphic-design"
      },
      {
        "title": "Canva Design",
        "slug": "canva-design"
      },
      {
        "title": "Adobe Photoshop",
        "slug": "adobe-photoshop"
      },
      {
        "title": "Adobe Illustrator",
        "slug": "adobe-illustrator"
      },
      {
        "title": "Product Design",
        "slug": "product-design"
      },
      {
        "title": "Web Design (No-Code)",
        "slug": "web-design-no-code"
      },
      {
        "title": "Design Thinking",
        "slug": "design-thinking"
      },
      {
        "title": "Wireframing & Prototyping",
        "slug": "wireframing-prototyping"
      }
    ]
  },
  {
    "name": "Software Testing & Quality Assurance",
    "slug": "software-testing-quality-assurance",
    "courses": [
      {
        "title": "Manual Testing",
        "slug": "manual-testing"
      },
      {
        "title": "Software Testing Fundamentals",
        "slug": "software-testing-fundamentals"
      },
      {
        "title": "Functional Testing",
        "slug": "functional-testing"
      },
      {
        "title": "Regression Testing",
        "slug": "regression-testing"
      },
      {
        "title": "User Acceptance Testing (UAT)",
        "slug": "user-acceptance-testing-uat"
      },
      {
        "title": "Mobile App Testing",
        "slug": "mobile-app-testing"
      },
      {
        "title": "Web Application Testing",
        "slug": "web-application-testing"
      },
      {
        "title": "API Testing",
        "slug": "api-testing"
      },
      {
        "title": "Bug Tracking with Jira",
        "slug": "bug-tracking-with-jira"
      },
      {
        "title": "Game Testing",
        "slug": "game-testing"
      }
    ]
  },
  {
    "name": "Business & Project Management",
    "slug": "business-project-management",
    "courses": [
      {
        "title": "IT Business Analysis",
        "slug": "it-business-analysis"
      },
      {
        "title": "Project Management",
        "slug": "project-management"
      },
      {
        "title": "Product Management",
        "slug": "product-management"
      },
      {
        "title": "Agile & Scrum",
        "slug": "agile-scrum"
      },
      {
        "title": "Scrum Master Fundamentals",
        "slug": "scrum-master-fundamentals"
      },
      {
        "title": "Requirement Gathering",
        "slug": "requirement-gathering"
      },
      {
        "title": "Process Mapping",
        "slug": "process-mapping"
      },
      {
        "title": "Jira & Confluence",
        "slug": "jira-confluence"
      },
      {
        "title": "Product Lifecycle Management",
        "slug": "product-lifecycle-management"
      }
    ]
  },
  {
    "name": "Digital Marketing",
    "slug": "digital-marketing",
    "courses": [
      {
        "title": "Digital Marketing",
        "slug": "digital-marketing"
      },
      {
        "title": "SEO",
        "slug": "seo"
      },
      {
        "title": "SEM",
        "slug": "sem"
      },
      {
        "title": "Social Media Marketing",
        "slug": "social-media-marketing"
      },
      {
        "title": "Content Marketing",
        "slug": "content-marketing"
      },
      {
        "title": "Email Marketing",
        "slug": "email-marketing"
      },
      {
        "title": "Google Ads",
        "slug": "google-ads"
      },
      {
        "title": "Meta Ads",
        "slug": "meta-ads"
      },
      {
        "title": "Google Analytics",
        "slug": "google-analytics"
      },
      {
        "title": "Brand Management",
        "slug": "brand-management"
      },
      {
        "title": "E-commerce Management",
        "slug": "e-commerce-management"
      },
      {
        "title": "Marketing Analytics",
        "slug": "marketing-analytics"
      }
    ]
  },
  {
    "name": "AI & No-Code Automation",
    "slug": "ai-no-code-automation",
    "courses": [
      {
        "title": "AI Fundamentals",
        "slug": "ai-fundamentals"
      },
      {
        "title": "Generative AI Fundamentals",
        "slug": "generative-ai-fundamentals"
      },
      {
        "title": "Prompt Engineering",
        "slug": "prompt-engineering"
      },
      {
        "title": "AI Productivity Tools",
        "slug": "ai-productivity-tools"
      },
      {
        "title": "AI Content Creation",
        "slug": "ai-content-creation"
      },
      {
        "title": "AI Presentation Design",
        "slug": "ai-presentation-design"
      },
      {
        "title": "AI Workflow Automation",
        "slug": "ai-workflow-automation"
      },
      {
        "title": "No-Code App Development",
        "slug": "no-code-app-development"
      },
      {
        "title": "Microsoft Power Automate",
        "slug": "microsoft-power-automate"
      },
      {
        "title": "Zapier Automation",
        "slug": "zapier-automation"
      },
      {
        "title": "Make Automation",
        "slug": "make-automation"
      },
      {
        "title": "AI Chatbot Building (No-Code)",
        "slug": "ai-chatbot-building-no-code"
      }
    ]
  },
  {
    "name": "Cybersecurity & IT Infrastructure",
    "slug": "cybersecurity-it-infrastructure",
    "courses": [
      {
        "title": "Cybersecurity Fundamentals",
        "slug": "cybersecurity-fundamentals"
      },
      {
        "title": "Network Security Fundamentals",
        "slug": "network-security-fundamentals"
      },
      {
        "title": "Security Operations (SOC) Fundamentals",
        "slug": "security-operations-soc-fundamentals"
      },
      {
        "title": "Information Security Management",
        "slug": "information-security-management"
      },
      {
        "title": "IT Risk Management",
        "slug": "it-risk-management"
      },
      {
        "title": "Governance, Risk & Compliance (GRC)",
        "slug": "governance-risk-compliance-grc"
      },
      {
        "title": "Cloud Computing Fundamentals",
        "slug": "cloud-computing-fundamentals"
      },
      {
        "title": "AWS Cloud Fundamentals",
        "slug": "aws-cloud-fundamentals"
      },
      {
        "title": "Microsoft Azure Fundamentals",
        "slug": "microsoft-azure-fundamentals"
      },
      {
        "title": "Computer Networking",
        "slug": "computer-networking"
      },
      {
        "title": "IT Help Desk",
        "slug": "it-help-desk"
      },
      {
        "title": "System Administration Fundamentals",
        "slug": "system-administration-fundamentals"
      }
    ]
  },
  {
    "name": "Technical Writing & Communication",
    "slug": "technical-writing-communication",
    "courses": [
      {
        "title": "Technical Writing",
        "slug": "technical-writing"
      },
      {
        "title": "Software Documentation",
        "slug": "software-documentation"
      },
      {
        "title": "Content Writing",
        "slug": "content-writing"
      },
      {
        "title": "Technical Communication",
        "slug": "technical-communication"
      },
      {
        "title": "Instructional Design",
        "slug": "instructional-design"
      },
      {
        "title": "E-learning Content Development",
        "slug": "e-learning-content-development"
      },
      {
        "title": "Presentation Design",
        "slug": "presentation-design"
      },
      {
        "title": "Knowledge Base Management",
        "slug": "knowledge-base-management"
      }
    ]
  },
  {
    "name": "CRM & Enterprise Tools",
    "slug": "crm-enterprise-tools",
    "courses": [
      {
        "title": "Salesforce Administration",
        "slug": "salesforce-administration"
      },
      {
        "title": "Microsoft Dynamics 365 Fundamentals",
        "slug": "microsoft-dynamics-365-fundamentals"
      },
      {
        "title": "SAP Functional Consulting",
        "slug": "sap-functional-consulting"
      },
      {
        "title": "ServiceNow Administration",
        "slug": "servicenow-administration"
      },
      {
        "title": "HubSpot CRM",
        "slug": "hubspot-crm"
      },
      {
        "title": "Zoho CRM",
        "slug": "zoho-crm"
      },
      {
        "title": "ERP Fundamentals",
        "slug": "erp-fundamentals"
      }
    ]
  },
  {
    "name": "IT Operations & Support",
    "slug": "it-operations-support",
    "courses": [
      {
        "title": "IT Service Management (ITSM)",
        "slug": "it-service-management-itsm"
      },
      {
        "title": "ITIL Fundamentals",
        "slug": "itil-fundamentals"
      },
      {
        "title": "Technical Support",
        "slug": "technical-support"
      },
      {
        "title": "Application Support",
        "slug": "application-support"
      },
      {
        "title": "Customer Success",
        "slug": "customer-success"
      },
      {
        "title": "IT Asset Management",
        "slug": "it-asset-management"
      },
      {
        "title": "Software License Management",
        "slug": "software-license-management"
      }
    ]
  },
  {
    "name": "Multimedia & Creative Technology",
    "slug": "multimedia-creative-technology",
    "courses": [
      {
        "title": "Video Editing",
        "slug": "video-editing"
      },
      {
        "title": "Adobe Premiere Pro",
        "slug": "adobe-premiere-pro"
      },
      {
        "title": "After Effects",
        "slug": "after-effects"
      },
      {
        "title": "Motion Graphics",
        "slug": "motion-graphics"
      },
      {
        "title": "3D Modeling",
        "slug": "3d-modeling"
      },
      {
        "title": "Animation",
        "slug": "animation"
      },
      {
        "title": "Digital Illustration",
        "slug": "digital-illustration"
      },
      {
        "title": "Game Design",
        "slug": "game-design"
      },
      {
        "title": "Multimedia Design",
        "slug": "multimedia-design"
      }
    ]
  },
  {
    "name": "No-Code & Low-Code Development",
    "slug": "no-code-low-code-development",
    "courses": [
      {
        "title": "Microsoft Power Apps",
        "slug": "microsoft-power-apps"
      },
      {
        "title": "Bubble",
        "slug": "bubble"
      },
      {
        "title": "Glide",
        "slug": "glide"
      },
      {
        "title": "Webflow",
        "slug": "webflow"
      },
      {
        "title": "WordPress",
        "slug": "wordpress"
      },
      {
        "title": "FlutterFlow",
        "slug": "flutterflow"
      },
      {
        "title": "AppSheet",
        "slug": "appsheet"
      },
      {
        "title": "No-Code Website Development",
        "slug": "no-code-website-development"
      }
    ]
  }
];

export const AG_CATALOG_COURSES: AgCatalogCourse[] = AG_CATALOG_DOMAINS.flatMap((d) =>
  d.courses.map((c) => ({
    title: c.title,
    slug: c.slug,
    domainName: d.name,
    domainSlug: d.slug,
  })),
);

export function getAgDomainBySlug(slug: string): AgCatalogDomain | null {
  return AG_CATALOG_DOMAINS.find((d) => d.slug === slug) ?? null;
}

export function getAgCourseBySlug(slug: string): AgCatalogCourse | null {
  return AG_CATALOG_COURSES.find((c) => c.slug === slug) ?? null;
}
