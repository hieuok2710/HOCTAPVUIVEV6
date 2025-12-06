
import React, { useState } from 'react';
import { QuizState, Page } from '../types';
import { getExplanationForQuestion } from '../services/geminiService';

interface ReviewPageProps {
  quizState: QuizState;
  onNavigate: (page: Page) => void;
}

// --- Topic Icons ---
const MathIcon = () => (
    <svg className="w-6 h-6 mr-2 text-purple-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25v-.008Zm2.25-4.5h.008v.008H10.5v-.008Zm0 2.25h.008v.008H10.5v-.008Zm0 2.25h.008v.008H10.5v-.008Zm2.25-4.5h.008v.008H12.75v-.008Zm0 2.25h.008v.008H12.75v-.008Zm2.25-4.5h.008v.008H15v-.008Zm0 2.25h.008v.008H15v-.008Zm0 2.25h.008v.008H15v-.008ZM4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
    </svg>
);
const EnglishIcon = () => (
    <svg className="w-6 h-6 mr-2 text-purple-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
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
// --- End Topic Icons ---

const CorrectIcon = () => (
    <svg className="w-8 h-8 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
);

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
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        </div>
    );
};

const AIExplanationBox: React.FC<{ question: any, level: number }> = ({ question, level }) => {
    const [explanation, setExplanation] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleLoad = async () => {
        if (explanation) return;
        setIsLoading(true);
        try {
            const text = await getExplanationForQuestion(question, level);
            setExplanation(text);
        } catch (e) {
            setExplanation("Không thể tải lời giải.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="mt-5">
            {!explanation ? (
                 <button 
                    onClick={handleLoad}
                    disabled={isLoading}
                    className="text-base font-bold text-purple-600 hover:text-purple-800 hover:bg-purple-50 px-4 py-2 rounded-xl transition flex items-center gap-2 border-2 border-purple-100 w-full sm:w-auto justify-center"
                 >
                    {isLoading ? (
                         <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    ) : (
                        <>
                            <span className="text-xl">🧠</span>
                            Tại sao đáp án này đúng? (Hỏi AI)
                        </>
                    )}
                 </button>
            ) : (
                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-5 rounded-2xl border border-purple-200 text-base text-gray-800 animate-fade-in-up relative shadow-sm">
                    <div className="absolute -top-3 left-6 bg-purple-600 text-white px-3 py-0.5 rounded-full text-xs font-bold shadow-sm">
                        Gia sư AI trả lời
                    </div>
                    <p className="font-medium leading-relaxed mt-1">{explanation}</p>
                </div>
            )}
        </div>
    );
};

const ReviewPage: React.FC<ReviewPageProps> = ({ quizState, onNavigate }) => {
  const { level, questions } = quizState;
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  return (
    <div className="bg-white border-2 border-gray-200 rounded-3xl shadow-2xl p-6 md:p-10 max-w-none">
      {zoomedImage && <Lightbox src={zoomedImage} onClose={() => setZoomedImage(null)} />}
      
      <h3 className="text-4xl font-black text-center mb-10 text-gray-900 uppercase tracking-tight">Đáp Án Chi Tiết (Lớp {level})</h3>
      <div className="space-y-10 max-w-none mx-auto">
        {questions.map((q, i) => {
          return (
            <div key={i} className="bg-white border-2 border-gray-200 rounded-2xl shadow-lg overflow-hidden transition-all hover:shadow-xl">
                <div className="p-5 bg-gray-50 border-b border-gray-200">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center">
                            <h4 className="text-xl font-black text-gray-800">
                                Câu {i + 1}
                            </h4>
                            <div className="ml-4 flex items-center text-lg font-bold text-purple-700 bg-purple-100 px-3 py-1 rounded-lg">
                                <TopicIcon topic={q.topic} />
                                <span>{q.topic}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-8">
                    {q.imageUrl && (
                        <div className="mb-6 flex justify-center relative group">
                            <img 
                                src={q.imageUrl} 
                                alt="Minh họa" 
                                className="max-h-72 rounded-xl shadow-md cursor-zoom-in border-2 border-gray-200" 
                                onClick={() => setZoomedImage(q.imageUrl || null)}
                            />
                        </div>
                    )}
                    <p className="mb-8 text-gray-900 text-2xl font-bold leading-snug">{q.text}</p>
                    
                    <div className="space-y-4">
                        {q.options.map((option, j) => {
                            let optionClasses = 'flex items-center w-full text-left p-4 rounded-xl text-lg border-2 disabled:opacity-100 disabled:cursor-default transition-colors';
                            let icon = null;

                            if (j === q.answer) {
                                optionClasses += ' bg-green-100 border-green-500 text-green-900 font-bold ring-2 ring-green-300 shadow-md';
                                icon = <CorrectIcon />;
                            } else {
                                optionClasses += ' bg-gray-50 border-gray-200 text-gray-500';
                            }

                            return (
                                <button key={j} disabled className={optionClasses}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 text-lg font-black border-2 ${j === q.answer ? 'bg-green-500 text-white border-green-600' : 'bg-white border-gray-300'}`}>
                                        {String.fromCharCode(65 + j)}
                                    </div>
                                    <div className="flex-grow font-medium">
                                        {option}
                                    </div>
                                    {icon && <div className="ml-3">{icon}</div>}
                                </button>
                            );
                        })}
                    </div>
                    
                    <AIExplanationBox question={q} level={level} />
                </div>
            </div>
          );
        })}
      </div>
      <div className="text-center mt-12">
        <button onClick={() => onNavigate('results')} className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-10 rounded-xl transition shadow-lg text-xl transform hover:scale-105">Quay lại Kết Quả</button>
      </div>
    </div>
  );
};

export default ReviewPage;
