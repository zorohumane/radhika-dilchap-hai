import { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';

// Sound effects using Web Audio API
const playGlitchSound = () => {
  const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.setValueAtTime(100, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(2000, audioContext.currentTime + 0.1);
  oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.2);
  
  gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.2);
};

const playHeartbeat = () => {
  const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.setValueAtTime(60, audioContext.currentTime);
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.15);
  
  setTimeout(() => {
    const osc2 = audioContext.createOscillator();
    const gain2 = audioContext.createGain();
    osc2.connect(gain2);
    gain2.connect(audioContext.destination);
    osc2.frequency.setValueAtTime(50, audioContext.currentTime);
    osc2.type = 'sine';
    gain2.gain.setValueAtTime(0.1, audioContext.currentTime);
    gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    osc2.start(audioContext.currentTime);
    osc2.stop(audioContext.currentTime + 0.1);
  }, 150);
};

const playSuccessSound = () => {
  const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  const notes = [523.25, 659.25, 783.99, 1046.50];
  
  notes.forEach((freq, i) => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
    oscillator.type = 'sine';
    
    const startTime = audioContext.currentTime + i * 0.15;
    gainNode.gain.setValueAtTime(0, startTime);
    gainNode.gain.linearRampToValueAtTime(0.1, startTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);
    
    oscillator.start(startTime);
    oscillator.stop(startTime + 0.3);
  });
};

// Fade in text component
function FadeInText({ 
  text, 
  delay = 0,
  className = "",
  glitch = false
}: { 
  text: string; 
  delay?: number;
  className?: string;
  glitch?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);
  
  return (
    <p className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} ${glitch ? 'glitch-text' : ''} ${className}`}>
      {text}
    </p>
  );
}

// Loading bar component
function LoadingBar({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + Math.random() * 8 + 2;
      });
    }, 150);
    
    return () => clearInterval(interval);
  }, [onComplete]);
  
  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <div className="bg-gray-800 rounded-full h-4 overflow-hidden border border-red-500/30">
        <div 
          className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-150 shadow-[0_0_20px_rgba(239,68,68,0.5)]"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <p className="text-red-400 text-center mt-2 font-mono">{Math.min(Math.floor(progress), 100)}%</p>
    </div>
  );
}

// Screen components
function Screen1({ onNext }: { onNext: () => void }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);
  
  const lines = [
    "Radhika.",
    "We need to talk.",
    "I've been thinking about this for a while…",
    "And I can't hide it anymore."
  ];
  
  useEffect(() => {
    if (lineIndex < lines.length - 1) {
      const timeout = setTimeout(() => setLineIndex(prev => prev + 1), 2000);
      return () => clearTimeout(timeout);
    } else {
      setTimeout(() => setShowButton(true), 1500);
    }
  }, [lineIndex, lines.length]);
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-black via-purple-950 to-black">
      <div className="text-center space-y-6 max-w-lg">
        {lines.slice(0, lineIndex + 1).map((line, i) => (
          <p 
            key={i} 
            className={`text-white text-xl md:text-2xl font-light tracking-wide animate-fadeIn ${i === 0 ? 'text-3xl md:text-4xl font-semibold text-purple-200' : ''}`}
            style={{ animationDelay: `${i * 0.3}s` }}
          >
            {line}
          </p>
        ))}
      </div>
      
      <button
        onClick={onNext}
        className={`mt-12 px-8 py-3 bg-transparent border-2 border-purple-500 text-purple-300 rounded-full 
          hover:bg-purple-500 hover:text-white hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] 
          transition-all duration-300 transform hover:scale-105 ${showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        style={{ transition: 'all 0.5s ease' }}
      >
        👉 Continue
      </button>
    </div>
  );
}

function Screen2({ onNext }: { onNext: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [flicker, setFlicker] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [glitchText, setGlitchText] = useState(false);
  const heartbeatRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const lines = [
    "This might change everything.",
    "So please don't panic.",
    "Just read carefully."
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines(prev => {
        if (prev < lines.length) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 1500);
    
    return () => clearInterval(interval);
  }, [lines.length]);
  
  useEffect(() => {
    if (visibleLines >= lines.length) {
      // Start heartbeat
      heartbeatRef.current = setInterval(playHeartbeat, 800);
      
      // Flicker effect
      setTimeout(() => {
        setFlicker(true);
        playGlitchSound();
        setTimeout(() => setFlicker(false), 200);
      }, 2000);
      
      // Show loading
      setTimeout(() => {
        setShowLoading(true);
        if (heartbeatRef.current) clearInterval(heartbeatRef.current);
      }, 3500);
    }
  }, [visibleLines, lines.length]);
  
  useEffect(() => {
    if (showLoading) {
      setGlitchText(true);
    }
  }, [showLoading]);
  
  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-black via-purple-950 to-black ${flicker ? 'screen-flicker' : ''}`}>
      <div className="text-center space-y-4 max-w-lg">
        {lines.slice(0, visibleLines).map((line, i) => (
          <FadeInText key={i} text={line} delay={0} className="text-white text-lg md:text-xl" />
        ))}
        
        {showLoading && (
          <div className="mt-8 animate-fadeIn">
            <p className={`text-red-400 text-xl font-mono mb-4 ${glitchText ? 'glitch-text' : ''}`}>
              Initializing confession.exe…
            </p>
            <LoadingBar onComplete={onNext} />
          </div>
        )}
      </div>
    </div>
  );
}

function Screen3({ onChoice }: { onChoice: (accepted: boolean) => void }) {
  const [shake, setShake] = useState(false);
  
  useEffect(() => {
    playGlitchSound();
  }, []);
  
  const handleDecline = () => {
    setShake(true);
    playGlitchSound();
    setTimeout(() => setShake(false), 500);
    onChoice(false);
  };
  
  const handleAccept = () => {
    playSuccessSound();
    onChoice(true);
  };
  
  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-black via-red-950/30 to-black ${shake ? 'screen-shake' : ''}`}>
      <div className="text-center space-y-8 max-w-lg">
        <div className="glitch-container">
          <h1 className="text-red-500 text-2xl md:text-4xl font-bold glitch-text animate-pulse">
            ⚠️ SYSTEM ALERT ⚠️
          </h1>
        </div>
        
        <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6 backdrop-blur-sm">
          <p className="text-red-400 text-lg md:text-xl font-mono">
            <span className="text-red-300">Radhika.exe</span> has triggered <span className="text-red-300">Love_Confession.exe</span>
          </p>
        </div>
        
        <p className="text-white text-xl mt-8">
          Do you accept this request?
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <button
            onClick={handleAccept}
            className="px-8 py-3 bg-green-600 text-white rounded-full font-semibold
              hover:bg-green-500 hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] 
              transition-all duration-300 transform hover:scale-105
              border-2 border-green-400"
          >
            ✅ Accept
          </button>
          <button
            onClick={handleDecline}
            className="px-8 py-3 bg-red-600 text-white rounded-full font-semibold
              hover:bg-red-500 hover:shadow-[0_0_30px_rgba(239,68,68,0.5)] 
              transition-all duration-300 transform hover:scale-105
              border-2 border-red-400"
          >
            ❌ Decline
          </button>
        </div>
      </div>
    </div>
  );
}

function DeclineResult({ onContinue }: { onContinue: () => void }) {
  const [showSecond, setShowSecond] = useState(false);
  
  useEffect(() => {
    playGlitchSound();
    setTimeout(() => setShowSecond(true), 2000);
  }, []);
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-black via-red-950 to-black screen-shake">
      <div className="text-center space-y-6">
        <h1 className="text-red-500 text-2xl md:text-4xl font-bold glitch-text">
          Error 403: Decline not authorized 😭
        </h1>
        
        {showSecond && (
          <FadeInText text="Just kidding 😂" className="text-white text-xl md:text-2xl" />
        )}
        
        {showSecond && (
          <button
            onClick={onContinue}
            className="mt-8 px-8 py-3 bg-purple-600 text-white rounded-full font-semibold
              hover:bg-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] 
              transition-all duration-300 animate-fadeIn"
          >
            Continue... 👉
          </button>
        )}
      </div>
    </div>
  );
}

function AcceptResult({ onReplay }: { onReplay: () => void }) {
  const [stage, setStage] = useState(0);
  const [showCrash, setShowCrash] = useState(false);
  
  const fireConfetti = useCallback(() => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 1000
    };

    confetti({
      ...defaults,
      particleCount: count,
      spread: 100,
      colors: ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6b9d'],
      scalar: 1.2,
      shapes: ['circle', 'square'],
    });

    confetti({
      ...defaults,
      particleCount: count,
      spread: 100,
      origin: { x: 0.2, y: 0.6 },
      angle: 60,
    });

    confetti({
      ...defaults,
      particleCount: count,
      spread: 100,
      origin: { x: 0.8, y: 0.6 },
      angle: 120,
    });
  }, []);
  
  useEffect(() => {
    setShowCrash(true);
    setTimeout(() => setShowCrash(false), 1000);
    
    setTimeout(() => {
      setStage(1);
      playSuccessSound();
    }, 1500);
    
    setTimeout(() => setStage(2), 3000);
    setTimeout(() => setStage(3), 4500);
    setTimeout(() => {
      setStage(4);
      fireConfetti();
    }, 5500);
  }, [fireConfetti]);
  
  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-black via-purple-950 to-black ${showCrash ? 'screen-freeze' : ''}`}>
      <div className="text-center space-y-6 max-w-lg">
        {stage >= 1 && (
          <h1 className="text-4xl md:text-6xl font-bold text-white animate-bounce">
            HAHA GOT YOU 😭
          </h1>
        )}
        
        {stage >= 2 && (
          <FadeInText text="This was a prank…" className="text-gray-400 text-xl" />
        )}
        
        {stage >= 3 && (
          <FadeInText text="But lowkey… not really 👀" className="text-pink-400 text-xl md:text-2xl font-semibold" />
        )}
        
        {stage >= 4 && (
          <div className="space-y-6 animate-fadeIn">
            <p className="text-white text-lg md:text-xl mt-8">
              So what would you actually choose? 💕
            </p>
            
            <div className="flex flex-col items-center gap-4 mt-8">
              <div className="text-6xl animate-pulse">💜</div>
              
              <button
                onClick={onReplay}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold
                  hover:from-purple-500 hover:to-pink-500 
                  hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] 
                  transition-all duration-300 transform hover:scale-105
                  border-2 border-purple-400"
              >
                🔄 Replay the Magic
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function App() {
  const [screen, setScreen] = useState(1);
  const [choice, setChoice] = useState<boolean | null>(null);
  
  const handleReplay = () => {
    setScreen(1);
    setChoice(null);
  };
  
  const handleChoice = (accepted: boolean) => {
    setChoice(accepted);
    if (accepted) {
      setTimeout(() => setScreen(4), 500);
    } else {
      setTimeout(() => setScreen(5), 500);
    }
  };
  
  const handleDeclineContinue = () => {
    setChoice(true);
    setScreen(4);
  };
  
  return (
    <div className="font-sans antialiased">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        
        @keyframes flicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.1; }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
          20%, 40%, 60%, 80% { transform: translateX(10px); }
        }
        
        @keyframes freeze {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(2) hue-rotate(90deg); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        
        .glitch-text {
          animation: glitch 0.3s ease-in-out infinite;
          text-shadow: 
            2px 0 #ff0000,
            -2px 0 #00ff00;
        }
        
        .screen-flicker {
          animation: flicker 0.1s ease-in-out 3;
        }
        
        .screen-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        .screen-freeze {
          animation: freeze 0.2s ease-in-out 3;
        }
        
        .glitch-container::before,
        .glitch-container::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        
        .glitch-container::before {
          animation: glitch 0.3s ease-in-out infinite;
          color: #ff0000;
          z-index: -1;
        }
        
        .glitch-container::after {
          animation: glitch 0.3s ease-in-out infinite reverse;
          color: #00ff00;
          z-index: -2;
        }
      `}</style>
      
      {screen === 1 && <Screen1 onNext={() => setScreen(2)} />}
      {screen === 2 && <Screen2 onNext={() => setScreen(3)} />}
      {screen === 3 && <Screen3 onChoice={handleChoice} />}
      {screen === 4 && choice === true && <AcceptResult onReplay={handleReplay} />}
      {screen === 5 && choice === false && <DeclineResult onContinue={handleDeclineContinue} />}
    </div>
  );
}
