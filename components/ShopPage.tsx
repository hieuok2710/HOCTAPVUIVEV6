
import React, { useState } from 'react';
import { User, Page, ShopItem, ShopItemType } from '../types';
import { SHOP_ITEMS } from '../services/shopData';

interface ShopPageProps {
    user: User;
    onUpdateUser: (updatedUser: User) => void;
    onNavigate: (page: Page) => void;
}

const ShopPage: React.FC<ShopPageProps> = ({ user, onUpdateUser, onNavigate }) => {
    const [activeTab, setActiveTab] = useState<ShopItemType>('frame');
    const [feedbackMsg, setFeedbackMsg] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

    // Ensure inventory exists
    const userInventory = user.inventory || [];
    const userCoins = user.coins || 0;

    const showFeedback = (msg: string, type: 'success' | 'error') => {
        setFeedbackMsg({ msg, type });
        setTimeout(() => setFeedbackMsg(null), 3000);
    };

    const handleBuy = (item: ShopItem) => {
        if (userInventory.includes(item.id)) {
            showFeedback('Bạn đã sở hữu vật phẩm này rồi!', 'error');
            return;
        }
        if (userCoins < item.price) {
            showFeedback('Bạn không đủ Xu!', 'error');
            return;
        }

        const updatedUser = {
            ...user,
            coins: userCoins - item.price,
            inventory: [...userInventory, item.id]
        };
        onUpdateUser(updatedUser);
        showFeedback(`Mua thành công: ${item.name}`, 'success');
    };

    const handleEquip = (item: ShopItem) => {
        let updatedUser = { ...user };
        if (item.type === 'frame') {
            updatedUser.equippedFrame = item.id;
        } else if (item.type === 'theme') {
            updatedUser.equippedTheme = item.id;
        } else if (item.type === 'avatar') {
            updatedUser.equippedAvatar = item.id;
        } else if (item.type === 'title') {
            updatedUser.equippedTitle = item.id;
        }
        onUpdateUser(updatedUser);
        showFeedback(`Đã trang bị: ${item.name}`, 'success');
    };

    const filteredItems = SHOP_ITEMS.filter(item => item.type === activeTab);

    return (
        <div className="w-full mx-auto p-4">
            {/* Header with Coin Balance */}
            <div className="flex flex-col md:flex-row justify-between items-center bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-lg mb-8">
                <div>
                    <h2 className="text-4xl font-extrabold mb-2 flex items-center gap-3">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                        Cửa Hàng Đổi Quà
                    </h2>
                    <p className="text-indigo-100 text-lg">Dùng xu tích lũy để đổi lấy những vật phẩm độc đáo!</p>
                </div>
                <div className="mt-6 md:mt-0 bg-white/20 backdrop-blur-md rounded-full px-8 py-4 flex items-center gap-4 border border-white/30">
                    <div className="text-right">
                        <p className="text-sm text-indigo-100 font-medium uppercase tracking-wider">Số dư của bạn</p>
                        <p className="text-3xl font-bold text-yellow-300 shadow-black drop-shadow-md">{userCoins.toLocaleString()} Xu</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-2xl shadow-lg border-2 border-yellow-200">
                        💰
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex justify-center mb-8 overflow-x-auto">
                <div className="bg-white dark:bg-gray-800 p-1 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 inline-flex">
                    <button
                        onClick={() => setActiveTab('frame')}
                        className={`px-4 sm:px-6 py-3 rounded-lg font-bold transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${activeTab === 'frame' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    >
                        <span className="text-xl">🖼️</span> Khung Avatar
                    </button>
                    <button
                        onClick={() => setActiveTab('avatar')}
                        className={`px-4 sm:px-6 py-3 rounded-lg font-bold transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${activeTab === 'avatar' ? 'bg-orange-600 text-white shadow-md' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    >
                        <span className="text-xl">👤</span> Ảnh Avatar
                    </button>
                    <button
                        onClick={() => setActiveTab('title')}
                        className={`px-4 sm:px-6 py-3 rounded-lg font-bold transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${activeTab === 'title' ? 'bg-pink-600 text-white shadow-md' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    >
                        <span className="text-xl">👑</span> Danh Hiệu
                    </button>
                    <button
                        onClick={() => setActiveTab('theme')}
                        className={`px-4 sm:px-6 py-3 rounded-lg font-bold transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${activeTab === 'theme' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    >
                        <span className="text-xl">🎨</span> Giao diện
                    </button>
                </div>
            </div>

            {/* Feedback Message */}
            {feedbackMsg && (
                <div className={`fixed top-24 right-4 z-50 px-6 py-4 rounded-lg shadow-xl animate-bounce-in text-white font-bold ${feedbackMsg.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
                    {feedbackMsg.type === 'success' ? '✓' : '✕'} {feedbackMsg.msg}
                </div>
            )}

            {/* Shop Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredItems.map(item => {
                    const isOwned = userInventory.includes(item.id) || item.price === 0;
                    const isEquipped = (activeTab === 'frame' && user.equippedFrame === item.id) || 
                                       (activeTab === 'theme' && user.equippedTheme === item.id) ||
                                       (activeTab === 'avatar' && user.equippedAvatar === item.id) ||
                                       (activeTab === 'title' && user.equippedTitle === item.id) ||
                                       (!user.equippedFrame && item.id === 'frame_default') ||
                                       (!user.equippedTheme && item.id === 'theme_default') ||
                                       (!user.equippedAvatar && activeTab === 'avatar' && false);

                    return (
                        <div key={item.id} className={`bg-white dark:bg-gray-800 rounded-2xl shadow-md border-2 transition-all hover:shadow-xl flex flex-col overflow-hidden relative ${isEquipped ? 'border-green-500 ring-2 ring-green-200 dark:ring-green-900' : 'border-gray-100 dark:border-gray-700'}`}>
                            
                            {/* New Badge */}
                            {item.isNew && (
                                <div className="absolute top-2 left-2 z-20 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded-full shadow-lg animate-pulse">
                                    MỚI
                                </div>
                            )}

                            {/* Preview Area */}
                            <div className="h-48 bg-gray-50 dark:bg-gray-900 flex items-center justify-center border-b border-gray-100 dark:border-gray-700 p-6 relative">
                                {activeTab === 'frame' ? (
                                    <div className={`w-28 h-28 rounded-full bg-gray-300 flex items-center justify-center text-3xl text-gray-500 ${item.previewClass} overflow-hidden`}>
                                        {user.equippedAvatar ? (
                                             <img src={SHOP_ITEMS.find(i => i.id === user.equippedAvatar)?.imageUrl} alt="Avatar" className="w-full h-full object-cover" />
                                        ) : (
                                             user.username.charAt(0).toUpperCase()
                                        )}
                                    </div>
                                ) : activeTab === 'avatar' ? (
                                    <div className="relative group">
                                        <div className={`w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl ${item.previewClass || 'bg-white'}`}>
                                            {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />}
                                        </div>
                                        <div className="absolute -top-1 -right-1 text-2xl animate-bounce drop-shadow-md">✨</div>
                                    </div>
                                ) : activeTab === 'title' ? (
                                    <div className={`px-4 py-2 rounded-lg font-bold text-lg shadow-md ${item.previewClass}`}>
                                        {item.name}
                                    </div>
                                ) : (
                                    <div className={`w-full h-full rounded-xl shadow-inner flex items-center justify-center text-gray-500 font-medium ${item.previewClass}`}>
                                        Preview Theme
                                    </div>
                                )}
                                
                                {isEquipped && (
                                    <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg z-10">
                                        ĐANG DÙNG
                                    </div>
                                )}
                            </div>

                            {/* Content Area */}
                            <div className="p-6 flex-grow flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-white leading-tight">{item.name}</h3>
                                    {item.price > 0 ? (
                                        <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-sm font-bold whitespace-nowrap ml-2">
                                            {item.price} Xu
                                        </span>
                                    ) : (
                                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm font-bold whitespace-nowrap ml-2">
                                            Miễn phí
                                        </span>
                                    )}
                                </div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 flex-grow">{item.description}</p>

                                {isOwned ? (
                                    <button
                                        onClick={() => handleEquip(item)}
                                        disabled={isEquipped}
                                        className={`w-full py-3 rounded-xl font-bold transition-transform transform active:scale-95 ${
                                            isEquipped 
                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                            : 'bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg'
                                        }`}
                                    >
                                        {isEquipped ? 'Đang Sử Dụng' : 'Trang Bị Ngay'}
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleBuy(item)}
                                        className="w-full py-3 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-transform transform active:scale-95 flex items-center justify-center gap-2"
                                    >
                                        Mua với {item.price} <span className="text-yellow-300">💰</span>
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
            
            <div className="mt-12 text-center">
                <button onClick={() => onNavigate('home')} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white font-medium transition-colors">
                    ← Quay lại Trang Chủ
                </button>
            </div>
        </div>
    );
};

export default ShopPage;
