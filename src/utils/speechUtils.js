/**
 * Speech Synthesis Helper for MedLens PK
 * Provides Web Speech API integration for Roman Urdu and English audio readouts.
 */

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

export function stopSpeech() {
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      console.warn('speechSynthesis cancel error:', e);
    }
  }
}

/**
 * Speak the provided text aloud with appropriate language tuning.
 */
export function speakText(text, options = {}) {
  if (!isSpeechSupported() || !text) return null;

  stopSpeech();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = options.rate || 0.95;
  utterance.pitch = options.pitch || 1.0;

  // Find preferred voice if available
  const voices = window.speechSynthesis.getVoices();
  const lang = options.lang || 'en-US';

  if (lang === 'ur' || options.isRomanUrdu) {
    // Try to find Urdu or Hindi voice which reads Roman Urdu with natural South Asian cadence
    const southAsianVoice = voices.find(
      (v) =>
        v.lang.startsWith('ur') ||
        v.lang.startsWith('hi') ||
        v.name.toLowerCase().includes('india') ||
        v.name.toLowerCase().includes('pakistan')
    );
    if (southAsianVoice) {
      utterance.voice = southAsianVoice;
    }
  } else {
    const englishVoice = voices.find(
      (v) => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.default)
    );
    if (englishVoice) {
      utterance.voice = englishVoice;
    }
  }

  if (options.onStart) utterance.onstart = options.onStart;
  if (options.onEnd) utterance.onend = options.onEnd;
  if (options.onError) utterance.onerror = options.onError;

  window.speechSynthesis.speak(utterance);
  return utterance;
}
