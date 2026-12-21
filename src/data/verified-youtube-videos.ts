export type VerifiedYouTubeVideo = {
  videoId: string;
  title: string;
  channel: string;
  language: 'en' | 'ta';
  verifiedVia: 'youtube-oembed';
  verifiedAt: string;
};

export type DomainYouTubeResources = {
  en?: VerifiedYouTubeVideo;
  ta?: VerifiedYouTubeVideo;
};

/**
 * Only YouTube video IDs verified directly via YouTube's official oEmbed endpoint
 * (https://www.youtube.com/oembed) for BOTH existence/embeddability AND matching topic.
 * No placeholder or fabricated IDs.
 */
export const VERIFIED_DOMAIN_YOUTUBE_VIDEOS: Record<string, DomainYouTubeResources> = {
  'data-analytics-business-intelligence': {
    en: {
      videoId: 'PSNXoAs2FtQ',
      title: 'Data Analyst Bootcamp for Beginners (SQL, Tableau, Power BI, Python, Excel, Pandas, Projects, more)',
      channel: 'freeCodeCamp.org',
      language: 'en',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
    ta: {
      videoId: '0WzwLScThdE',
      title: 'Data Analytics Tutorial in Tamil | Data Analytics Full Course in Tamil',
      channel: 'BTree Systems',
      language: 'ta',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
  },
  'ui-ux-design': {
    en: {
      videoId: 'jwCmIBJ8Jtc',
      title: 'Figma Tutorial for UI Design - Course for Beginners',
      channel: 'freeCodeCamp.org',
      language: 'en',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
    ta: {
      videoId: 'erSLZwmWfYQ',
      title: 'Figma for Beginners in Tamil: Master the Basics with Project',
      channel: 'JVL code',
      language: 'ta',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
  },
  'software-testing-quality-assurance': {
    en: {
      videoId: 'sO8eGL6SFsA',
      title: 'Software Testing Full Course In 10 Hours | Software Testing Tutorial | Edureka',
      channel: 'edureka!',
      language: 'en',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
  },
  'business-project-management': {
    en: {
      videoId: 'EjCF1kR6Lbs',
      title: 'Project Management Full Course 2026 | Complete PMP Course For Beginners | Simplilearn',
      channel: 'Simplilearn',
      language: 'en',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
  },
  'digital-marketing': {
    en: {
      videoId: 'hWLmTnzJGGQ',
      title: 'Digital Marketing Full Course For Beginners 2026 | Learn Digital Marketing In 5 Hours | Simplilearn',
      channel: 'Simplilearn',
      language: 'en',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
  },
  'ai-no-code-automation': {
    en: {
      videoId: 'nJ25yl34Uqw',
      title: 'GenAI Essentials – Full Course for Beginners',
      channel: 'freeCodeCamp.org',
      language: 'en',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
  },
  'cybersecurity-it-infrastructure': {
    en: {
      videoId: '3Kq1MIfTWCE',
      title: 'Full Ethical Hacking Course - Network Penetration Testing for Beginners',
      channel: 'freeCodeCamp.org',
      language: 'en',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
  },
  'technical-writing-communication': {
    en: {
      videoId: 'vT5pcc30Ffw',
      title: 'Technical Writing Course for Beginners',
      channel: 'freeCodeCamp.org',
      language: 'en',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
  },
  'it-operations-support': {
    en: {
      videoId: 'qiQR5rTSshw',
      title: 'Computer Networking Course - Network Engineering [CompTIA Network+ Exam Prep]',
      channel: 'freeCodeCamp.org',
      language: 'en',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
  },
  'multimedia-creative-technology': {
    en: {
      videoId: 'oLMdXC_B1vQ',
      title: 'Learn Adobe Premiere Pro Start to Finish | 2 Hour Workshop w/ Valentina Vee | Adobe Video',
      channel: 'Adobe Video',
      language: 'en',
      verifiedVia: 'youtube-oembed',
      verifiedAt: '2026-12-19',
    },
  },
};

export function getVerifiedYouTubeForDomain(domainSlug: string): DomainYouTubeResources {
  return VERIFIED_DOMAIN_YOUTUBE_VIDEOS[domainSlug] ?? {};
}

export function getVerifiedYouTubeByLabel(label: string | null | undefined): DomainYouTubeResources {
  if (!label) return {};
  const key = label.toLowerCase();
  if (VERIFIED_DOMAIN_YOUTUBE_VIDEOS[key]) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS[key];
  }
  if (
    key.includes('data analytics') ||
    key.includes('business intelligence') ||
    key.includes('power bi') ||
    key.includes('tableau') ||
    key.includes('excel') ||
    key.includes('analytics')
  ) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS['data-analytics-business-intelligence'] ?? {};
  }
  if (
    key.includes('ui/ux') ||
    key.includes('ui ') ||
    key.includes('ux ') ||
    key.includes('figma') ||
    key.includes('design')
  ) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS['ui-ux-design'] ?? {};
  }
  if (key.includes('testing') || key.includes('qa') || key.includes('quality assurance')) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS['software-testing-quality-assurance'] ?? {};
  }
  if (
    key.includes('project management') ||
    key.includes('scrum') ||
    key.includes('agile') ||
    key.includes('product management') ||
    key.includes('business')
  ) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS['business-project-management'] ?? {};
  }
  if (key.includes('marketing') || key.includes('seo') || key.includes('social media')) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS['digital-marketing'] ?? {};
  }
  if (
    key.includes('ai') ||
    key.includes('prompt') ||
    key.includes('automation') ||
    key.includes('no-code') ||
    key.includes('low-code')
  ) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS['ai-no-code-automation'] ?? {};
  }
  if (key.includes('cyber') || key.includes('security') || key.includes('privacy')) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS['cybersecurity-it-infrastructure'] ?? {};
  }
  if (key.includes('writing') || key.includes('communication') || key.includes('documentation')) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS['technical-writing-communication'] ?? {};
  }
  if (
    key.includes('it ') ||
    key.includes('cloud') ||
    key.includes('network') ||
    key.includes('support') ||
    key.includes('operations') ||
    key.includes('jira')
  ) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS['it-operations-support'] ?? {};
  }
  if (
    key.includes('video') ||
    key.includes('multimedia') ||
    key.includes('editing') ||
    key.includes('creative')
  ) {
    return VERIFIED_DOMAIN_YOUTUBE_VIDEOS['multimedia-creative-technology'] ?? {};
  }
  return {};
}

export function buildYouTubeSearchUrl(courseTitle: string, language: 'en' | 'ta'): string {
  const query =
    language === 'ta'
      ? `${courseTitle} full course tutorial in Tamil`
      : `${courseTitle} full course tutorial for beginners`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}
