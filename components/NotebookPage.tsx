
import React, { useState } from 'react';
import { BankQuestion, Page } from '../types';

interface NotebookPageProps {
    bookmarkedIds: string[];
    allQuestions: BankQuestion[];
    onNavigate: (page: Page) => void;
    onRemoveBookmark: (id: string) => void;
}

const NotebookPage: React.FC<NotebookPageProps> = ({ bookmarkedIds, allQuestions, onNavigate, onRemoveBookmark }) => {
    const bookmarkedQuestions = allQuestions.filter(q => q.id && bookmarkedIds.includes(q.id));
    const [filterTopic, setFilterTopic] = useState('all');

    const filtered = filterTopic === 'all' 
        ? bookmarkedQuestions 
        : bookmarkedQuestions.filter(q => q.topic === filterTopic);

    return (
        <div className="max-w-7xl mx-auto p-4 page-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div className="flex items-center gap-4">
                    <button onClick={() => onNavigate('home')} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7 7-7m8 14l-7-7 7-7"></path></svg>
                    </button>
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Sổ Tay Ôn Tập</h2>
                </div>
                
                <div className="flex bg-white dark:bg-gray-800 rounded-lg shadow-sm p-1 border border-gray-200 dark:border-gray-700">
                    <button onClick={() => setFilterTopic('all')} className={`px-4 py-2 rounded-md font-medium transition ${filterTopic === 'all' ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>Tất cả</button>
                    <button onClick={() => setFilterTopic('Toán học')} className={`px-4 py-2 rounded-md font-medium transition ${filterTopic === 'Toán học' ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>Toán học</button>
                    <button onClick={() => setFilterTopic('Tiếng Anh')} className={`px-4 py-2 rounded-md font-medium transition ${filterTopic === 'Tiếng Anh' ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>Tiếng Anh</button>
                </div>
            </div>

            {bookmarkedQuestions.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700">
                    <div className="text-6xl mb-4">📌</div>
                    <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300">Sổ tay trống rỗng!</h3>
                    <p className="text-gray-500 mt-2">Hãy bấm vào ngôi sao <span className="text-yellow-400">★</span> khi làm bài để lưu câu hỏi khó vào đây.</p>
                    <button onClick={() => onNavigate('home')} className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-bold">
                        Làm bài ngay
                    </button>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((q, idx) => (
                        <div key={q.id || idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden transition-transform hover:scale-[1.01]">
                            <div className="bg-gray-50 dark:bg-gray-900 px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${q.topic === 'Toán học' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                                        {q.topic}
                                    </span>
                                    <span className="text-gray-500 text-sm font-semibold">Lớp {q.grade}</span>
                                </div>
                                <button 
                                    onClick={() => q.id && onRemoveBookmark(q.id)}
                                    className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition"
                                    title="Xóa khỏi sổ tay"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                </button>
                            </div>
                            <div className="p-6">
                                <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-4">{q.text}</h4>
                                {q.imageUrl && (
                                    <img src={q.imageUrl} alt="Minh họa" className="max-h-48 rounded-lg border border-gray-200 mb-4" />
                                )}
                                <div className="space-y-2">
                                    {q.options.map((opt, i) => (
                                        <div key={i} className={`p-3 rounded-lg border-2 flex items-center ${i === q.answer ? 'bg-green-50 border-green-500 text-green-800 font-semibold' : 'bg-white border-gray-200 text-gray-500'}`}>
                                            <span className="w-8 h-8 rounded-full border-2 flex items-center justify-center mr-3 text-sm font-bold shrink-0 border-current">
                                                {String.fromCharCode(65 + i)}
                                            </span>
                                            {opt}
                                            {i === q.answer && <span className="ml-auto text-green-600">✓ Đáp án đúng</span>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default NotebookPage;
