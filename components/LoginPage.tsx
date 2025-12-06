
import React, { useState } from 'react';
import { SubscriptionPlan, MascotConfig } from '../types';
import SnowEffect from './common/SnowEffect';
import Mascot from './common/Mascot';

interface LoginPageProps {
  onLogin: (username: string, role: 'student' | 'admin', grade?: number, plan?: SubscriptionPlan) => void;
  mascotConfig?: MascotConfig; // Add this prop
}

const PromoItem: React.FC<{ icon: string; title: string; desc: string; delay: string }> = ({ icon, title, desc, delay }) => (
    <div className="flex items-start gap-4 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/20 transition-colors animate-slide-in-right group cursor-default" style={{ animationDelay: delay }}>
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-2xl shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform">
            {icon}
        </div>
        <div>
            <h4 className="font-bold text-lg text-white group-hover:text-yellow-300 transition-colors">{title}</h4>
            <p className="text-blue-100 text-sm">{desc}</p>
        </div>
    </div>
);

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, mascotConfig = { type: 'dino' } }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin@ ##');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regGrade, setRegGrade] = useState(5);
  const [regPlan, setRegPlan] = useState<SubscriptionPlan>('7_days');

  const handleLogin = () => {
    if (username === 'admin' && password === 'admin@ ##') {
      onLogin('Admin', 'admin');
    } else if (username.trim() !== '') {
      onLogin(username, 'student');
    }
  };

  const handleRegister = () => {
    if (regUsername.trim() !== '') {
      onLogin(regUsername, 'student', regGrade, regPlan);
    }
  };

  return (
    <div className="min-h-screen w-full relative flex flex-col items-center justify-center overflow-hidden bg-gray-900 py-10">
      <SnowEffect />
      
      <div 
        className="absolute inset-0 z-0"
        style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }}
      >
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/85 to-purple-900/90 backdrop-blur-[2px]"></div>
      </div>

      <div className="absolute top-20 left-20 w-32 h-32 bg-yellow-400/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl animate-float"></div>

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center w-full max-w-[1600px]">
        
        <div className="text-center mb-8 md:mb-12 w-full relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4 shadow-lg">
                <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-white text-sm font-bold tracking-wide uppercase">Hệ thống ôn luyện 4.0</span>
            </div>

            <div className="mb-4 animate-bounce-in">
                <h2 className="font-cursive text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-red-400 to-yellow-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] animate-pulse">
                    Happy New Year 2026
                </h2>
            </div>

            <h1 className="text-[5vw] xl:text-7xl font-black text-white leading-none drop-shadow-2xl whitespace-nowrap overflow-visible">
                HỌC TẬP <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-300">VUI VẺ & HIỆU QUẢ</span>
            </h1>
            
            <p className="text-blue-200 mt-4 text-lg md:text-xl font-medium max-w-2xl mx-auto">
                Khơi dậy niềm đam mê, chinh phục mọi kỳ thi với trợ lý AI thông minh.
            </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 xl:gap-20 w-full">
            
            <div className="hidden lg:flex flex-col items-center justify-center lg:w-1/4 order-2 lg:order-1 relative">
                <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
                
                {/* Replaced Inline Mascot with Component */}
                <div className="w-56 h-64 relative">
                    <Mascot 
                        config={mascotConfig}
                        className="w-full h-full"
                        speechText={<>"Năm mới 2026<br/>Bứt phá thành công!" 🚀</>}
                        bubblePosition="top-right"
                    />
                </div>

                <div className="mt-8 text-center text-white/90 text-sm font-bold bg-white/10 px-6 py-3 rounded-full border border-white/20 backdrop-blur-md shadow-lg">
                    "Tớ là bạn đồng hành của cậu!"
                </div>
            </div>

            <div className="w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden animate-fade-in-up transform transition-all hover:scale-[1.01] order-1 lg:order-2 border-4 border-white/10 relative z-20">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-white/10 transform -skew-x-12"></div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-wider relative z-10">Cổng Đăng Nhập</h2>
                    <p className="text-blue-100 mt-1 font-medium relative z-10">Chào mừng bạn quay trở lại!</p>
                </div>

                <div className="p-8 bg-white">
                    <div className="flex mb-8 bg-gray-100 p-1.5 rounded-2xl">
                    <button
                        onClick={() => setIsLoginView(true)}
                        className={`flex-1 py-3 text-lg font-bold rounded-xl transition-all duration-300 shadow-sm ${isLoginView ? 'bg-white text-blue-700 shadow-md transform scale-105' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'}`}
                    >
                        Đăng Nhập
                    </button>
                    <button
                        onClick={() => setIsLoginView(false)}
                        className={`flex-1 py-3 text-lg font-bold rounded-xl transition-all duration-300 shadow-sm ${!isLoginView ? 'bg-white text-blue-700 shadow-md transform scale-105' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'}`}
                    >
                        Đăng Ký
                    </button>
                    </div>

                    {isLoginView ? (
                    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
                        <div>
                        <label className="block text-base font-bold text-gray-700 mb-2">Tài khoản</label>
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                            </span>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="block w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-gray-900 font-bold text-lg"
                                placeholder="Tên đăng nhập"
                            />
                        </div>
                        </div>
                        <div>
                        <label className="block text-base font-bold text-gray-700 mb-2">Mật khẩu</label>
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                            </span>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="block w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-gray-900 font-bold text-lg"
                                placeholder="••••••••"
                            />
                        </div>
                        </div>
                        <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black py-4 px-4 rounded-xl shadow-lg shadow-blue-500/30 transition duration-300 transform hover:scale-[1.02] text-xl uppercase tracking-wide flex justify-center items-center gap-2">
                            <span>Vào Học Ngay</span>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                        </button>
                    </form>
                    ) : (
                    <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleRegister(); }}>
                        <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Tên tài khoản</label>
                        <input
                            type="text"
                            value={regUsername}
                            onChange={(e) => setRegUsername(e.target.value)}
                            className="block w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors text-gray-900 font-bold"
                            placeholder="Chọn tên..."
                        />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Lớp</label>
                                <select
                                    value={regGrade}
                                    onChange={(e) => setRegGrade(Number(e.target.value))}
                                    className="block w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 font-bold"
                                >
                                    {[...Array(9)].map((_, i) => <option key={i + 1} value={i + 1}>Lớp {i + 1}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Gói</label>
                                <select
                                    value={regPlan}
                                    onChange={(e) => setRegPlan(e.target.value as SubscriptionPlan)}
                                    className="block w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 font-bold"
                                >
                                    <option value="7_days">7 ngày</option>
                                    <option value="1_month">1 tháng</option>
                                    <option value="3_months">3 tháng</option>
                                </select>
                            </div>
                        </div>

                        <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Mật khẩu</label>
                        <input
                            type="password"
                            value={regPassword}
                            onChange={(e) => setRegPassword(e.target.value)}
                            className="block w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors text-gray-900 font-bold"
                            placeholder="••••••••"
                        />
                        </div>
                        <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-black py-4 px-4 rounded-xl shadow-lg shadow-green-500/30 transition duration-300 transform hover:scale-[1.02] text-xl uppercase tracking-wide">
                        Đăng Ký Miễn Phí ✨
                        </button>
                    </form>
                    )}
                </div>
            </div>

            <div className="hidden lg:flex flex-col lg:w-1/4 space-y-4 order-3 pl-8">
                 <h3 className="text-white text-xl font-bold mb-2 uppercase tracking-wide border-l-4 border-yellow-400 pl-3">
                     Tại sao chọn chúng tôi?
                 </h3>
                 <PromoItem 
                    icon="🧠" 
                    title="Trí Tuệ Nhân Tạo" 
                    desc="Phân tích điểm mạnh, điểm yếu và gợi ý lộ trình học."
                    delay="0.1s"
                 />
                 <PromoItem 
                    icon="🎮" 
                    title="Vừa Học Vừa Chơi" 
                    desc="Hệ thống thăng hạng, đổi quà và nuôi thú ảo."
                    delay="0.2s"
                 />
                 <PromoItem 
                    icon="📚" 
                    title="Nội Dung Chuẩn" 
                    desc="Bám sát chương trình giáo dục phổ thông mới nhất."
                    delay="0.3s"
                 />
                 
                 <div className="mt-4 p-5 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-xl transform hover:scale-105 transition-transform cursor-pointer border-2 border-yellow-200">
                     <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl">🎁</span>
                        <h4 className="text-white font-black uppercase text-lg">Ưu đãi đặc biệt</h4>
                     </div>
                     <p className="text-white font-bold text-sm leading-relaxed">
                         Đăng ký tài khoản ngay hôm nay để nhận gói <span className="bg-white text-orange-600 px-1 rounded">VIP 7 Ngày</span> miễn phí!
                     </p>
                 </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default LoginPage;
