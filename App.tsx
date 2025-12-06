
import React, { useState, useEffect, useCallback } from 'react';
import { User, Page, QuizState, Question, TopicAnalysis, SavedQuizState, QuizMode, QuizSubject, BankQuestion, SubscriptionPlan, Achievement, MascotConfig } from './types';
import { generateGrade5MathQuestions, generateGrade5AdvancedMath, generateGrade5EnglishQuestions, generateGrade9EnglishQuestions, generateGrade9MathQuestions } from './services/mockQuestions';
import LoginPage from './components/LoginPage';
import MainLayout from './components/MainLayout';
import HomePage from './components/HomePage';
import QuizPage from './components/QuizPage';
import ResultsPage from './components/ResultsPage';
import ReviewPage from './components/ReviewPage';
import LeaderboardPage from './components/LeaderboardPage';
import AdminPage from './components/AdminPage';
import ProfilePage, { achievementsList } from './components/ProfilePage';
import FlashcardPage from './components/FlashcardPage';
import ShopPage from './components/ShopPage';
import FocusPage from './components/FocusPage';
import NotebookPage from './components/NotebookPage';
import LibraryPage from './components/LibraryPage';
import LoadingSpinner from './components/common/LoadingSpinner';

const LOCAL_STORAGE_KEY = 'quizAppState';
const GALLERY_IMAGES_KEY = 'galleryImages';
const QUESTION_BANK_KEY = 'questionBank';
const REGISTERED_USERS_KEY = 'registeredUsers';
const MASCOT_CONFIG_KEY = 'mascotConfig';
const QUIZ_DURATION = 30 * 60; 

const getDefaultGalleryImages = () => {
  return Array.from({ length: 20 }, (_, i) => `https://picsum.photos/seed/${i + 10}/800/600`);
};

const calculateSubscriptionEnd = (plan: SubscriptionPlan): number => {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;
    switch (plan) {
        case '7_days': return now + (7 * day);
        case '1_month': return now + (30 * day);
        case '3_months': return now + (90 * day);
        case '6_months': return now + (180 * day);
        case '1_year': return now + (365 * day);
        default: return now + (7 * day);
    }
};

const App: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [registeredUsers, setRegisteredUsers] = useState<User[]>([]);
    const [currentPage, setCurrentPage] = useState<Page>('login');
    const [quizState, setQuizState] = useState<QuizState | null>(null);
    const [topicAnalysis, setTopicAnalysis] = useState<TopicAnalysis | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [savedQuiz, setSavedQuiz] = useState<SavedQuizState | null>(null);
    const [showResumeModal, setShowResumeModal] = useState(false);
    const [galleryImages, setGalleryImages] = useState<string[]>([]);
    const [questionBank, setQuestionBank] = useState<BankQuestion[]>([]);
    const [unlockedAchievement, setUnlockedAchievement] = useState<Achievement | null>(null);
    const [earnedCoinsPopup, setEarnedCoinsPopup] = useState<number | null>(null);
    const [mascotConfig, setMascotConfig] = useState<MascotConfig>({ type: 'dino' });
    
    useEffect(() => {
        const loadAndValidateState = () => {
            const savedImagesJSON = localStorage.getItem(GALLERY_IMAGES_KEY);
            if (savedImagesJSON) {
                setGalleryImages(JSON.parse(savedImagesJSON));
            } else {
                setGalleryImages(getDefaultGalleryImages());
            }

            const savedBankJSON = localStorage.getItem(QUESTION_BANK_KEY);
            if (savedBankJSON) {
                let savedBank = JSON.parse(savedBankJSON);
                savedBank = savedBank.map((q: BankQuestion, idx: number) => ({
                    ...q,
                    id: q.id || `legacy-${idx}-${Date.now()}`
                }));
                setQuestionBank(savedBank);
            } else {
                const initialBank = [
                    ...generateGrade5MathQuestions(),
                    ...generateGrade5AdvancedMath(),
                    ...generateGrade5EnglishQuestions(),
                    ...generateGrade9EnglishQuestions(),
                    ...generateGrade9MathQuestions(),
                ];
                setQuestionBank(initialBank);
                localStorage.setItem(QUESTION_BANK_KEY, JSON.stringify(initialBank));
            }
            
            const savedUsersJSON = localStorage.getItem(REGISTERED_USERS_KEY);
            if (savedUsersJSON) {
                setRegisteredUsers(JSON.parse(savedUsersJSON));
            }

            const savedDataJSON = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (savedDataJSON) {
                const savedData = JSON.parse(savedDataJSON);
                const timeSinceSave = (Date.now() - savedData.timestamp) / (1000 * 60);
                if (timeSinceSave <= 1440) { 
                    setSavedQuiz(savedData);
                } else {
                    localStorage.removeItem(LOCAL_STORAGE_KEY);
                }
            }

            const savedMascot = localStorage.getItem(MASCOT_CONFIG_KEY);
            if (savedMascot) {
                setMascotConfig(JSON.parse(savedMascot));
            }
        };
        
        try {
            loadAndValidateState();
        } catch (error) {
            console.error("Error loading state", error);
            localStorage.removeItem(LOCAL_STORAGE_KEY);
        }
    }, []);
    
    const clearSavedState = () => {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        setSavedQuiz(null);
        setShowResumeModal(false);
    };

    const handleUpdateUser = (updatedUser: User) => {
        setUser(updatedUser);
        const updatedList = registeredUsers.map(u => 
            u.username === updatedUser.username ? updatedUser : u
        );
        setRegisteredUsers(updatedList);
        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(updatedList));
    };

    const logActivity = (currentUser: User) => {
        const today = new Date().toISOString().split('T')[0];
        const currentLog = currentUser.activityLog || {};
        const newCount = (currentLog[today] || 0) + 1;
        
        const updatedUser = {
            ...currentUser,
            activityLog: {
                ...currentLog,
                [today]: newCount
            }
        };
        handleUpdateUser(updatedUser);
        return updatedUser;
    };

    const checkAchievements = (quizResult: QuizState, finalScore: number, currentUser: User) => {
        let newUnlocked: string[] = [];
        const currentAchievements = currentUser.achievements || [];
        const totalQuizzes = (currentUser.completedQuizzes || 0) + 1;

        const coinsEarned = (finalScore * 10) + 50;
        
        if (!currentAchievements.includes('rookie') && totalQuizzes >= 1) {
            newUnlocked.push('rookie');
        }

        const scorePercent = (finalScore / quizResult.questions.length) * 100;
        if (!currentAchievements.includes('prodigy') && scorePercent === 100) {
            newUnlocked.push('prodigy');
        }

        const timeUsed = QUIZ_DURATION - quizResult.timeRemaining;
        if (!currentAchievements.includes('speedster') && timeUsed < 300) {
             newUnlocked.push('speedster');
        }
        
        if (!currentAchievements.includes('hardworking') && totalQuizzes >= 5) {
             newUnlocked.push('hardworking');
        }

        const updatedUser = {
            ...currentUser,
            achievements: [...currentAchievements, ...newUnlocked],
            completedQuizzes: totalQuizzes,
            coins: (currentUser.coins || 0) + coinsEarned
        };
        
        const finalUser = logActivity(updatedUser);
        
        setEarnedCoinsPopup(coinsEarned);
        setTimeout(() => setEarnedCoinsPopup(null), 3000);

        if (newUnlocked.length > 0) {
            newUnlocked.forEach(id => {
                const achievement = achievementsList.find(a => a.id === id);
                if (achievement) {
                    setTimeout(() => setUnlockedAchievement(achievement), 500);
                }
            });
        }
        
        return finalUser;
    };
    
    const handleSubmitQuiz = useCallback(() => {
      setQuizState(currentQuizState => {
          if (!currentQuizState) return null;

          const analysis: TopicAnalysis = {};
          let correctCount = 0;

          currentQuizState.questions.forEach((q, i) => {
              const topic = q.topic;
              if (!analysis[topic]) {
                  analysis[topic] = { total: 0, correct: 0 };
              }
              analysis[topic].total++;
              if (q.answer === currentQuizState.answers[i]) {
                  analysis[topic].correct++;
                  correctCount++;
              }
          });
          setTopicAnalysis(analysis);
          
          if (user && currentQuizState.mode === 'test') {
              checkAchievements(currentQuizState, correctCount, user);
          } else if (user && currentQuizState.mode === 'practice') {
              logActivity(user);
          }

          setCurrentPage('results');
          clearSavedState();
          
          return currentQuizState;
      });
    }, [user]);
    
    useEffect(() => {
        if (currentPage !== 'quiz' || !quizState?.startTime) return;
        
        const timerId = setInterval(() => {
            setQuizState(prev => {
                if (!prev) return null;
                const newTime = prev.timeRemaining - 1;
                if (newTime < 0) {
                    clearInterval(timerId);
                    return prev;
                }
                if (newTime > 0 && newTime % 10 === 0) {
                    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({
                        level: prev.level,
                        questions: prev.questions,
                        answers: prev.answers,
                        index: prev.currentIndex,
                        time: newTime,
                        timestamp: Date.now()
                    }));
                }
                return { ...prev, timeRemaining: newTime };
            });
        }, 1000);

        return () => clearInterval(timerId);
    }, [currentPage, quizState?.startTime]);

    const handleLogin = (username: string, role: 'student' | 'admin', grade?: number, plan: SubscriptionPlan = '7_days') => {
        if (role === 'admin') {
            setUser({ username, role });
            setCurrentPage('home');
            return;
        }

        const existingUser = registeredUsers.find(u => u.username === username);
        
        if (existingUser) {
            const updatedUser = {
                ...existingUser,
                coins: existingUser.coins ?? 100,
                inventory: existingUser.inventory || ['frame_default', 'theme_default'],
                equippedFrame: existingUser.equippedFrame || 'frame_default',
                equippedTheme: existingUser.equippedTheme || 'theme_default',
                activityLog: existingUser.activityLog || {},
                bookmarkedQuestionIds: existingUser.bookmarkedQuestionIds || [],
                seenQuestionIds: existingUser.seenQuestionIds || [],
                totalFocusMinutes: existingUser.totalFocusMinutes || 0
            };
            setUser(updatedUser);
        } else {
            const newUser: User = { 
                username, 
                role, 
                grade: grade || 5, 
                subscriptionPlan: plan,
                subscriptionEnd: calculateSubscriptionEnd(plan),
                achievements: [],
                completedQuizzes: 0,
                coins: 100, 
                inventory: ['frame_default', 'theme_default'],
                equippedFrame: 'frame_default',
                equippedTheme: 'theme_default',
                activityLog: {},
                bookmarkedQuestionIds: [],
                seenQuestionIds: [],
                totalFocusMinutes: 0
            };
            
            const updatedUsers = [...registeredUsers, newUser];
            setRegisteredUsers(updatedUsers);
            localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(updatedUsers));
            setUser(newUser);
        }
        
        setCurrentPage('home');
        if (savedQuiz) setShowResumeModal(true);
    };

    const handleLogout = () => {
        setUser(null);
        setQuizState(null);
        setCurrentPage('login');
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        setSavedQuiz(null);
    };

    const handleBookmark = (questionId: string) => {
        if (!user) return;
        const currentBookmarks = user.bookmarkedQuestionIds || [];
        let newBookmarks;
        if (currentBookmarks.includes(questionId)) {
            newBookmarks = currentBookmarks.filter(id => id !== questionId);
        } else {
            newBookmarks = [...currentBookmarks, questionId];
        }
        handleUpdateUser({ ...user, bookmarkedQuestionIds: newBookmarks });
    };

    const handleFocusComplete = (minutes: number) => {
        if (!user) return;
        const coinsReward = 20;
        const updatedUser = {
            ...user,
            totalFocusMinutes: (user.totalFocusMinutes || 0) + minutes,
            coins: (user.coins || 0) + coinsReward
        };
        handleUpdateUser(updatedUser);
        setEarnedCoinsPopup(coinsReward);
        setTimeout(() => setEarnedCoinsPopup(null), 3000);
    };
    
    const handleUpdateMascotConfig = (config: MascotConfig) => {
        setMascotConfig(config);
        localStorage.setItem(MASCOT_CONFIG_KEY, JSON.stringify(config));
    };

    const renderPage = () => {
        if (!user) return <LoginPage onLogin={handleLogin} mascotConfig={mascotConfig} />;

        switch (currentPage) {
            case 'home':
                return <HomePage user={user} onStartQuiz={handleStartQuiz} galleryImages={galleryImages} onNavigate={setCurrentPage} mascotConfig={mascotConfig} />;
            case 'quiz':
                return quizState && <QuizPage 
                    quizState={quizState} 
                    onAnswerSelect={(qI, aI) => { if(quizState) setQuizState({...quizState, answers: quizState.answers.map((a, i) => i === qI ? aI : a)}) }}
                    onNavigateQuestion={(i) => { if(quizState) setQuizState({...quizState, currentIndex: i}) }}
                    onSubmitQuiz={handleSubmitQuiz} 
                    onQuizReady={() => setQuizState(prev => prev ? ({...prev, startTime: Date.now()}) : null)}
                    onToggleBookmark={handleBookmark}
                    bookmarkedIds={user.bookmarkedQuestionIds || []}
                    mascotConfig={mascotConfig}
                />;
            case 'results':
                return quizState && <ResultsPage quizState={quizState} topicAnalysis={topicAnalysis} onNavigate={setCurrentPage} />;
            case 'review':
                return quizState && <ReviewPage quizState={quizState} onNavigate={setCurrentPage} />;
            case 'leaderboard':
                return <LeaderboardPage />;
            case 'admin':
                return user.role === 'admin' ? <AdminPage 
                    galleryImages={galleryImages} 
                    onAddImage={(img) => {
                        const newImgs = [...galleryImages, img];
                        setGalleryImages(newImgs);
                        localStorage.setItem(GALLERY_IMAGES_KEY, JSON.stringify(newImgs));
                    }} 
                    onDeleteImage={(i) => {
                        const newImgs = galleryImages.filter((_, idx) => idx !== i);
                        setGalleryImages(newImgs);
                        localStorage.setItem(GALLERY_IMAGES_KEY, JSON.stringify(newImgs));
                    }} 
                    questionBank={questionBank}
                    onUpdateQuestionBank={(qb) => {
                         setQuestionBank(qb);
                         localStorage.setItem(QUESTION_BANK_KEY, JSON.stringify(qb));
                    }}
                    onRestore={() => {}}
                    users={registeredUsers}
                    onUpdateUserGrade={(u, g) => {
                        const updated = registeredUsers.map(user => user.username === u ? { ...user, grade: g } : user);
                        setRegisteredUsers(updated);
                        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(updated));
                    }}
                    onCreateUser={(newUser) => {
                        const updated = [...registeredUsers, newUser];
                        setRegisteredUsers(updated);
                        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(updated));
                    }}
                    onDeleteUser={(u) => {
                        const updated = registeredUsers.filter(user => user.username !== u);
                        setRegisteredUsers(updated);
                        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(updated));
                    }}
                    mascotConfig={mascotConfig}
                    onUpdateMascotConfig={handleUpdateMascotConfig}
                /> : <HomePage user={user} onStartQuiz={handleStartQuiz} galleryImages={galleryImages} onNavigate={setCurrentPage} mascotConfig={mascotConfig} />;
            case 'profile':
                return <ProfilePage user={user} onUpdateUser={handleUpdateUser} onNavigate={setCurrentPage} />;
            case 'flashcards':
                return <FlashcardPage questions={questionBank} onNavigate={setCurrentPage} />;
            case 'shop':
                return <ShopPage user={user} onUpdateUser={handleUpdateUser} onNavigate={setCurrentPage} />;
            case 'focus':
                return <FocusPage onNavigate={setCurrentPage} onSessionComplete={handleFocusComplete} />;
            case 'notebook':
                return <NotebookPage 
                    bookmarkedIds={user.bookmarkedQuestionIds || []} 
                    allQuestions={questionBank} 
                    onNavigate={setCurrentPage} 
                    onRemoveBookmark={handleBookmark}
                />;
            case 'library':
                return <LibraryPage onNavigate={setCurrentPage} />;
            default:
                return <HomePage user={user} onStartQuiz={handleStartQuiz} galleryImages={galleryImages} onNavigate={setCurrentPage} mascotConfig={mascotConfig} />;
        }
    };

    const handleStartQuiz = (level: number, mode: QuizMode, subject: QuizSubject) => {
        if (savedQuiz) {
            if (!window.confirm(`Bạn có bài làm dở dang. Bắt đầu mới sẽ xóa bài cũ?`)) return;
            clearSavedState();
        }
        
        setLoadingMessage('Đang chuẩn bị đề thi...');
        setIsLoading(true);

        setTimeout(() => {
            let available = questionBank.filter(q => q.grade === level && (subject === 'Tổng hợp' ? ['Toán học', 'Tiếng Anh'].includes(q.topic) : q.topic === subject));
            available = available.filter(q => mode === 'test' ? q.difficulty === 'khó' : true);

            if (available.length < 10) {
                 alert(`Không đủ câu hỏi để tạo đề (cần ít nhất 10 câu, hiện có ${available.length}).`);
                 setIsLoading(false);
                 return;
            }

            const QUIZ_SIZE = 30;
            const userSeenIds = new Set(user?.seenQuestionIds || []);
            
            const unseenQuestions = available.filter(q => q.id && !userSeenIds.has(q.id));
            const seenQuestions = available.filter(q => !q.id || userSeenIds.has(q.id));

            let selectedQuestions: BankQuestion[] = [];

            if (unseenQuestions.length >= QUIZ_SIZE) {
                selectedQuestions = unseenQuestions.sort(() => 0.5 - Math.random()).slice(0, QUIZ_SIZE);
            } else {
                selectedQuestions = [...unseenQuestions];
                const needed = QUIZ_SIZE - selectedQuestions.length;
                const recycled = seenQuestions.sort(() => 0.5 - Math.random()).slice(0, needed);
                selectedQuestions = [...selectedQuestions, ...recycled];
                if (selectedQuestions.length < QUIZ_SIZE && available.length < QUIZ_SIZE) {
                    selectedQuestions = available.sort(() => 0.5 - Math.random());
                }
            }
            
            selectedQuestions = selectedQuestions.sort(() => 0.5 - Math.random());

            if (user) {
                const newSeenIds = selectedQuestions
                    .map(q => q.id)
                    .filter((id): id is string => !!id);
                
                const updatedSeenSet = new Set([...(user.seenQuestionIds || []), ...newSeenIds]);
                
                const updatedUser = {
                    ...user,
                    seenQuestionIds: Array.from(updatedSeenSet)
                };
                handleUpdateUser(updatedUser);
            }

            setQuizState({
                level, 
                questions: selectedQuestions, 
                answers: new Array(selectedQuestions.length).fill(null),
                currentIndex: 0, 
                timeRemaining: QUIZ_DURATION, 
                startTime: null, 
                mode, 
                subject
            });
            setCurrentPage('quiz');
            setIsLoading(false);
        }, 800);
    };

    return (
        <div className="min-h-screen">
            {isLoading && <LoadingSpinner message={loadingMessage} />}
            
            {showResumeModal && savedQuiz && (
                 <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm">
                        <h4 className="text-2xl font-bold mb-3 text-blue-600">Tiếp tục bài làm?</h4>
                        <div className="flex justify-end space-x-4 mt-6">
                            <button onClick={clearSavedState} className="bg-gray-200 px-5 py-2 rounded-lg">Bỏ qua</button>
                            <button onClick={() => {
                                setQuizState({
                                    level: savedQuiz.level, questions: savedQuiz.questions, answers: savedQuiz.answers,
                                    currentIndex: savedQuiz.index, timeRemaining: savedQuiz.time, startTime: Date.now(), mode: 'test', subject: 'Tổng hợp'
                                });
                                setCurrentPage('quiz');
                                setShowResumeModal(false);
                            }} className="bg-blue-600 text-white px-5 py-2 rounded-lg">Tiếp tục</button>
                        </div>
                    </div>
                </div>
            )}
            
            {earnedCoinsPopup && (
                <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[100] animate-bounce-in pointer-events-none">
                     <div className="bg-yellow-400 text-yellow-900 px-6 py-3 rounded-full shadow-lg font-bold text-xl flex items-center gap-2 border-4 border-yellow-200">
                        <span>+{earnedCoinsPopup}</span> <span>💰</span>
                     </div>
                </div>
            )}

            {unlockedAchievement && (
                 <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pointer-events-none">
                     <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 text-center border-4 border-yellow-400 animate-bounce-in pointer-events-auto max-w-sm relative overflow-hidden">
                         <div className="text-6xl mb-4 animate-spin-slow">{unlockedAchievement.icon}</div>
                         <h3 className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">THÀNH TÍCH MỚI!</h3>
                         <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{unlockedAchievement.title}</h4>
                         <p className="text-gray-600 dark:text-gray-300 mb-6">{unlockedAchievement.description}</p>
                         <button onClick={() => setUnlockedAchievement(null)} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-8 rounded-full shadow-lg transition">Tuyệt vời!</button>
                     </div>
                 </div>
            )}

            <MainLayout user={user} currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout}>
                {renderPage()}
            </MainLayout>
        </div>
    );
};

export default App;
