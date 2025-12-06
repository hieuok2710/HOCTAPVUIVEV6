
import React, { useState, useEffect } from 'react';
import { User, QuizMode, QuizSubject, Page, BankQuestion, MascotConfig } from '../types';
import LazyImage from './common/LazyImage';
import { SHOP_ITEMS } from '../services/shopData';
import { generateGrade9MathQuestions } from '../services/mockQuestions';
import Mascot from './common/Mascot';

interface HomePageProps {
  user: User | null;
  onStartQuiz: (level: number, mode: QuizMode, subject: QuizSubject) => void;
  galleryImages: string[];
  onNavigate: (page: Page) => void;
  mascotConfig?: MascotConfig;
}

const LevelButton: React.FC<{ level: number; onClick: (level: number) => void; className: string; }> = ({ level, onClick, className }) => (
  <button
    onClick={() => onClick(level)}
    className={`quiz-level-btn text-white font-black py-5 px-2 rounded-2xl text-2xl md:text-3xl transition-all transform hover:scale-105 hover:shadow-xl shadow-md w-full border-b-8 border-black/20 active:border-b-0 active:translate-y-2 ${className}`}
  >
    Lớp {level}
  </button>
);

const QuizSetupModal: React.FC<{
  level: number;
  onClose: () => void;
  onStart: (mode: QuizMode, subject: QuizSubject) => void;
}> = ({ level, onClose, onStart }) => {
  const [mode, setMode] = useState<QuizMode>('test');
  const [subject, setSubject] = useState<QuizSubject>('Tổng hợp');

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl text-gray-900 dark:text-white w-full max-w-xl border-2 border-gray-200 dark:border-gray-700 p-8 transform transition-all animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-4xl font-black text-center text-blue-600 dark:text-blue-400 mb-2 uppercase tracking-wide">Tùy Chọn Bài Thi</h3>
        <p className="text-center text-2xl font-bold text-gray-500 dark:text-gray-400 mb-8">Lớp {level}</p>

        <div className="space-y-8">
          <div>
            <label className="block text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">1. Chọn chế độ:</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button onClick={() => setMode('test')} className={`p-6 rounded-2xl border-4 text-left transition-all ${mode === 'test' ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500 ring-2 ring-blue-400' : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-blue-400'}`}>
                <h4 className="font-black text-xl text-gray-900 dark:text-white mb-1">Kiểm tra ⏱️</h4>
                <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">Làm bài tính giờ và xem điểm cuối bài.</p>
              </button>
              <button onClick={() => setMode('practice')} className={`p-6 rounded-2xl border-4 text-left transition-all ${mode === 'practice' ? 'bg-green-50 dark:bg-green-900/30 border-green-500 ring-2 ring-green-400' : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-green-400'}`}>
                <h4 className="font-black text-xl text-gray-900 dark:text-white mb-1">Luyện tập 💡</h4>
                <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">Xem giải thích chi tiết từ Gia sư AI.</p>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">2. Chọn môn học:</label>
            <div className="space-y-3">
              {(['Tổng hợp', 'Toán học', 'Tiếng Anh'] as QuizSubject[]).map(s => (
                <button key={s} onClick={() => setSubject(s)} className={`w-full flex items-center p-4 rounded-2xl border-4 transition-all ${subject === s ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500' : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'}`}>
                  <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${subject === s ? 'border-blue-500 bg-blue-500' : 'border-gray-400'}`}>
                    {subject === s && <div className="w-3 h-3 bg-white rounded-full"></div>}
                  </div>
                  <span className="font-bold text-xl">{s}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-10 pt-6 border-t-2 border-gray-100 dark:border-gray-700">
          <button onClick={onClose} className="bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white font-bold py-4 px-8 rounded-xl transition text-xl">Hủy</button>
          <button onClick={() => onStart(mode, subject)} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-xl transition shadow-lg text-xl transform hover:scale-105">Bắt đầu</button>
        </div>
      </div>
    </div>
  );
};

const newsItems = [
    {
        id: 1,
        title: "Cuộc thi Toán học Mùa Xuân",
        description: "Đăng ký ngay để tham gia cuộc thi toán học cấp trường và nhận nhiều phần quà hấp dẫn.",
        image: "https://picsum.photos/seed/news1/1200/400"
    },
    {
        id: 2,
        title: "Cập nhật Ngân hàng câu hỏi mới",
        description: "Hơn 500 câu hỏi Tiếng Anh và Toán học mới đã được thêm vào hệ thống.",
        image: "https://picsum.photos/seed/news2/1200/400"
    },
    {
        id: 3,
        title: "Tính năng mới: Cửa hàng đổi quà",
        description: "Sử dụng xu tích lũy để đổi lấy khung avatar và giao diện cực chất!",
        image: "https://picsum.photos/seed/news4/1200/400"
    }
];

const topStudents = [
    { rank: 1, name: 'Nguyễn Văn An', classLevel: 5, score: '30/30', avatarColor: 'bg-yellow-500' },
    { rank: 2, name: 'Trần Thị Bích', classLevel: 9, score: '29/30', avatarColor: 'bg-gray-400' },
    { rank: 3, name: 'Lê Văn Cường', classLevel: 7, score: '29/30', avatarColor: 'bg-orange-500' },
    { rank: 4, name: 'Phạm Thị Dung', classLevel: 8, score: '27/30', avatarColor: 'bg-blue-500' },
    { rank: 5, name: 'Hoàng Văn E', classLevel: 3, score: '25/30', avatarColor: 'bg-purple-500' },
];

const DailyChallenge: React.FC = () => {
    const [completed, setCompleted] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [question, setQuestion] = useState<BankQuestion | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    useEffect(() => {
        const qs = generateGrade9MathQuestions();
        const hardQ = qs.find(q => q.difficulty === 'khó') || qs[0];
        setQuestion(hardQ);
    }, []);

    const handleAnswer = (idx: number) => {
        if (completed || !question) return;
        setSelectedAnswer(idx);
        const correct = idx === question.answer;
        setIsCorrect(correct);
        setCompleted(true);
    };

    if (!question) return null;

    return (
        <div className="bg-gradient-to-br from-rose-500 to-purple-600 rounded-3xl shadow-xl p-6 text-white relative overflow-hidden transform transition-all hover:scale-[1.01] h-full flex flex-col min-h-[400px]">
             <div className="absolute -top-10 -right-10 opacity-10">
                <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"></path></svg>
             </div>
             
             <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md shadow-inner border border-white/10">
                         <span className="text-3xl">🔥</span>
                    </div>
                    <div>
                        <h3 className="text-2xl font-black uppercase tracking-wider">Thử Thách Hôm Nay</h3>
                        <span className="text-sm bg-yellow-400 text-yellow-900 px-2 py-0.5 rounded-full font-extrabold shadow-sm mt-1 inline-block">+50 Xu Thưởng</span>
                    </div>
                </div>

                {!completed ? (
                    <div className="flex flex-col flex-grow">
                        <p className="text-xl font-bold mb-6 leading-relaxed flex-grow">{question.text}</p>
                        <div className="flex flex-col gap-3 mt-auto">
                            {question.options.map((opt, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => handleAnswer(idx)}
                                    className="bg-white/10 hover:bg-white/25 active:bg-white/30 p-3 rounded-lg text-left text-base font-bold transition-all border border-white/20 hover:border-white/50 whitespace-normal"
                                >
                                    <span className="mr-2 opacity-70 font-mono">{String.fromCharCode(65 + idx)}.</span> {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-8 animate-fade-in-up bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm flex flex-col items-center justify-center flex-grow">
                        {isCorrect ? (
                             <>
                                <div className="text-7xl mb-6">🎉</div>
                                <h4 className="text-3xl font-black mb-2 text-yellow-300 drop-shadow-md">Chính xác!</h4>
                                <p className="text-white text-lg font-semibold">Bạn đã nhận được <span className="text-yellow-300 font-bold">50 Xu</span>.</p>
                             </>
                        ) : (
                             <>
                                <div className="text-7xl mb-6">😅</div>
                                <h4 className="text-3xl font-black mb-2 text-red-300 drop-shadow-md">Chưa đúng rồi!</h4>
                                <p className="text-white text-lg font-semibold">Đáp án đúng: <br/><span className="text-green-300 font-bold text-xl block mt-2">{question.options[question.answer]}</span></p>
                             </>
                        )}
                    </div>
                )}
             </div>
        </div>
    );
};

const HomePage: React.FC<HomePageProps> = ({ user, onStartQuiz, galleryImages, onNavigate, mascotConfig = { type: 'dino' } }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

  const equippedFrameItem = user ? SHOP_ITEMS.find(i => i.id === user.equippedFrame) : null;
  const frameClass = equippedFrameItem ? equippedFrameItem.previewClass : '';
  
  const equippedAvatarItem = user ? SHOP_ITEMS.find(i => i.id === user.equippedAvatar) : null;

  const levelButtonColors = [
    'bg-red-500 hover:bg-red-600',       // Lớp 1
    'bg-orange-500 hover:bg-orange-600',  // Lớp 2
    'bg-amber-500 hover:bg-amber-600',    // Lớp 3
    'bg-lime-500 hover:bg-lime-600',      // Lớp 4
    'bg-green-500 hover:bg-green-600',    // Lớp 5
    'bg-teal-500 hover:bg-teal-600',      // Lớp 6
    'bg-cyan-500 hover:bg-cyan-600',      // Lớp 7
    'bg-sky-500 hover:bg-sky-600',        // Lớp 8
    'bg-indigo-500 hover:bg-indigo-600',  // Lớp 9
  ];

  useEffect(() => {
    if (galleryImages.length === 0) return;
    const timer = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % galleryImages.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, [galleryImages.length]);

  useEffect(() => {
    const timer = setInterval(() => {
        setCurrentNewsIndex(prev => (prev + 1) % newsItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);
  
  const handleLevelClick = (level: number) => {
    setSelectedLevel(level);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLevel(null);
  };

  const handleStartFromModal = (mode: QuizMode, subject: QuizSubject) => {
    if (selectedLevel) {
      onStartQuiz(selectedLevel, mode, subject);
    }
    handleCloseModal();
  };


  return (
    <div className="space-y-12 pb-16 relative">
      <div className="fixed bottom-6 left-6 z-40 hidden 2xl:block w-40 h-44">
          <Mascot 
            config={mascotConfig}
            className="w-full h-full"
            speechText={<>"Năm mới 2026<br/>Học tập bứt phá nhé! 🚀"</>}
            bubblePosition="top-right"
          />
      </div>
      
      <div className="relative w-full h-80 md:h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl group border-4 border-white dark:border-gray-700">
         {newsItems.map((item, index) => (
             <div 
                key={item.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentNewsIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
             >
                 <LazyImage 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full"
                    imageClassName="w-full h-full object-cover transform transition-transform duration-[10000ms] hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-8 md:p-16">
                     <span className="inline-block bg-red-600 text-white text-sm font-black px-4 py-1.5 rounded-full mb-4 w-max shadow-lg uppercase tracking-wider backdrop-blur-sm">TIN NỔI BẬT</span>
                     <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight drop-shadow-2xl leading-tight">{item.title}</h2>
                     <p className="text-gray-100 text-lg md:text-2xl font-semibold max-w-4xl drop-shadow-lg leading-relaxed">{item.description}</p>
                 </div>
             </div>
         ))}
         <div className="absolute bottom-8 right-10 z-20 flex space-x-3">
             {newsItems.map((_, index) => (
                 <button
                    key={index}
                    onClick={() => setCurrentNewsIndex(index)}
                    className={`h-3 rounded-full transition-all duration-300 shadow-sm ${index === currentNewsIndex ? 'bg-white w-12' : 'bg-white/40 w-4 hover:bg-white/80'}`}
                 />
             ))}
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 flex flex-col relative overflow-hidden h-full min-h-[300px]">
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-100 dark:bg-blue-900/30 rounded-bl-full -mr-10 -mt-10 z-0"></div>
                
                <div className="z-10 flex items-center gap-6 mb-8">
                    <div className={`w-28 h-28 flex-shrink-0 bg-gray-200 rounded-full flex items-center justify-center text-5xl font-black text-gray-600 border-4 border-white shadow-xl ${frameClass} overflow-hidden`}>
                        {equippedAvatarItem && equippedAvatarItem.imageUrl ? (
                             <LazyImage 
                                src={equippedAvatarItem.imageUrl} 
                                alt="Avatar" 
                                className="w-full h-full"
                                imageClassName="w-full h-full object-cover" 
                             />
                        ) : (
                             user?.username.charAt(0).toUpperCase()
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-base font-bold text-gray-500 dark:text-gray-400">Xin chào,</p>
                        <h3 className="text-3xl font-black text-gray-900 dark:text-white truncate" title={user?.username}>{user?.username}</h3>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 mt-2 uppercase tracking-wide">
                            {user?.role === 'admin' ? 'Quản trị viên' : 'Học sinh giỏi'}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-auto z-10">
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 p-5 rounded-2xl border-2 border-yellow-200 dark:border-yellow-800/50">
                        <p className="text-xs text-yellow-800 dark:text-yellow-400 font-black uppercase tracking-wider">Tài sản</p>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-3xl font-black text-yellow-600 dark:text-yellow-400">{user?.coins || 0}</span>
                            <span className="text-2xl">💰</span>
                        </div>
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900/20 p-5 rounded-2xl border-2 border-purple-200 dark:border-purple-800/50">
                        <p className="text-xs text-purple-800 dark:text-purple-400 font-black uppercase tracking-wider">Thành tích</p>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-3xl font-black text-purple-600 dark:text-purple-400">{user?.achievements?.length || 0}</span>
                            <span className="text-2xl">🏆</span>
                        </div>
                    </div>
                </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-6 h-full">
              <button 
                onClick={() => onNavigate('shop')}
                className="group bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 flex flex-col items-center justify-center text-white relative overflow-hidden border-4 border-white dark:border-gray-700 h-full min-h-[300px]"
              >
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <span className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-md">🛍️</span>
                  <span className="font-black text-2xl tracking-wide">Cửa Hàng</span>
                  <span className="text-base font-bold opacity-90 mt-2">Đổi quà ngay</span>
              </button>

              <button 
                onClick={() => onNavigate('focus')}
                className="group bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 flex flex-col items-center justify-center text-white relative overflow-hidden border-4 border-white dark:border-gray-700 h-full min-h-[300px]"
              >
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <span className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-md">⏱️</span>
                  <span className="font-black text-2xl tracking-wide">Tập Trung</span>
                  <span className="text-base font-bold opacity-90 mt-2">Pomodoro</span>
              </button>

              <button 
                onClick={() => onNavigate('notebook')}
                className="group bg-gradient-to-br from-emerald-400 to-teal-600 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 flex flex-col items-center justify-center text-white relative overflow-hidden border-4 border-white dark:border-gray-700 h-full min-h-[300px]"
              >
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <span className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-md">📌</span>
                  <span className="font-black text-2xl tracking-wide">Sổ Tay</span>
                  <span className="text-base font-bold opacity-90 mt-2">Xem lại bài</span>
              </button>

              <button 
                onClick={() => onNavigate('flashcards')}
                className="group bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 flex flex-col items-center justify-center text-white relative overflow-hidden border-4 border-white dark:border-gray-700 h-full min-h-[300px]"
              >
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <span className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-md">⚡</span>
                  <span className="font-black text-2xl tracking-wide">Flashcard</span>
                  <span className="text-base font-bold opacity-90 mt-2">Học nhanh</span>
              </button>
          </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="h-full">
               <DailyChallenge />
           </div>

           <div className="bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group border-4 border-white dark:border-gray-700 transform transition-transform hover:scale-[1.01] h-full min-h-[400px] flex flex-col justify-between">
                <div className="absolute -top-10 -right-10 p-10 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute top-0 right-0 p-4 opacity-10 transform rotate-12 group-hover:scale-110 transition-transform">
                     <svg className="w-40 h-40" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                </div>

                <div className="relative z-10">
                    <div className="bg-white/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md shadow-inner">
                        <span className="text-3xl">✨</span>
                    </div>
                    <h4 className="font-black text-3xl mb-3 uppercase tracking-wide">Góc Cảm Hứng</h4>
                    <div className="w-16 h-1.5 bg-yellow-400 rounded-full mb-8"></div>
                </div>

                <div className="relative z-10 flex-grow flex flex-col justify-center">
                    <p className="text-xl md:text-2xl font-bold leading-relaxed italic opacity-95">
                        "Giáo dục là vũ khí mạnh nhất mà bạn có thể dùng để thay đổi thế giới."
                    </p>
                    <p className="text-right mt-6 font-bold text-yellow-300 text-base uppercase tracking-widest">— Nelson Mandela</p>
                </div>
                
                <div className="mt-6 pt-6 border-t border-white/20">
                     <p className="text-sm font-medium text-white/90">💡 Lời khuyên: Hãy bắt đầu ngày mới bằng một mục tiêu nhỏ.</p>
                </div>
           </div>

           <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group border-4 border-white dark:border-gray-700 transform transition-transform hover:scale-[1.01] h-full min-h-[400px] flex flex-col justify-between">
                 <div className="absolute -bottom-10 -left-10 p-10 bg-white/10 rounded-full blur-2xl"></div>
                 <div className="absolute top-0 right-0 p-4 opacity-10 transform -rotate-12 group-hover:scale-110 transition-transform">
                    <svg className="w-40 h-40" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/></svg>
                </div>

                <div className="relative z-10">
                    <div className="bg-white/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md shadow-inner">
                        <span className="text-3xl">🧠</span>
                    </div>
                    <h4 className="font-black text-3xl mb-3 uppercase tracking-wide">Mẹo Học Tập</h4>
                    <div className="w-16 h-1.5 bg-green-400 rounded-full mb-8"></div>
                </div>
                
                <div className="relative z-10 flex-grow">
                     <h5 className="font-bold text-xl text-cyan-100 mb-4">Phương pháp Feynman</h5>
                     <ol className="list-decimal list-inside space-y-3 text-base font-medium">
                         <li>Chọn một chủ đề bạn muốn hiểu.</li>
                         <li>Giả vờ dạy lại nó cho một đứa trẻ.</li>
                         <li>Xác định chỗ hổng kiến thức.</li>
                         <li>Đơn giản hóa và dùng từ ngữ của riêng bạn.</li>
                     </ol>
                </div>

                <div className="mt-6 pt-6 border-t border-white/20 text-center">
                     <span className="inline-block bg-white/20 hover:bg-white/30 px-6 py-2 rounded-full text-sm font-bold transition-colors cursor-pointer">
                         Thử ngay hôm nay 🚀
                     </span>
                </div>
           </div>
      </div>
      
      <div className="space-y-12 py-8">
        <div className="bg-white dark:bg-gray-800 p-10 md:p-14 rounded-[2.5rem] border-2 border-gray-200 dark:border-gray-700 shadow-xl">
            <h4 className="text-4xl md:text-5xl font-black mb-12 border-b-4 border-gray-100 dark:border-gray-700 py-3 text-center uppercase tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-600 leading-relaxed drop-shadow-sm">
                🌱 Tiểu Học (Cấp 1)
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                {[1, 2, 3, 4, 5].map(level => (
                <LevelButton key={level} level={level} onClick={handleLevelClick} className={levelButtonColors[level - 1]} />
                ))}
            </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-10 md:p-14 rounded-[2.5rem] border-2 border-gray-200 dark:border-gray-700 shadow-xl">
            <h4 className="text-4xl md:text-5xl font-black mb-12 border-b-4 border-gray-100 dark:border-gray-700 py-3 text-center uppercase tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 leading-relaxed drop-shadow-sm">
                🚀 Trung Học (Cấp 2)
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[6, 7, 8, 9].map(level => (
                <LevelButton key={level} level={level} onClick={handleLevelClick} className={levelButtonColors[level - 1]} />
                ))}
            </div>
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-700 border-2 border-amber-200 dark:border-gray-600 rounded-[2.5rem] shadow-xl p-8 md:p-12">
          <div className="relative flex flex-col justify-center items-center mb-12">
              <h4 className="text-4xl md:text-5xl font-black text-amber-800 dark:text-amber-400 flex items-center gap-4 text-center drop-shadow-sm">
                <span className="text-5xl md:text-6xl">👑</span>
                Bảng Vinh Danh Top 5
              </h4>
              <button 
                onClick={() => onNavigate('leaderboard')} 
                className="mt-6 md:absolute md:right-0 md:top-0 md:mt-2 text-amber-700 dark:text-amber-300 hover:text-white hover:bg-amber-500 font-black text-lg flex items-center gap-2 bg-amber-100 dark:bg-amber-900/50 px-8 py-3 rounded-full transition-all shadow-sm border border-amber-200"
              >
                  Xem tất cả
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
              </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {topStudents.map((student) => (
                  <div key={student.rank} className={`bg-white dark:bg-gray-600 p-8 rounded-3xl border-2 transition-transform hover:-translate-y-2 shadow-md flex flex-col items-center ${student.rank === 1 ? 'border-yellow-400 shadow-yellow-200 ring-4 ring-yellow-200 dark:ring-yellow-600 scale-105 z-10' : 'border-gray-100 dark:border-gray-500'}`}>
                      <div className={`w-14 h-14 flex items-center justify-center rounded-full font-black text-2xl mb-4 ${student.rank === 1 ? 'bg-yellow-400 text-white shadow-md' : (student.rank === 2 ? 'bg-gray-300 text-gray-700' : (student.rank === 3 ? 'bg-orange-300 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'))}`}>
                          #{student.rank}
                      </div>
                      <div className={`w-24 h-24 ${student.avatarColor} rounded-full flex items-center justify-center text-white font-bold text-4xl mb-4 shadow-inner border-4 border-white`}>
                          {student.name.charAt(0)}
                      </div>
                      <h5 className="font-bold text-gray-800 dark:text-white text-lg truncate w-full text-center mb-1" title={student.name}>{student.name}</h5>
                      <p className="text-base font-bold text-gray-400 dark:text-gray-300 mb-3">Lớp {student.classLevel}</p>
                      <div className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-6 py-1.5 rounded-full text-lg font-black border border-green-100 dark:border-green-800">
                        {student.score}
                      </div>
                  </div>
              ))}
          </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-10 md:p-14 rounded-[2.5rem] border-2 border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden">
        <h4 className="text-4xl md:text-5xl font-black text-gray-800 dark:text-white mb-12 text-center flex items-center justify-center gap-4 uppercase tracking-wide">
            <svg className="w-12 h-12 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            Khoảnh Khắc Học Tập
        </h4>
        <div className="relative w-full h-80 md:h-[600px] bg-gray-50 dark:bg-gray-900 rounded-3xl flex items-center justify-center overflow-hidden" style={{ perspective: '1000px' }}>
          {galleryImages.length > 0 ? (
              galleryImages.map((src, index) => {
                const N = galleryImages.length;
                const distance = (index - currentImageIndex + N) % N;
                
                let style: React.CSSProperties = {
                    position: 'absolute',
                    width: '85%',
                    height: '85%',
                    borderRadius: '2rem',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    transition: 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.8s ease-in-out',
                    border: '4px solid white'
                };

                if (distance === 0) {
                    style = {
                        ...style,
                        transform: 'rotate(0deg) translateX(0) scale(1)',
                        opacity: 1,
                        zIndex: 10,
                    };
                } else if (distance < 4) {
                    style = {
                        ...style,
                        transform: `rotate(${distance * 3}deg) translateX(${distance * 40}px) scale(${1 - distance * 0.08})`,
                        opacity: 1,
                        zIndex: 10 - distance,
                    };
                } else if (distance === N - 1) {
                    style = {
                        ...style,
                        transform: 'rotate(-5deg) translateX(-120%) scale(0.9)',
                        opacity: 0,
                        zIndex: 11,
                    }
                } else {
                    style = {
                        ...style,
                        transform: `rotate(9deg) translateX(120px) scale(0.64)`,
                        opacity: 0,
                        zIndex: 0,
                    };
                }
                
                const placeholderSrc = src.includes('picsum.photos') ? src.replace('/800/600', '/80/60') : undefined;

                return (
                  <LazyImage
                    key={index}
                    src={src}
                    placeholderSrc={placeholderSrc}
                    alt={`Khoảnh khắc học tập ${index + 1}`}
                    style={style}
                    imageClassName="w-full h-full object-cover rounded-3xl shadow-lg"
                  />
                );
              })
          ) : (
               <div className="text-gray-400 text-2xl font-bold">Chưa có ảnh nào trong thư viện.</div>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border-2 border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-12 text-white text-center">
              <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">Về Nền Tảng HỌC TẬP VUI VẺ</h2>
              <p className="text-blue-100 text-2xl font-bold">Kết nối tri thức - Kiến tạo tương lai</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              <div className="p-10 md:p-16 flex flex-col justify-center space-y-8 bg-white dark:bg-gray-800">
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Sứ mệnh của chúng tôi</h3>
                  <p className="text-gray-700 dark:text-gray-200 text-xl leading-relaxed font-medium">
                      HỌC TẬP VUI VẺ được xây dựng với mục tiêu biến việc ôn tập kiến thức trở nên nhẹ nhàng và đầy hứng khởi. Chúng tôi tin rằng sự kết hợp giữa công nghệ AI tiên tiến và chương trình giáo dục chuẩn mực sẽ giúp học sinh tiếp cận kiến thức một cách chủ động và hiệu quả nhất.
                  </p>
                  <ul className="space-y-5">
                      <li className="flex items-center text-gray-800 dark:text-gray-200 text-xl font-bold">
                          <span className="bg-green-100 text-green-600 p-3 rounded-full mr-5">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                          </span>
                          Cá nhân hóa lộ trình học tập
                      </li>
                      <li className="flex items-center text-gray-800 dark:text-gray-200 text-xl font-bold">
                          <span className="bg-green-100 text-green-600 p-3 rounded-full mr-5">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                          </span>
                          Giải thích chi tiết với Gia sư AI
                      </li>
                      <li className="flex items-center text-gray-800 dark:text-gray-200 text-xl font-bold">
                          <span className="bg-green-100 text-green-600 p-3 rounded-full mr-5">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                          </span>
                          Theo dõi sự tiến bộ mỗi ngày
                      </li>
                  </ul>
              </div>
              
              <div className="relative h-[500px] md:h-auto">
                  <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-4 p-4 bg-gray-100 dark:bg-gray-700">
                      <div className="row-span-2 relative overflow-hidden rounded-2xl shadow-md group">
                          <LazyImage 
                            src="https://picsum.photos/seed/tech_student/600/800" 
                            alt="Học sinh sử dụng công nghệ" 
                            imageClassName="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            className="w-full h-full"
                          />
                          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8">
                             <span className="text-white font-black text-2xl drop-shadow-md">Công nghệ AI</span>
                          </div>
                      </div>
                      <div className="relative overflow-hidden rounded-2xl shadow-md">
                          <LazyImage 
                            src="https://picsum.photos/seed/library_study/600/400" 
                            alt="Thư viện học tập" 
                            imageClassName="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            className="w-full h-full"
                          />
                      </div>
                      <div className="relative overflow-hidden rounded-2xl shadow-md">
                          <LazyImage 
                            src="https://picsum.photos/seed/success_kids/600/400" 
                            alt="Thành công" 
                            imageClassName="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            className="w-full h-full"
                          />
                      </div>
                  </div>
              </div>
          </div>
      </div>
      
      {isModalOpen && selectedLevel && (
        <QuizSetupModal
          level={selectedLevel}
          onClose={handleCloseModal}
          onStart={handleStartFromModal}
        />
      )}
    </div>
  );
};

export default HomePage;
