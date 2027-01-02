// Reads short lines aloud with the browser's own voice: no AI key. It never starts by itself.
const TAG = { en: "en-IN", hi: "hi-IN" };

export const canSpeak = (win = globalThis) => Boolean(win.speechSynthesis && win.SpeechSynthesisUtterance);

export function hush(win = globalThis) {
  if (canSpeak(win)) win.speechSynthesis.cancel();
}

/**
 * One utterance per line, because Chrome can cut a long one off. "1930" is read digit by digit.
 * :return: false if the device lists its voices and none speaks this language.
 */
export function readAloud(lines, lang, onEnd, win = globalThis) {
  const synth = win.speechSynthesis;
  const voices = synth.getVoices();
  const tag = (v) => v.lang.replace("_", "-");
  const voice = voices.find((v) => tag(v) === TAG[lang]) ?? voices.find((v) => tag(v).startsWith(lang));
  if (voices.length && !voice) return false;
  synth.cancel();
  const parts = lines.map((line) => Object.assign(new win.SpeechSynthesisUtterance(line.replace(/\b1930\b/g, "1 9 3 0")),
    { lang: TAG[lang], rate: 0.9 }, voice ? { voice } : {}));
  parts.at(-1).onend = parts.at(-1).onerror = onEnd;
  parts.forEach((part) => synth.speak(part));
  return true;
}
