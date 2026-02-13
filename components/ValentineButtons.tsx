"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";

export default function ValentineGame() {
  const noRef = useRef<HTMLButtonElement>(null);
  const [accepted, setAccepted] = useState(false);

  const moveRandom = () => {
    if (!noRef.current) return;

    const button = noRef.current;
    const rect = button.getBoundingClientRect();

    const maxX = window.innerWidth - rect.width;
    const maxY = window.innerHeight - rect.height;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    // ustawiamy bezpośrednio pozycję (nie transform relative)
    gsap.to(button, {
      left: randomX,
      top: randomY,
      duration: 0.2,
      ease: "power2.out",
    });
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-linear-to-br from-pink-200 via-rose-200 to-pink-300 flex flex-col items-center justify-center text-center px-4">
      {/* dekoracyjne serduszka */}
      <div className="absolute inset-0 pointer-events-none opacity-20 text-6xl animate-pulse">
        💖 💕 💘 💝 💗 💓 💞 💖 💕 💘 💝 💗 💓 💞
      </div>

      {!accepted && (
        <>
          <h1 className="text-4xl font-bold text-rose-700 drop-shadow-md mb-10">
            Zostaniesz moją walentynką? 💖
          </h1>

          <div className="flex gap-8">
            <button
              onClick={() => setAccepted(true)}
              className="fixed px-8 py-4 bg-green-500 hover:bg-green-600 text-white text-lg rounded-2xl shadow-xl transition"
              style={{ right: "10%", top: "55%" }}
            >
              Tak 🥰
            </button>

            <button
              ref={noRef}
              onPointerEnter={moveRandom}
              onPointerDown={moveRandom} // mobile safety 😈
              className="fixed px-8 py-4 bg-red-500 hover:bg-red-600 text-white text-lg rounded-2xl shadow-xl transition"
              style={{ left: "10%", top: "55%" }}
            >
              Nie 😈
            </button>
          </div>
        </>
      )}

      {accepted && (
        <div className="relative flex items-center justify-center mt-10">
          {/* serce CSS */}
          <div className="relative w-40 h-40 bg-red-500 -rotate-45 shadow-2xl animate-pulse">
            <div className="absolute w-40 h-40 bg-red-500 rounded-full -top-20 left-0"></div>
            <div className="absolute w-40 h-40 bg-red-500 rounded-full left-20 top-0"></div>
          </div>

          <div className="absolute text-white font-bold text-xl rotate-0">
            Wiedziałem! 💘
          </div>
        </div>
      )}
    </div>
  );
}
