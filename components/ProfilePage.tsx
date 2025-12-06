
import React, { useState, useEffect } from 'react';
import { User, Page, Achievement } from '../types';
import Tooltip from './common/Tooltip';
import { SHOP_ITEMS } from '../services/shopData';

interface ProfilePageProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  onNavigate: (page: Page) => void;
}

export const achievementsList: Achievement[] = [
    { id: 'rookie', title: 'Người Tập Sự', description: 'Hoàn thành bài thi đầu tiên của bạn.', icon: '🏅', color: 'bg-blue-100 text-blue-600' },
    { id: 'hardworking', title: 'Chăm Chỉ', description: 'Đăng nhập 3 ngày liên tiếp.', icon: '🔥', color: 'bg-orange-100 text-orange-600' },
    { id: 'prodigy', title: 'Thần Đồng', description: 'Đạt điểm tối đa (100%) trong một bài thi.', icon: '💯', color: 'bg-purple-100 text-purple-600' },
    { id: 'speedster', title: 'Tốc Độ', description: 'Hoàn thành bài thi dưới 5 phút.', icon: '⚡', color: 'bg-yellow-100 text-yellow-600' },
];

const Heatmap: React.FC<{ activityLog: Record<string, number> }> = ({ activityLog }) => {
    // Generate last 3 months dates
    const days = [];
    const today = new Date();
    for (let i = 89; i >= 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        days.push(d);
    }

    const getColor = (count: number) => {
        if (!count) return 'bg-gray-200 dark:bg-gray-700';
        if (count >= 5) return 'bg-green-600';
        if (count >= 3) return 'bg-green-500';
        if (count >= 1) return 'bg-green-300';
        return 'bg-gray-200';
    };

    return (
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <h4 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"></path></svg>
                Biểu Đồ Nhiệt Huyết (3 tháng qua)
            </h4>
            <div className="flex flex-wrap gap-1 justify-center sm:justify-start">
                {days.map((date, idx) => {
                    const dateStr = date.toISOString().split('T')[0];
                    const count = activityLog[dateStr] || 0;
                    return (
                        <div 
                            key={idx} 
                            className={`w-3 h-3 md:w-4 md:h-4 rounded-sm ${getColor(count)} relative group`}
                            title={`${dateStr}: ${count} hoạt động`}
                        >
                             {/* Simple Tooltip on Hover */}
                             <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 hidden group-hover:block bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
                                 {date.toLocaleDateString('vi-VN')}: {count} bài
                             </div>
                        </div>
                    );
                })}
            </div>
            <div className="flex items-center gap-2 mt-4 text-xs text-gray-500 justify-end">
                <span>Ít</span>
                <div className="w-3 h-3 bg-gray-200 rounded-sm"></div>
                <div className="w-3 h-3 bg-green-300 rounded-sm"></div>
                <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                <div className="w-3 h-3 bg-green-600 rounded-sm"></div>
                <span>Nhiều</span>
            </div>
        </div>
    );
};

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onUpdateUser, onNavigate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'achievements'>('info');
  const [formData, setFormData] = useState({
    username: user.username,
    grade: user.grade || 5,
  });
  const [showSuccess, setShowSuccess] = useState(false);

  // Get equipped frame class
  const equippedFrameItem = SHOP_ITEMS.find(i => i.id === user.equippedFrame);
  const frameClass = equippedFrameItem ? equippedFrameItem.previewClass : '';
  
  const equippedAvatarItem = SHOP_ITEMS.find(i => i.id === user.equippedAvatar);

  useEffect(() => {
    setFormData({
      username: user.username,
      grade: user.grade || 5,
    });
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'grade' ? parseInt(value, 10) : value }));
  };

  const handleSave = () => {
    onUpdateUser({ ...user, username: formData.username, grade: formData.grade });
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const handleCancel = () => {
    setFormData({ username: user.username, grade: user.grade || 5 });
    setIsEditing(false);
  };
  
  const getPlanName = (plan?: string) => {
      switch(plan) {
          case '7_days': return '7 ngày (Dùng thử)';
          case '1_month': return '1 tháng';
          case '3_months': return '3 tháng';
          case '6_months': return '6 tháng';
          case '1_year': return '12 tháng';
          default: return 'Không xác định';
      }
  };

  const formatDate = (timestamp?: number) => {
      if (!timestamp) return 'Không có thời hạn';
      return new Intl.DateTimeFormat('vi-VN', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
      }).format(new Date(timestamp));
  };
  
  const isExpired = user.subscriptionEnd ? Date.now() > user.subscriptionEnd : false;
  
  const userAchievements = user.achievements || [];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-8 text-center text-white relative">
             <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-lg border border-white/30">
                <span className="text-2xl">💰</span>
                <span className="font-bold text-lg">{user.coins || 0} Xu</span>
             </div>

             {/* Avatar with Frame */}
             <div className={`w-28 h-28 bg-blue-400 rounded-full flex items-center justify-center text-white font-bold text-5xl mb-4 mx-auto shadow-lg ${frameClass} overflow-hidden`}>
                {equippedAvatarItem && equippedAvatarItem.imageUrl ? (
                    <img src={equippedAvatarItem.imageUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                    user.username.charAt(0).toUpperCase()
                )}
            </div>
            
            <h3 className="text-3xl font-bold">{user.username}</h3>
            <p className="text-blue-100 mt-1">{user.role === 'admin' ? 'Quản Trị Viên' : 'Học Sinh Xuất Sắc'}</p>
            
            <div className="flex justify-center mt-6 gap-2">
                <button 
                    onClick={() => setActiveTab('info')}
                    className={`px-6 py-2 rounded-full font-semibold transition-all ${activeTab === 'info' ? 'bg-white text-blue-600 shadow-md' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                    Thông Tin
                </button>
                <button 
                    onClick={() => setActiveTab('achievements')}
                    className={`px-6 py-2 rounded-full font-semibold transition-all ${activeTab === 'achievements' ? 'bg-white text-blue-600 shadow-md' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                    Thành Tích ({userAchievements.length}/{achievementsList.length})
                </button>
            </div>
        </div>

        <div className="p-8">
            {activeTab === 'info' ? (
                <>
                    {isEditing ? (
                        // --- EDITING VIEW ---
                        <div className="space-y-6 max-w-lg mx-auto animate-fade-in-up">
                            <div>
                                <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tên người dùng</label>
                                <input
                                    type="text"
                                    name="username"
                                    id="username"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    className="mt-1 block w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                />
                            </div>
                            {user.role === 'student' && (
                                <div>
                                    <label htmlFor="grade" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Lớp</label>
                                    <select
                                        name="grade"
                                        id="grade"
                                        value={formData.grade}
                                        onChange={handleInputChange}
                                        className="mt-1 block w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                    >
                                        {[...Array(9)].map((_, i) => <option key={i+1} value={i+1}>Lớp {i+1}</option>)}
                                    </select>
                                </div>
                            )}
                            <div className="flex justify-end gap-4 mt-6">
                                <button onClick={handleCancel} className="bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white font-semibold py-2 px-5 rounded-lg transition">Hủy</button>
                                <button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-lg transition">Lưu Thay Đổi</button>
                            </div>
                        </div>
                    ) : (
                        // --- DISPLAY VIEW ---
                        <div className="space-y-6 max-w-4xl mx-auto animate-fade-in-up">
                            
                            {/* Heatmap Section */}
                            <Heatmap activityLog={user.activityLog || {}} />
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 flex justify-between items-center">
                                        <div>
                                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Số dư hiện tại</p>
                                            <p className="text-xl font-bold text-yellow-600 dark:text-yellow-400 mt-1">{user.coins || 0} Xu</p>
                                        </div>
                                        <div className="text-3xl">💰</div>
                                    </div>
                                    <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                                        <div className="flex items-center">
                                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Tên người dùng</p>
                                            <Tooltip text="Đây là tên sẽ hiển thị của bạn trên bảng xếp hạng và trong ứng dụng." />
                                        </div>
                                        <p className="text-lg font-semibold text-gray-800 dark:text-white mt-1">{user.username}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                     <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 flex justify-between items-center">
                                        <div>
                                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Thời gian tập trung</p>
                                            <p className="text-xl font-bold text-blue-600 dark:text-blue-400 mt-1">{user.totalFocusMinutes || 0} phút</p>
                                        </div>
                                        <div className="text-3xl">⏱️</div>
                                    </div>
                                    {user.role === 'student' && user.grade && (
                                        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                                            <div className="flex items-center">
                                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Lớp</p>
                                                <Tooltip text="Lớp học của bạn giúp hệ thống tạo ra các câu hỏi phù hợp với trình độ." />
                                            </div>
                                            <p className="text-lg font-semibold text-gray-800 dark:text-white mt-1">Lớp {user.grade}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            {user.role === 'student' && (
                                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                                    <div className="flex items-center">
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Gói dịch vụ</p>
                                        <Tooltip text="Gói dịch vụ hiện tại của bạn." />
                                    </div>
                                    <div className="flex justify-between items-center mt-1">
                                        <p className="text-lg font-semibold text-blue-700 dark:text-blue-400">{getPlanName(user.subscriptionPlan)}</p>
                                        {user.subscriptionEnd && (
                                            <span className={`text-sm font-medium px-2 py-1 rounded ${isExpired ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                                {isExpired ? 'Đã hết hạn' : `Hết hạn: ${formatDate(user.subscriptionEnd)}`}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )}

                            <div className="pt-6 text-center flex gap-4 justify-center">
                                <button onClick={() => setIsEditing(true)} className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold py-3 px-6 rounded-lg transition shadow-sm">
                                    Chỉnh sửa Hồ sơ
                                </button>
                                <button onClick={() => onNavigate('shop')} className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-lg transition shadow-md flex items-center gap-2">
                                    Đến Cửa Hàng
                                </button>
                            </div>
                        </div>
                    )}
                </>
            ) : (
                // --- ACHIEVEMENTS VIEW ---
                <div className="animate-fade-in-up">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {achievementsList.map((achievement) => {
                            const isUnlocked = userAchievements.includes(achievement.id);
                            return (
                                <div key={achievement.id} className={`flex items-center p-4 rounded-xl border-2 transition-all ${isUnlocked ? 'bg-white dark:bg-gray-700 border-blue-200 dark:border-blue-900 shadow-sm' : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 opacity-60 grayscale'}`}>
                                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mr-4 shadow-sm ${isUnlocked ? achievement.color : 'bg-gray-200 dark:bg-gray-600 text-gray-400'}`}>
                                        {achievement.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-gray-800 dark:text-white flex items-center gap-2">
                                            {achievement.title}
                                            {isUnlocked && <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full border border-green-200">Đã đạt được</span>}
                                        </h4>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{achievement.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {showSuccess && (
                <div className="mt-4 text-center text-green-600 bg-green-100 p-3 rounded-lg animate-fade-in-up">
                    ✓ Cập nhật hồ sơ thành công!
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;