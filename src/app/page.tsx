"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import confetti from "canvas-confetti";
import { Bomb, CheckCircle, Terminal, Biohazard, ShieldAlert, Skull } from "lucide-react";

const TOAST_MESSAGES = [
  "Bhai ki akal ka server down hai 💀",
  "Age +1, Maturity -100 ⚠️",
  "System crashed trying to find Raunit's logic ☣️",
  "Error 404: Brain not found in birthday boy ☢️",
  "Zindgi jhandwa, fir bhi ghamandwa 😎",
  "Warning: Heavy boomer/bhadwa vibes detected 🚨",
  "System Alert: Bokachoda detected in the premises 🚨",
  "Searching for izzat... 0 results found 💀",
  "Scanning brain... NullPointerException 🛑",
];

export default function Page() {
  const [step, setStep] = useState("intro");
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isExploded, setIsExploded] = useState(false);
  const [maturity, setMaturity] = useState(7);
  
  const [hackProgress, setHackProgress] = useState(0);
  const [hackText, setHackText] = useState("Initializing payload...");
  const [isVibrating, setIsVibrating] = useState(false);

  const audio1Ref = useRef<HTMLAudioElement | null>(null);
  const vineBoomRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const seqAudio = new Audio("/hehehe.mp3");
    const vb = new Audio("https://www.myinstants.com/media/sounds/vine-boom.mp3");

    seqAudio.onended = () => {
      seqAudio.src = "/v2.mp3";
      seqAudio.loop = true;
      seqAudio.play().catch((e) => console.error("Sequence play failed:", e));
    };

    audio1Ref.current = seqAudio;
    vineBoomRef.current = vb;
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (step !== "intro" && step !== "hacking") {
        const msg = "💀 " + TOAST_MESSAGES[Math.floor(Math.random() * TOAST_MESSAGES.length)];
        toast(msg, {
          position: "bottom-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
          className: "glass-card-fast !border-green-500/50 font-mono text-green-400",
        });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [step]);

  const handleEnter = () => {
    audio1Ref.current?.play().catch((e) => console.log("Audio play failed: ", e));
    setStep("hacking");

    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate([200, 100, 200, 100, 500]);
    }
    setIsVibrating(true);
    setTimeout(() => setIsVibrating(false), 1000);

    setTimeout(() => setHackText("Bypassing firewall..."), 1000);
    setTimeout(() => setHackProgress(12), 1200);

    setTimeout(() => setHackText("Extracting Chrome Incognito History..."), 2000);
    setTimeout(() => setHackProgress(34), 2500);
    
    setTimeout(() => setHackText("Found 1,402 questionable searches (Tharki bc) 💀"), 3500);
    setTimeout(() => setHackProgress(68), 4000);

    setTimeout(() => {
      setHackText("Compressing to 'Raunit_Search_History.zip'");
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate([100, 50, 100, 50, 200, 100, 300]);
      }
      setIsVibrating(true);
      setTimeout(() => setIsVibrating(false), 800);
    }, 5500);
    
    setTimeout(() => setHackProgress(89), 6000);

    setTimeout(() => setHackText("Sending to WhatsApp Group: Family 📱..."), 7500);
    setTimeout(() => {
      setHackProgress(100);
      setHackText("Payload Delivered. (Chud gaye guru 👀)");
      vineBoomRef.current?.play().catch(() => {});
    }, 9000);

    setTimeout(() => {
      setStep("main");
    }, 12000);
  };

  const handleBlowCandles = () => {
    setStep("exploding");
    setCountdown(3);

    let counter = 3;
    const countInterval = setInterval(() => {
      counter -= 1;
      if (counter > 0) {
        setCountdown(counter);
        vineBoomRef.current?.play().catch(() => {});
      } else {
        clearInterval(countInterval);
        setCountdown(null);
        handleExplosion();
      }
    }, 1000);
  };

  const handleExplosion = () => {
    setIsExploded(true);
    if (vineBoomRef.current) {
      vineBoomRef.current.play().catch(() => {});
    }

    const fireConfetti = (originX: number) => {
      confetti({
        particleCount: 120,
        angle: originX === 0 ? 60 : 120,
        spread: 80,
        origin: { x: originX, y: 0.8 },
        colors: ["#39ff14", "#ff0000", "#000000", "#ff4500"],
        zIndex: 1000,
      });
    };
    
    fireConfetti(0);
    fireConfetti(1);
    setTimeout(() => { fireConfetti(0); fireConfetti(1); }, 400);
    setTimeout(() => { fireConfetti(0.5); }, 800);

    setTimeout(() => {
      setStep("popup");
    }, 2000);
  };

  const triggerChaos = () => {
    confetti({
      particleCount: 200,
      spread: 180,
      origin: { y: 0.4 },
      startVelocity: 60,
      colors: ["#39ff14", "#ff0000", "#000000"],
      zIndex: 1000,
    });
    vineBoomRef.current?.play().catch(() => {});
    toast.error("CHAOS PROTOCOL ACTIVATED 🎉", { 
      theme: "dark", 
      className: "glass-card-fast !border-yellow-500/50 !text-yellow-500 font-bold" 
    });
  };

  return (
    <main
      className={`min-h-screen relative flex flex-col items-center pt-10 md:pt-20 transition-colors duration-100 font-mono ${
        step === "exploding" ? "animate-shake-hard" : ""
      } ${(step === "main" || step === "exploding") ? "siren-bg" : ""}`}
    >
      <div className="cyber-grid" />
      {/* Performant CSS Background Emojis */}
      {(step === "main" || step === "final" || step === "popup") && (
        <div className="floating-bg">
          <div className="float-emoji float-1">☢️</div>
          <div className="float-emoji float-2">☣️</div>
          <div className="float-emoji float-3">⚠️</div>
          <div className="float-emoji float-4">💀</div>
          <div className="float-emoji float-5">🛢️</div>
          <div className="float-emoji float-6">🧨</div>
          <div className="float-emoji float-7">🔥</div>
          <div className="float-emoji float-8">🚨</div>
        </div>
      )}

      <ToastContainer />

      {isExploded && step === "exploding" && (
        <div className="explosion-flash" />
      )}

      <AnimatePresence mode="wait">
        {step === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center z-10 w-full max-w-3xl"
          >
            <div className="glass-card-fast relative overflow-hidden p-8 md:p-16 w-full shadow-[0_0_100px_rgba(255,204,0,0.3)] border border-yellow-500/50 bg-black/80 backdrop-blur-md">
              <div className="absolute top-0 left-0 w-full h-4 warning-tape"></div>
              <div className="absolute bottom-0 left-0 w-full h-4 warning-tape"></div>
              <div className="flex justify-center mb-6 text-yellow-500 animate-pulse">
                <Biohazard size={80} />
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-yellow-500 mb-4 uppercase tracking-tighter drop-shadow-lg glitch">
                IMPORTANT ANNOUNCEMENT 🚨
              </h1>
              <h2 className="text-3xl md:text-4xl font-bold text-red-500 mb-6 uppercase tracking-widest drop-shadow-md">
                RAUNIT KUMAR KA BIRTHDAY HAI 💀🎂
              </h2>
              <p className="text-xl md:text-2xl text-gray-400 mb-12 italic border-l-4 border-red-500 pl-4 text-left inline-block">
                Ek saal aur barbaad successfully completed.<br/>
                <span className="text-green-500 font-bold text-sm">Status: High Toxicity Detected. Proceed with caution.</span>
              </p>
              <button
                onClick={handleEnter}
                className="px-10 py-5 bg-yellow-600 text-black text-2xl font-black rounded-sm flex items-center gap-4 mx-auto uppercase tracking-wide hover:bg-yellow-500 transition-all active:scale-95 border-2 border-yellow-700 shadow-[0_0_20px_rgba(255,204,0,0.5)] hover:shadow-[0_0_40px_rgba(255,204,0,0.8)]"
              >
                <ShieldAlert size={32} /> ENTER THE CHAOS
              </button>
            </div>
          </motion.div>
        )}

        {step === "hacking" && (
          <motion.div
            key="hacking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="flex flex-col items-center justify-center min-h-[80vh] w-full px-4 z-50 text-center"
          >
            <div className={`glass-card-fast p-8 w-full max-w-2xl font-mono text-green-400 border border-green-500/50 shadow-[0_0_50px_rgba(57,255,20,0.2)] bg-black/90 ${isVibrating ? 'animate-shake-hard' : ''}`}>
              <div className="flex justify-center mb-6">
                <Skull size={64} className="animate-pulse text-green-500 neon-text-toxic" />
              </div>
              <h2 className="text-3xl font-bold mb-8 uppercase text-green-500 neon-text-toxic glitch">
                SYSTEM BREACH DETECTED
              </h2>
              
              <div className="text-left text-lg md:text-xl space-y-4 mb-8 h-32 text-green-300">
                <p className="flex items-center gap-3">
                  <span className="text-green-500 animate-pulse">root@bokachoda:~#</span> {hackText}
                </p>
                {hackProgress === 100 && (
                  <p className="flex items-center gap-3 text-red-500 font-bold mt-4">
                    <CheckCircle size={24} /> OPERATION COMPLETE
                  </p>
                )}
              </div>

              <div className="w-full bg-black/50 h-6 rounded-sm overflow-hidden border border-green-500/50 p-1 relative">
                <motion.div
                  className="bg-green-500 h-full"
                  animate={{ width: `${hackProgress}%` }}
                  transition={{ duration: 0.5 }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-black drop-shadow-md mix-blend-difference">
                  {hackProgress}%
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {(step === "main" || step === "exploding") && (
          <motion.div
            key="main"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center px-4 z-10 w-full max-w-3xl pb-32 pt-10"
          >
            <h1 className="text-5xl md:text-7xl font-black text-yellow-500 text-center mb-4 uppercase tracking-tighter drop-shadow-2xl warning-tape text-transparent bg-clip-text glitch" style={{ WebkitTextFillColor: "transparent" }}>
              HAPPY BIRTHDAY RAUNIT
            </h1>
            <h2 className="text-4xl font-black text-red-500 text-center mb-4 uppercase tracking-widest drop-shadow-2xl neon-text-red">
              CONTAINMENT FAILED
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 text-center mb-12 font-bold italic bg-black/80 px-6 py-2 rounded-md border border-red-700 shadow-[0_0_15px_rgba(255,0,0,0.5)]">
              Bhai ka birthday aagya. Party toh theek hai, par akal kab aayegi lodu? ☢️
            </p>

            <div className="glass-card-fast p-4 mb-16 w-full hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(236,72,153,0.1)] border-pink-500/20 bg-black/60">
              <p className="text-center font-bold mb-4 text-pink-500 text-lg uppercase tracking-widest font-sans">
                [POV: Raunit getting ready for his party]
              </p>
              <div className="w-full aspect-[4/3] rounded-lg overflow-hidden relative border border-pink-500/30">
                <iframe 
                  src="https://tenor.com/embed/17580601123841845490" 
                  className="absolute inset-0 w-full h-full border-none pointer-events-none" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            {!isExploded && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col items-center glass-card-fast p-10 w-full relative overflow-hidden border border-orange-500/30 shadow-[0_0_50px_rgba(249,115,22,0.1)] bg-black/80"
              >
                <p className="text-4xl font-black mb-2 text-red-500 text-center uppercase tracking-tighter neon-text-red">
                  Candles blow kar bsdk...
                </p>
                <p className="text-gray-400 mb-8 font-bold text-center">
                  Jaldi phook mar, waise hi global warming chal rhi hai, madarchod.
                </p>

                <div
                  className={`text-9xl mb-12 z-10 ${
                    step === "exploding" ? "animate-shake drop-shadow-[0_0_100px_rgba(57,255,20,1)] scale-150" : "drop-shadow-2xl"
                  } transition-all duration-300`}
                >
                  🧨
                </div>

                {step !== "exploding" ? (
                  <button
                    onClick={handleBlowCandles}
                    className="px-10 py-5 bg-red-600 text-white text-2xl font-black rounded-sm flex items-center gap-3 uppercase z-10 hover:bg-red-700 active:scale-95 transition-all border-2 border-red-800 shadow-[0_0_20px_rgba(255,0,0,0.5)]"
                  >
                    <Bomb size={28} className="animate-pulse" /> INITIATE DETONATION
                  </button>
                ) : (
                  <div className="text-9xl font-black text-red-500 animate-ping z-10 neon-text-red">
                    {countdown}
                  </div>
                )}
              </motion.div>
            )}

            {isExploded && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 2, opacity: 1 }}
                className="text-8xl flex gap-4 drop-shadow-[0_0_50px_rgba(255,255,255,0.8)]"
              >
                💥 💨 ☁️
              </motion.div>
            )}
          </motion.div>
        )}

        {step === "popup" && (
          <motion.div
            key="popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 flex items-center justify-center z-[100] bg-black/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card-fast bg-green-950/90 p-8 md:p-12 max-w-lg w-full text-center max-h-[90vh] overflow-y-auto warning-tape-border shadow-[0_0_100px_rgba(57,255,20,0.3)]"
            >
              <Biohazard size={80} className="text-green-500 mx-auto mb-6 animate-pulse neon-text-toxic drop-shadow-[0_0_15px_rgba(57,255,20,0.8)]" />
              <h2 className="text-5xl md:text-6xl font-black text-green-500 mb-4 uppercase tracking-tighter drop-shadow-lg glitch">
                KYA RE BOKACHODA
              </h2>
              <p className="text-2xl text-gray-300 mb-2 font-bold">
                Birthday cake tha yaar bc...
              </p>
              <p className="text-3xl md:text-4xl font-black text-yellow-500 mb-8 uppercase leading-tight drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]">
                Bomb Disposal Squad kyu bula liya chutiye? 😭
              </p>

              <div className="bg-black/80 rounded-sm p-6 mb-8 text-left w-full border border-green-500/50 shadow-inner font-mono">
                <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2">
                  <span className="text-green-400 font-bold text-lg">🎂 Target: Cake</span>
                  <span className="text-black font-black bg-green-500 px-3 py-1 rounded-sm shadow-[0_0_15px_rgba(57,255,20,0.8)] text-sm">DESTROYED</span>
                </div>
                <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2">
                  <span className="text-yellow-400 font-bold text-lg">🕯️ Target: Candles</span>
                  <span className="text-black font-black bg-yellow-500 px-3 py-1 rounded-sm shadow-[0_0_15px_rgba(255,204,0,0.8)] text-sm">DESTROYED</span>
                </div>
                <div className="flex justify-between items-center bg-red-900/40 p-2 rounded-sm border border-red-500/50">
                  <span className="text-red-400 font-bold text-lg">💀 Hazard: Raunit</span>
                  <span className="text-red-400 font-bold animate-pulse text-sm">STILL_BREATHING</span>
                </div>
              </div>

              <button
                onClick={() => setStep("final")}
                className="w-full py-5 bg-yellow-600 text-black text-2xl font-black uppercase tracking-widest rounded-sm hover:bg-yellow-500 transition-all border-2 border-yellow-700 shadow-[0_0_20px_rgba(255,204,0,0.4)]"
              >
                HA MAI BHADWA HU 😂
              </button>
            </motion.div>
          </motion.div>
        )}

        {step === "final" && (
          <motion.div
            key="final"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center px-4 z-10 w-full max-w-3xl pb-32 pt-10"
          >
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 text-center uppercase tracking-tighter drop-shadow-xl glitch">
              TRUMP BHAI KA MESSAGE
            </h2>
            <div className="glass-card-fast p-4 mb-8 w-full hover:scale-105 transition-transform duration-300 border border-indigo-500/30 shadow-[0_0_60px_rgba(99,102,241,0.1)] bg-black/60">
              <div className="w-full aspect-[16/9] rounded-lg overflow-hidden relative border border-indigo-500/30">
                <iframe 
                  src="https://tenor.com/embed/18248132813745226460" 
                  className="absolute inset-0 w-full h-full border-none pointer-events-none" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            <p className="text-indigo-400 mb-20 text-center text-xl font-bold border border-indigo-500/30 p-4 rounded-md bg-black/80 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
              President se seedha wish aaya hai, ab party de warna gand tod di jayegi. 💀
            </p>

            {/* Certificate */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass-card-fast p-10 w-full max-w-xl mb-24 relative overflow-hidden bg-gradient-to-br from-yellow-900/60 via-yellow-700/30 to-yellow-900/60 shadow-[0_0_80px_rgba(234,179,8,0.2)] border-2 border-yellow-600/50 rounded-sm"
            >
              <div className="absolute inset-0 border-[6px] border-double border-yellow-600/50 m-4 pointer-events-none"></div>
              
              <div className="text-center relative z-10 space-y-6">
                <h3 className="text-4xl md:text-5xl font-black text-yellow-500 mb-2 uppercase tracking-widest drop-shadow-md font-sans">
                  CERTIFICATE
                </h3>
                <h4 className="text-2xl font-bold text-red-500 tracking-widest uppercase mb-8">
                  OF EXCELLENCE
                </h4>
                
                <p className="text-gray-400 italic text-xl">This is to certify that</p>
                <h2 className="text-5xl font-black text-white py-4 border-b-2 border-yellow-500/50 inline-block uppercase tracking-tighter drop-shadow-lg font-sans">
                  RAUNIT KUMAR
                </h2>
                <p className="text-gray-400 italic text-xl mt-4">has successfully been officially recognized as a</p>
                
                <h1 className="text-4xl md:text-6xl font-black text-green-500 uppercase tracking-tighter drop-shadow-[0_0_15px_rgba(57,255,20,0.8)] my-8 neon-text-toxic font-sans">
                  CERTIFIED BHADWA ☣️
                </h1>
                
                <div className="flex justify-between items-end mt-12 pt-6 border-t border-yellow-500/30 font-sans">
                  <div className="text-center">
                    <p className="text-xl font-bold text-yellow-500 mb-1">Society</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Authorized Signatory</p>
                  </div>
                  
                  <div className="w-20 h-20 rounded-full border-4 border-yellow-500 bg-red-900 flex items-center justify-center shadow-[0_0_20px_rgba(234,179,8,0.4)] transform rotate-12">
                    <span className="text-2xl font-black text-yellow-500">100%</span>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-xl font-mono text-yellow-500 mb-1">{new Date().getFullYear()}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Date of Issue</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: -2 }}
              className="glass-card-fast p-8 w-full max-w-xl mb-24 cursor-pointer group border border-red-500/30 shadow-[0_0_50px_rgba(220,38,38,0.15)] overflow-hidden relative bg-black/80"
              onClick={() => {
                setMaturity(0);
                vineBoomRef.current?.play().catch(() => {});
                toast.error("🚨 ERROR 404: MATURITY NOT FOUND", {
                  position: "top-center",
                  theme: "colored",
                  className: "font-mono font-bold text-lg"
                });
              }}
            >
              <h3 className="text-3xl font-black mb-6 text-white uppercase tracking-tight text-center group-hover:text-red-500 transition-colors drop-shadow-md">
                Raunit's Maturity Level
              </h3>
              <div className="w-full bg-black/90 rounded-sm h-10 relative overflow-hidden border border-gray-700 shadow-inner">
                <motion.div
                  className="bg-gradient-to-r from-red-800 via-orange-600 to-red-600 h-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${maturity}%` }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-lg font-black text-white mix-blend-difference drop-shadow-md font-sans">
                  {maturity}%
                </span>
              </div>
            </motion.div>

            <div className="text-center w-full max-w-3xl glass-card-fast p-12 border border-green-500/30 shadow-[0_0_80px_rgba(57,255,20,0.1)] relative overflow-hidden bg-black/90 rounded-sm">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-red-600 text-white px-8 py-2 rounded-sm font-black tracking-widest uppercase shadow-[0_0_20px_rgba(255,0,0,0.5)] border border-red-500">
                FINALLY
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white mb-8 uppercase tracking-tighter mt-6 drop-shadow-2xl glitch font-sans">
                HAPPY BIRTHDAY
              </h1>
              <p className="text-2xl md:text-3xl text-gray-300 mb-8 font-bold leading-relaxed">
                May your life be full of happiness, zero compilation errors, and unlimited daru.
              </p>
              <p className="text-3xl md:text-4xl font-black text-yellow-400 mb-12 drop-shadow-[0_0_15px_rgba(234,179,8,0.6)] bg-black/60 py-4 rounded-sm border border-yellow-500/20 font-sans">
                Bhai party mat bhoolna gandu. 👀
              </p>

              <button
                onClick={triggerChaos}
                className="px-12 py-6 bg-red-600 text-white text-2xl font-black uppercase tracking-widest w-full rounded-sm hover:bg-red-700 transition-all flex items-center justify-center gap-4 shadow-[0_0_20px_rgba(255,0,0,0.4)] hover:shadow-[0_0_40px_rgba(255,0,0,0.8)] border border-red-500"
              >
                <Terminal size={32} /> INITIATE CHAOS PROTOCOL
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
