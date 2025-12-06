
import React, { useState, useEffect, useRef } from 'react';
import { Page } from '../types';

interface FocusPageProps {
    onNavigate: (page: Page) => void;
    onSessionComplete: (minutes: number) => void;
}

const FocusPage: React.FC<FocusPageProps> = ({ onNavigate, onSessionComplete }) => {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState<'focus' | 'break'>('focus');
    const [tasks, setTasks] = useState<{ id: number; text: string; completed: boolean }[]>([]);
    const [newTask, setNewTask] = useState('');

    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | null = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            if (interval) clearInterval(interval);
            setIsActive(false);
            if (mode === 'focus') {
                playAlarm();
                onSessionComplete(25);
                alert("Bạn đã hoàn thành phiên tập trung! Hãy nghỉ ngơi 5 phút nhé.");
                setMode('break');
                setTimeLeft(5 * 60);
            } else {
                playAlarm();
                alert("Hết giờ nghỉ! Quay lại học thôi.");
                setMode('focus');
                setTimeLeft(25 * 60);
            }
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, timeLeft, mode, onSessionComplete]);

    const playAlarm = () => {
        const audio = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');
        audio.play().catch(e => console.log(e));
    };

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
        setNewTask('');
    };

    const toggleTask = (id: number) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const progress = mode === 'focus' 
        ? ((25 * 60 - timeLeft) / (25 * 60)) * 100 
        : ((5 * 60 - timeLeft) / (5 * 60)) * 100;

    return (
        <div className="max-w-5xl mx-auto p-4 page-fade-in">
            <div className="flex justify-between items-center mb-6">
                <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors">
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7 7-7m8 14l-7-7 7-7"></path></svg>
                     Quay lại
                </button>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Đồng Hồ Tập Trung</h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Timer Section */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center text-center border border-gray-200 dark:border-gray-700">
                    <div className="relative w-64 h-64 flex items-center justify-center mb-8">
                        {/* Circular Progress SVG */}
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-200 dark:text-gray-700" />
                            <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="12" fill="transparent" 
                                strokeDasharray={2 * Math.PI * 120} 
                                strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)} 
                                className={`${mode === 'focus' ? 'text-red-500' : 'text-green-500'} transition-all duration-1000`} 
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className={`text-6xl font-mono font-bold ${mode === 'focus' ? 'text-gray-800 dark:text-white' : 'text-green-600'}`}>
                                {formatTime(timeLeft)}
                            </span>
                            <span className="uppercase tracking-widest text-sm font-semibold text-gray-500 mt-2">
                                {mode === 'focus' ? 'ĐANG HỌC' : 'NGHỈ NGƠI'}
                            </span>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <button 
                            onClick={toggleTimer}
                            className={`px-8 py-3 rounded-full font-bold text-lg text-white shadow-lg transition-transform transform active:scale-95 ${isActive ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                        >
                            {isActive ? 'Tạm Dừng' : 'Bắt Đầu'}
                        </button>
                        <button 
                            onClick={resetTimer}
                            className="px-8 py-3 rounded-full font-bold text-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 shadow-lg transition-transform transform active:scale-95"
                        >
                            Đặt Lại
                        </button>
                    </div>
                    <p className="mt-6 text-sm text-gray-500">
                        Hoàn thành 25 phút tập trung để nhận <span className="font-bold text-yellow-500">20 Xu</span>!
                    </p>
                </div>

                {/* Tasks Section */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                        <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
                        Mục Tiêu Phiên Này
                    </h3>
                    
                    <form onSubmit={addTask} className="mb-4 flex gap-2">
                        <input 
                            type="text" 
                            value={newTask} 
                            onChange={(e) => setNewTask(e.target.value)} 
                            placeholder="Nhập mục tiêu..." 
                            className="flex-grow px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-bold">+</button>
                    </form>

                    <div className="flex-grow overflow-y-auto space-y-2 max-h-[300px]">
                        {tasks.length === 0 && <p className="text-center text-gray-400 mt-10">Chưa có mục tiêu nào.</p>}
                        {tasks.map(task => (
                            <div key={task.id} className={`flex items-center justify-between p-3 rounded-lg border ${task.completed ? 'bg-green-50 border-green-200 dark:bg-green-900/20' : 'bg-gray-50 border-gray-200 dark:bg-gray-700'}`}>
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <button 
                                        onClick={() => toggleTask(task.id)}
                                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-400'}`}
                                    >
                                        {task.completed && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>}
                                    </button>
                                    <span className={`truncate ${task.completed ? 'line-through text-gray-400' : 'text-gray-800 dark:text-gray-200'}`}>{task.text}</span>
                                </div>
                                <button onClick={() => deleteTask(task.id)} className="text-red-500 hover:text-red-700 p-1">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FocusPage;
