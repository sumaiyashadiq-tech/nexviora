export type VoiceLanguage = 'en' | 'tanglish' | 'ta';

export type VoiceSelectionResult = {
  voice: SpeechSynthesisVoice | null;
  bcp47: string;
  available: boolean;
  notice: string | null;
};

const FEMALE_HINT =
  /female|zira|samantha|heera|kalpana|victoria|karen|veena|aria|jenny|ava|susan|hazel|pallavi/i;

/**
 * Strictly matches browser speech synthesis voices to the selected language.
 * Never falls back to an English voice for Tamil text (or Tamil for English text).
 */
export function selectVoiceForLanguage(lang: VoiceLanguage): VoiceSelectionResult {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return {
      voice: null,
      bcp47: lang === 'ta' ? 'ta-IN' : 'en-IN',
      available: false,
      notice: 'Text-to-speech is not supported in this browser. Showing text transcript.',
    };
  }

  const voices = window.speechSynthesis.getVoices();

  if (lang === 'ta') {
    const tamilVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ta'));
    if (tamilVoices.length === 0) {
      return {
        voice: null,
        bcp47: 'ta-IN',
        available: false,
        notice:
          'No Tamil speech voice is installed on this device/browser. Showing Tamil text transcript instead of speaking in the wrong language.',
      };
    }
    const preferred =
      tamilVoices.find((v) => FEMALE_HINT.test(v.name)) ?? tamilVoices[0]!;
    return {
      voice: preferred,
      bcp47: preferred.lang || 'ta-IN',
      available: true,
      notice: null,
    };
  }

  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const enIn = enVoices.filter((v) => v.lang.toLowerCase().startsWith('en-in'));
  const pool = lang === 'tanglish' && enIn.length > 0 ? enIn : enVoices;

  const preferred =
    pool.find((v) => FEMALE_HINT.test(v.name)) ?? pool[0] ?? null;

  if (lang === 'tanglish') {
    return {
      voice: preferred,
      bcp47: preferred?.lang || 'en-IN',
      available: Boolean(preferred),
      notice:
        'Tanglish uses an English/Indian-English voice to preserve the Tanglish wording; pronunciation varies by device.',
    };
  }

  if (!preferred) {
    return {
      voice: null,
      bcp47: 'en-IN',
      available: false,
      notice: 'No English speech voice detected on this browser. Showing text transcript.',
    };
  }

  return {
    voice: preferred,
    bcp47: preferred.lang || 'en-IN',
    available: true,
    notice: null,
  };
}
