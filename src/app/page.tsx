"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import confetti from "canvas-confetti";
import { PartyPopper, Gift, Cake, Sparkles, Music, Star, Crown } from "lucide-react";

const TOAST_MESSAGES = [
  "Bhai party kab de raha hai? 🍕",
  "Ek aur saal budha ho gaya tu! 😂",
  "Maturity is still loading... ⏳",
  "Gift expect mat karna is saal 🎁❌",
  "Akal kab aayegi tujhe? 🧠🤔",
  "Warning: Extreme fun detected! 🚨",
];

export default function Page() {
  const [step, setStep] = useState("intro");
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isCelebrated, setIsCelebrated] = useState(false);
  const [maturity, setMaturity] = useState(7);
  
  const [hypeProgress, setHypeProgress] = useState(0);
  const [hypeText, setHypeText] = useState("Baking the perfect cake... 🎂");

  const audio1Ref = useRef<HTMLAudioElement | null>(null);
  const popRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // You can replace these with actual paths if you have them, e.g. "/happy-birthday.mp3"
    const seqAudio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
    const popSound = new Audio("https://www.myinstants.com/media/sounds/pop-sound-effect.mp3");

    seqAudio.loop = true;
    audio1Ref.current = seqAudio;
    popRef.current = popSound;
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (step !== "intro" && step !== "hype") {
        const msg = TOAST_MESSAGES[Math.floor(Math.random() * TOAST_MESSAGES.length)];
        toast(msg, {
          position: "bottom-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
          className: "glass-card font-bold !border-pink-300",
        });
      }
    }, 6000);

    return () => clearInterval(interval);
  }, [step]);

  const handleEnter = () => {
    audio1Ref.current?.play().catch((e) => console.log("Audio play failed: ", e));
    setStep("hype");

    setTimeout(() => setHypeText("Decorating the venue with balloons... 🎈"), 1500);
    setTimeout(() => setHypeProgress(34), 2000);
    
    setTimeout(() => setHypeText("Buying expensive gifts... (just kidding) 🎁"), 3500);
    setTimeout(() => setHypeProgress(68), 4000);

    setTimeout(() => setHypeText("Inviting VIP guests... 🌟"), 5500);
    setTimeout(() => setHypeProgress(89), 6000);

    setTimeout(() => {
      setHypeProgress(100);
      setHypeText("Party Mode: ACTIVATED! 🎊");
      popRef.current?.play().catch(() => {});
    }, 8000);

    setTimeout(() => {
      setStep("main");
      triggerConfetti();
    }, 10000);
  };

  const triggerConfetti = () => {
    const end = Date.now() + 3 * 1000;
    const colors = ['#ff007f', '#00e5ff', '#ffd700', '#ff8c00', '#00ff00'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
        zIndex: 1000
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
        zIndex: 1000
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleBlowCandles = () => {
    setStep("celebrating");
    setCountdown(3);

    let counter = 3;
    const countInterval = setInterval(() => {
      counter -= 1;
      if (counter > 0) {
        setCountdown(counter);
        popRef.current?.play().catch(() => {});
      } else {
        clearInterval(countInterval);
        setCountdown(null);
        handleCelebration();
      }
    }, 1000);
  };

  const handleCelebration = () => {
    setIsCelebrated(true);
    triggerConfetti();

    setTimeout(() => {
      setStep("popup");
    }, 3000);
  };

  const triggerChaos = () => {
    confetti({
      particleCount: 300,
      spread: 200,
      origin: { y: 0.5 },
      startVelocity: 40,
      colors: ["#ff007f", "#00e5ff", "#ffd700", "#ff8c00", "#ff00ff"],
      zIndex: 1000,
    });
    toast.success("MORE CONFETTI!!! 🎉", { 
      theme: "light", 
      className: "glass-card !border-pink-500 font-bold text-pink-600" 
    });
  };

  return (
    <main className="min-h-screen relative flex flex-col items-center pt-10 md:pt-20 transition-colors duration-1000 party-bg">
      {/* Performant CSS Background Emojis */}
      {(step === "main" || step === "final" || step === "popup" || step === "celebrating") && (
        <div className="floating-bg">
          <div className="float-emoji float-1">🎈</div>
          <div className="float-emoji float-2">🎁</div>
          <div className="float-emoji float-3">🎊</div>
          <div className="float-emoji float-4">🥳</div>
          <div className="float-emoji float-5">🍰</div>
          <div className="float-emoji float-6">✨</div>
          <div className="float-emoji float-7">🎉</div>
          <div className="float-emoji float-8">🎂</div>
        </div>
      )}

      <ToastContainer />

      <AnimatePresence mode="wait">
        {step === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center z-10 w-full max-w-3xl"
          >
            <div className="glass-card relative overflow-hidden p-8 md:p-16 w-full shadow-[0_0_80px_rgba(255,105,180,0.3)] border-4 border-white/50">
              <div className="flex justify-center mb-6 text-pink-500 animate-bounce-custom">
                <Crown size={100} className="drop-shadow-lg" />
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-4 uppercase tracking-tighter drop-shadow-lg party-gradient-text py-2">
                IT'S PARTY TIME! 🎉
              </h1>
              <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 uppercase tracking-widest drop-shadow-md">
                RAUNIT'S BIRTHDAY BASH 🎂
              </h2>
              <p className="text-xl md:text-2xl text-pink-900 mb-12 italic font-semibold">
                Get ready for the most epic celebration of the year! (Gifts optional, but highly recommended)
              </p>
              <button
                onClick={handleEnter}
                className="px-10 py-5 bg-gradient-to-r from-pink-500 to-orange-400 text-white text-2xl font-black rounded-full flex items-center gap-4 mx-auto uppercase tracking-wide hover:scale-105 hover:shadow-[0_0_40px_rgba(255,105,180,0.6)] transition-all active:scale-95 border-4 border-white/50 shadow-xl"
              >
                <PartyPopper size={32} /> JOIN THE PARTY
              </button>
            </div>
          </motion.div>
        )}

        {step === "hype" && (
          <motion.div
            key="hype"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="flex flex-col items-center justify-center min-h-[80vh] w-full px-4 z-50 text-center"
          >
            <div className="glass-card p-10 w-full max-w-2xl bg-white/40 backdrop-blur-xl border-4 border-white/50 shadow-2xl rounded-3xl">
              <div className="flex justify-center mb-6">
                <Cake size={80} className="text-pink-600 animate-bounce-custom drop-shadow-lg" />
              </div>
              <h2 className="text-4xl font-black mb-8 uppercase text-pink-700 drop-shadow-sm tracking-widest">
                PREPARING THE VIBES ✨
              </h2>
              
              <div className="text-center text-2xl md:text-3xl font-bold space-y-4 mb-10 h-32 text-pink-900 flex items-center justify-center drop-shadow-sm">
                <p>
                  {hypeText}
                </p>
              </div>

              <div className="w-full bg-white/50 h-10 rounded-full overflow-hidden border-4 border-pink-300 p-1 relative shadow-inner">
                <motion.div
                  className="bg-gradient-to-r from-pink-400 via-purple-400 to-orange-400 h-full rounded-full"
                  animate={{ width: `${hypeProgress}%` }}
                  transition={{ duration: 0.5 }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-lg font-black text-white drop-shadow-md mix-blend-overlay">
                  {hypeProgress}%
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {(step === "main" || step === "celebrating") && (
          <motion.div
            key="main"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center px-4 z-10 w-full max-w-4xl pb-32 pt-10"
          >
            <h1 className="text-6xl md:text-8xl font-black text-center mb-2 uppercase tracking-tighter drop-shadow-2xl party-gradient-text py-2">
              HAPPY BIRTHDAY
            </h1>
            <h2 className="text-5xl font-black text-white text-center mb-6 uppercase tracking-tighter drop-shadow-2xl">
              RAUNIT! 🎈
            </h2>
            <p className="text-xl md:text-2xl text-pink-900 text-center mb-12 font-bold italic bg-white/50 px-8 py-3 rounded-full border-2 border-white/60 shadow-xl backdrop-blur-md">
              Aaya tha shanti se, par ab machaayega shor! 🥳 Let's celebrate bro!
            </p>

            <div className="glass-card p-6 mb-16 w-full max-w-2xl hover:scale-[1.02] transition-transform duration-300 shadow-[0_0_50px_rgba(255,105,180,0.2)] border-4 border-white/50 bg-white/30">
              <p className="text-center font-bold mb-4 text-pink-700 text-xl uppercase tracking-widest">
                [POV: When someone asks for a treat]
              </p>
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative shadow-inner border-2 border-white/50">
                <iframe 
                  src="https://tenor.com/embed/22238415" 
                  className="absolute inset-0 w-full h-full border-none pointer-events-none" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            {!isCelebrated && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col items-center glass-card p-12 w-full max-w-2xl relative overflow-hidden border-4 border-orange-300/50 shadow-[0_0_60px_rgba(255,165,0,0.4)] bg-gradient-to-br from-orange-100/60 to-pink-100/60"
              >
                <p className="text-4xl font-black mb-4 text-orange-600 text-center uppercase tracking-tighter drop-shadow-sm">
                  Make a wish, bro! 🌟
                </p>
                <p className="text-orange-800 mb-8 font-bold text-xl text-center">
                  Phook maar, cake cut kar, aur party de! 🎂
                </p>

                <div
                  className={`text-[150px] mb-12 z-10 transition-all duration-300 ${
                    step === "celebrating" ? "scale-125 drop-shadow-[0_0_100px_rgba(255,255,255,1)]" : "drop-shadow-2xl animate-bounce-custom"
                  }`}
                >
                  🎂
                </div>

                {step !== "celebrating" ? (
                  <button
                    onClick={handleBlowCandles}
                    className="px-10 py-6 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-3xl font-black rounded-full flex items-center gap-4 uppercase z-10 hover:shadow-[0_0_40px_rgba(255,165,0,0.6)] hover:scale-105 active:scale-95 transition-all border-4 border-white/50"
                  >
                    <Sparkles size={36} className="animate-spin-slow" /> BLOW THE CANDLES
                  </button>
                ) : (
                  <div className="text-[120px] font-black text-pink-500 animate-pulse z-10 drop-shadow-xl leading-none">
                    {countdown}
                  </div>
                )}
              </motion.div>
            )}

            {isCelebrated && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 1 }}
                className="text-8xl flex gap-6 drop-shadow-[0_0_50px_rgba(255,255,255,0.8)] mt-10"
              >
                🎊 🥳 🎉
              </motion.div>
            )}
          </motion.div>
        )}

        {step === "popup" && (
          <motion.div
            key="popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 flex items-center justify-center z-[100] bg-black/30 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card bg-white/95 p-8 md:p-12 max-w-lg w-full text-center max-h-[90vh] overflow-y-auto border-4 border-pink-400 shadow-[0_0_100px_rgba(255,105,180,0.6)] rounded-3xl"
            >
              <Gift size={100} className="text-pink-500 mx-auto mb-6 animate-bounce drop-shadow-lg" />
              <h2 className="text-5xl md:text-6xl font-black text-pink-600 mb-4 uppercase tracking-tighter drop-shadow-sm">
                YAY CAKE KATA! 🍰
              </h2>
              <p className="text-2xl text-pink-900 mb-2 font-bold">
                Officially ek saal aur bada ho gaya...
              </p>
              <p className="text-3xl md:text-4xl font-black text-orange-500 mb-8 uppercase leading-tight drop-shadow-sm">
                Par dimaag wahi ka wahi hai 😂
              </p>

              <div className="bg-pink-50/90 rounded-2xl p-6 mb-8 text-left w-full border-2 border-pink-200 shadow-inner">
                <div className="flex justify-between items-center mb-4 border-b-2 border-pink-200 pb-3">
                  <span className="text-pink-700 font-bold text-xl flex items-center gap-2"><Cake size={24}/> Cake</span>
                  <span className="text-white font-black bg-pink-500 px-4 py-1 rounded-full shadow-md text-sm">SMASHED</span>
                </div>
                <div className="flex justify-between items-center mb-4 border-b-2 border-pink-200 pb-3">
                  <span className="text-orange-600 font-bold text-xl flex items-center gap-2"><Star size={24}/> Vibes</span>
                  <span className="text-white font-black bg-orange-500 px-4 py-1 rounded-full shadow-md text-sm">IMMACULATE</span>
                </div>
                <div className="flex justify-between items-center bg-purple-100 p-3 rounded-xl border-2 border-purple-300 mt-2">
                  <span className="text-purple-700 font-bold text-xl flex items-center gap-2"><Crown size={24}/> Birthday Boy</span>
                  <span className="text-purple-700 font-black animate-pulse text-sm px-2">READY TO ROCK</span>
                </div>
              </div>

              <button
                onClick={() => setStep("final")}
                className="w-full py-5 bg-gradient-to-r from-pink-500 to-orange-500 text-white text-2xl font-black uppercase tracking-widest rounded-xl hover:shadow-[0_0_30px_rgba(255,105,180,0.6)] hover:scale-[1.02] active:scale-95 transition-all border-4 border-white/50"
              >
                CHALO AAGE BADHE 🚀
              </button>
            </motion.div>
          </motion.div>
        )}

        {step === "final" && (
          <motion.div
            key="final"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center px-4 z-10 w-full max-w-4xl pb-32 pt-10"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 text-center uppercase tracking-tighter drop-shadow-xl party-gradient-text py-2">
              ONE LAST THING...
            </h2>
            
            {/* Certificate */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass-card p-10 w-full max-w-2xl mb-16 relative overflow-hidden bg-white/90 shadow-[0_0_80px_rgba(255,105,180,0.3)] border-4 border-yellow-400 rounded-3xl"
            >
              <div className="absolute inset-0 border-[12px] border-double border-yellow-300/80 m-3 rounded-[20px] pointer-events-none"></div>
              
              <div className="text-center relative z-10 space-y-6">
                <h3 className="text-4xl md:text-5xl font-black text-yellow-500 mb-2 uppercase tracking-widest drop-shadow-sm">
                  CERTIFICATE
                </h3>
                <h4 className="text-2xl font-bold text-pink-600 tracking-widest uppercase mb-8">
                  OF AWESOMENESS
                </h4>
                
                <p className="text-gray-600 italic text-xl font-medium">This is proudly presented to</p>
                <h2 className="text-5xl md:text-6xl font-black text-gray-800 py-4 border-b-4 border-pink-400/50 inline-block uppercase tracking-tighter">
                  RAUNIT KUMAR
                </h2>
                <p className="text-gray-600 italic text-xl mt-4 font-medium">For surviving another year and officially becoming a</p>
                
                <h1 className="text-4xl md:text-5xl font-black text-orange-500 uppercase tracking-tighter drop-shadow-md my-8">
                  CERTIFIED LEGEND 👑
                </h1>
                
                <div className="flex justify-between items-end mt-12 pt-6 border-t-2 border-yellow-300">
                  <div className="text-center">
                    <p className="text-xl font-bold text-gray-800 mb-1">BFFs</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Authorized Signatory</p>
                  </div>
                  
                  <div className="w-24 h-24 rounded-full border-4 border-white bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-[0_0_20px_rgba(234,179,8,0.6)] transform rotate-12">
                    <span className="text-3xl font-black text-white drop-shadow-sm">#1</span>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-xl font-mono text-gray-800 mb-1 font-bold">{new Date().getFullYear()}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Date of Issue</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: -2 }}
              className="glass-card p-10 w-full max-w-2xl mb-24 cursor-pointer group border-4 border-purple-300 shadow-[0_0_60px_rgba(168,85,247,0.3)] overflow-hidden relative bg-white/80 rounded-3xl"
              onClick={() => {
                setMaturity(0);
                toast.error("🚨 ERROR: MATURITY DECREASED INSTEAD OF INCREASING", {
                  position: "top-center",
                  theme: "light",
                  className: "font-bold text-pink-600",
                });
              }}
            >
              <h3 className="text-3xl font-black mb-8 text-purple-800 uppercase tracking-tight text-center group-hover:text-pink-600 transition-colors drop-shadow-sm">
                Raunit's Maturity Level
              </h3>
              <div className="w-full bg-purple-100 rounded-full h-12 relative overflow-hidden border-2 border-purple-300 shadow-inner">
                <motion.div
                  className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${maturity}%` }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-xl font-black text-white drop-shadow-md mix-blend-difference">
                  {maturity}% (Error 404)
                </span>
              </div>
            </motion.div>

            <div className="text-center w-full max-w-3xl glass-card p-14 border-4 border-white/60 shadow-[0_0_80px_rgba(255,255,255,0.5)] relative overflow-hidden bg-white/40 rounded-3xl backdrop-blur-lg">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-orange-500 text-white px-8 py-2 rounded-full font-black tracking-widest uppercase shadow-lg border-2 border-white">
                FINALLY
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white mb-8 uppercase tracking-tighter mt-6 drop-shadow-2xl party-gradient-text py-2">
                HAPPY BIRTHDAY
              </h1>
              <p className="text-2xl md:text-3xl text-pink-900 mb-8 font-bold leading-relaxed bg-white/50 p-6 rounded-2xl border-2 border-white/60 shadow-inner">
                May your life be full of happiness, great food, and unlimited parties! 🍕🎉
              </p>
              <p className="text-3xl md:text-4xl font-black text-white mb-12 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] bg-pink-500/90 py-5 rounded-2xl border-4 border-white/60 shadow-xl">
                Bhai party mat bhoolna. 👀
              </p>

              <button
                onClick={triggerChaos}
                className="px-12 py-6 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white text-2xl font-black uppercase tracking-widest w-full rounded-2xl hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,105,180,0.7)] transition-all flex items-center justify-center gap-4 border-4 border-white/60 active:scale-95"
              >
                <Music size={32} /> MORE CONFETTI!!!
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
