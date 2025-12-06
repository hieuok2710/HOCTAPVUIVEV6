
import React from 'react';
import { MascotConfig } from '../../types';

interface MascotProps {
  config: MascotConfig;
  className?: string; // Helper for wrapper sizing/positioning
  speechText?: React.ReactNode; // Optional speech bubble content
  bubblePosition?: 'left' | 'right' | 'top-left' | 'top-right';
}

const DinoSVG = () => (
    <svg viewBox="0 0 200 220" className="w-full h-full drop-shadow-lg">
        {/* Tail */}
        <path d="M 40 160 Q 10 180 30 200" stroke="#16a34a" strokeWidth="12" fill="none" strokeLinecap="round" />
        {/* Body */}
        <path d="M 60 120 Q 50 200 100 200 Q 150 200 140 120" fill="#22c55e" stroke="#16a34a" strokeWidth="4" />
        <ellipse cx="100" cy="140" rx="35" ry="30" fill="#86efac" opacity="0.6" />
        {/* Head */}
        <path d="M 70 60 Q 60 130 130 130 Q 160 130 160 80 Q 160 40 110 40 Q 80 40 70 60" fill="#22c55e" stroke="#16a34a" strokeWidth="4" />
        {/* Spikes */}
        <path d="M 75 50 L 65 30 L 85 45 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
        <path d="M 95 40 L 95 20 L 105 40 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
        <path d="M 120 45 L 130 25 L 130 45 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
        {/* Eyes */}
        <g className="animate-blink">
            <circle cx="95" cy="80" r="12" fill="white" />
            <circle cx="95" cy="80" r="5" fill="#1e293b" />
            <circle cx="125" cy="80" r="12" fill="white" />
            <circle cx="125" cy="80" r="5" fill="#1e293b" />
        </g>
        {/* Cheeks */}
        <circle cx="85" cy="100" r="6" fill="#fca5a5" opacity="0.8" />
        <circle cx="135" cy="100" r="6" fill="#fca5a5" opacity="0.8" />
        {/* Smile */}
        <path d="M 100 100 Q 110 110 120 100" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Arms */}
        <path d="M 65 140 Q 40 150 50 160" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M 135 140 Q 160 150 150 160" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" fill="none" />
        {/* Feet */}
        <path d="M 80 200 L 80 215" stroke="#15803d" strokeWidth="8" strokeLinecap="round" />
        <path d="M 120 200 L 120 215" stroke="#15803d" strokeWidth="8" strokeLinecap="round" />
    </svg>
);

const RobotSVG = () => (
    <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-lg">
        {/* Antenna */}
        <line x1="50" y1="20" x2="50" y2="10" stroke="#3b82f6" strokeWidth="3" />
        <circle cx="50" cy="10" r="4" fill="#ef4444" className="animate-pulse" />
        {/* Head */}
        <rect x="25" y="20" width="50" height="40" rx="10" fill="#fff" stroke="#3b82f6" strokeWidth="3" />
        {/* Face Screen */}
        <rect x="30" y="28" width="40" height="24" rx="5" fill="#1e293b" />
        {/* Eyes (Blinking) */}
        <g className="animate-blink">
            <circle cx="40" cy="40" r="4" fill="#06b6d4" />
            <circle cx="60" cy="40" r="4" fill="#06b6d4" />
        </g>
        {/* Mouth */}
        <path d="M 45 45 Q 50 48 55 45" stroke="#06b6d4" strokeWidth="2" fill="none" />
        {/* Ears */}
        <rect x="20" y="35" width="5" height="10" rx="2" fill="#94a3b8" />
        <rect x="75" y="35" width="5" height="10" rx="2" fill="#94a3b8" />
        {/* Body */}
        <path d="M 30 65 L 70 65 L 75 100 L 25 100 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="2" />
        {/* Chest Detail */}
        <circle cx="50" cy="80" r="8" fill="#fff" opacity="0.8" />
        <path d="M 46 80 L 54 80 M 50 76 L 50 84" stroke="#3b82f6" strokeWidth="2" />
        {/* Arms */}
        <path d="M 30 70 Q 15 80 20 95" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 70 70 Q 85 80 80 95" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
);

const OwlSVG = () => (
    <svg viewBox="0 0 120 140" className="w-full h-full drop-shadow-lg">
        {/* Body */}
        <ellipse cx="60" cy="80" rx="45" ry="50" fill="#a855f7" stroke="#7e22ce" strokeWidth="3" />
        {/* Belly */}
        <ellipse cx="60" cy="90" rx="30" ry="35" fill="#e9d5ff" />
        {/* Feathers */}
        <path d="M 45 90 Q 60 100 75 90" stroke="#c084fc" strokeWidth="2" fill="none" />
        <path d="M 45 100 Q 60 110 75 100" stroke="#c084fc" strokeWidth="2" fill="none" />
        <path d="M 50 80 Q 60 90 70 80" stroke="#c084fc" strokeWidth="2" fill="none" />
        {/* Head area hidden merge */}
        {/* Eyes Container */}
        <circle cx="45" cy="50" r="18" fill="#fff" stroke="#7e22ce" strokeWidth="2" />
        <circle cx="75" cy="50" r="18" fill="#fff" stroke="#7e22ce" strokeWidth="2" />
        {/* Pupils */}
        <g className="animate-blink">
            <circle cx="45" cy="50" r="6" fill="#1e293b" />
            <circle cx="75" cy="50" r="6" fill="#1e293b" />
            <circle cx="47" cy="48" r="2" fill="white" />
            <circle cx="77" cy="48" r="2" fill="white" />
        </g>
        {/* Beak */}
        <path d="M 55 60 L 65 60 L 60 70 Z" fill="#f59e0b" stroke="#d97706" strokeWidth="1" />
        {/* Ears/Tufts */}
        <path d="M 25 35 L 35 15 L 45 30" fill="#a855f7" stroke="#7e22ce" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 75 30 L 85 15 L 95 35" fill="#a855f7" stroke="#7e22ce" strokeWidth="2" strokeLinejoin="round" />
        {/* Wings */}
        <path d="M 15 70 Q 5 90 20 110" fill="#9333ea" stroke="#7e22ce" strokeWidth="2" />
        <path d="M 105 70 Q 115 90 100 110" fill="#9333ea" stroke="#7e22ce" strokeWidth="2" />
        {/* Feet */}
        <path d="M 45 130 L 45 135 M 40 130 L 38 135 M 50 130 L 52 135" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        <path d="M 75 130 L 75 135 M 70 130 L 68 135 M 80 130 L 82 135" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        {/* Glasses */}
        <path d="M 27 50 A 18 18 0 0 1 63 50 M 63 50 L 57 50 M 63 50 A 18 18 0 0 1 93 50" stroke="#1e293b" strokeWidth="2" fill="none" />
        <line x1="15" y1="50" x2="27" y2="50" stroke="#1e293b" strokeWidth="2" />
        <line x1="93" y1="50" x2="105" y2="50" stroke="#1e293b" strokeWidth="2" />
    </svg>
);

const Mascot: React.FC<MascotProps> = ({ config, className = '', speechText, bubblePosition = 'right' }) => {
  let MascotContent;

  switch (config.type) {
    case 'robot':
      MascotContent = <RobotSVG />;
      break;
    case 'owl':
      MascotContent = <OwlSVG />;
      break;
    case 'custom':
      MascotContent = config.customUrl ? (
        <img 
            src={config.customUrl} 
            alt="Custom Mascot" 
            className="w-full h-full object-contain filter drop-shadow-lg" 
        />
      ) : <DinoSVG />; // Fallback
      break;
    case 'dino':
    default:
      MascotContent = <DinoSVG />;
      break;
  }

  // Determine Bubble Positioning
  let bubbleClasses = 'absolute bg-white dark:bg-gray-800 p-3 rounded-2xl shadow-xl border-2 border-blue-500 dark:border-blue-400 transform transition-transform duration-300 scale-100 z-50 text-center min-w-[150px]';
  
  switch(bubblePosition) {
      case 'left':
          bubbleClasses += ' top-0 right-full mr-4 rounded-tr-none origin-top-right';
          break;
      case 'right':
          bubbleClasses += ' top-0 left-full ml-4 rounded-tl-none origin-top-left';
          break;
      case 'top-left':
          bubbleClasses += ' bottom-full right-0 mb-4 rounded-br-none origin-bottom-right';
          break;
      case 'top-right':
      default:
          bubbleClasses += ' bottom-full left-0 mb-4 rounded-bl-none origin-bottom-left';
          break;
  }

  return (
    <div className={`relative animate-float group pointer-events-auto ${className}`}>
      {speechText && (
        <div className={bubbleClasses}>
            <div className="text-sm font-bold text-gray-800 dark:text-white leading-tight">
                {speechText}
            </div>
        </div>
      )}
      <div className="w-full h-full hover:scale-105 transition-transform duration-300">
        {MascotContent}
      </div>
    </div>
  );
};

export default Mascot;
