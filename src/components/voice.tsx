"use client";

import { useEffect } from "react";

export default function Voice({ text }: { text: string }) {
  useEffect(() => {
    const speak = () => {
      const utterance = new SpeechSynthesisUtterance(text);

      utterance.lang = "ar-MA"; // Darija Arabic Morocco (browser fallback if not supported)
      utterance.rate = 1;

      speechSynthesis.speak(utterance);
    };

    speak();
  }, [text]);

  return (
    <button
      onClick={() => speechSynthesis.speak(new SpeechSynthesisUtterance(text))}
      className="mt-6 bg-black text-white px-4 py-2 rounded-xl"
    >
      🔊 Play Voice
    </button>
  );
}