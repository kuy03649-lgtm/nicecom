/** Speech helpers — English pronunciation via the Web Speech API. */

export function speak(text: string, opts?: { rate?: number; lang?: string; pitch?: number }) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const clean = text.replace(/\[\[|\]\]/g, "").trim();
  if (!clean) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = opts?.lang ?? "en-US";
  u.rate = opts?.rate ?? 0.92;
  u.pitch = opts?.pitch ?? 1;
  window.speechSynthesis.speak(u);
}

export function stopSpeaking() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
}

export const hasSpeech = () =>
  typeof window !== "undefined" && "speechSynthesis" in window;
