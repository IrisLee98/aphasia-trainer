/**
 * TTS (Text-to-Speech) utility using Web Speech API.
 * Supports Chinese Mandarin speech synthesis.
 */

let synth: SpeechSynthesis | null = null;

function getSynth(): SpeechSynthesis {
  if (!synth) {
    synth = window.speechSynthesis;
  }
  return synth;
}

export function getVoices(): SpeechSynthesisVoice[] {
  return getSynth().getVoices();
}

function findChineseVoice(): SpeechSynthesisVoice | null {
  const voices = getSynth().getVoices();
  // Prefer Google or Ting-Ting (common Chinese TTS voices)
  const zhVoice = voices.find(v => v.lang.startsWith('zh-CN') || v.lang.startsWith('zh-TW'));
  if (zhVoice) return zhVoice;
  // Fallback: any Chinese voice
  const anyZh = voices.find(v => v.lang.startsWith('zh'));
  return anyZh || null;
}

export interface SpeakOptions {
  rate?: number;     // 0.5 - 2.0 (default 0.9, slower for aphasia patients)
  pitch?: number;    // 0 - 2 (default 1)
  volume?: number;   // 0 - 1 (default 1)
}

export function speak(text: string, options: SpeakOptions = {}): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = getSynth();
    if (!s) {
      reject(new Error('Speech synthesis not supported'));
      return;
    }

    // Cancel any ongoing speech
    s.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = options.rate ?? 0.9;
    utterance.pitch = options.pitch ?? 1;
    utterance.volume = options.volume ?? 1;

    const voice = findChineseVoice();
    if (voice) {
      utterance.voice = voice;
    }

    // Load voices if not already loaded (needed on some browsers)
    if (getSynth().getVoices().length === 0) {
      getSynth().onvoiceschanged = () => {
        const v = findChineseVoice();
        if (v) utterance.voice = v;
      };
    }

    utterance.onend = () => resolve();
    utterance.onerror = (e) => reject(e);

    s.speak(utterance);
  });
}

export function stopSpeaking(): void {
  getSynth()?.cancel();
}

export function isSpeaking(): boolean {
  return getSynth()?.speaking ?? false;
}
