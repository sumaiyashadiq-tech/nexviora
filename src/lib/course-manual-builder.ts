import type { AgCatalogCourse } from '@/data/ag-course-catalog';

export type StructuredCourseManual = {
  title: string;
  domainName: string;
  slug: string;
  level: string;
  estimatedDuration: string;
  overview: string;
  whyItMatters: string;
  whoShouldTake: string;
  prerequisites: string;
  outcomes: string[];
  skillsGained: string[];
  modules: {
    moduleNumber: number;
    title: string;
    summary: string;
    lessons: {
      title: string;
      explanation: string;
      example: string;
      activity: string;
    }[];
  }[];
  assignment: {
    title: string;
    brief: string;
    steps: string[];
    acceptanceChecklist: string[];
  };
  glossary: { term: string; definition: string }[];
  revisionSummary: string[];
  completionCriteria: string;
};

export function buildCourseManual(course: AgCatalogCourse): StructuredCourseManual {
  const { title, domainName, slug } = course;

  return {
    title,
    domainName,
    slug,
    level: 'Beginner to Job-Ready Foundations',
    estimatedDuration: '4–6 weeks (self-paced, ~4–5 hrs/week)',
    overview: `${title} is part of the ${domainName} domain on Nexviora. It introduces the real day-to-day concepts, workflows, terminology, deliverables, and quality standards expected in entry-level and associate roles—without requiring software engineering prerequisites unless a specific employer requires them.`,
    whyItMatters: `Modern teams rely on professionals who can apply ${title} clearly, communicate trade-offs with stakeholders, document evidence, and make reliable decisions. Mastering fundamentals in ${domainName} builds practical portfolio credibility.`,
    whoShouldTake: `Students, graduates, non-coding career switchers, and working professionals who want a structured, practical foundation in ${title}.`,
    prerequisites: 'No prior coding experience required. Basic computer literacy, curiosity, and readiness to complete hands-on exercises.',
    outcomes: [
      `Explain the core purpose, scope, and daily workflows of ${title} within ${domainName}.`,
      `Break down a real beginner problem into structured steps, assumptions, and deliverables.`,
      `Document work clearly using industry-aligned checklists, terminology, and stakeholder summaries.`,
      `Identify quality risks, common beginner mistakes, and privacy/ethical considerations.`,
      `Produce a portfolio-ready mini-project artifact demonstrating applied understanding.`,
    ],
    skillsGained: [
      `${title} core workflow & terminology`,
      'Problem decomposition & structured documentation',
      'Stakeholder communication & plain-language reporting',
      'Quality checks, review rubrics & continuous improvement',
      'Practical tool selection within ' + domainName,
    ],
    modules: [
      {
        moduleNumber: 1,
        title: `Foundations & Role Reality of ${title}`,
        summary: `Understand what ${title} solves, how teams collaborate around it, and what employers actually expect.`,
        lessons: [
          {
            title: `1.1 What ${title} Actually Does`,
            explanation: `Begin by separating the job title from buzzwords. In ${domainName}, ${title} connects business goals to repeatable operational outcomes. Every week typically revolves around gathering clear inputs, applying standard frameworks, reviewing quality with peers, and sharing concise status updates.`,
            example: `Example: When a team launches a new initiative, a ${title} practitioner clarifies the problem statement, identifies missing assumptions, tracks dependencies, and confirms how success will be measured before execution begins.`,
            activity: `Write a 5-sentence plain-language explanation of ${title} as if explaining it to a first-year student or a non-technical manager.`,
          },
          {
            title: '1.2 Stakeholders, Constraints & Real Expectations',
            explanation: `Good practitioners balance scope, time, quality, and risk. Always confirm who owns the decision, what data or access is required, and whether coding or technical tooling varies across teams.`,
            example: `Example: Two companies hiring for the same ${title} role may use completely different software stacks—one uses spreadsheets and slide decks while another uses enterprise platforms.`,
            activity: `List 3 questions you would ask on day one of a ${title} project to prevent rework.`,
          },
        ],
      },
      {
        moduleNumber: 2,
        title: 'Core Methods, Frameworks & Workflow Execution',
        summary: `Learn step-by-step execution habits that turn vague requests into dependable ${title} outputs.`,
        lessons: [
          {
            title: '2.1 Step-by-Step Workflow Design',
            explanation: `Follow a repeatable four-stage loop: (1) Clarify objective & audience, (2) Gather verified inputs & constraints, (3) Draft structured output using a template, and (4) Review against a quality checklist before sharing.`,
            example: `Example: Instead of submitting a messy unformatted sheet, include an executive summary block at the top, clearly labeled columns, source notes, and explicit limitations.`,
            activity: `Create a 4-row workflow table showing Input → Action → Output → Quality Check for one ${title} task.`,
          },
          {
            title: '2.2 Avoiding Common Beginner Mistakes',
            explanation: `Typical beginner mistakes include jumping to tools before defining the problem, hiding uncertainty, forgetting documentation, and skipping peer review. Clear evidence always beats guesswork.`,
            example: `Example: Flagging an unverified assumption in writing ("Pending confirmation from Ops") builds far more trust than silently guessing a number.`,
            activity: `Identify 2 common mistakes in ${title} and write a quick prevention checklist item for each.`,
          },
        ],
      },
      {
        moduleNumber: 3,
        title: 'Practical Case Study & Communication',
        summary: `Apply ${title} to a realistic workplace scenario and communicate findings concisely.`,
        lessons: [
          {
            title: '3.1 Working Through a Realistic Scenario',
            explanation: `Real tasks rarely arrive with perfect instructions. Practice organizing ambiguous inputs into prioritized actions, documenting risks, and proposing realistic next steps.`,
            example: `Example: Given a delayed milestone or recurring user complaint in ${domainName}, document root causes, separate facts from opinions, and recommend one immediate fix plus one long-term preventive action.`,
            activity: `Draft a concise 1-page scenario brief covering Context, Root Cause, Recommendation, and Risks.`,
          },
          {
            title: '3.2 Presenting Results to Non-Technical Readers',
            explanation: `Use concise headings, short paragraphs, and clear takeaways. Lead with the conclusion first, then provide supporting details and evidence below.`,
            example: `Example: Lead with "Recommendation: Standardize intake fields to cut rework", followed by three short evidence bullets.`,
            activity: `Rewrite one dense paragraph into 3 scannable bullet points with an action-oriented heading.`,
          },
        ],
      },
      {
        moduleNumber: 4,
        title: 'Quality Review, Ethics & Portfolio Readiness',
        summary: `Package your ${title} work responsibly for interviews, portfolios, and ongoing learning.`,
        lessons: [
          {
            title: '4.1 Verification, Privacy & Responsible Practice',
            explanation: `Never place real confidential customer records, passwords, or private employer spreadsheets into public portfolios or unapproved AI tools. Use anonymized or synthetic sample data when practicing.`,
            example: `Example: Replace real customer names and emails with synthetic placeholders (Customer A, example.com) before sharing screenshots.`,
            activity: `Review your draft portfolio artifact against a 3-point privacy check.`,
          },
          {
            title: '4.2 Career Readiness & Aptitude Practice',
            explanation: `Pair your practical artifact with timed domain aptitude practice and truthful resume bullets describing what you built, what framework you used, and what you learned.`,
            example: `Example: "Completed a structured ${title} mini-project covering workflow mapping, risk notes, and stakeholder summary."`,
            activity: `Take the timed Nexviora Aptitude Quiz and record two concepts to revise next.`,
          },
        ],
      },
    ],
    assignment: {
      title: `${title} Mini-Project: End-to-End Starter Case Study`,
      brief: `Build a clean, original 1–2 page portfolio artifact applying ${title} fundamentals to a realistic beginner scenario in ${domainName}.`,
      steps: [
        'Define the problem statement, target audience, and constraints.',
        'Document your step-by-step workflow and key decisions.',
        'Highlight risks, limitations, or open assumptions honestly.',
        'Summarize your recommendation and next steps in plain language.',
      ],
      acceptanceChecklist: [
        'Original work with no fabricated employer claims or confidential data.',
        'Clear structure with headings, lists, and readable formatting.',
        'At least one worked example or scenario table included.',
        'Final reflection describing one improvement you would make next.',
      ],
    },
    glossary: [
      {
        term: 'Scope',
        definition: `The exact boundary of what is included—and excluded—in a ${title} task or project.`,
      },
      {
        term: 'Stakeholder',
        definition: 'Any person or team affected by the outcome, decision, or deliverable of your work.',
      },
      {
        term: 'Quality Checklist',
        definition: 'A repeatable set of review criteria used before submitting or publishing work.',
      },
      {
        term: 'Assumptions',
        definition: 'Conditions treated as true temporarily while clearly flagged for verification.',
      },
      {
        term: 'Deliverable',
        definition: 'A concrete, reviewable artifact produced at the end of a module or project step.',
      },
    ],
    revisionSummary: [
      `${title} creates value inside ${domainName} by turning ambiguous needs into structured, verifiable outputs.`,
      'Follow the 4-stage loop: Clarify → Gather verified inputs → Draft with structure → Check quality.',
      'Communicate clearly: lead with the takeaway, label assumptions honestly, and protect sensitive data.',
      'Combine this manual with timed Aptitude Quiz practice and a clean mini-project artifact.',
    ],
    completionCriteria:
      'Review all 4 modules, complete the mini-project checklist, and pass a domain-relevant Aptitude Quiz attempt. Note: Nexviora certificates verify private-platform completion only and do not imply academic or government accreditation.',
  };
}
