export type AptitudeProfile =
  | 'analytics'
  | 'bi'
  | 'business'
  | 'ai'
  | 'governance'
  | 'product'
  | 'management'
  | 'agile'
  | 'design'
  | 'marketing'
  | 'security'
  | 'cloud'
  | 'testing'
  | 'it'
  | 'communication'
  | 'privacy'
  | 'automation';

export type CareerEvidenceItem = {
  employerName: string;
  officialCareersUrl: string | null;
  roleTitle: string;
  city: string;
  state: 'Tamil Nadu' | 'India (Pan-India)';
  workMode: 'onsite' | 'hybrid' | 'remote' | 'unknown';
  experienceBand: string;
  salaryDisplay: string;
  salaryBasis: 'published' | 'reported_estimate' | 'market_estimate' | 'not_disclosed';
  verificationStatus:
    | 'current_verified'
    | 'historical_signal'
    | 'employer_target'
    | 'estimate'
    | 'not_verified';
  checkedAt: string;
  notes: string;
};

export type CourseEnrichment = {
  slug: string; // matches live DB slug
  catalogSlug: string; // matches c:\kit course_catalog.json
  title: string;
  domain: string;
  aptitudeProfile: AptitudeProfile;
  audience: string;
  prerequisites: string;
  requiredSkills: string[];
  illustrativeRoles: string[];
  roadmapModules: { module: string; focus: string; deliverable: string }[];
  englishResources: { label: string; status: 'available' | 'not_verified' | 'not_available'; url?: string; note: string }[];
  tamilResources: { label: string; status: 'available' | 'not_verified' | 'not_available'; url?: string; note: string }[];
  careerEvidence: CareerEvidenceItem[];
  resumeTemplate: {
    targetHeadline: string;
    sections: string[];
    sampleBullets: string[];
    keywords: string[];
  };
  portfolioGuide: {
    projectTitle: string;
    brief: string;
    deliverables: string[];
    tools: string[];
    checklist: string[];
  };
  tanglishGuide: {
    intro: string;
    simpleExplanation: string;
    glossary: { term: string; tanglishMeaning: string }[];
    practiceQuestions: string[];
    summary: string;
  };
};

type RawCourseSeed = {
  slug: string;
  catalogSlug?: string;
  title: string;
  domain: string;
  aptitudeProfile: AptitudeProfile;
  requiredSkills: string[];
  illustrativeRoles: string[];
  tools: string[];
  projectTitle: string;
  tanglishIntro: string;
  tanglishExplain: string;
};

const RAW_21_COURSES: RawCourseSeed[] = [
  {
    slug: 'data-analytics',
    title: 'Data Analytics',
    domain: 'Data Analytics',
    aptitudeProfile: 'analytics',
    requiredSkills: ['Excel', 'Statistics', 'Data Interpretation'],
    illustrativeRoles: ['Data Analyst', 'Junior Data Analyst', 'Reporting Analyst', 'MIS Analyst'],
    tools: ['Microsoft Excel / Google Sheets', 'SQL (read-only querying)', 'Charting tools'],
    projectTitle: 'Monthly Retail Sales & Data Quality Report',
    tanglishIntro: 'Data Analytics na enna? Simple-ah sonna, business numbers-a clean panni, athula irundhu useful insights eduthu decisions edukka help panra skill.',
    tanglishExplain: 'Daily work-la ungaluku raw spreadsheets/CSVs varum. Neenga duplicates remove pannitu, percentages/averages calculate panni, clear charts create pannuveenga.',
  },
  {
    slug: 'power-bi',
    title: 'Power BI',
    domain: 'Data Analytics',
    aptitudeProfile: 'bi',
    requiredSkills: ['Dashboard Creation', 'DAX', 'Data Visualization'],
    illustrativeRoles: ['Power BI Developer', 'BI Analyst', 'Reporting Analyst'],
    tools: ['Power BI Desktop', 'Power Query', 'DAX Basics'],
    projectTitle: 'Executive KPI Dashboard (Sales & Retention)',
    tanglishIntro: 'Power BI use panni raw tables-a interactive visual dashboards-ah maathi managers quick-ah trend paaka help pannalam.',
    tanglishExplain: 'Power Query-la data clean pannunga, relationship set pannunga, simple DAX measures (Total Sales, YoY%) ezhudhi clean cards & visuals build pannunga.',
  },
  {
    slug: 'tableau',
    title: 'Tableau',
    domain: 'Data Analytics',
    aptitudeProfile: 'bi',
    requiredSkills: ['Dashboard Design', 'Data Visualization'],
    illustrativeRoles: ['Tableau Developer', 'BI Analyst', 'Data Visualization Analyst'],
    tools: ['Tableau Public', 'Spreadsheet Data Prep'],
    projectTitle: 'Interactive Storyboard for Customer Segments',
    tanglishIntro: 'Tableau oru visual storytelling tool. Numbers-a boring tables-ah illama, clean interactive stories-ah kamikka help pannum.',
    tanglishExplain: 'Right chart choose panrathu (bar vs line vs heatmap) romba mukkiyam. Clutter illama key takeaway clear-ah highlight pannunga.',
  },
  {
    slug: 'business-analytics',
    title: 'Business Analytics',
    domain: 'Business Analytics',
    aptitudeProfile: 'business',
    requiredSkills: ['Excel', 'Analytical Thinking', 'Business Knowledge'],
    illustrativeRoles: ['Business Analyst', 'Business Operations Analyst', 'Strategy Analyst'],
    tools: ['Excel / Sheets', 'Process Flow Diagrams', 'Slide Decks'],
    projectTitle: 'Business Case & Process Bottleneck Study',
    tanglishIntro: 'Business Analytics-la neenga business problem-a purinjikittu, stakeholders kitta pesi, data vechu practical solutions recommend pannuveenga.',
    tanglishExplain: 'Technical jargon vida "problem enna?", "impact evlo?", "next action enna?" nu clear-ah communicate panrathu dhaan key skill.',
  },
  {
    slug: 'generative-ai',
    title: 'Generative AI',
    domain: 'Artificial Intelligence',
    aptitudeProfile: 'ai',
    requiredSkills: ['ChatGPT', 'Gemini', 'Prompt Writing'],
    illustrativeRoles: ['Generative AI Associate', 'AI Content Specialist', 'AI Workflow Analyst'],
    tools: ['ChatGPT', 'Gemini', 'NotebookLM'],
    projectTitle: 'Everyday Productivity AI Playbook',
    tanglishIntro: 'Generative AI na text, summaries, ideas, draft emails mathiri content generate panna help panra modern AI tools.',
    tanglishExplain: 'AI output-a blind-ah trust pannama always verify pannunga. Hallucinations (wrong facts) irukka nu check panrathu romba important.',
  },
  {
    slug: 'prompt-engineering',
    title: 'Prompt Engineering',
    domain: 'Artificial Intelligence',
    aptitudeProfile: 'ai',
    requiredSkills: ['Prompt Design', 'Critical Thinking'],
    illustrativeRoles: ['Prompt Specialist', 'AI Workflow Designer', 'Conversation Designer'],
    tools: ['LLM Playground', 'Evaluation Checklists'],
    projectTitle: 'Structured Prompt Library with Quality Rubrics',
    tanglishIntro: 'Clear instructions kudutha dhaan AI accurate output tharum. Athu dhaan Prompt Engineering — smart questioning skill.',
    tanglishExplain: 'Role, Context, Task, Constraints, Output Format nu structured prompt ezhudhina output quality romba improve aagum.',
  },
  {
    slug: 'ai-ethics-governance',
    catalogSlug: 'ai-ethics-and-governance',
    title: 'AI Ethics & Governance',
    domain: 'Artificial Intelligence',
    aptitudeProfile: 'governance',
    requiredSkills: ['AI Ethics', 'Research', 'Data Privacy'],
    illustrativeRoles: ['AI Governance Analyst', 'Responsible AI Associate', 'AI Risk Analyst'],
    tools: ['Risk Registers', 'Policy Checklists'],
    projectTitle: 'Responsible AI Risk & Privacy Review Checklist',
    tanglishIntro: 'AI safe-ah, fair-ah, privacy respect panni use aagudha nu check panra field dhaan AI Ethics & Governance.',
    tanglishExplain: 'Bias, personal data leakage, transparency, and human oversight — indha naalu pillars always check pannunga.',
  },
  {
    slug: 'ai-product-management',
    title: 'AI Product Management',
    domain: 'Artificial Intelligence',
    aptitudeProfile: 'product',
    requiredSkills: ['Product Strategy', 'Market Research', 'Communication'],
    illustrativeRoles: ['AI Product Associate', 'Product Analyst', 'AI Product Manager'],
    tools: ['Notion / Docs', 'Roadmap Boards', 'User Interview Notes'],
    projectTitle: 'AI Feature PRD & Success Metrics Brief',
    tanglishIntro: 'Real user problem-ku AI feature really necessary-ah, athoda risk enna, success metric enna nu decide panrathu AI PM work.',
    tanglishExplain: 'User value first, model choice second. Clear acceptance criteria and fallback states ezhudha kathukkonga.',
  },
  {
    slug: 'project-management',
    title: 'Project Management',
    domain: 'Business Management',
    aptitudeProfile: 'management',
    requiredSkills: ['Planning', 'Risk Management', 'Communication'],
    illustrativeRoles: ['Project Coordinator', 'Associate Project Manager', 'PMO Analyst'],
    tools: ['Trello / Jira / Asana', 'Spreadsheets', 'Status Templates'],
    projectTitle: 'Project Charter, Timeline & RAID Log',
    tanglishIntro: 'Oru project time-la, budget-la, quality-oda mudikka team-a coordinate panra role dhaan Project Management.',
    tanglishExplain: 'Scope creep avoid pannunga, dependencies track pannunga, weekly clear status updates share pannunga.',
  },
  {
    slug: 'agile-scrum',
    catalogSlug: 'agile-and-scrum',
    title: 'Agile & Scrum',
    domain: 'Business Management',
    aptitudeProfile: 'agile',
    requiredSkills: ['Scrum Events', 'Backlog Ordering', 'Collaboration'],
    illustrativeRoles: ['Scrum Coordinator', 'Agile Project Coordinator', 'Junior Scrum Master'],
    tools: ['Jira / Linear Boards', 'Retrospective Templates'],
    projectTitle: 'Sample Sprint Board & Retrospective Action Plan',
    tanglishIntro: 'Periya work-a chinna chinna weekly/biweekly sprints-ah pirichu feedback eduthu improve panra method dhaan Agile & Scrum.',
    tanglishExplain: 'Sprint Planning, Daily Standup, Sprint Review, Retrospective — indha events-oda real purpose purinjikonga.',
  },
  {
    slug: 'product-management',
    title: 'Product Management',
    domain: 'Business Management',
    aptitudeProfile: 'product',
    requiredSkills: ['User Research', 'Prioritization', 'Communication'],
    illustrativeRoles: ['Associate Product Manager', 'Product Analyst', 'Product Operations'],
    tools: ['PRD Templates', 'Figma (viewing)', 'Analytics Dashboards'],
    projectTitle: 'Mini Product Requirements Document (PRD)',
    tanglishIntro: 'Users-ku enna problem irukku, etha first build pannanum, athu work aagudha nu measure panra role dhaan Product Management.',
    tanglishExplain: 'Features list pannama, user outcome & clear prioritization trade-offs explain pannunga.',
  },
  {
    slug: 'ui-ux-design',
    catalogSlug: 'ui/ux-design',
    title: 'UI/UX Design',
    domain: 'UI/UX Design',
    aptitudeProfile: 'design',
    requiredSkills: ['Wireframing', 'Usability', 'Accessibility'],
    illustrativeRoles: ['UI/UX Designer', 'UX Researcher', 'Product Designer (Junior)'],
    tools: ['Figma', 'Usability Testing Scripts'],
    projectTitle: 'Mobile Onboarding Flow Redesign & Usability Notes',
    tanglishIntro: 'Oru app/website easy-ah, pleasant-ah, accessible-ah use panna mudiyura maathiri design panrathu UI/UX.',
    tanglishExplain: 'UX = how it works & feels. UI = visual clarity, hierarchy, contrast, and spacing. Always design for mobile first.',
  },
  {
    slug: 'graphic-design',
    title: 'Graphic Design',
    domain: 'UI/UX Design',
    aptitudeProfile: 'design',
    requiredSkills: ['Visual Hierarchy', 'Typography', 'Branding'],
    illustrativeRoles: ['Graphic Designer', 'Visual Content Designer', 'Brand Design Associate'],
    tools: ['Canva', 'Figma / Affinity'],
    projectTitle: 'Mini Brand Identity & Social Campaign Kit',
    tanglishIntro: 'Clear visuals, fonts, colours vechu message-a fast-ah communicate panrathu dhaan Graphic Design.',
    tanglishExplain: 'Clutter kammi pannunga, strong contrast & consistent alignment maintain pannunga.',
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    domain: 'Digital Marketing',
    aptitudeProfile: 'marketing',
    requiredSkills: ['SEO Fundamentals', 'Content Strategy', 'Campaign Metrics'],
    illustrativeRoles: ['Digital Marketing Associate', 'SEO Executive', 'Content Strategist'],
    tools: ['Google Analytics (concepts)', 'Content Calendars', 'Spreadsheet Trackers'],
    projectTitle: '30-Day Content Funnel & KPI Plan',
    tanglishIntro: 'Right audience kitta right message-a online channels vazhiya kondu poyi results measure panrathu Digital Marketing.',
    tanglishExplain: 'Reach mattum podhadhu — clicks, engagement, conversion rate & ROI purinjikonga.',
  },
  {
    slug: 'cybersecurity-grc',
    title: 'Cybersecurity GRC',
    domain: 'Cybersecurity',
    aptitudeProfile: 'security',
    requiredSkills: ['Risk Assessment', 'Control Mapping', 'Compliance Documentation'],
    illustrativeRoles: ['GRC Analyst', 'Security Compliance Associate', 'IT Risk Analyst'],
    tools: ['Risk Registers', 'Control Checklists', 'Policy Templates'],
    projectTitle: 'Sample Vendor Security Risk Assessment Sheet',
    tanglishIntro: 'Coding illama cybersecurity-la work panna mudiyura key track dhaan GRC — Governance, Risk, and Compliance.',
    tanglishExplain: 'Policies correct-ah irukka, access controls follow aagudha, audit evidence ready-ah irukka nu review pannuveenga.',
  },
  {
    slug: 'cloud-fundamentals',
    title: 'Cloud Fundamentals',
    domain: 'Cloud Computing',
    aptitudeProfile: 'cloud',
    requiredSkills: ['Cloud Models', 'Shared Responsibility', 'IAM Basics'],
    illustrativeRoles: ['Cloud Operations Associate', 'Cloud Coordinator', 'Junior Cloud Support'],
    tools: ['Architecture Diagrams', 'Cost Estimators'],
    projectTitle: 'Cloud Service Model & Cost Checklist Case Study',
    tanglishIntro: 'IaaS, PaaS, SaaS difference, security shared responsibility, and cost/reliability basics purinjikitta cloud teams kooda easy-ah work pannalam.',
    tanglishExplain: 'Least-privilege access (IAM) and backups/availability eppadi work aagum nu clear-ah therinjikonga.',
  },
  {
    slug: 'manual-testing',
    title: 'Manual Testing',
    domain: 'Software Testing',
    aptitudeProfile: 'testing',
    requiredSkills: ['Test Design', 'Boundary Values', 'Bug Reporting'],
    illustrativeRoles: ['QA Analyst (Manual)', 'Software Tester', 'Quality Assurance Associate'],
    tools: ['Test Case Sheets', 'Bug Trackers (Jira/Linear)'],
    projectTitle: 'Test Plan, 20 Test Cases & Bug Report Pack',
    tanglishIntro: 'App users kitta pogurathuku munnadi bugs-a kandupidichu clear steps-oda report panra role dhaan Manual QA.',
    tanglishExplain: 'Positive, negative, and boundary value test cases ezhudhunga. Clear repro steps + expected vs actual result romba mukkiyam.',
  },
  {
    slug: 'it-service-management',
    title: 'IT Service Management',
    domain: 'IT Management',
    aptitudeProfile: 'it',
    requiredSkills: ['Incident Priority', 'SLA Tracking', 'Knowledge Management'],
    illustrativeRoles: ['ITSM Analyst', 'Service Desk Coordinator', 'Incident Manager (Junior)'],
    tools: ['Ticketing Queues', 'Runbook Templates'],
    projectTitle: 'Incident Triage Matrix & Knowledge Base Article',
    tanglishIntro: 'IT teams smooth-ah run aaga tickets, SLAs, priorities, and helpful troubleshooting docs manage panra track dhaan ITSM.',
    tanglishExplain: 'Urgency × Impact = Priority. Repeat tickets kammi panna clear knowledge articles ezhudhunga.',
  },
  {
    slug: 'technical-writing',
    title: 'Technical Writing',
    domain: 'Technical Communication',
    aptitudeProfile: 'communication',
    requiredSkills: ['Audience Analysis', 'Plain Language', 'Information Architecture'],
    illustrativeRoles: ['Technical Writer', 'Documentation Specialist', 'Content Designer'],
    tools: ['Markdown / Docs', 'Screenshot Annotation', 'Style Guides'],
    projectTitle: 'Beginner Quick-Start Guide & FAQ Redesign',
    tanglishIntro: 'Complex products/features-a beginners easy-ah purinjikura maathiri clear guides, FAQs, and docs-ah ezhuthuradhu Technical Writing.',
    tanglishExplain: 'Short sentences, clear headings, step-by-step instructions, and real examples use pannunga.',
  },
  {
    slug: 'data-privacy-management',
    title: 'Data Privacy Management',
    domain: 'Data Privacy',
    aptitudeProfile: 'privacy',
    requiredSkills: ['Data Lifecycle', 'Minimization', 'Breach Response Concepts'],
    illustrativeRoles: ['Privacy Analyst', 'Data Governance Associate', 'Compliance Coordinator'],
    tools: ['Data Inventory Templates', 'Retention Schedules'],
    projectTitle: 'Data Flow Inventory & Privacy Notice Checklist',
    tanglishIntro: 'Users personal data-a responsible-ah collect panni, minimal-ah store panni, safe-ah delete/protect panra management skill.',
    tanglishExplain: 'Purpose limitation, consent clarity, retention limits, and access requests — ivai ellam practical checklist-la track pannanum.',
  },
  {
    slug: 'no-code-automation',
    title: 'No-Code Automation',
    domain: 'Automation',
    aptitudeProfile: 'automation',
    requiredSkills: ['Workflow Logic', 'Triggers & Actions', 'Error Handling'],
    illustrativeRoles: ['No-Code Automation Specialist', 'Operations Automation Analyst'],
    tools: ['Make / Zapier / n8n (concepts)', 'Forms & Spreadsheets'],
    projectTitle: 'Automated Lead Intake & Notification Workflow Spec',
    tanglishIntro: 'Coding ezhudhama triggers & actions connect panni repeat manual tasks-a automate panra smart operations skill.',
    tanglishExplain: 'Trigger → Filter/Branch → Action → Error Alert nu clear diagram podunga. Always test edge cases.',
  },
];

function buildEnrichment(seed: RawCourseSeed): CourseEnrichment {
  return {
    slug: seed.slug,
    catalogSlug: seed.catalogSlug ?? seed.slug,
    title: seed.title,
    domain: seed.domain,
    aptitudeProfile: seed.aptitudeProfile,
    audience: `Beginners, career switchers, and students exploring non-coding roles in ${seed.domain}.`,
    prerequisites: 'No prior programming required. Basic computer literacy and willingness to practice.',
    requiredSkills: seed.requiredSkills,
    illustrativeRoles: seed.illustrativeRoles,
    roadmapModules: [
      {
        module: 'Module 1 — Foundations & Role Reality',
        focus: `What ${seed.title} professionals do daily, key terminology, and realistic employer expectations.`,
        deliverable: 'Role summary & personal skill-gap checklist',
      },
      {
        module: 'Module 2 — Core Tools & Workflows',
        focus: `Hands-on walkthrough of ${seed.tools.slice(0, 2).join(' and ')}.`,
        deliverable: 'Annotated workflow notes or practice sheet',
      },
      {
        module: 'Module 3 — Practical Mini-Project',
        focus: `Build ${seed.projectTitle} using realistic sample scenarios.`,
        deliverable: 'Portfolio-ready project artifact & self-review checklist',
      },
      {
        module: 'Module 4 — Aptitude & Career Readiness',
        focus: 'Domain-specific timed quiz practice, resume bullet refinement, and interview storytelling.',
        deliverable: 'Completed aptitude attempt + tailored resume draft',
      },
    ],
    englishResources: [
      {
        label: `Official Documentation & Beginner Guides (${seed.tools[0]})`,
        status: 'not_verified',
        note: 'Add a verified official YouTube or documentation URL via Admin/Instructor CMS when reviewed.',
      },
    ],
    tamilResources: [
      {
        label: `Tamil / Tanglish Walkthrough (${seed.title})`,
        status: 'not_verified',
        note: 'Use the built-in Tanglish printable guide and SkillSphere voice lectures while external Tamil links are verified.',
      },
    ],
    careerEvidence: [
      {
        employerName: 'IT Services & Product Companies (Chennai / Coimbatore)',
        officialCareersUrl: null,
        roleTitle: seed.illustrativeRoles[0] ?? seed.title,
        city: 'Chennai / Coimbatore',
        state: 'Tamil Nadu',
        workMode: 'hybrid',
        experienceBand: '0–2 years (Entry / Associate)',
        salaryDisplay: 'Not publicly disclosed',
        salaryBasis: 'not_disclosed',
        verificationStatus: 'employer_target',
        checkedAt: '2026-12-19',
        notes: 'Illustrative employer category to explore. No current vacancy is claimed until linked to a verified official careers page.',
      },
      {
        employerName: 'SaaS, GCC & Digital Teams (India)',
        officialCareersUrl: null,
        roleTitle: seed.illustrativeRoles[1] ?? seed.illustrativeRoles[0] ?? seed.title,
        city: 'Bengaluru / Hyderabad / Remote',
        state: 'India (Pan-India)',
        workMode: 'unknown',
        experienceBand: '0–3 years',
        salaryDisplay: 'Not publicly disclosed',
        salaryBasis: 'not_disclosed',
        verificationStatus: 'not_verified',
        checkedAt: '2026-12-19',
        notes: 'Do not treat as a verified job opening or salary guarantee. Verify current listings directly on official employer career pages.',
      },
    ],
    resumeTemplate: {
      targetHeadline: `${seed.illustrativeRoles[0] ?? seed.title} | ${seed.requiredSkills.join(' · ')}`,
      sections: [
        'Contact Header & Portfolio Link',
        'Concise Career Summary (2–3 lines focused on problem solving)',
        'Core Skills & Tools',
        'Practical Portfolio Projects (with measurable context, never fabricated)',
        'Education & Relevant Certifications (label private-platform certificates accurately)',
      ],
      sampleBullets: [
        `Completed a structured ${seed.title} project (${seed.projectTitle}) demonstrating ${seed.requiredSkills[0]}.`,
        `Documented findings, trade-offs, and next-step recommendations clearly for non-technical stakeholders.`,
        `Practiced domain-specific scenarios and checklist reviews to improve accuracy and communication.`,
      ],
      keywords: [...seed.requiredSkills, ...seed.illustrativeRoles.slice(0, 2)],
    },
    portfolioGuide: {
      projectTitle: seed.projectTitle,
      brief: `Create a clean, original case study demonstrating how you apply ${seed.requiredSkills.join(', ')} to a realistic beginner problem in ${seed.domain}.`,
      deliverables: [
        '1-page Problem Statement & Audience Context',
        'Step-by-step Workflow / Analysis / Artifact',
        'Key Findings, Risks, or Limitations',
        'Final Reflection: What you would improve next',
      ],
      tools: seed.tools,
      checklist: [
        'Clear problem statement with realistic assumptions (no fake employer claims)',
        'Readable formatting, clean hierarchy, and accessible contrast',
        'Original work with sources cited if external sample data was used',
        'Reviewed using your Tanglish study guide glossary',
      ],
    },
    tanglishGuide: {
      intro: seed.tanglishIntro,
      simpleExplanation: seed.tanglishExplain,
      glossary: seed.requiredSkills.map((skill) => ({
        term: skill,
        tanglishMeaning: `${seed.title}-la ${skill} oru core building block — beginner examples-oda practice panna confident aagidum.`,
      })),
      practiceQuestions: [
        `Unoda own words-la explain pannu: ${seed.title} role daily work-la business-ku eppadi help pannudhu?`,
        `${seed.projectTitle} build pannும்போது neenga check panna vendiya top 3 quality points enna?`,
        `Oru non-technical manager kitta ${seed.requiredSkills[0]} result-a 2 lines-la eppadi explain pannuveenga?`,
      ],
      summary: `Step by step practice pannunga: Audio lecture kelunga → Indha Tanglish guide revise pannunga → Mini project build pannunga → Aptitude quiz try pannunga!`,
    },
  };
}

export const COURSE_ENRICHMENTS: CourseEnrichment[] = RAW_21_COURSES.map(buildEnrichment);

export const COURSE_ENRICHMENT_BY_SLUG = new Map<string, CourseEnrichment>(
  COURSE_ENRICHMENTS.map((item) => [item.slug, item]),
);

export function getCourseEnrichment(slug: string): CourseEnrichment | null {
  return COURSE_ENRICHMENT_BY_SLUG.get(slug) ?? null;
}

export const BROAD_DOMAINS: {
  name: string;
  slug: string;
  description: string;
  courses: CourseEnrichment[];
}[] = Array.from(
  COURSE_ENRICHMENTS.reduce((acc, course) => {
    const existing = acc.get(course.domain) ?? [];
    existing.push(course);
    acc.set(course.domain, existing);
    return acc;
  }, new Map<string, CourseEnrichment[]>()),
).map(([name, courses]) => ({
  name,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  description: `Broad study area covering ${courses.map((c) => c.title).join(', ')}.`,
  courses,
}));
