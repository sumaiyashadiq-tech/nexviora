import type { AptitudeProfile } from './course-enrichment';

export type AptitudeQuestion = {
  id: string;
  profile: AptitudeProfile;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
};

export const DIFFICULTY_SECONDS_PER_QUESTION: Record<
  'easy' | 'medium' | 'hard',
  number
> = {
  easy: 60,
  medium: 90,
  hard: 120,
};

export const DIFFICULTY_LABELS: Record<'easy' | 'medium' | 'hard', string> = {
  easy: 'Easy / Low (60s per question)',
  medium: 'Medium (90s per question)',
  hard: 'Hard / High (120s per question)',
};

export const APTITUDE_BANK: AptitudeQuestion[] = [
  // Analytics
  {
    id: 'an-1',
    profile: 'analytics',
    topic: 'Percentages & KPIs',
    difficulty: 'easy',
    prompt: 'Monthly orders grew from 400 to 500. What is the percentage increase?',
    options: ['20%', '25%', '15%', '100%'],
    correctAnswer: '25%',
    explanation: '(500 - 400) / 400 × 100 = 25% growth.',
  },
  {
    id: 'an-2',
    profile: 'analytics',
    topic: 'Data Quality',
    difficulty: 'easy',
    prompt: 'Which step should come FIRST before calculating average customer spend?',
    options: ['Check for duplicate rows and missing values', 'Pick chart colors', 'Send email report', 'Delete the oldest year'],
    correctAnswer: 'Check for duplicate rows and missing values',
    explanation: 'Dirty or duplicate records distort averages and lead to wrong business decisions.',
  },
  {
    id: 'an-3',
    profile: 'analytics',
    topic: 'Statistics',
    difficulty: 'medium',
    prompt: 'A team has salaries [3, 3, 3, 4, 27] lakhs. Which measure best represents a typical salary?',
    options: ['Median', 'Mean', 'Range', 'Maximum'],
    correctAnswer: 'Median',
    explanation: 'The outlier (27) skews the mean upward; the median (3) better reflects the typical value.',
  },
  {
    id: 'an-4',
    profile: 'analytics',
    topic: 'SQL Concepts',
    difficulty: 'medium',
    prompt: 'Which SQL clause filters rows AFTER grouping with GROUP BY?',
    options: ['HAVING', 'WHERE', 'ORDER BY', 'DISTINCT'],
    correctAnswer: 'HAVING',
    explanation: 'WHERE filters individual rows before aggregation; HAVING filters aggregated groups.',
  },
  {
    id: 'an-5',
    profile: 'analytics',
    topic: 'Data Interpretation',
    difficulty: 'hard',
    prompt: 'If conversion rate stays 5% while website traffic doubles, what happens to conversions?',
    options: ['They double', 'They stay the same', 'They quadruple', 'They halve'],
    correctAnswer: 'They double',
    explanation: 'Conversions = Traffic × Conversion Rate. Doubling traffic at constant rate doubles conversions.',
  },
  // BI (Power BI & Tableau)
  {
    id: 'bi-1',
    profile: 'bi',
    topic: 'Chart Choice',
    difficulty: 'easy',
    prompt: 'Which visual is best for showing monthly revenue trend over 12 months?',
    options: ['Line chart', 'Pie chart', 'Scatter plot', 'Treemap'],
    correctAnswer: 'Line chart',
    explanation: 'Line charts clearly show trends and direction over continuous time periods.',
  },
  {
    id: 'bi-2',
    profile: 'bi',
    topic: 'Dashboard Design',
    difficulty: 'easy',
    prompt: 'Why should an executive dashboard avoid putting 18 charts on one screen?',
    options: ['It hides key KPIs and slows decision-making', 'Charts cannot have titles', 'Colours stop working', 'Exports become impossible'],
    correctAnswer: 'It hides key KPIs and slows decision-making',
    explanation: 'Focused hierarchy helps executives spot exceptions and trends quickly.',
  },
  {
    id: 'bi-3',
    profile: 'bi',
    topic: 'KPI Selection',
    difficulty: 'medium',
    prompt: 'A subscription app wants to monitor cancellations. Which KPI is most direct?',
    options: ['Monthly churn rate', 'Total page views', 'Logo clicks', 'Font size'],
    correctAnswer: 'Monthly churn rate',
    explanation: 'Churn rate measures the percentage of customers who cancel during a period.',
  },
  {
    id: 'bi-4',
    profile: 'bi',
    topic: 'Filter Context',
    difficulty: 'hard',
    prompt: 'In BI modeling, why is a star schema generally preferred over one giant flat table?',
    options: ['Cleaner relationships, faster filtering, and less duplication', 'It removes all numbers', 'It eliminates user permissions', 'It skips data cleaning'],
    correctAnswer: 'Cleaner relationships, faster filtering, and less duplication',
    explanation: 'Separating fact and dimension tables reduces redundancy and makes filtering predictable.',
  },
  // Business Analytics
  {
    id: 'ba-1',
    profile: 'business',
    topic: 'Stakeholder Reasoning',
    difficulty: 'easy',
    prompt: 'What should a business analyst clarify FIRST when receiving a vague dashboard request?',
    options: ['The business decision the dashboard needs to support', 'The slide transition animation', 'The office meeting room', 'The CEO’s favourite font'],
    correctAnswer: 'The business decision the dashboard needs to support',
    explanation: 'Understanding the core decision prevents building unused reports.',
  },
  {
    id: 'ba-2',
    profile: 'business',
    topic: 'Break-even Logic',
    difficulty: 'medium',
    prompt: 'Fixed cost is ₹50,000, selling price per unit is ₹1,000, variable cost is ₹500. Break-even units?',
    options: ['100 units', '50 units', '200 units', '150 units'],
    correctAnswer: '100 units',
    explanation: 'Contribution margin per unit = ₹500. Break-even = 50,000 / 500 = 100 units.',
  },
  {
    id: 'ba-3',
    profile: 'business',
    topic: 'Prioritization',
    difficulty: 'medium',
    prompt: 'Two initiatives cost the same effort; Initiative A solves a high-impact bottleneck for 80% of users. Which comes first?',
    options: ['Initiative A', 'Whichever was emailed last', 'Random pick', 'Pause both'],
    correctAnswer: 'Initiative A',
    explanation: 'Impact-to-effort prioritization maximizes value delivered per unit of team capacity.',
  },
  // AI (Generative AI & Prompt Engineering)
  {
    id: 'ai-1',
    profile: 'ai',
    topic: 'Hallucinations',
    difficulty: 'easy',
    prompt: 'When an AI confidently generates a fake court citation or broken URL, this is called:',
    options: ['A hallucination', 'A compiler error', 'Encryption', 'Normalization'],
    correctAnswer: 'A hallucination',
    explanation: 'LLMs predict plausible text rather than verifying truth; always check factual claims and URLs.',
  },
  {
    id: 'ai-2',
    profile: 'ai',
    topic: 'Prompt Design',
    difficulty: 'easy',
    prompt: 'Which prompt structure typically produces the most reliable structured output?',
    options: ['Role + Context + Task + Constraints + Output Format', 'One single vague word', 'All capital letters', 'Repeating the same sentence 5 times'],
    correctAnswer: 'Role + Context + Task + Constraints + Output Format',
    explanation: 'Clear constraints and format instructions reduce ambiguity for language models.',
  },
  {
    id: 'ai-3',
    profile: 'ai',
    topic: 'Output Verification',
    difficulty: 'medium',
    prompt: 'What is the safest way to use AI when drafting a customer-facing policy summary?',
    options: ['Verify every claim against the approved source document before sharing', 'Publish immediately without reading', 'Remove all citations', 'Ask the AI to guarantee accuracy'],
    correctAnswer: 'Verify every claim against the approved source document before sharing',
    explanation: 'Human verification against source docs ensures policy accuracy and avoids liability.',
  },
  // Governance / Ethics
  {
    id: 'gov-1',
    profile: 'governance',
    topic: 'Privacy Principles',
    difficulty: 'easy',
    prompt: 'Which data practice reduces privacy risk when testing an AI workflow?',
    options: ['Use anonymized or synthetic sample data', 'Paste real customer phone numbers', 'Post logs publicly', 'Disable access controls'],
    correctAnswer: 'Use anonymized or synthetic sample data',
    explanation: 'Data minimization and anonymization protect individuals during testing.',
  },
  {
    id: 'gov-2',
    profile: 'governance',
    topic: 'Fairness',
    difficulty: 'medium',
    prompt: 'An automated screening tool consistently rejects qualified candidates from one city. What should the team do?',
    options: ['Pause/audit the workflow for bias and require human review', 'Hide the report', 'Ignore it because software is objective', 'Lower all scores equally'],
    correctAnswer: 'Pause/audit the workflow for bias and require human review',
    explanation: 'Historical bias in training data requires auditing and human oversight.',
  },
  // Product Management
  {
    id: 'pm-1',
    profile: 'product',
    topic: 'Discovery',
    difficulty: 'easy',
    prompt: 'Before building a new feature, what should a PM validate first?',
    options: ['Whether real users experience the problem frequently and painfully', 'The button shadow colour', 'The launch party date', 'How many competitors use dark mode'],
    correctAnswer: 'Whether real users experience the problem frequently and painfully',
    explanation: 'Problem validation prevents wasting engineering effort on low-value features.',
  },
  {
    id: 'pm-2',
    profile: 'product',
    topic: 'User Stories',
    difficulty: 'medium',
    prompt: 'Which part of a user story explains the value or outcome?',
    options: ['"So that [benefit]"', '"Database table name"', '"CSS margin"', '"Server IP"'],
    correctAnswer: '"So that [benefit]"',
    explanation: 'The "so that" clause anchors the feature to user impact rather than just output.',
  },
  // Management
  {
    id: 'mgmt-1',
    profile: 'management',
    topic: 'Risk Management',
    difficulty: 'easy',
    prompt: 'A vendor delivery might slip by 2 weeks. How should you track this in a RAID log?',
    options: ['Log it as a Risk with owner, probability, impact, and mitigation', 'Wait until the deadline passes', 'Delete the task', 'Blame the client publicly'],
    correctAnswer: 'Log it as a Risk with owner, probability, impact, and mitigation',
    explanation: 'Proactive risk logging enables early mitigation before a risk becomes a blocker.',
  },
  {
    id: 'mgmt-2',
    profile: 'management',
    topic: 'Scope Control',
    difficulty: 'medium',
    prompt: 'Mid-project, a stakeholder asks for 3 major unscheduled features with no extra time. Best response?',
    options: ['Present impact/trade-offs and seek formal prioritization approval', 'Say yes and hope for the best', 'Ignore the request', 'Cancel testing'],
    correctAnswer: 'Present impact/trade-offs and seek formal prioritization approval',
    explanation: 'Managing scope changes transparently protects delivery quality and timelines.',
  },
  // Agile & Scrum
  {
    id: 'ag-1',
    profile: 'agile',
    topic: 'Scrum Events',
    difficulty: 'easy',
    prompt: 'Which Scrum event focuses on how the team worked together and what to improve next sprint?',
    options: ['Sprint Retrospective', 'Daily Standup', 'Backlog Refinement', 'Release Party'],
    correctAnswer: 'Sprint Retrospective',
    explanation: 'Retrospectives drive continuous improvement in process, tools, and collaboration.',
  },
  {
    id: 'ag-2',
    profile: 'agile',
    topic: 'Backlog Ownership',
    difficulty: 'medium',
    prompt: 'Who is accountable for maximizing product value and ordering the Product Backlog?',
    options: ['Product Owner', 'Stakeholder committee', 'External vendor', 'QA intern'],
    correctAnswer: 'Product Owner',
    explanation: 'The Product Owner owns backlog ordering to keep team focus on highest value.',
  },
  // Design
  {
    id: 'des-1',
    profile: 'design',
    topic: 'Accessibility',
    difficulty: 'easy',
    prompt: 'Why should status messages pair an icon/text label with colour instead of colour alone?',
    options: ['Users with colour vision deficiency need non-colour cues', 'Browsers block colours', 'It makes files larger', 'Icons remove contrast needs'],
    correctAnswer: 'Users with colour vision deficiency need non-colour cues',
    explanation: 'WCAG requires information not be conveyed solely by colour.',
  },
  {
    id: 'des-2',
    profile: 'design',
    topic: 'Usability',
    difficulty: 'medium',
    prompt: 'What is the purpose of a low-fidelity wireframe before high-fidelity visual design?',
    options: ['Validate layout and user flow cheaply before polishing visuals', 'Pick final photography', 'Deploy to production', 'Replace user testing'],
    correctAnswer: 'Validate layout and user flow cheaply before polishing visuals',
    explanation: 'Wireframes make early structure feedback fast and inexpensive.',
  },
  // Marketing
  {
    id: 'mkt-1',
    profile: 'marketing',
    topic: 'Metrics',
    difficulty: 'easy',
    prompt: 'A campaign got 10,000 views and 250 clicks. What is its Click-Through Rate (CTR)?',
    options: ['2.5%', '25%', '0.25%', '40%'],
    correctAnswer: '2.5%',
    explanation: 'CTR = (250 / 10,000) × 100 = 2.5%.',
  },
  // Security GRC
  {
    id: 'sec-1',
    profile: 'security',
    topic: 'Access Control',
    difficulty: 'easy',
    prompt: 'Granting a user only the minimum permissions needed for their job is called:',
    options: ['Principle of least privilege', 'Open access', 'Security by obscurity', 'Default allow'],
    correctAnswer: 'Principle of least privilege',
    explanation: 'Least privilege limits blast radius if credentials are misused or compromised.',
  },
  // Cloud
  {
    id: 'cld-1',
    profile: 'cloud',
    topic: 'Shared Responsibility',
    difficulty: 'easy',
    prompt: 'Under the cloud shared responsibility model, who is usually responsible for configuring user access policies?',
    options: ['The customer organization', 'Nobody', 'Only the ISP', 'The browser vendor'],
    correctAnswer: 'The customer organization',
    explanation: 'Customers remain responsible for data, identities, and access rules inside the cloud.',
  },
  // Manual Testing
  {
    id: 'qa-1',
    profile: 'testing',
    topic: 'Boundary Values',
    difficulty: 'easy',
    prompt: 'A password field requires 8 to 16 characters. Which set tests boundary values?',
    options: ['7, 8, 16, 17 characters', '1, 2, 3 characters', '10, 11, 12 characters', '25, 30, 50 characters'],
    correctAnswer: '7, 8, 16, 17 characters',
    explanation: 'Boundary value testing focuses right below, on, and right above allowed limits.',
  },
  {
    id: 'qa-2',
    profile: 'testing',
    topic: 'Defect Reporting',
    difficulty: 'medium',
    prompt: 'What makes a bug report most actionable for developers?',
    options: ['Clear steps to reproduce, expected result, actual result, and environment', 'Writing "It is broken"', 'Sending no screenshot or steps', 'Marking every typo Critical'],
    correctAnswer: 'Clear steps to reproduce, expected result, actual result, and environment',
    explanation: 'Reproducible evidence dramatically speeds up diagnosis and fix verification.',
  },
  // ITSM
  {
    id: 'it-1',
    profile: 'it',
    topic: 'Incident Priority',
    difficulty: 'easy',
    prompt: 'Incident priority is typically determined by combining which two factors?',
    options: ['Impact and Urgency', 'Office floor and day of week', 'Ticket length and font', 'Manager tenure and email size'],
    correctAnswer: 'Impact and Urgency',
    explanation: 'Impact measures business scope; urgency measures how quickly action is needed.',
  },
  // Technical Writing
  {
    id: 'tw-1',
    profile: 'communication',
    topic: 'Plain Language',
    difficulty: 'easy',
    prompt: 'Which documentation habit helps beginners complete a task fastest?',
    options: ['Short numbered steps using active verbs', 'One 500-word paragraph', 'Undefined acronyms', 'Hiding prerequisites at the end'],
    correctAnswer: 'Short numbered steps using active verbs',
    explanation: 'Action-oriented steps lower cognitive load and reduce mistakes.',
  },
  // Data Privacy
  {
    id: 'prv-1',
    profile: 'privacy',
    topic: 'Data Minimization',
    difficulty: 'easy',
    prompt: 'What does "data minimization" mean in privacy management?',
    options: ['Collect and keep only the data strictly needed for a clear purpose', 'Collect everything just in case', 'Store passwords in plain text', 'Share spreadsheets externally'],
    correctAnswer: 'Collect and keep only the data strictly needed for a clear purpose',
    explanation: 'Collecting less personal data lowers breach and compliance risk.',
  },
  // No-Code Automation
  {
    id: 'aut-1',
    profile: 'automation',
    topic: 'Workflow Reliability',
    difficulty: 'easy',
    prompt: 'Why should an automated workflow include an error alert branch?',
    options: ['So failed runs are noticed quickly instead of silently dropping tasks', 'To double monthly costs', 'To avoid testing', 'To delete logs automatically'],
    correctAnswer: 'So failed runs are noticed quickly instead of silently dropping tasks',
    explanation: 'Silent failures break business processes; error notifications enable fast recovery.',
  },
];

export function getQuestionsForProfile(profile: AptitudeProfile): AptitudeQuestion[] {
  const exact = APTITUDE_BANK.filter((q) => q.profile === profile);
  if (exact.length >= 3) return exact;
  // Complement with domain-adjacent reasoning questions so attempts stay meaningful while clearly tagged by topic.
  const extras = APTITUDE_BANK.filter(
    (q) =>
      q.profile !== profile &&
      (q.profile === 'business' || q.profile === 'management' || q.profile === 'ai'),
  ).slice(0, 4 - exact.length);
  return [...exact, ...extras];
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}
