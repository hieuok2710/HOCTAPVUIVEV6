
import React, { useState } from 'react';
import { Page } from '../types';

interface LibraryPageProps {
  onNavigate: (page: Page) => void;
}

type LibraryItem = {
    id: number;
    subject: 'Toán học' | 'Tiếng Anh';
    title: string;
    summary: string;
    content: React.ReactNode;
    icon: string;
    color: string;
};

const libraryData: LibraryItem[] = [
    {
        id: 1,
        subject: 'Toán học',
        title: 'Diện Tích Các Hình',
        summary: 'Công thức tính diện tích Tam giác, Hình thang, Hình tròn...',
        icon: '📐',
        color: 'bg-blue-100 text-blue-600',
        content: (
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <h4 className="font-bold text-blue-600 mb-1">Hình Tam Giác</h4>
                    <p>S = (a x h) / 2</p>
                    <p className="text-sm italic opacity-80">(a: độ dài đáy, h: chiều cao)</p>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <h4 className="font-bold text-blue-600 mb-1">Hình Thang</h4>
                    <p>S = ((a + b) x h) / 2</p>
                    <p className="text-sm italic opacity-80">(a, b: hai cạnh đáy, h: chiều cao)</p>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <h4 className="font-bold text-blue-600 mb-1">Hình Tròn</h4>
                    <p>S = r x r x 3.14</p>
                    <p className="text-sm italic opacity-80">(r: bán kính)</p>
                </div>
            </div>
        )
    },
    {
        id: 2,
        subject: 'Toán học',
        title: '7 Hằng Đẳng Thức',
        summary: 'Các hằng đẳng thức đáng nhớ lớp 8-9.',
        icon: '🔢',
        color: 'bg-indigo-100 text-indigo-600',
        content: (
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 font-medium">
                <li>(A + B)² = A² + 2AB + B²</li>
                <li>(A - B)² = A² - 2AB + B²</li>
                <li>A² - B² = (A - B)(A + B)</li>
                <li>(A + B)³ = A³ + 3A²B + 3AB² + B³</li>
                <li>(A - B)³ = A³ - 3A²B + 3AB² - B³</li>
                <li>A³ + B³ = (A + B)(A² - AB + B²)</li>
                <li>A³ - B³ = (A - B)(A² + AB + B²)</li>
            </ul>
        )
    },
    {
        id: 3,
        subject: 'Toán học',
        title: 'Phương Trình Bậc 2',
        summary: 'Cách giải và công thức nghiệm Delta.',
        icon: '📊',
        color: 'bg-cyan-100 text-cyan-600',
        content: (
            <div className="space-y-3 text-gray-700 dark:text-gray-300">
                <p>Dạng tổng quát: <b>ax² + bx + c = 0</b> (a ≠ 0)</p>
                <div className="p-3 border border-gray-200 rounded-lg">
                    <p className="font-bold">Δ = b² - 4ac</p>
                </div>
                <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Δ &lt; 0: Phương trình vô nghiệm</li>
                    <li>Δ = 0: Nghiệm kép x₁ = x₂ = -b / 2a</li>
                    <li>Δ &gt; 0: Hai nghiệm phân biệt:<br/> x₁ = (-b + √Δ) / 2a<br/> x₂ = (-b - √Δ) / 2a</li>
                </ul>
            </div>
        )
    },
    {
        id: 4,
        subject: 'Tiếng Anh',
        title: '12 Thì Cơ Bản (Tenses)',
        summary: 'Tóm tắt cấu trúc Hiện tại đơn, Quá khứ đơn...',
        icon: '🇬🇧',
        color: 'bg-red-100 text-red-600',
        content: (
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
                 <div className="p-3 bg-red-50 dark:bg-gray-700 rounded-lg border-l-4 border-red-500">
                    <h4 className="font-bold text-red-700 dark:text-red-400">Hiện tại đơn (Present Simple)</h4>
                    <p>S + V(s/es) + O</p>
                    <p className="text-xs mt-1">VD: She plays tennis.</p>
                </div>
                 <div className="p-3 bg-red-50 dark:bg-gray-700 rounded-lg border-l-4 border-red-500">
                    <h4 className="font-bold text-red-700 dark:text-red-400">Quá khứ đơn (Past Simple)</h4>
                    <p>S + V2/ed + O</p>
                    <p className="text-xs mt-1">VD: I watched TV yesterday.</p>
                </div>
                 <div className="p-3 bg-red-50 dark:bg-gray-700 rounded-lg border-l-4 border-red-500">
                    <h4 className="font-bold text-red-700 dark:text-red-400">Tương lai đơn (Future Simple)</h4>
                    <p>S + will + V-inf</p>
                    <p className="text-xs mt-1">VD: We will travel soon.</p>
                </div>
            </div>
        )
    },
    {
        id: 5,
        subject: 'Tiếng Anh',
        title: 'Động Từ Bất Quy Tắc',
        summary: 'Các động từ phổ biến thường gặp.',
        icon: '📖',
        color: 'bg-pink-100 text-pink-600',
        content: (
            <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
                <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        <th className="px-2 py-2">V1</th>
                        <th className="px-2 py-2">V2 (Past)</th>
                        <th className="px-2 py-2">V3 (P.P)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b dark:border-gray-700"><td>be</td><td>was/were</td><td>been</td></tr>
                    <tr className="border-b dark:border-gray-700"><td>go</td><td>went</td><td>gone</td></tr>
                    <tr className="border-b dark:border-gray-700"><td>do</td><td>did</td><td>done</td></tr>
                    <tr className="border-b dark:border-gray-700"><td>eat</td><td>ate</td><td>eaten</td></tr>
                    <tr className="border-b dark:border-gray-700"><td>see</td><td>saw</td><td>seen</td></tr>
                </tbody>
            </table>
        )
    },
    {
        id: 6,
        subject: 'Toán học',
        title: 'Chuyển Động Đều',
        summary: 'Công thức vận tốc, quãng đường, thời gian.',
        icon: '🚗',
        color: 'bg-green-100 text-green-600',
        content: (
             <div className="space-y-4 text-gray-700 dark:text-gray-300">
                 <div className="flex items-center gap-4">
                     <div className="text-2xl font-black bg-gray-100 w-12 h-12 flex items-center justify-center rounded-full">v</div>
                     <div>
                         <p className="font-bold">Vận tốc = Quãng đường : Thời gian</p>
                         <p className="font-mono bg-gray-100 px-2 rounded mt-1">v = s : t</p>
                     </div>
                 </div>
                 <div className="flex items-center gap-4">
                     <div className="text-2xl font-black bg-gray-100 w-12 h-12 flex items-center justify-center rounded-full">s</div>
                     <div>
                         <p className="font-bold">Quãng đường = Vận tốc x Thời gian</p>
                         <p className="font-mono bg-gray-100 px-2 rounded mt-1">s = v x t</p>
                     </div>
                 </div>
                 <div className="flex items-center gap-4">
                     <div className="text-2xl font-black bg-gray-100 w-12 h-12 flex items-center justify-center rounded-full">t</div>
                     <div>
                         <p className="font-bold">Thời gian = Quãng đường : Vận tốc</p>
                         <p className="font-mono bg-gray-100 px-2 rounded mt-1">t = s : v</p>
                     </div>
                 </div>
             </div>
        )
    }
];

const LibraryPage: React.FC<LibraryPageProps> = ({ onNavigate }) => {
    const [filter, setFilter] = useState<'all' | 'Toán học' | 'Tiếng Anh'>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const filteredData = libraryData.filter(item => {
        const matchSubject = filter === 'all' || item.subject === filter;
        const matchSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.summary.toLowerCase().includes(searchTerm.toLowerCase());
        return matchSubject && matchSearch;
    });

    return (
        <div className="max-w-6xl mx-auto p-4 page-fade-in">
             {/* Header */}
             <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <button onClick={() => onNavigate('home')} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7 7-7m8 14l-7-7 7-7"></path></svg>
                    </button>
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                            <span className="text-blue-600">📚</span> Thư Viện Kiến Thức
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Ôn tập công thức & ngữ pháp trước khi thi.</p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </span>
                        <input 
                            type="text" 
                            placeholder="Tìm kiếm..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1 border border-gray-200 dark:border-gray-600">
                        <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-md font-bold text-sm transition-all ${filter === 'all' ? 'bg-white dark:bg-gray-600 text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}>Tất cả</button>
                        <button onClick={() => setFilter('Toán học')} className={`px-4 py-2 rounded-md font-bold text-sm transition-all ${filter === 'Toán học' ? 'bg-white dark:bg-gray-600 text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}>Toán</button>
                        <button onClick={() => setFilter('Tiếng Anh')} className={`px-4 py-2 rounded-md font-bold text-sm transition-all ${filter === 'Tiếng Anh' ? 'bg-white dark:bg-gray-600 text-red-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}>Anh</button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredData.map(item => (
                    <div key={item.id} className={`bg-white dark:bg-gray-800 rounded-2xl shadow-md border-2 border-transparent hover:border-blue-200 dark:hover:border-blue-800 transition-all overflow-hidden flex flex-col ${expandedId === item.id ? 'row-span-2' : ''}`}>
                        <div className="p-6 cursor-pointer" onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}>
                            <div className="flex justify-between items-start mb-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${item.color}`}>
                                    {item.icon}
                                </div>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full border ${item.subject === 'Toán học' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                                    {item.subject}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2">{item.summary}</p>
                        </div>
                        
                        {/* Expandable Content */}
                        <div className={`bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 transition-all duration-300 ease-in-out ${expandedId === item.id ? 'max-h-96 opacity-100 p-6 overflow-y-auto custom-scrollbar' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                            {item.content}
                        </div>
                        
                        <div className="px-6 py-3 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 mt-auto">
                            <button 
                                onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                                className="w-full text-center text-blue-600 hover:text-blue-700 text-sm font-bold py-1 flex items-center justify-center gap-1"
                            >
                                {expandedId === item.id ? 'Thu gọn' : 'Xem chi tiết'}
                                <svg className={`w-4 h-4 transition-transform ${expandedId === item.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredData.length === 0 && (
                <div className="text-center py-20">
                    <div className="text-6xl mb-4 opacity-50">🔍</div>
                    <p className="text-gray-500 text-lg">Không tìm thấy nội dung phù hợp.</p>
                </div>
            )}
        </div>
    );
};

export default LibraryPage;
