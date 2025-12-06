
import React, { useState, useEffect, useCallback } from 'react';
import { BankQuestion, Page } from '../types';

interface FlashcardPageProps {
  questions: BankQuestion[];
  onNavigate: (page: Page) => void;
}

const FlashcardPage: React.FC<FlashcardPageProps> = ({ questions, onNavigate }) => {
  const [filteredQuestions, setFilteredQuestions] = useState<BankQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState<'all' | 'Tiếng Anh' | 'Toán học'>('all');
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    let q = questions;
    if (subjectFilter !== 'all') {
        q = questions.filter(item => item.topic === subjectFilter);
    }
    // Shuffle lightly
    q = [...q].sort(() => Math.random() - 0.5).slice(0, 50); // Limit to 50 cards for performance
    setFilteredQuestions(q);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [subjectFilter, questions]);

  const handleNext = useCallback(() => {
    if (animating || filteredQuestions.length === 0) return;
    setAnimating(true);
    setIsFlipped(false);
    // Wait for flip back (0.3s) then slide logic if implemented, 
    // but here we simply change state after a brief pause to ensure front is shown
    setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % filteredQuestions.length);
        setAnimating(false);
    }, 350);
  }, [animating, filteredQuestions.length]);

  const handlePrev = useCallback(() => {
    if (animating || filteredQuestions.length === 0) return;
    setAnimating(true);
    setIsFlipped(false);
    setTimeout(() => {
        setCurrentIndex((prev) => (prev - 1 + filteredQuestions.length) % filteredQuestions.length);
        setAnimating(false);
    }, 350);
  }, [animating, filteredQuestions.length]);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        // Only active if questions exist
        if (filteredQuestions.length === 0) return;

        switch (e.key) {
            case 'ArrowRight':
            case 'ArrowDown':
                e.preventDefault();
                handleNext();
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
                e.preventDefault();
                handlePrev();
                break;
            case ' ':
            case 'Spacebar':
            case 'Enter':
                e.preventDefault();
                setIsFlipped(prev => !prev);
                break;
            default:
                break;
        }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, filteredQuestions.length]);

  const currentCard = filteredQuestions[currentIndex];

  if (filteredQuestions.length === 0) {
      return (
          <div className="flex flex-col items-center justify-center min-h-[400px] bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center page-fade-in">
              <h3 className="text-xl font-bold text-gray-700 dark:text-gray-200">Không tìm thấy thẻ nào.</h3>
              <button onClick={() => onNavigate('home')} className="mt-4 text-blue-600 hover:underline">Quay lại trang chủ</button>
          </div>
      );
  }

  return (
    <div className="flex flex-col items-center max-w-4xl mx-auto min-h-[600px] page-fade-in">
      <div className="w-full flex justify-between items-center mb-6">
          <button onClick={() => onNavigate('home')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 flex items-center gap-2 font-semibold transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Quay lại
          </button>
          <div className="flex bg-white dark:bg-gray-700 rounded-lg p-1 shadow-sm border border-gray-200 dark:border-gray-600">
              <button onClick={() => setSubjectFilter('all')} className={`px-4 py-1 rounded-md text-sm font-medium transition-all duration-300 ${subjectFilter === 'all' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'}`}>Tất cả</button>
              <button onClick={() => setSubjectFilter('Tiếng Anh')} className={`px-4 py-1 rounded-md text-sm font-medium transition-all duration-300 ${subjectFilter === 'Tiếng Anh' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'}`}>Tiếng Anh</button>
              <button onClick={() => setSubjectFilter('Toán học')} className={`px-4 py-1 rounded-md text-sm font-medium transition-all duration-300 ${subjectFilter === 'Toán học' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'}`}>Toán học</button>
          </div>
      </div>

      <div className="relative w-full max-w-lg aspect-[4/3] group perspective-1000 mb-8">
         <div 
            className={`relative w-full h-full flashcard-smooth transform-style-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
            onClick={() => setIsFlipped(!isFlipped)}
         >
            {/* Front Side */}
            <div className="absolute inset-0 w-full h-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border-2 border-blue-100 dark:border-gray-700 flex flex-col items-center justify-center p-8 backface-hidden transition-colors">
                <div className="absolute top-4 left-4 px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 text-xs font-bold rounded-full uppercase tracking-wide">
                    {currentCard.topic} - Lớp {currentCard.grade}
                </div>
                <div className="text-center w-full">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4 leading-relaxed break-words">
                        {currentCard.text}
                    </h3>
                    <p className="text-sm text-gray-400 mt-8 opacity-60">(Nhấn Space để lật, Mũi tên để chuyển)</p>
                </div>
            </div>

            {/* Back Side */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-2xl flex flex-col items-center justify-center p-8 backface-hidden rotate-y-180 border-2 border-blue-500">
                 <h3 className="text-xl font-semibold text-blue-100 mb-2 uppercase tracking-wider">Đáp án</h3>
                 <div className="text-3xl md:text-4xl font-extrabold text-white text-center mb-6 break-words w-full">
                     {currentCard.options[currentCard.answer]}
                 </div>
                 {currentCard.topic === 'Tiếng Anh' && (
                     <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg text-white text-sm shadow-inner">
                        <p className="italic">"Học, học nữa, học mãi"</p>
                     </div>
                 )}
            </div>
         </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-8">
          <button 
            onClick={handlePrev} 
            className="p-4 rounded-full bg-white dark:bg-gray-800 shadow-lg text-gray-600 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 active:scale-95"
            title="Phím mũi tên trái"
          >
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          </button>
          
          <div className="text-xl font-bold text-gray-600 dark:text-gray-300 tabular-nums tracking-widest bg-gray-100 dark:bg-gray-800 px-4 py-1 rounded-full">
              {currentIndex + 1} / {filteredQuestions.length}
          </div>

          <button 
            onClick={handleNext} 
            className="p-4 rounded-full bg-blue-600 shadow-lg shadow-blue-200 dark:shadow-none text-white hover:bg-blue-700 hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 active:scale-95"
            title="Phím mũi tên phải"
          >
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </button>
      </div>
      
      <div className="mt-8 text-gray-500 dark:text-gray-400 text-sm">
          Mẹo: Sử dụng phím <b>Space</b> để lật thẻ, <b>Mũi tên</b> để chuyển thẻ.
      </div>
    </div>
  );
};

export default FlashcardPage;
