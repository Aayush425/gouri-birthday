"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Gift, Camera, Star, Cake } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BirthdayAdventure() {
  const [step, setStep] = useState(0);
  const [isLit, setIsLit] = useState(true);
  const [currentPic, setCurrentPic] = useState(0);
  
  const myPics = ['/images/pic1.jpg', '/images/pic2.jpg', '/images/pic3.jpg'];

  // Slideshow Timer for Step 1
  useEffect(() => {
    if (step === 1) {
      const timer = setInterval(() => {
        setCurrentPic((prev) => (prev + 1) % myPics.length);
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [step, myPics.length]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#AF9164', '#FDF2F2', '#EF4444']
    });
  };

  const nextStep = () => {
    if (step === 2) triggerConfetti();
    setStep(step + 1);
  };

  const pages = [
    {
      id: 0,
      icon: <Sparkles className="w-6 h-6 gold-text mb-4" />,
      title: "This day is special..",
      desc: "An elegant small celebration for a woman who defines grace.",
      btn: "Wifeyy's birthday!!"
    },
    {
      id: 1,
      icon: <Camera className="w-6 h-6 gold-text mb-4" />,
      title: "A lifelong commitment",
      desc: "May you be mine in every universe, in every lifeline, in every reality..",
      btn: "To Infinity and Beyond"
    },
    {
      id: 2,
      icon: <Gift className="w-6 h-6 gold-text mb-4" />,
      title: "Unwrapping Wishes",
      desc: "May this year bring you as much light as you've brought into my world... I love you babyy",
      btn: "cake!!"
    },
    {
      id: 3,
      icon: <Cake className="w-6 h-6 gold-text mb-4" />,
      title: "A Sweet Tradition",
      desc: "A virtual cake.",
      btn: "Light the Candle"
    }
  ];
  
  return (
    <main 
  className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden" 
  style={{
    backgroundColor: '#FFFAF3',
    backgroundImage: `
      radial-gradient(at 0% 0%, hsla(253,16%,7%,1) 0, transparent 50%), 
      radial-gradient(at 50% 0%, hsla(225,39%,30%,1) 0, transparent 50%), 
      radial-gradient(at 100% 0%, hsla(339,49%,30%,1) 0, transparent 50%)
    `,
    backgroundSize: '100% 100%',
  }}
>
  {/* The "Safety Net" Animation Hook */}
  <style>{`
    body {
      animation: colorChange 15s ease-in-out infinite;
    }
    @keyframes colorChange {
      0% { background-color: #FFFAF3; }
      50% { background-color: #FDF2F2; }
      100% { background-color: #FFFAF3; }
    }
  `}</style>

  <div className="relative z-10 w-full max-w-lg">
    {/* Your existing AnimatePresence and Card code goes here */}
        <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="glass-panel max-w-lg w-full p-12 rounded-[40px] text-center z-10"
        >
          {step < pages.length ? (
            <>
              {/* Special View for the Cake Step */}
{step === 3 ? (
  <>
    {/* THE EMOJI CAKE CONTAINER */}
    <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
  {/* Cake Base (The sponge) */}
  <div className="absolute bottom-4 w-60 h-32 bg-[#FFB347] rounded-b-[60px] border-b-4 border-[#E69526]" />

  {/* Thick Dripping Frosting */}
  <div className="absolute bottom-16 w-60 h-24 bg-[#FFF3E0] rounded-t-[60px] z-10 shadow-sm">
    {/* The "Drips" - using small circles to create the wavy bottom edge */}
    <div className="absolute -bottom-4 left-0 right-0 flex justify-between px-1">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="w-12 h-12 bg-[#FFF3E0] rounded-full" />
      ))}
    </div>
  </div>

  {/* Red Toppings (Strawberries/Cherries) */}
  <div className="absolute bottom-[84px] w-48 h-20 z-20 flex justify-around items-center">
    {[...Array(6)].map((_, i) => (
      <div 
        key={i} 
        className="w-5 h-5 bg-[#EF4444] rounded-full shadow-inner"
        style={{ transform: `translateY(${i % 2 === 0 ? '5px' : '-5px'})` }} 
      />
    ))}
  </div>

  {/* Gouri's Name (Frosting Writing) */}
  <p className="absolute bottom-12 left-1/2 -translate-x-1/2 font-[family-name:var(--font-cormorant)] text-lg text-[#E69526] font-bold tracking-widest z-30 opacity-80">
    Gouri
  </p>

  {/* Three Blue Candles */}
  <div className="absolute bottom-28 w-44 h-20 z-40 flex justify-between px-4">
    {[0, 1, 2].map((i) => (
      <div key={i} className="relative w-4 h-16 bg-[#4FC3F7] rounded-sm border-b-2 border-blue-400">
        {isLit && (
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8], y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 0.4 + (i * 0.1) }}
            className="absolute -top-7 left-1/2 -translate-x-1/2 w-6 h-9 bg-orange-400 rounded-full blur-[1px] shadow-[0_0_15px_orange]"
          />
        )}
      </div>
    ))}
  </div>
  </div>

  <h2 className="font-[family-name:var(--font-cormorant)] text-4xl mb-4 tracking-tight">
    {isLit ? "Make a wish..." : "Wish Sent!"}
  </h2>
  <p className="font-[family-name:var(--font-montserrat)] text-gray-500 mb-8 italic">
    {isLit ? "Click the button to blow out the candle!" : "I hope it all comes true."}
  </p>
  <button
    onClick={() => {
      if(isLit) {
        setIsLit(false);
        triggerConfetti();
        setTimeout(() => nextStep(), 2000);
      }
    }}
    className="px-10 py-4 rounded-full border border-[#AF9164] gold-text uppercase tracking-widest text-xs"
  >
    {isLit ? "Blow Candle" : "❤️"}
  </button>
</>
              ) : (
                /* Standard View for other steps */
                <>
                  <div className="flex justify-center">{pages[step].icon}</div>
                  <h2 className="font-[family-name:var(--font-cormorant)] text-4xl mb-6 tracking-tight">
                    {pages[step].title}
                  </h2>
                  <p className="font-[family-name:var(--font-montserrat)] text-gray-500 font-light leading-relaxed mb-10 tracking-wide italic">
                    "{pages[step].desc}"
                  </p>
                  <button
  onClick={nextStep}
  // 1. We keep the base button styles (border, padding, transitions)
  className="group relative px-10 py-4 overflow-hidden rounded-full border border-[#AF9164] transition-all duration-300 ease-in-out"
>
  {/* 2. THE TEXT: Added "group-hover:text-white" to make it turn white on hover */}
  <span className="relative z-10 text-[10px] uppercase tracking-[0.2em] gold-text group-hover:!text-white transition-colors duration-300 ease-in-out">
  {pages[step].btn}
</span>
  
  {/* 3. THE FILL: This is the background that slides up */}
  <div className="absolute inset-0 bg-[#AF9164] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
</button>
                </>
              )}
            </>
          ) : (
            /* Final Message */
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-10">
              <Heart className="w-12 h-12 text-rose-400 mx-auto mb-6 animate-pulse" />
              <h2 className="font-[family-name:var(--font-cormorant)] text-4xl mb-4 gold-text">Happy Birthday!!! Gouri!</h2>
              <p className="font-[family-name:var(--font-montserrat)] text-gray-500 italic">May your day be as exquisite as you are.</p>
            </motion.div>
          )}

          {/* Progress Dots */}
          <div className="mt-12 flex justify-center gap-2">
            {pages.map((_, i) => (
              <div key={i} className={`h-1 transition-all duration-500 rounded-full ${i === step ? 'w-8 bg-[#AF9164]' : 'w-2 bg-gray-200'}`} />
            ))}
          </div>
        </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}