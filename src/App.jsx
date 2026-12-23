import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Sparkles, 
  Mail, 
  MailOpen, 
  Edit3, 
  Check, 
  Coffee, 
  Sun, 
  ShieldCheck, 
  Star, 
  RotateCcw, 
  Gift,
  Feather,
  Volume2,
  VolumeX,
  Plus,
  X,
  Copy,
  Award,
  Smile,
  Utensils,
  IceCream,
  ShoppingBag,
  ArrowDown,
  Stamp
} from 'lucide-react';

// Custom Google Fonts & Luxury Pastel Keyframe Animations
const CustomStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');

    html {
      scroll-behavior: smooth;
    }

    body {
      background-color: #FAF7F2;
      color: #2B2E2C;
      font-family: 'Plus Jakarta Sans', sans-serif;
      overflow-x: hidden;
    }

    .font-serif-display {
      font-family: 'Playfair Display', serif;
    }

    .font-sans-body {
      font-family: 'Plus Jakarta Sans', sans-serif;
    }

    @keyframes floatSlow {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-16px) rotate(3deg); }
    }

    @keyframes floatReverse {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(14px) rotate(-3deg); }
    }

    @keyframes ambientDrift {
      0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0.25; }
      50% { transform: translateY(-25px) translateX(15px) rotate(180deg); opacity: 0.55; }
      100% { transform: translateY(0) translateX(0) rotate(360deg); opacity: 0.25; }
    }

    @keyframes petalFall {
      0% {
        transform: translateY(-10vh) translateX(0) rotate(0deg) scale(0.8);
        opacity: 1;
      }
      50% {
        transform: translateY(45vh) translateX(28px) rotate(180deg) scale(1);
        opacity: 0.95;
      }
      100% {
        transform: translateY(108vh) translateX(-18px) rotate(360deg) scale(0.9);
        opacity: 0;
      }
    }

    @keyframes gentlePulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    @keyframes stampDrop {
      0% {
        opacity: 0;
        transform: scale(2.2) rotate(-25deg);
      }
      70% {
        opacity: 1;
        transform: scale(0.92) rotate(-8deg);
      }
      100% {
        opacity: 1;
        transform: scale(1) rotate(-12deg);
      }
    }

    @keyframes fadeSlideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-float-slow {
      animation: floatSlow 8s ease-in-out infinite;
    }

    .animate-float-reverse {
      animation: floatReverse 9s ease-in-out infinite;
    }

    .animate-gentle-pulse {
      animation: gentlePulse 3.2s ease-in-out infinite;
    }

    .animate-stamp {
      animation: stampDrop 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .animate-fade-up {
      animation: fadeSlideUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .glass-card {
      background: rgba(255, 253, 249, 0.78);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(198, 164, 104, 0.35);
      box-shadow: 0 14px 38px -10px rgba(43, 46, 44, 0.06);
    }

    .blush-surface {
      background: linear-gradient(145deg, rgba(245, 237, 230, 0.85), rgba(255, 253, 249, 0.9));
    }

    .gold-border {
      border: 1px solid rgba(198, 164, 104, 0.55);
    }

    .paper-texture {
      background-color: #FFFDF9;
      background-image: radial-gradient(rgba(201, 123, 115, 0.08) 1px, transparent 0);
      background-size: 22px 22px;
    }
  `}</style>
);

// Subtle Background Botanical Petals & Sparkles
const AmbientBotanicals = () => {
  const items = [
    { top: '12%', left: '8%', size: 14, color: '#C97B73', delay: '0s', dur: '11s' },
    { top: '24%', left: '88%', size: 18, color: '#5E806B', delay: '2s', dur: '13s' },
    { top: '48%', left: '6%', size: 12, color: '#C6A468', delay: '1s', dur: '10s' },
    { top: '65%', left: '91%', size: 16, color: '#C97B73', delay: '3s', dur: '12s' },
    { top: '82%', left: '12%', size: 15, color: '#5E806B', delay: '1.5s', dur: '14s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            top: item.top,
            left: item.left,
            width: `${item.size}px`,
            height: `${item.size * 1.35}px`,
            backgroundColor: item.color,
            borderRadius: '65% 35% 65% 35%',
            opacity: 0.3,
            animation: `ambientDrift ${item.dur} ease-in-out ${item.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
};

// Rich Celebration Petals & Sparkles Component upon Forgiveness
const CelebrationPetals = () => {
  const petals = Array.from({ length: 42 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 2.8}s`,
    duration: `${3.8 + Math.random() * 3.2}s`,
    size: 9 + Math.random() * 13,
    isSparkle: i % 4 === 0,
    color:
      i % 4 === 0
        ? '#C6A468'
        : i % 4 === 1
        ? '#C97B73'
        : i % 4 === 2
        ? '#5E806B'
        : '#E8C9A0',
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            top: '-30px',
            left: p.left,
            width: `${p.size}px`,
            height: p.isSparkle ? `${p.size}px` : `${p.size * 1.35}px`,
            backgroundColor: p.color,
            borderRadius: p.isSparkle ? '50%' : '65% 35% 65% 35%',
            boxShadow: p.isSparkle ? '0 0 10px rgba(198,164,104,0.8)' : 'none',
            opacity: 0.9,
            animation: `petalFall ${p.duration} linear ${p.delay} forwards`,
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  // 1. Web Audio API Soft Music-Box Ambient Chimes State
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);

  const toggleMusicBox = () => {
    if (isMusicPlaying) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      setIsMusicPlaying(false);
    } else {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;

        // Gentle pentatonic music-box notes (C5, E5, G5, B5, D6, A5, G5, E5)
        const melody = [523.25, 659.25, 783.99, 987.77, 1174.66, 880.0, 783.99, 659.25];
        let step = 0;

        const playChime = (freq) => {
          if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') return;
          const now = audioCtxRef.current.currentTime;
          const osc = audioCtxRef.current.createOscillator();
          const gain = audioCtxRef.current.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.035, now + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

          osc.connect(gain);
          gain.connect(audioCtxRef.current.destination);

          osc.start(now);
          osc.stop(now + 2.5);
        };

        playChime(melody[0]);
        intervalRef.current = setInterval(() => {
          step = (step + 1) % melody.length;
          playChime(melody[step]);
        }, 1650);

        setIsMusicPlaying(true);
      } catch (err) {
        console.error('Audio playback prevented:', err);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  // 2. Interactive Apology Envelope & Letter State
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isEditingLetter, setIsEditingLetter] = useState(false);
  const [letterText, setLetterText] = useState(
    `Dear Ansharah,\n\nI’ve been thinking a lot about what happened, and I honestly hate the thought that I hurt you or made you feel upset. You mean far too much to me for things to stay strained between us.\n\nNo excuses, no overthinking—just a genuine, heartfelt apology. Your kindness, your laughter, and the calm you bring into my life are things I never want to take for granted. I promise to listen better, be more thoughtful, and always value what we share.\n\nWhenever you're ready, I'd love the chance to make you smile again.`
  );
  const [senderName, setSenderName] = useState('Always in your corner');

  // 3. "Reasons You Are Irreplaceable" Cards + Custom Memory State
  const [memories, setMemories] = useState([
    {
      id: 1,
      tag: 'Pure Kindness',
      title: 'Your Effortless Warmth',
      description:
        'You have a rare gift of making ordinary moments feel calm, bright, and genuinely comforting just by being yourself.',
      accent: '#C97B73',
      iconType: 'sun',
    },
    {
      id: 2,
      tag: 'Best Laughs',
      title: 'Your Unmatched Humor',
      description:
        'Nobody else turns random conversations into inside jokes the way you do. Even my worst days get better when we talk.',
      accent: '#C6A468',
      iconType: 'smile',
    },
    {
      id: 3,
      tag: 'Grace & Wisdom',
      title: 'Your Thoughtful Patience',
      description:
        'You listen with real care and understand things without judgment. Having someone as grounded as you is a blessing.',
      accent: '#5E806B',
      iconType: 'shield',
    },
    {
      id: 4,
      tag: 'Irreplaceable',
      title: 'The Bond We Share',
      description:
        'Real connections are rare. No silly misunderstanding will ever outweigh how much I respect and value having you in my life.',
      accent: '#C97B73',
      iconType: 'heart',
    },
  ]);
  const [flippedCardId, setFlippedCardId] = useState(null);
  const [showAddMemory, setShowAddMemory] = useState(false);
  const [newMemoryTitle, setNewMemoryTitle] = useState('');
  const [newMemoryDesc, setNewMemoryDesc] = useState('');

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (!newMemoryTitle.trim() || !newMemoryDesc.trim()) return;
    setMemories((prev) => [
      ...prev,
      {
        id: Date.now(),
        tag: 'Favorite Moment',
        title: newMemoryTitle.trim(),
        description: newMemoryDesc.trim(),
        accent: '#5E806B',
        iconType: 'star',
      },
    ]);
    setNewMemoryTitle('');
    setNewMemoryDesc('');
    setShowAddMemory(false);
  };

  const renderMemoryIcon = (type, color) => {
    const props = { className: 'w-5 h-5', style: { color } };
    switch (type) {
      case 'sun':
        return <Sun {...props} />;
      case 'smile':
        return <Smile {...props} />;
      case 'shield':
        return <ShieldCheck {...props} />;
      case 'heart':
        return <Heart {...props} />;
      default:
        return <Star {...props} />;
    }
  };

  // 4. "My Peace Pact" Interactive Tap-to-Seal Promises
  const [sealedPromises, setSealedPromises] = useState({});
  const promises = [
    {
      id: 'listen',
      title: 'Better Listening, Zero Excuses',
      detail: 'Always hearing your side first with patience and empathy instead of reacting hastily.',
    },
    {
      id: 'chai',
      title: 'Unlimited Chai & Coffee Dates',
      detail: 'Whenever life gets busy or stressful, your favorite warm drink is always on me.',
    },
    {
      id: 'support',
      title: 'Always Having Your Back',
      detail: 'Cheering for your wins, standing by you on tough days, and never letting you feel alone.',
    },
    {
      id: 'stubborn',
      title: 'No More Stubbornness',
      detail: 'Choosing our peace and your smile over winning an argument—every single time.',
    },
  ];

  const togglePromiseSeal = (id) => {
    setSealedPromises((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sealedCount = Object.values(sealedPromises).filter(Boolean).length;

  // 5. "Choose Your Peace Offering" Interactive Treat Pass
  const treatOptions = [
    {
      id: 'coffee',
      label: 'Coffee & Croissant',
      subtitle: 'Cozy café catch-up & pastries',
      icon: Coffee,
      code: 'ANSHARAH-CAFE-100',
    },
    {
      id: 'meal',
      label: 'Favorite Comfort Meal',
      subtitle: 'Your absolute favorite restaurant',
      icon: Utensils,
      code: 'ANSHARAH-FEAST-VIP',
    },
    {
      id: 'icecream',
      label: 'Late-Night Ice Cream & Drive',
      subtitle: 'Good music, zero stress, sweet treats',
      icon: IceCream,
      code: 'ANSHARAH-SWEET-RIDE',
    },
    {
      id: 'shopping',
      label: 'Shopping & Chai',
      subtitle: 'Retail therapy followed by hot chai',
      icon: ShoppingBag,
      code: 'ANSHARAH-CHAI-TREAT',
    },
  ];

  const [selectedTreatId, setSelectedTreatId] = useState('coffee');
  const [copiedPass, setCopiedPass] = useState(false);

  const selectedTreat = treatOptions.find((t) => t.id === selectedTreatId) || treatOptions[0];

  const handleCopyPass = () => {
    const passSummary = `✨ OFFICIAL FORGIVENESS & TREAT VOUCHER ✨\nIssued to: Ansharah\nPeace Offering: ${selectedTreat.label} (${selectedTreat.subtitle})\nVoucher Code: ${selectedTreat.code}\nStatus: 100% Paid & Ready Anytime 🤍`;
    navigator.clipboard?.writeText(passSummary);
    setCopiedPass(true);
    setTimeout(() => setCopiedPass(false), 2500);
  };

  // 6. Interactive Forgiveness Finale
  const [thinkingCount, setThinkingCount] = useState(0);
  const [isForgiven, setIsForgiven] = useState(false);

  const thinkingMessages = [
    "Still Thinking...",
    "Are you sure, Ansharah? 🥺",
    "Look at those puppy eyes... I promise to behave!",
    "Pretty please? Your treat pass is already stamped ☕✨",
    "Even the background petals are rooting for us 🌿",
    "Take all the time you need—I'll wait right here 🤍",
  ];

  const nudgeOffsets = [
    { x: 0, y: 0 },
    { x: 14, y: -4 },
    { x: -16, y: 4 },
    { x: 12, y: 6 },
    { x: -10, y: -5 },
    { x: 0, y: 0 },
  ];

  const handleStillThinking = () => {
    setThinkingCount((prev) => (prev + 1) % thinkingMessages.length);
  };

  const handleReset = () => {
    setIsForgiven(false);
    setThinkingCount(0);
  };

  const currentNudge = nudgeOffsets[thinkingCount];

  return (
    <div className="min-h-screen relative selection:bg-[#C97B73]/25 selection:text-[#2B2E2C]">
      <CustomStyles />
      <AmbientBotanicals />

      {/* Celebration Petals & Sparkles upon Forgiveness */}
      {isForgiven && <CelebrationPetals />}

      {/* Ambient Blurred Pastel Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full opacity-30 blur-3xl animate-float-slow"
          style={{ backgroundColor: '#C97B73' }}
        />
        <div
          className="absolute top-1/3 -right-28 w-[30rem] h-[30rem] rounded-full opacity-25 blur-3xl animate-float-reverse"
          style={{ backgroundColor: '#5E806B' }}
        />
        <div
          className="absolute -bottom-32 left-1/4 w-[28rem] h-[28rem] rounded-full opacity-30 blur-3xl animate-float-slow"
          style={{ backgroundColor: '#C6A468' }}
        />
      </div>

      {/* 1. TOP MINIMALIST FLOATING BAR */}
      <nav className="sticky top-4 z-40 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="glass-card rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-2 shadow-sm">
          {/* Ambient Music-Box Toggle */}
          <button
            onClick={toggleMusicBox}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              isMusicPlaying
                ? 'bg-[#5E806B] text-white shadow-sm'
                : 'bg-[#F5EDE6] hover:bg-[#EDE0D4] text-[#2B2E2C]'
            }`}
          >
            {isMusicPlaying ? (
              <Volume2 className="w-3.5 h-3.5 animate-pulse" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#C97B73]" />
            )}
            <span>{isMusicPlaying ? 'Calm Vibes: On' : 'Calm Vibes'}</span>
          </button>

          {/* Smooth-Scroll Quick Links (Hidden on very small screens) */}
          <div className="hidden md:flex items-center gap-5 text-xs font-medium text-[#2B2E2C]/75">
            <a href="#letter" className="hover:text-[#C97B73] transition-colors">
              The Letter
            </a>
            <a href="#memories" className="hover:text-[#C97B73] transition-colors">
              Why You Matter
            </a>
            <a href="#pact" className="hover:text-[#C97B73] transition-colors">
              Peace Pact
            </a>
            <a href="#treat" className="hover:text-[#C97B73] transition-colors">
              Treat Pass
            </a>
          </div>

          {/* Live Sincerity Level Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#C6A468]/50 text-[11px] sm:text-xs font-semibold text-[#2B2E2C]">
            <Sparkles className="w-3.5 h-3.5 text-[#C6A468]" />
            <span>Sincerity: 1000%</span>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT CONTAINER */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-10 pb-16 space-y-20 sm:space-y-28">
        
        {/* 2. HERO SECTION */}
        <header className="text-center space-y-7 pt-4 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs sm:text-sm font-medium tracking-wide text-[#5E806B]">
            <Feather className="w-3.5 h-3.5 text-[#C97B73]" />
            <span>Crafted With Sincerity & Zero Excuses</span>
          </div>

          {/* Luxury Pastel Rose & Gold Emblem */}
          <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-[#C97B73]/15 animate-gentle-pulse" />
            <div className="absolute inset-2 rounded-full border border-[#C6A468]/60 bg-[#FFFDF9] shadow-md flex items-center justify-center">
              <Heart className="w-10 h-10 text-[#C97B73] fill-[#C97B73]/20" />
            </div>
            <Sparkles className="w-5 h-5 text-[#C6A468] absolute -top-1 -right-1" />
          </div>

          <div className="space-y-4">
            <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#2B2E2C] leading-[1.15]">
              I’m Truly Sorry,{' '}
              <span className="italic text-[#C97B73] relative inline-block">
                Ansharah
                <svg
                  className="w-full h-3 absolute -bottom-1.5 left-0 text-[#C6A468]/70"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path
                    d="M2 9C55 2 145 2 198 9"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="max-w-xl mx-auto text-base sm:text-lg text-[#2B2E2C]/75 leading-relaxed">
              Some people bring so much warmth, peace, and laughter into life that hurting them feels awful. You deserve kindness and thoughtfulness every single day—and I’m sorry I fell short.
            </p>
          </div>

          {/* Smooth Scroll Cue */}
          <div className="pt-2">
            <a
              href="#letter"
              className="inline-flex flex-col items-center gap-1.5 text-xs font-medium text-[#5E806B] hover:text-[#C97B73] transition-colors"
            >
              <span>Read your personal letter</span>
              <span className="w-8 h-8 rounded-full glass-card flex items-center justify-center animate-bounce">
                <ArrowDown className="w-4 h-4" />
              </span>
            </a>
          </div>
        </header>

        {/* 3. INTERACTIVE WAX-SEALED ENVELOPE & APOLOGY LETTER */}
        <section id="letter" className="scroll-mt-24 space-y-5">
          <div className="text-center space-y-1.5">
            <span className="text-xs uppercase tracking-[0.22em] text-[#5E806B] font-semibold">
              Heartfelt Words
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#2B2E2C]">
              A Letter Sealed For You
            </h2>
          </div>

          <div className="max-w-2xl mx-auto">
            {!isLetterOpen ? (
              <div
                onClick={() => setIsLetterOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setIsLetterOpen(true)}
                className="group cursor-pointer relative rounded-[2rem] p-9 sm:p-14 blush-surface gold-border text-center transition-all duration-500 hover:shadow-xl hover:-translate-y-1 overflow-hidden"
              >
                {/* Delicate Gold Envelope Flap Lines */}
                <div
                  className="absolute inset-x-0 top-0 h-32 opacity-30 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(135deg, transparent 49.5%, #C6A468 50%, transparent 50.5%), linear-gradient(225deg, transparent 49.5%, #C6A468 50%, transparent 50.5%)',
                  }}
                />

                <div className="relative z-10 flex flex-col items-center space-y-5">
                  {/* Embossed Gold & Rose Wax Seal */}
                  <div className="w-22 h-22 p-5 rounded-full bg-gradient-to-br from-[#C97B73] via-[#B86860] to-[#9E524B] shadow-lg flex items-center justify-center text-[#FFFDF9] ring-4 ring-[#C6A468]/50 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-9 h-9" />
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-serif-display text-2xl font-medium text-[#2B2E2C]">
                      For Ansharah — Tap to Break the Seal
                    </p>
                    <p className="text-sm text-[#2B2E2C]/65">
                      A quiet, honest note written just for you
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#5E806B] text-white text-sm font-medium shadow-sm group-hover:bg-[#4F6E5B] transition-colors">
                    <span>Open Apology Letter</span>
                    <Sparkles className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ) : (
              <div className="rounded-[2rem] p-6 sm:p-11 paper-texture gold-border shadow-xl transition-all duration-500 animate-fade-up">
                {/* Letter Header Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#E5D7C4]">
                  <div className="flex items-center gap-2.5 text-[#5E806B]">
                    <MailOpen className="w-5 h-5" />
                    <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider">
                      Unfolded Letter
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsEditingLetter(!isEditingLetter)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#F5EDE6] hover:bg-[#EBDFD3] text-[#2B2E2C] border border-[#C6A468]/45 transition-colors cursor-pointer"
                    >
                      {isEditingLetter ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#5E806B]" />
                          <span>Save Message</span>
                        </>
                      ) : (
                        <>
                          <Edit3 className="w-3.5 h-3.5 text-[#C97B73]" />
                          <span>Personalize Message</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        setIsLetterOpen(false);
                        setIsEditingLetter(false);
                      }}
                      className="px-3 py-1.5 rounded-full text-xs font-medium text-[#2B2E2C]/60 hover:text-[#2B2E2C] hover:bg-[#2B2E2C]/5 transition-colors cursor-pointer"
                    >
                      Fold Again
                    </button>
                  </div>
                </div>

                {isEditingLetter ? (
                  <div className="space-y-4">
                    <label className="block text-xs font-semibold text-[#5E806B]">
                      Customize your apology letter for Ansharah:
                    </label>
                    <textarea
                      value={letterText}
                      onChange={(e) => setLetterText(e.target.value)}
                      rows={8}
                      className="w-full rounded-2xl p-4 bg-white border border-[#C6A468]/60 text-[#2B2E2C] text-sm sm:text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#5E806B]/40"
                    />
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium text-[#2B2E2C]/70">Signature:</span>
                      <input
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        className="flex-1 rounded-xl px-3.5 py-2 bg-white border border-[#C6A468]/60 text-sm text-[#2B2E2C] focus:outline-none focus:ring-2 focus:ring-[#5E806B]/40"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="whitespace-pre-line text-[#2B2E2C]/85 text-base sm:text-[17px] leading-[1.85]">
                      {letterText}
                    </div>

                    <div className="pt-5 border-t border-[#E5D7C4]/80 flex items-center justify-between">
                      <div>
                        <p className="font-serif-display italic text-xl text-[#C97B73]">
                          {senderName}
                        </p>
                        <p className="text-xs text-[#2B2E2C]/50 mt-0.5">
                          Written from the heart for Ansharah
                        </p>
                      </div>
                      <div className="w-11 h-11 rounded-full bg-[#F5EDE6] border border-[#C6A468]/40 flex items-center justify-center">
                        <Heart className="w-5 h-5 text-[#C97B73] fill-[#C97B73]/25" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 4. "REASONS YOU ARE IRREPLACEABLE" INTERACTIVE CARDS + ADD MEMORY */}
        <section id="memories" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.22em] text-[#C97B73] font-semibold">
                Appreciation & Memories
              </span>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#2B2E2C]">
                Reasons You Are Irreplaceable
              </h2>
              <p className="text-sm text-[#2B2E2C]/70">
                Tap any card to highlight it, or add a favorite inside joke / memory below.
              </p>
            </div>

            <button
              onClick={() => setShowAddMemory(!showAddMemory)}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFFDF9] hover:bg-[#F5EDE6] text-[#2B2E2C] border border-[#C6A468]/60 text-xs font-semibold shadow-sm transition-all cursor-pointer"
            >
              {showAddMemory ? <X className="w-4 h-4 text-[#C97B73]" /> : <Plus className="w-4 h-4 text-[#5E806B]" />}
              <span>{showAddMemory ? 'Close Form' : '+ Add a Memory'}</span>
            </button>
          </div>

          {/* Inline Add Memory Form */}
          {showAddMemory && (
            <form
              onSubmit={handleAddMemory}
              className="glass-card gold-border rounded-3xl p-6 space-y-4 animate-fade-up"
            >
              <h3 className="font-serif-display text-lg font-semibold text-[#2B2E2C]">
                Add a Special Memory or Inside Joke
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Title (e.g., Our Random 2 AM Talks)"
                  value={newMemoryTitle}
                  onChange={(e) => setNewMemoryTitle(e.target.value)}
                  className="rounded-xl px-4 py-2.5 bg-white border border-[#C6A468]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#5E806B]/40"
                  required
                />
                <input
                  type="text"
                  placeholder="Why it makes you smile..."
                  value={newMemoryDesc}
                  onChange={(e) => setNewMemoryDesc(e.target.value)}
                  className="rounded-xl px-4 py-2.5 bg-white border border-[#C6A468]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#5E806B]/40"
                  required
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#5E806B] hover:bg-[#4F6E5B] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Save Memory Card
                </button>
              </div>
            </form>
          )}

          {/* 2x2 Responsive Grid of Appreciation Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {memories.map((item) => {
              const isHighlighted = flippedCardId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setFlippedCardId(isHighlighted ? null : item.id)}
                  className={`cursor-pointer rounded-3xl p-7 transition-all duration-300 relative overflow-hidden ${
                    isHighlighted
                      ? 'bg-[#F5EDE6] border-2 border-[#C6A468] shadow-lg -translate-y-1'
                      : 'glass-card hover:-translate-y-1 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: `${item.accent}18` }}
                    >
                      {renderMemoryIcon(item.iconType, item.accent)}
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/80 text-[#2B2E2C]/70 border border-[#C6A468]/30">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-serif-display text-xl font-semibold text-[#2B2E2C] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#2B2E2C]/75 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-5 pt-3 border-t border-[#E5D7C4]/60 flex items-center justify-between text-xs">
                    <span className="text-[#5E806B] font-medium">
                      {isHighlighted ? '✨ Highlighted for Ansharah' : 'Tap to spotlight'}
                    </span>
                    <Heart
                      className={`w-4 h-4 transition-transform ${
                        isHighlighted ? 'text-[#C97B73] fill-[#C97B73] scale-110' : 'text-[#C6A468]'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. "MY PEACE PACT" INTERACTIVE TAP-TO-SEAL PROMISES */}
        <section id="pact" className="scroll-mt-24 space-y-7">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.22em] text-[#5E806B] font-semibold">
              Actions Over Words
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#2B2E2C]">
              My Peace Pact With You
            </h2>
            <p className="text-sm text-[#2B2E2C]/70">
              Tap each promise below to stamp it with a gold seal ({sealedCount}/{promises.length} sealed).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {promises.map((promise) => {
              const isSealed = !!sealedPromises[promise.id];
              return (
                <div
                  key={promise.id}
                  onClick={() => togglePromiseSeal(promise.id)}
                  className={`cursor-pointer rounded-3xl p-6 transition-all duration-300 relative overflow-hidden border ${
                    isSealed
                      ? 'bg-[#FFFDF9] border-[#C6A468] shadow-md'
                      : 'glass-card border-[#C6A468]/30 hover:border-[#C6A468]/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5 pr-4">
                      <h3 className="font-serif-display text-lg font-semibold text-[#2B2E2C]">
                        {promise.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#2B2E2C]/70 leading-relaxed">
                        {promise.detail}
                      </p>
                    </div>

                    {/* Interactive Stamp Badge */}
                    <div
                      className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center transition-all ${
                        isSealed
                          ? 'bg-gradient-to-br from-[#C6A468] to-[#A88446] text-white shadow-md animate-stamp'
                          : 'bg-[#F5EDE6] text-[#2B2E2C]/35 border border-dashed border-[#C6A468]'
                      }`}
                    >
                      {isSealed ? <Award className="w-6 h-6" /> : <Stamp className="w-5 h-5" />}
                    </div>
                  </div>

                  <div className="mt-4 text-[11px] font-semibold tracking-wide uppercase">
                    {isSealed ? (
                      <span className="text-[#5E806B]">✓ Gold-Sealed Promise</span>
                    ) : (
                      <span className="text-[#2B2E2C]/45">Tap to seal this promise</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. "CHOOSE YOUR PEACE OFFERING" INTERACTIVE TREAT PASS */}
        <section id="treat" className="scroll-mt-24 space-y-7">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C6A468] font-semibold">
              A Little Sweetener
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#2B2E2C]">
              Choose Your Peace Offering
            </h2>
            <p className="text-sm text-[#2B2E2C]/70">
              Pick whichever treat sounds best right now—it updates your official VIP voucher below.
            </p>
          </div>

          {/* 4 Treat Selector Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {treatOptions.map((option) => {
              const IconComponent = option.icon;
              const active = selectedTreatId === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => setSelectedTreatId(option.id)}
                  className={`p-4 rounded-2xl text-left transition-all duration-300 cursor-pointer border ${
                    active
                      ? 'bg-[#5E806B] text-white border-[#5E806B] shadow-md -translate-y-0.5'
                      : 'glass-card text-[#2B2E2C] border-[#C6A468]/40 hover:bg-[#F5EDE6]'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${
                      active ? 'bg-white/20 text-white' : 'bg-[#F5EDE6] text-[#C97B73]'
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <p className="font-serif-display font-semibold text-base leading-snug">
                    {option.label}
                  </p>
                  <p
                    className={`text-xs mt-1 ${
                      active ? 'text-white/85' : 'text-[#2B2E2C]/65'
                    }`}
                  >
                    {option.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Gold-Bordered Digital Official Forgiveness & Treat Voucher */}
          <div className="max-w-xl mx-auto rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#FFFDF9] via-[#FAF5EE] to-[#F5EDE6] border-2 border-dashed border-[#C6A468] shadow-md relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#C6A468]/35">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C97B73]">
                  <Gift className="w-3.5 h-3.5" />
                  Official Forgiveness & Treat Voucher
                </span>
                <h3 className="font-serif-display text-2xl font-bold text-[#2B2E2C]">
                  {selectedTreat.label}
                </h3>
                <p className="text-xs text-[#2B2E2C]/70">{selectedTreat.subtitle}</p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-white/90 border border-[#C6A468]/50 text-center shrink-0">
                <p className="text-[10px] uppercase tracking-wider text-[#2B2E2C]/50">Pass Code</p>
                <p className="text-xs font-bold text-[#5E806B] tracking-wide">
                  {selectedTreat.code}
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#2B2E2C]/70">
                Valid for: <strong className="text-[#2B2E2C]">Ansharah</strong> • No Expiry Date
              </p>

              <button
                onClick={handleCopyPass}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2B2E2C] hover:bg-[#3F4340] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {copiedPass ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C6A468]" />
                    <span>Pass Details Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Pass Details</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* 7. PLAYFUL FORGIVENESS FINALE */}
        <section className="max-w-2xl mx-auto">
          <div className="glass-card gold-border rounded-[2.25rem] p-8 sm:p-12 text-center relative overflow-hidden">
            {!isForgiven ? (
              <div className="space-y-7">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#5E806B]/15 text-[#5E806B] mx-auto">
                  <RotateCcw className="w-7 h-7" />
                </div>

                <div className="space-y-2.5">
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2B2E2C]">
                    Can we hit reset, Ansharah?
                  </h2>
                  <p className="text-sm sm:text-base text-[#2B2E2C]/75 max-w-md mx-auto leading-relaxed">
                    Zero pressure—just hoping we can leave this behind and go back to laughing like we always do.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                  <button
                    onClick={() => setIsForgiven(true)}
                    style={{
                      transform: `scale(${1 + Math.min(thinkingCount * 0.04, 0.16)})`,
                    }}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#5E806B] hover:bg-[#4F6E5B] text-white font-semibold text-base shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>I Forgive You ✨</span>
                  </button>

                  <button
                    onClick={handleStillThinking}
                    style={{
                      transform: `translate(${currentNudge.x}px, ${currentNudge.y}px)`,
                    }}
                    className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#FFFDF9] hover:bg-[#F5EDE6] text-[#2B2E2C]/85 border border-[#C6A468]/60 font-medium text-sm sm:text-base transition-all duration-300 cursor-pointer"
                  >
                    {thinkingMessages[thinkingCount]}
                  </button>
                </div>

                {thinkingCount > 0 && (
                  <p className="text-xs text-[#C97B73] font-medium animate-fade-up">
                    No rush at all—your {selectedTreat.label} voucher is waiting whenever you say the word 🤍
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-7 animate-fade-up">
                <div className="w-16 h-16 rounded-full bg-[#C97B73]/15 text-[#C97B73] flex items-center justify-center mx-auto animate-gentle-pulse">
                  <Heart className="w-8 h-8 fill-[#C97B73]" />
                </div>

                <div className="space-y-2.5">
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2B2E2C]">
                    Thank You, Ansharah! ✨
                  </h2>
                  <p className="text-sm sm:text-base text-[#2B2E2C]/75 max-w-md mx-auto leading-relaxed">
                    You truly have the biggest heart. Your <strong className="text-[#5E806B]">{selectedTreat.label}</strong> pass is officially unlocked—just send a screenshot or copy the pass whenever you want to claim it!
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={handleCopyPass}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C97B73] hover:bg-[#B86860] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                  >
                    {copiedPass ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedPass ? 'Treat Pass Copied!' : `Claim ${selectedTreat.label}`}</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="px-5 py-3 rounded-2xl bg-[#F5EDE6] hover:bg-[#EADDD0] text-[#2B2E2C]/75 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Replay Celebration
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SUBTLE FOOTER */}
        <footer className="text-center pt-6 pb-4 space-y-2 border-t border-[#C6A468]/30">
          <p className="font-serif-display italic text-base text-[#2B2E2C]/75">
            “Some bonds are far too rare to ever take for granted.”
          </p>
          <p className="text-xs text-[#2B2E2C]/50 tracking-wide">
            Made with warmth, respect & sincerity for Ansharah
          </p>
        </footer>
      </div>
    </div>
  );
}