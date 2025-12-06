
let audioContext: AudioContext | null = null;

// Initialize AudioContext on first user interaction if possible, or lazily.
const getAudioContext = (): AudioContext | null => {
    if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume();
    }
    if (!audioContext) {
        try {
            // Check for window to support SSR environments, although not strictly necessary here.
            if (typeof window !== 'undefined' && (window.AudioContext || (window as any).webkitAudioContext)) {
                audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
            }
        } catch (e) {
            console.error("Web Audio API is not supported in this browser.", e);
            return null;
        }
    }
    return audioContext;
};

// A helper to play a single note with a nice envelope to prevent harsh clicks
const playNote = (frequency: number, startTime: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.3) => {
    const ctx = getAudioContext();
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startTime);

    // Attack-Decay envelope for a smoother sound
    gainNode.gain.setValueAtTime(0, startTime);
    gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, startTime + duration);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
};

/**
 * Plays a short, sharp "tick" sound for user selection.
 * This function also handles resuming the AudioContext if it was suspended.
 */
export const playSelectSound = () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    // On some browsers, the AudioContext starts in a suspended state
    // and must be resumed by a user gesture.
    if (ctx.state === 'suspended') {
        ctx.resume();
    }
    playNote(880, ctx.currentTime, 0.1, 'triangle', 0.2);
};

/**
 * Plays an ascending three-note chime to indicate the start of the quiz.
 */
export const playStartSound = () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
        ctx.resume();
    }

    const now = ctx.currentTime;
    playNote(523.25, now, 0.1, 'sine'); // C5
    playNote(659.25, now + 0.1, 0.1, 'sine'); // E5
    playNote(783.99, now + 0.2, 0.15, 'sine'); // G5
};
