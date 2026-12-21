export type LearningLang = 'en' | 'tanglish' | 'ta';

export type SkillModule = {
  number: number;
  title: Record<LearningLang, string>;
  content: Record<LearningLang, string>;
  points: Record<LearningLang, string[]>;
  example: Record<LearningLang, string>;
};

export type SkillGuide = {
  slug: string;
  name: string;
  summary: Record<LearningLang, string>;
  whyItMatters: Record<LearningLang, string>;
  whereUsed: Record<LearningLang, string>;
  afterLearning: Record<LearningLang, string[]>;
  modules: SkillModule[];
};

export function toSkillSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function fromSkillSlug(slug: string): string {
  return decodeURIComponent(slug)
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function buildSkillGuide(name: string, relatedCourseTitle?: string): SkillGuide {
  const slug = toSkillSlug(name);
  const contextNote = relatedCourseTitle ? ` (commonly practiced in ${relatedCourseTitle})` : '';

  return {
    slug,
    name,
    summary: {
      en: `${name} is a practical workplace skill${contextNote} that helps teams make clearer decisions, organize information accurately, and deliver reliable outcomes without guesswork.`,
      tanglish: `${name} enbadhu oru practical career skill${contextNote}. Team-ku clear-ana decisions edukka, information-a neat-ah organize panna, and quality output kuduka indha skill romba useful-ah irukum.`,
      ta: `${name} என்பது பணியிடத்தில் மிகப் பயனுள்ள ஒரு நடைமுறைத் திறன்${contextNote}. தெளிவான முடிவுகளை எடுக்கவும், தகவல்களை சரியாக ஒழுங்கமைக்கவும், நம்பகமான வெளியீட்டை வழங்கவும் இந்தத் திறன் உதவுகிறது.`,
    },
    whyItMatters: {
      en: `Employers consistently value ${name} because tools change frequently, while structured thinking, accuracy, and repeatable workflows remain essential across industries.`,
      tanglish: `Tools maari kitte irundhaalum, ${name} madhiri structured thinking and accuracy ella industry-layum romba mukkiyam. Adhanala companies indha skill-a high-priority-ah paakuranga.`,
      ta: `மென்பொருள் கருவிகள் மாறிக் கொண்டிருந்தாலும், ${name} போன்ற ஒழுங்கமைக்கப்பட்ட சிந்தனையும் துல்லியமும் அனைத்துத் துறைகளிலும் எப்போதும் முக்கியமானவை.`,
    },
    whereUsed: {
      en: `Used daily in operations, analytics, product teams, IT support, customer success, marketing, and quality assurance roles across India and global remote teams.`,
      tanglish: `Operations, analytics, product teams, IT support, customer success, marketing, and QA roles-la daily work-ku ${name} use panranga.`,
      ta: `செயல்பாடுகள், தரவு பகுப்பாய்வு, தயாரிப்புக் குழுக்கள், தொழில்நுட்ப ஆதரவு, சந்தைப்படுத்தல் மற்றும் தர உறுதிப் பணிகளில் தினசரி பயன்படுத்தப்படுகிறது.`,
    },
    afterLearning: {
      en: [
        `Explain ${name} clearly to teammates and interviewers with practical examples.`,
        `Follow a repeatable step-by-step workflow instead of ad-hoc trial and error.`,
        `Spot common beginner mistakes early and review your output using a checklist.`,
        `Add a concrete ${name} project artifact to your resume and portfolio.`,
      ],
      tanglish: [
        `${name} enna nu teammates & interviewers-ku simple examples-oda explain panna mudiyum.`,
        `Random-ah try pannama step-by-step repeatable workflow follow panna mudiyum.`,
        `Common beginner mistakes-a munnadiye kandupidichu checklist vachu verify panna mudiyum.`,
        `Resume & portfolio-la showcase panna oru real ${name} mini-project build panna mudiyum.`,
      ],
      ta: [
        `${name} என்றால் என்ன என்பதை நடைமுறை எடுத்துக்காட்டுகளுடன் தெளிவாக விளக்க முடியும்.`,
        `சோதனை-பிழை முறையைத் தவிர்த்து படிப்படியான செயல்முறையைப் பின்பற்ற முடியும்.`,
        `தொடக்க நிலை தவறுகளை முன்கூட்டியே கண்டறிந்து சரிபார்ப்புப் பட்டியல் மூலம் சரிபார்க்க முடியும்.`,
        `சுயவிவரம் (Resume) மற்றும் போர்ட்ஃபோலியோவில் சேர்க்க ஒரு நடைமுறைத் திட்டத்தை உருவாக்க முடியும்.`,
      ],
    },
    modules: [
      {
        number: 1,
        title: {
          en: `Foundations of ${name}`,
          tanglish: `${name} — Basics & Foundations`,
          ta: `${name} — அடிப்படைகள்`,
        },
        content: {
          en: `Begin by understanding the exact problem ${name} solves, the core vocabulary used by professionals, and how raw inputs become structured, decision-ready outputs. Strong foundations prevent confusion when moving into real team workflows.`,
          tanglish: `First ${name} enna problem solve pannudhu, office-la use panra basic terms enna, and raw input eppadi clean output-ah maarudhu nu purinjikonga. Basics strong-ah irundhaa advanced work romba easy.`,
          ta: `முதலில் ${name} தீர்க்கும் முக்கியப் பிரச்சனை என்ன, தொழில்முறையாளர்கள் பயன்படுத்தும் அடிப்படை சொற்கள் யாவை, மற்றும் உள்ளீடுகள் எவ்வாறு தெளிவான வெளியீடாக மாறுகின்றன என்பதைப் புரிந்து கொள்ளுங்கள்.`,
        },
        points: {
          en: [
            `Define the business goal before starting any ${name} task.`,
            `Learn the 3–5 core terms teammates expect you to know.`,
            `Recognize what a "good" vs "incomplete" deliverable looks like.`,
          ],
          tanglish: [
            `${name} task start panrathuku munnadi goal clear-ah ezhudhunga.`,
            `Teams daily use panra 3–5 core terms memorize pannikonga.`,
            `Good output vs incomplete output difference-a therinjikonga.`,
          ],
          ta: [
            `எந்தவொரு ${name} பணியையும் தொடங்கும் முன் இலக்கைத் தெளிவாக வரையறுக்கவும்.`,
            `குழுவினர் தினசரி பயன்படுத்தும் முக்கிய சொற்களை அறிந்து கொள்ளுங்கள்.`,
            `சிறந்த வெளியீடு மற்றும் முழுமையற்ற வெளியீடு ஆகியவற்றுக்கு உள்ள வேறுபாட்டை உணருங்கள்.`,
          ],
        },
        example: {
          en: `Example: Before creating a ${name} summary for a manager, write down who reads it, what decision depends on it, and which deadline matters.`,
          tanglish: `Example: Manager-ku ${name} report prepare panrathuku munnadi, adha yaaru padippaanga, enna decision edukka poraanga nu 2 line note pannunga.`,
          ta: `எடுத்துக்காட்டு: மேலாளருக்கு ${name} அறிக்கை தயாரிக்கும் முன், அதனைப் படிப்பவர் யார் மற்றும் என்ன முடிவு எடுக்கப்பட உள்ளது என்பதைக் குறிப்பு எடுக்கவும்.`,
        },
      },
      {
        number: 2,
        title: {
          en: `Step-by-Step Application`,
          tanglish: `Step-by-Step-ah Use Panradhu Eppadi`,
          ta: `படிப்படியான நடைமுறைப் பயன்பாடு`,
        },
        content: {
          en: `Break every ${name} assignment into four reliable stages: Gather Inputs, Structure & Execute, Verify Against Criteria, and Share Clearly. Consistent execution builds trust faster than rushing toward a messy final draft.`,
          tanglish: `Ovvoru ${name} work-aiyum 4 simple stages-ah pirichukonga: (1) Inputs collect pannunga, (2) Clean-ah structure pannunga, (3) Checklist vachu verify pannunga, (4) Simple language-la share pannunga.`,
          ta: `ஒவ்வொரு ${name} பணியையும் நான்கு எளிய நிலைகளாகப் பிரிக்கவும்: தகவல்களைச் சேகரித்தல், ஒழுங்கமைத்து செயல்படுத்துதல், சரிபார்த்தல் மற்றும் தெளிவாகப் பகிர்தல்.`,
        },
        points: {
          en: [
            `Double-check assumptions and missing details early.`,
            `Keep filenames, notes, and version labels clean and readable.`,
            `Use short bullets and clear headings when sharing findings.`,
          ],
          tanglish: [
            `Missing details irundhaa starting-laye kettu clarify pannunga.`,
            `File names, notes, and dates neat-ah maintain pannunga.`,
            `Long paragraphs-ku badhil short bullet points use pannunga.`,
          ],
          ta: [
            `குறைபாடுகள் அல்லது சந்தேகங்களை ஆரம்பத்திலேயே தெளிவுபடுத்திக் கொள்ளவும்.`,
            `கோப்புப் பெயர்கள் மற்றும் குறிப்புகளைத் தெளிவாகப் பராமரிக்கவும்.`,
            `நீண்ட பத்திகளுக்குப் பதிலாக சுருக்கமான புள்ளிகளைப் பயன்படுத்தவும்.`,
          ],
        },
        example: {
          en: `Example: A junior team member using ${name} logs every change, checks edge cases on a small sample first, and asks for a quick peer review before finalizing.`,
          tanglish: `Example: Small sample-la first test pannitu, peer review vaangi, apram final submission pannina errors romba kammiya irukum.`,
          ta: `எடுத்துக்காட்டு: முதலில் சிறிய மாதிரியில் சரிபார்த்து, சக ஊழியரின் மதிப்பாய்வைப் பெற்ற பிறகே இறுதி வெளியீட்டைச் சமர்ப்பிப்பது பிழைகளைக் குறைக்கும்.`,
        },
      },
      {
        number: 3,
        title: {
          en: `Real-World Scenarios & Mistakes to Avoid`,
          tanglish: `Real-World Use Cases & Common Mistakes`,
          ta: `நடைமுறை நிகழ்வுகள் & தவிர்க்க வேண்டிய தவறுகள்`,
        },
        content: {
          en: `Most beginners struggle not with the core concept of ${name}, but with skipping review steps, copying templates blindly without understanding context, or forgetting to explain the impact of their work clearly.`,
          tanglish: `Neraiya beginners concept theriyadha nala fail aagala; review skip panradhu, template-a blind-ah copy panradhu, and impact explain panna marakuradhu dhaan common mistakes.`,
          ta: `பெரும்பாலான தொடக்க நிலையினர் அடிப்படைக் கருத்தை விட, சரிபார்ப்பைத் தவிர்ப்பது, சூழலைப் புரியாமல் நகலெடுப்பது மற்றும் தாக்கத்தை விளக்கத் தவறுவது போன்ற தவறுகளையே செய்கிறார்கள்.`,
        },
        points: {
          en: [
            `Never skip quality checks when working under tight deadlines.`,
            `Adapt templates to the real user or business scenario.`,
            `Document why a decision was made, not just what was done.`,
          ],
          tanglish: [
            `Time kammi irundhaalum basic quality check skip pannadheenga.`,
            `Template-a unga real scenario-ku etha madhiri adjust pannunga.`,
            `Enna pannom nu mattum illa, yen pannom nu short-ah note pannunga.`,
          ],
          ta: [
            `நேரம் குறைவாக இருந்தாலும் தரச் சரிபார்ப்பைத் தவிர்க்க வேண்டாம்.`,
            `உண்மையான சூழலுக்கு ஏற்ப வார்ப்புருக்களை (Templates) மாற்றியமைக்கவும்.`,
            `என்ன செய்தீர்கள் என்பதை விட ஏன் செய்தீர்கள் என்பதைக் குறிப்பிடவும்.`,
          ],
        },
        example: {
          en: `Example: During an interview, describe one concrete challenge you faced applying ${name}, how you caught a mistake early, and what improved as a result.`,
          tanglish: `Example: Interview-la ${name} use panni neenga fix panna oru chinna mistake + adhanaala vandha improvement-a story madhiri sollunga.`,
          ta: `எடுத்துக்காட்டு: நேர்காணலில் ${name} மூலம் நீங்கள் சந்தித்த ஒரு சவாலையும், அதனால் கிடைத்த முன்னேற்றத்தையும் சுருக்கமாகப் பகிருங்கள்.`,
        },
      },
      {
        number: 4,
        title: {
          en: `Practice Plan & Mastery Checklist`,
          tanglish: `Practice Plan & Self-Check Checklist`,
          ta: `பயிற்சித் திட்டம் & சுய மதிப்பீடு`,
        },
        content: {
          en: `Turn knowledge into confidence by completing one small, realistic ${name} mini-project. Review it critically, write three crisp resume bullets describing your workflow, and explain the outcome aloud in two minutes.`,
          tanglish: `Oru chinna real-world ${name} mini-project build pannunga. Finish pannadhuku apram 3 resume bullets ezhudhunga, and 2 minutes-la adha satham-ah explain panni practice pannunga.`,
          ta: `ஒரு சிறிய நடைமுறை ${name} திட்டத்தை முடிப்பதன் மூலம் தன்னம்பிக்கையை வளர்க்கவும். அதனைப் பற்றி 3 சுயவிவரக் குறிப்புகளை எழுதி, 2 நிமிடங்களில் விளக்கிப் பயிற்சி செய்யுங்கள்.`,
        },
        points: {
          en: [
            `Build 1 complete starter deliverable for your portfolio.`,
            `Review every item against accuracy, clarity, and completeness.`,
            `Practice a 2-minute spoken summary in English, Tamil, or Tanglish.`,
          ],
          tanglish: [
            `Portfolio-ku 1 neat starter deliverable ready pannunga.`,
            `Accuracy, clarity, and completeness check pannunga.`,
            `English, Tamil, or Tanglish-la 2-minute explanation practice pannunga.`,
          ],
          ta: [
            `உங்கள் போர்ட்ஃபோலியோவிற்கு 1 முழுமையான திட்டத்தை உருவாக்கவும்.`,
            `துல்லியம், தெளிவு மற்றும் முழுமையைச் சரிபார்க்கவும்.`,
            `ஆங்கிலம், தமிழ் அல்லது தங்கிலிஷில் 2 நிமிட விளக்கத்தைப் பயிற்சி செய்யவும்.`,
          ],
        },
        example: {
          en: `Self-test prompt: "How would you apply ${name} on Day 1 in a new team with unclear instructions?"`,
          tanglish: `Self-test question: "New team-la clear instructions illana Day 1-la ${name} eppadi start pannuveenga?"`,
          ta: `சுய பரிசோதனை கேள்வி: "தெளிவான வழிமுறைகள் இல்லாத புதிய குழுவில் முதல் நாளில் ${name}-ஐ எவ்வாறு தொடங்குவீர்கள்?"`,
        },
      },
    ],
  };
}
