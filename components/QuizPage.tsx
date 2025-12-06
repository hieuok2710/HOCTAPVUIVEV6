
import React, { useState, useEffect, useRef } from 'react';
import { QuizState, MascotConfig } from '../types';
import { playStartSound, playSelectSound } from '../services/audioService';
import { getExplanationForQuestion } from '../services/geminiService';
import Mascot from './common/Mascot';

interface QuizPageProps {
  quizState: QuizState;
  onAnswerSelect: (questionIndex: number, answerIndex: number) => void;
  onNavigateQuestion: (newIndex: number) => void;
  onSubmitQuiz: () => void;
  onQuizReady: () => void;
  onToggleBookmark: (questionId: string) => void;
  bookmarkedIds: string[];
  mascotConfig?: MascotConfig;
}

const MathIcon = () => (
    <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25v-.008Zm2.25-4.5h.008v.008H10.5v-.008Zm0 2.25h.008v.008H10.5v-.008Zm0 2.25h.008v.008H10.5v-.008Zm2.25-4.5h.008v.008H12.75v-.008Zm0 2.25h.008v.008H12.75v-.008Zm2.25-4.5h.008v.008H15v-.008Zm0 2.25h.008v.008H15v-.008Zm0 2.25h.008v.008H15v-.008ZM4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
    </svg>
);
const EnglishIcon = () => (
    <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m10.5 21 5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 0 1 6-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 0 1-3.827-5.802" />
    </svg>
);
const TopicIcon: React.FC<{ topic: string }> = ({ topic }) => {
  const lowerTopic = topic.toLowerCase();
  if (lowerTopic.includes('toán')) {
    return <MathIcon />;
  }
  if (lowerTopic.includes('english') || lowerTopic.includes('tiếng anh')) {
    return <EnglishIcon />;
  }
  return null;
};

const Scratchpad: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [color, setColor] = useState('#2563eb'); 
    const [lineWidth, setLineWidth] = useState(3);
    const [tool, setTool] = useState<'pen' | 'eraser'>('pen');

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const resize = () => {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            };
            resize();
            window.addEventListener('resize', resize);
            return () => window.removeEventListener('resize', resize);
        }
    }, []);

    const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        setIsDrawing(true);
        const { x, y } = getPos(e, canvas);
        ctx.beginPath();
        ctx.moveTo(x, y);
        
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color; 
        if (tool === 'eraser') {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.lineWidth = 20;
        } else {
            ctx.globalCompositeOperation = 'source-over';
            ctx.lineWidth = lineWidth;
        }
    };

    const draw = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDrawing) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const { x, y } = getPos(e, canvas);
        ctx.lineTo(x, y);
        ctx.stroke();
    };

    const stopDrawing = () => {
        setIsDrawing(false);
    };

    const getPos = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
        const rect = canvas.getBoundingClientRect();
        let clientX, clientY;
        
        if ('touches' in e) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = (e as React.MouseEvent).clientX;
            clientY = (e as React.MouseEvent).clientY;
        }
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext('2d');
            if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    };

    return (
        <div className={`fixed inset-0 z-50 ${isOpen ? 'visible' : 'invisible'}`}>
            <canvas
                ref={canvasRef}
                className="w-full h-full cursor-crosshair bg-black/5 backdrop-blur-[1px]"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
            />

            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 bg-white border border-gray-300 shadow-xl rounded-full px-4 py-2 flex items-center gap-4 pointer-events-auto">
                <div className="flex items-center gap-2 border-r border-gray-300 pr-4">
                    <button 
                        onClick={() => setTool('pen')} 
                        className={`p-2 rounded-full ${tool === 'pen' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
                        title="Bút viết"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                    </button>
                    <input 
                        type="color" 
                        value={color} 
                        onChange={(e) => { setColor(e.target.value); setTool('pen'); }}
                        className="w-8 h-8 rounded-full overflow-hidden cursor-pointer border-0 p-0"
                    />
                </div>
                
                <button 
                    onClick={() => setTool('eraser')} 
                    className={`p-2 rounded-full ${tool === 'eraser' ? 'bg-gray-200 text-gray-800' : 'hover:bg-gray-100'}`}
                    title="Tẩy"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>

                <button onClick={clearCanvas} className="p-2 hover:bg-red-50 text-red-500 rounded-full" title="Xóa tất cả">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                </button>
                
                <div className="border-l border-gray-300 pl-4">
                    <button onClick={onClose} className="bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-bold hover:bg-gray-700 shadow-md">
                        Đóng Nháp
                    </button>
                </div>
            </div>
        </div>
    );
};

const Lightbox: React.FC<{ src: string; onClose: () => void }> = ({ src, onClose }) => {
    return (
        <div 
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out animate-fade-in-up"
            onClick={onClose}
        >
            <img 
                src={src} 
                alt="Zoomed question" 
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
            <button onClick={onClose} className="absolute top-4 right-4 text-white p-2 bg-white/20 rounded-full hover:bg-white/40">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        </div>
    );
};

const QuizPage: React.FC<QuizPageProps> = ({ quizState, onAnswerSelect, onNavigateQuestion, onSubmitQuiz, onQuizReady, onToggleBookmark, bookmarkedIds, mascotConfig = { type: 'dino' } }) => {
  const { questions, answers, currentIndex, timeRemaining, mode, subject, startTime, level } = quizState;
  const currentQuestion = questions[currentIndex];
  
  const [isPracticeAnswered, setIsPracticeAnswered] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [animatedOption, setAnimatedOption] = useState<number | null>(null);
  const [showTimesUpModal, setShowTimesUpModal] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoadingExplanation, setIsLoadingExplanation] = useState(false);
  
  const prevIndexRef = useRef(currentIndex);
  const animationClassRef = useRef('page-fade-in');
  const isBookmarked = currentQuestion.id && bookmarkedIds.includes(currentQuestion.id);

  if (currentIndex !== prevIndexRef.current) {
      animationClassRef.current = currentIndex > prevIndexRef.current 
          ? 'slide-in-right' 
          : 'slide-in-left';
      
      prevIndexRef.current = currentIndex;
  }
  const animationClass = animationClassRef.current;

  const [showScratchpad, setShowScratchpad] = useState(false);

  useEffect(() => {
    if (timeRemaining <= 0 && !showTimesUpModal) {
      setShowTimesUpModal(true);
      const submissionTimer = setTimeout(() => {
        onSubmitQuiz();
      }, 3000);
      return () => clearTimeout(submissionTimer);
    }
  }, [timeRemaining, onSubmitQuiz, showTimesUpModal]);

  useEffect(() => {
    if (startTime === null) {
      if (countdown > 0) {
        const timerId = setTimeout(() => setCountdown(c => c - 1), 1000);
        return () => clearTimeout(timerId);
      } else {
        playStartSound();
        onQuizReady();
      }
    }
  }, [countdown, startTime, onQuizReady]);

  useEffect(() => {
    setIsPracticeAnswered(answers[currentIndex] !== null);
    setExplanation(null); 
  }, [currentIndex, answers]);

  const handleOptionClick = (optionIndex: number) => {
    if (mode === 'practice' && isPracticeAnswered) {
      return;
    }
    
    playSelectSound();
    setAnimatedOption(optionIndex);
    
    onAnswerSelect(currentIndex, optionIndex);

    if (mode === 'practice') {
      setIsPracticeAnswered(true);
    }
    
    setTimeout(() => {
        setAnimatedOption(null);
    }, 200);
  };
  
  const handleGetExplanation = async () => {
      if (explanation) return;
      setIsLoadingExplanation(true);
      try {
          const text = await getExplanationForQuestion(currentQuestion, level);
          setExplanation(text);
      } catch (error) {
          setExplanation("Có lỗi xảy ra khi tải lời giải.");
      } finally {
          setIsLoadingExplanation(false);
      }
  };

  const formatTime = (seconds: number) => {
    if (seconds < 0) seconds = 0;
    const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${minutes}:${secs}`;
  };

  const optionBaseClasses = 'group w-full text-left px-4 py-3 rounded-2xl text-lg transition-all duration-200 border-2 font-bold flex items-center gap-3 shadow-sm hover:shadow-md min-h-[64px] relative overflow-hidden active:scale-[0.98]';
  
  const optionColors = [
    'bg-sky-50 border-sky-200 hover:border-sky-400 hover:bg-sky-100 text-sky-900',
    'bg-emerald-50 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-100 text-emerald-900',
    'bg-amber-50 border-amber-200 hover:border-amber-400 hover:bg-amber-100 text-amber-900',
    'bg-rose-50 border-rose-200 hover:border-rose-400 hover:bg-rose-100 text-rose-900',
  ];
  const selectedOptionColors = [
      'ring-2 ring-offset-2 ring-sky-400 bg-sky-600 border-sky-700 text-white',
      'ring-2 ring-offset-2 ring-emerald-400 bg-emerald-600 border-emerald-700 text-white',
      'ring-2 ring-offset-2 ring-amber-400 bg-amber-600 border-amber-700 text-white',
      'ring-2 ring-offset-2 ring-rose-400 bg-rose-600 border-rose-700 text-white',
  ];
  
  if (startTime === null) {
    return (
        <div className="bg-white border-2 border-gray-200 rounded-3xl shadow-2xl p-12 flex flex-col items-center justify-center min-h-[600px]">
            <p className="text-5xl font-black text-gray-700 mb-8">Chuẩn bị...</p>
            <div key={countdown} className="countdown-number text-[12rem] font-black text-blue-600 leading-none drop-shadow-lg">
                {countdown}
            </div>
            <p className="text-3xl text-gray-600 mt-10 font-extrabold">Bài thi sẽ bắt đầu ngay!</p>
        </div>
    );
  }

  return (
    <div className="bg-white border-2 border-gray-200 rounded-3xl shadow-2xl p-4 md:p-8 relative">
      <div className="hidden lg:block absolute top-48 right-6 z-30 w-24 h-32 pointer-events-none">
          <Mascot 
            config={mascotConfig}
            className="w-full h-full"
            speechText="Các bạn hãy cố gắng hết mình nhé! 🚀"
            bubblePosition="left"
          />
      </div>
      <Scratchpad isOpen={showScratchpad} onClose={() => setShowScratchpad(false)} />

       {showTimesUpModal && (
        <div className="absolute inset-0 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center z-40 page-fade-in rounded-3xl">
          <div className="text-center p-10">
            <div className="w-40 h-40 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
              <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h2 className="text-5xl font-black text-red-600 mb-6">Hết Giờ!</h2>
            <p className="text-2xl font-bold text-gray-800">Thời gian làm bài đã kết thúc.</p>
            <p className="text-xl text-gray-600 mt-4 font-medium">Bài làm của bạn sẽ được nộp tự động...</p>
          </div>
        </div>
      )}
      
      {zoomedImage && <Lightbox src={zoomedImage} onClose={() => setZoomedImage(null)} />}

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 pb-4 border-b-2 border-gray-100">
        <div className="flex items-center gap-4 mb-2 md:mb-0">
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 uppercase tracking-tight">{mode === 'test' ? `Bài Thi Lớp ${quizState.level}` : `Luyện tập Lớp ${quizState.level}`}</h3>
             <button 
                onClick={() => setShowScratchpad(true)}
                className="flex items-center gap-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-900 px-4 py-2 rounded-xl transition font-bold border-2 border-yellow-300 shadow-sm"
                title="Mở bảng nháp"
             >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                <span className="hidden sm:inline text-base">Nháp</span>
            </button>
        </div>
        
        <div className={`text-2xl font-black flex items-center gap-3 px-4 py-2 rounded-xl shadow-inner transition-colors ${timeRemaining <= 60 ? 'text-red-600 bg-red-50 border-2 border-red-200 animate-pulse' : 'text-blue-700 bg-blue-50 border-2 border-blue-200'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>{formatTime(timeRemaining)}</span>
        </div>
      </div>
      
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-center gap-2 p-3 bg-gray-50 rounded-2xl border-2 border-gray-100 max-h-32 overflow-y-auto">
          {questions.map((_, index) => {
            const isAnswered = answers[index] !== null;
            const isCurrent = index === currentIndex;
            
            let buttonClasses = 'w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg font-bold text-sm md:text-base transition-all duration-200 border-2';

            if (isCurrent) {
              buttonClasses += ' bg-blue-600 text-white border-blue-800 scale-110 shadow-lg ring-2 ring-blue-300';
            } else if (isAnswered) {
              buttonClasses += ' bg-green-100 text-green-800 border-green-300 hover:bg-green-200';
            } else {
              buttonClasses += ' bg-white text-gray-600 border-gray-300 hover:bg-gray-200 hover:border-gray-400';
            }
            
            return (
              <button key={index} onClick={() => onNavigateQuestion(index)} className={buttonClasses}>
                {index + 1}
              </button>
            );
          })}
        </div>
      </div>

      {currentQuestion && (
        <>
          <div key={currentIndex} id="question-container" className={`mb-8 ${animationClass}`}>
            <div className="flex justify-between items-center mb-2">
                 <div className="text-base font-bold text-blue-700 flex items-center bg-blue-100 px-3 py-1 rounded-lg inline-block border border-blue-200">
                  <TopicIcon topic={currentQuestion.topic} />
                  <span>{currentQuestion.topic}</span>
                </div>
                <button 
                    onClick={() => currentQuestion.id && onToggleBookmark(currentQuestion.id)}
                    className={`p-2 rounded-full transition-all transform hover:scale-110 ${isBookmarked ? 'text-yellow-400 bg-yellow-50' : 'text-gray-300 hover:text-yellow-400 bg-gray-50'}`}
                    title={isBookmarked ? "Đã lưu vào sổ tay" : "Lưu câu hỏi này"}
                >
                    <svg className="w-6 h-6" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
                </button>
            </div>
            
            <div className="flex items-start gap-4 mb-6 mt-2">
                 <h4 className="text-2xl md:text-3xl font-extrabold text-gray-900 flex-grow leading-tight" id="question-text">
                    <span className="text-blue-600 mr-2">Câu {currentIndex + 1}:</span>
                    {currentQuestion.text}
                 </h4>
            </div>

            {currentQuestion.imageUrl && (
                <div className="mb-6 flex justify-center">
                    <img 
                        src={currentQuestion.imageUrl} 
                        alt="Question Illustration" 
                        className="max-h-60 rounded-xl shadow-md cursor-zoom-in border-4 border-gray-100"
                        onClick={() => setZoomedImage(currentQuestion.imageUrl || null)}
                    />
                </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {currentQuestion.options.map((option, index) => {
                const isSelected = answers[currentIndex] === index;
                const isCorrect = currentQuestion.answer === index;
                
                let buttonStyle = optionBaseClasses;
                let icon = null;

                if (mode === 'practice' && isPracticeAnswered) {
                    if (isCorrect) {
                        buttonStyle += ' bg-green-600 text-white border-green-700 shadow-md'; 
                        icon = <svg className="w-5 h-5 ml-auto flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>;
                    } else if (isSelected) {
                         buttonStyle += ' bg-red-600 text-white border-red-700 shadow-md';
                         icon = <svg className="w-5 h-5 ml-auto flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path></svg>;
                    } else {
                         buttonStyle += ' opacity-50 bg-gray-100 border-gray-200 text-gray-400';
                    }
                } else {
                    if (isSelected) {
                        buttonStyle += ` ${selectedOptionColors[index % 4]} shadow-lg`;
                    } else {
                        buttonStyle += ` ${optionColors[index % 4]}`;
                    }
                }
                
                if (animatedOption === index) {
                    buttonStyle += ' answer-pop';
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(index)}
                    className={buttonStyle}
                    disabled={mode === 'practice' && isPracticeAnswered}
                  >
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 text-base font-black border-2 flex-shrink-0 ${isSelected || (mode === 'practice' && isPracticeAnswered && isCorrect) ? 'bg-white/20 border-white/40' : 'bg-white/50 border-black/5'}`}>
                        {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-grow font-bold leading-snug">{option}</span>
                    {icon}
                  </button>
                );
              })}
            </div>

            {mode === 'practice' && isPracticeAnswered && (
                <div className="mt-6 animate-fade-in-up">
                     {!explanation ? (
                        <button 
                            onClick={handleGetExplanation}
                            disabled={isLoadingExplanation}
                            className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-3 text-lg"
                        >
                            {isLoadingExplanation ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Đang hỏi Gia sư AI...
                                </>
                            ) : (
                                <>
                                    <span className="text-xl">💡</span>
                                    Giải thích chi tiết với AI
                                </>
                            )}
                        </button>
                     ) : (
                        <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-4 relative shadow-md">
                            <div className="absolute -top-3 left-6 bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-bold border border-purple-200 flex items-center gap-1">
                                🤖 Gia sư AI
                            </div>
                            <p className="text-gray-800 text-base leading-relaxed mt-2 font-medium">
                                {explanation}
                            </p>
                        </div>
                     )}
                </div>
            )}
          </div>

          <div className="flex justify-between mt-6 pt-4 border-t-2 border-gray-100">
            <button
              onClick={() => onNavigateQuestion(currentIndex - 1)}
              disabled={currentIndex === 0}
              className={`flex items-center px-6 py-3 rounded-xl text-lg font-bold transition-all ${currentIndex === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300 text-gray-800 hover:-translate-x-1'}`}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"></path></svg>
              Câu Trước
            </button>

            {currentIndex === questions.length - 1 ? (
               <button
                onClick={onSubmitQuiz}
                className="flex items-center px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-black text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 animate-pulse"
              >
                NỘP BÀI
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </button>
            ) : (
              <button
                onClick={() => onNavigateQuestion(currentIndex + 1)}
                className="flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-md hover:shadow-lg transition-all hover:translate-x-1"
              >
                Câu Tiếp
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default QuizPage;
