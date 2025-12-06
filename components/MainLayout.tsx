
import React, { useState, useEffect, useRef } from 'react';
import { Page, User } from '../types';
import { SHOP_ITEMS } from '../services/shopData';
import SnowEffect from './common/SnowEffect';

interface MainLayoutProps {
  user: User | null;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const NavButton: React.FC<{
    page: Page;
    currentPage: Page;
    onClick: (page: Page) => void;
    children: React.ReactNode;
    className?: string;
}> = ({ page, currentPage, onClick, children, className = '' }) => {
    const isActive = currentPage === page;
    return (
        <button
            onClick={() => onClick(page)}
            className={`nav-link text-lg font-semibold transition-colors duration-200 px-3 py-2 rounded-md ${
                isActive ? 'text-white bg-blue-600' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-blue-100/60 dark:hover:bg-gray-700'
            } ${className}`}
        >
            {children}
        </button>
    );
};

const SettingsModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    isDarkMode: boolean;
    toggleDarkMode: () => void;
    musicVolume: number;
    setMusicVolume: (val: number) => void;
    isMusicPlaying: boolean;
    toggleMusic: () => void;
}> = ({ isOpen, onClose, isDarkMode, toggleDarkMode, musicVolume, setMusicVolume, isMusicPlaying, toggleMusic }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-end">
            <div className="w-full max-w-sm bg-white dark:bg-gray-900 h-full shadow-2xl p-6 animate-slide-in-right border-l border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Cài Đặt</h3>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="space-y-8">
                    {/* Dark Mode Toggle */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                             <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-purple-900 text-purple-300' : 'bg-yellow-100 text-yellow-600'}`}>
                                {isDarkMode ? (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
                                ) : (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                                )}
                             </div>
                             <span className="font-semibold text-gray-800 dark:text-gray-200">Chế độ tối</span>
                        </div>
                        <button 
                            onClick={toggleDarkMode}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isDarkMode ? 'bg-blue-600' : 'bg-gray-200'}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>

                    {/* Music Control */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                             <div className="flex items-center gap-3">
                                 <div className="p-2 rounded-lg bg-pink-100 text-pink-600 dark:bg-pink-900 dark:text-pink-300">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path></svg>
                                 </div>
                                 <span className="font-semibold text-gray-800 dark:text-gray-200">Nhạc nền (Lo-fi)</span>
                             </div>
                            <button 
                                onClick={toggleMusic}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isMusicPlaying ? 'bg-green-500' : 'bg-gray-200'}`}
                            >
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isMusicPlaying ? 'translate-x-6' : 'translate-x-1'}`} />
                            </button>
                        </div>
                        <div className={`transition-opacity ${isMusicPlaying ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-gray-500 dark:text-gray-400">Âm lượng</span>
                                <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{Math.round(musicVolume * 100)}%</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="1" 
                                step="0.05" 
                                value={musicVolume} 
                                onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-blue-600"
                            />
                        </div>
                    </div>
                </div>
                
                <div className="mt-auto absolute bottom-6 left-6 right-6">
                     <p className="text-xs text-center text-gray-400">HỌC TẬP VUI VẺ v1.6.0 (New Year Edition)</p>
                </div>
            </div>
        </div>
    );
};

const UserMenu: React.FC<{ user: User; onNavigate: (page: Page) => void; onLogout: () => void; }> = ({ user, onNavigate, onLogout }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    
    const equippedFrameItem = SHOP_ITEMS.find(i => i.id === user.equippedFrame);
    const frameClass = equippedFrameItem ? equippedFrameItem.previewClass : '';
    
    const equippedTitleItem = SHOP_ITEMS.find(i => i.id === user.equippedTitle);
    const equippedAvatarItem = SHOP_ITEMS.find(i => i.id === user.equippedAvatar);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={menuRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-3 p-1 rounded-full transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none">
                <div className="flex flex-col items-end hidden sm:flex">
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{user.username}</span>
                    <div className="flex gap-2">
                        {equippedTitleItem && (
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${equippedTitleItem.previewClass}`}>
                                {equippedTitleItem.name}
                            </span>
                        )}
                        {user.coins !== undefined && (
                            <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                                {user.coins} 💰
                            </span>
                        )}
                    </div>
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm bg-blue-500 overflow-hidden ${frameClass}`}>
                    {equippedAvatarItem && equippedAvatarItem.imageUrl ? (
                        <img src={equippedAvatarItem.imageUrl} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                        user.username.charAt(0).toUpperCase()
                    )}
                </div>
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-20 py-1 origin-top-right animate-fade-in-up">
                    <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 sm:hidden">
                        <p className="font-semibold text-gray-800 dark:text-white">{user.username}</p>
                        <p className="text-sm text-yellow-600 font-bold">{user.coins || 0} Xu</p>
                    </div>
                    <button onClick={() => { onNavigate('profile'); setIsOpen(false); }} className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">Hồ Sơ Của Tôi</button>
                    <button onClick={() => { onNavigate('notebook'); setIsOpen(false); }} className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        Sổ Tay Ôn Tập 📌
                    </button>
                    <button onClick={() => { onNavigate('shop'); setIsOpen(false); }} className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex justify-between items-center">
                        Cửa Hàng 🛍️
                    </button>
                    <button onClick={() => { onLogout(); setIsOpen(false); }} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">Đăng Xuất</button>
                </div>
            )}
        </div>
    );
};

const DateTimeDisplay: React.FC = () => {
    const [date, setDate] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setDate(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const dateOptions: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit' };
    const dateStr = new Intl.DateTimeFormat('vi-VN', dateOptions).format(date);
    const timeStr = new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(date);

    return (
        <div className="flex flex-col sm:flex-row items-center md:items-start gap-3 text-[20px] font-medium text-gray-500 dark:text-gray-400 mb-2">
            <span className="capitalize">{dateStr}</span>
            <span className="hidden sm:inline text-gray-300 dark:text-gray-600">|</span>
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span className="font-mono font-bold tracking-wide">{timeStr}</span>
            </div>
        </div>
    );
};


const MainLayout: React.FC<MainLayoutProps> = ({ user, currentPage, onNavigate, onLogout, children }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.3);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const equippedThemeItem = user ? SHOP_ITEMS.find(i => i.id === user.equippedTheme) : null;
  const bgClass = equippedThemeItem ? equippedThemeItem.previewClass : 'bg-gray-50 dark:bg-gray-900';

  useEffect(() => {
      if (isDarkMode) {
          document.documentElement.classList.add('dark');
          localStorage.setItem('theme', 'dark');
      } else {
          document.documentElement.classList.remove('dark');
          localStorage.setItem('theme', 'light');
      }
  }, [isDarkMode]);

  useEffect(() => {
      if (!audioRef.current) {
          audioRef.current = new Audio('https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3');
          audioRef.current.loop = true;
      }
      
      audioRef.current.volume = musicVolume;

      if (isMusicPlaying) {
          audioRef.current.play().catch(e => console.log("Autoplay blocked", e));
      } else {
          audioRef.current.pause();
      }
  }, [isMusicPlaying, musicVolume]);


  return (
    <div className={`flex flex-col min-h-screen transition-colors duration-500 ${bgClass}`}>
      <SnowEffect />
      <div className="flex-grow">
        {/* Increased max-width for wider display */}
        <div className="container mx-auto p-4 md:p-6 max-w-[1800px]">
          <header className="mb-8">
            <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between shadow-md sticky top-4 z-30">
                <div className="flex flex-col items-center md:items-start mb-4 md:mb-0">
                    <div className="flex items-center gap-2 mb-1">
                        <DateTimeDisplay />
                        <span className="hidden md:inline-block text-xs font-bold bg-gradient-to-r from-red-500 to-yellow-500 text-white px-2 py-0.5 rounded-md animate-pulse ml-2">
                            Happy New Year 2026!
                        </span>
                    </div>
                    <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white text-center md:text-left cursor-pointer" onClick={() => onNavigate('home')}>
                        HỌC TẬP VUI VẺ
                    </h1>
                </div>
                <nav className="flex items-center gap-4">
                    <ul className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
                        <li><NavButton page="home" currentPage={currentPage} onClick={onNavigate}>Trang Chủ</NavButton></li>
                        <li><NavButton page="library" currentPage={currentPage} onClick={onNavigate} className={currentPage === 'library' ? 'text-blue-600 bg-blue-100' : 'hover:bg-blue-50 text-blue-600'}>Thư Viện 📚</NavButton></li>
                        <li><NavButton page="focus" currentPage={currentPage} onClick={onNavigate} className={currentPage === 'focus' ? 'text-purple-600 bg-purple-100' : 'hover:bg-purple-50 text-purple-600'}>Đồng Hồ ⏱️</NavButton></li>
                        <li><NavButton page="leaderboard" currentPage={currentPage} onClick={onNavigate}>Xếp Hạng</NavButton></li>
                        {user?.role === 'admin' && (
                        <li><NavButton page="admin" currentPage={currentPage} onClick={onNavigate} className={`${currentPage === 'admin' ? 'bg-red-600 text-white' : 'text-red-600 hover:text-red-700 hover:bg-red-100/60'}`}>Quản Trị</NavButton></li>
                        )}
                    </ul>
                    
                    <button 
                        onClick={() => setIsSettingsOpen(true)}
                        className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        title="Cài đặt"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    </button>

                    {user && <UserMenu user={user} onNavigate={onNavigate} onLogout={onLogout} />}
                </nav>
            </div>
          </header>
          <main>
            <div key={currentPage} className="page-fade-in">
              {children}
            </div>
          </main>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-40">
          <button
            onClick={() => onNavigate('home')}
            className={`p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 group flex items-center justify-center border-2 ${
                currentPage === 'home' 
                ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500 cursor-default hover:scale-100' 
                : 'bg-blue-600 border-blue-500 hover:bg-blue-700 text-white hover:border-blue-600'
            }`}
            title="Quay về Trang Chủ"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            <span className="absolute right-full mr-3 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg pointer-events-none font-medium">
                Về Trang Chủ
            </span>
          </button>
      </div>
      
      <SettingsModal 
          isOpen={isSettingsOpen} 
          onClose={() => setIsSettingsOpen(false)}
          isDarkMode={isDarkMode}
          toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          musicVolume={musicVolume}
          setMusicVolume={setMusicVolume}
          isMusicPlaying={isMusicPlaying}
          toggleMusic={() => setIsMusicPlaying(!isMusicPlaying)}
      />

      <footer className="bg-gray-800 dark:bg-black text-white mt-auto transition-colors border-t border-gray-700">
        <div className="container mx-auto max-w-[1800px] px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h4 className="text-lg font-bold mb-3">Về HỌC TẬP VUI VẺ</h4>
              <p className="text-gray-300 text-sm">
                Nền tảng trắc nghiệm thông minh giúp học sinh củng cố kiến thức một cách thú vị và hiệu quả.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-3">Điều Hướng Nhanh</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => onNavigate('home')} className="text-gray-300 hover:text-white transition">Trang Chủ</button></li>
                <li><button onClick={() => onNavigate('library')} className="text-blue-400 hover:text-blue-300 transition font-bold">Thư Viện Kiến Thức</button></li>
                <li><button onClick={() => onNavigate('shop')} className="text-yellow-400 hover:text-yellow-300 transition font-bold">Cửa Hàng</button></li>
                <li><button onClick={() => onNavigate('focus')} className="text-purple-400 hover:text-purple-300 transition font-bold">Đồng Hồ Tập Trung</button></li>
                {user?.role === 'student' && (
                  <li><button onClick={() => onNavigate('notebook')} className="text-gray-300 hover:text-white transition">Sổ Tay Ôn Tập</button></li>
                )}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-3">Hỗ Trợ & Góp Ý</h4>
              <p className="text-gray-300 text-sm">
                Gửi phản hồi: <a href="mailto:support@hoctapvuive.dev" className="text-blue-400 hover:underline">nthieutc@gmail.com</a>
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Một sản phẩm Trung Hiếu _SC.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
