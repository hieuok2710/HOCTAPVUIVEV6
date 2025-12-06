
import React, { useState, useRef, useEffect, useMemo } from 'react';
import LazyImage from './common/LazyImage';
import { BankQuestion, User, SubscriptionPlan, MascotConfig, MascotType } from '../types';
import QuestionForm from './admin/QuestionForm';
import Mascot from './common/Mascot';

type AdminView = 'qbank' | 'users' | 'images' | 'backup' | 'mascot';

interface TopicStat {
    total: number;
    byGrade: Record<number, number>;
}

interface AdminPageProps {
  galleryImages: string[];
  onAddImage: (imageDataUrl: string) => void;
  onDeleteImage: (index: number) => void;
  questionBank: BankQuestion[];
  onUpdateQuestionBank: (newBank: BankQuestion[]) => void;
  onRestore: (data: { questionBank: BankQuestion[], galleryImages: string[], registeredUsers: User[] }) => void;
  users?: User[];
  onUpdateUserGrade?: (username: string, newGrade: number) => void;
  onCreateUser?: (newUser: User) => void;
  onDeleteUser?: (username: string) => void;
  mascotConfig: MascotConfig;
  onUpdateMascotConfig: (config: MascotConfig) => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ 
    galleryImages, 
    onAddImage, 
    onDeleteImage, 
    questionBank, 
    onUpdateQuestionBank, 
    onRestore,
    users = [],
    onUpdateUserGrade,
    onCreateUser,
    onDeleteUser,
    mascotConfig,
    onUpdateMascotConfig
}) => {
  const [activeView, setActiveView] = useState<AdminView>('qbank');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const restoreInputRef = useRef<HTMLInputElement>(null);
  const fileInputMascotRef = useRef<HTMLInputElement>(null); // New ref for Mascot Upload
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  // Pagination state
  const [qBankPage, setQBankPage] = useState(1);
  const QUESTIONS_PER_PAGE = 10;
  
  // State for editing user grade
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [tempGrade, setTempGrade] = useState<number>(1);

  // State for creating user
  const [isCreateUserModalOpen, setIsCreateUserModalOpen] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newRole, setNewRole] = useState<'student' | 'admin'>('student');
  const [newGrade, setNewGrade] = useState<number>(5);
  const [newPlan, setNewPlan] = useState<SubscriptionPlan>('7_days');

  // Mascot Config State
  const [tempMascotType, setTempMascotType] = useState<MascotType>(mascotConfig.type);
  const [tempCustomUrl, setTempCustomUrl] = useState<string>(mascotConfig.customUrl || '');

  useEffect(() => {
      setTempMascotType(mascotConfig.type);
      setTempCustomUrl(mascotConfig.customUrl || '');
  }, [mascotConfig]);

  // Calculate Question Bank Statistics
  const qBankStats = useMemo(() => {
    const stats: Record<string, TopicStat> = {};
    
    questionBank.forEach(q => {
        if (!stats[q.topic]) {
            stats[q.topic] = { total: 0, byGrade: {} };
        }
        stats[q.topic].total++;
        
        if (!stats[q.topic].byGrade[q.grade]) {
            stats[q.topic].byGrade[q.grade] = 0;
        }
        stats[q.topic].byGrade[q.grade]++;
    });
    
    return stats;
  }, [questionBank]);

  // Reset pagination if data changes and current page is out of bounds
  useEffect(() => {
    const totalPages = Math.ceil(questionBank.length / QUESTIONS_PER_PAGE);
    if (qBankPage > totalPages && totalPages > 0) {
      setQBankPage(totalPages);
    }
  }, [questionBank.length, qBankPage]);

  const handleImageFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
        alert("Loại tệp không hợp lệ. Vui lòng chọn PNG, JPEG, GIF, hoặc WEBP.");
        return;
    }

    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      alert("Kích thước ảnh không được vượt quá 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (reader.result) {
        setPreviewImage(reader.result as string);
      }
    };
    reader.readAsDataURL(file);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleMascotUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) { // 2MB limit
        alert("Kích thước ảnh không được vượt quá 2MB.");
        return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
        if (typeof reader.result === 'string') {
            setTempCustomUrl(reader.result);
        }
    };
    reader.readAsDataURL(file);
    
    // Reset input
    if (fileInputMascotRef.current) {
        fileInputMascotRef.current.value = "";
    }
  };

  const confirmImageUpload = () => {
    if (previewImage) {
        onAddImage(previewImage);
        setPreviewImage(null);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };
  
  const handleSaveQuestion = (question: BankQuestion) => {
    onUpdateQuestionBank([...questionBank, question]);
    setIsFormOpen(false);
  };

  const handleDeleteQuestion = (indexToDelete: number) => {
    if (window.confirm('Bạn có chắc muốn xóa câu hỏi này không?')) {
        onUpdateQuestionBank(questionBank.filter((_, index) => index !== indexToDelete));
    }
  };

  const handleBackup = () => {
      const backupData = {
        version: '2.0.0', // Bump version specifically for full backup
        timestamp: new Date().toISOString(),
        data: {
          questionBank: questionBank,
          galleryImages: galleryImages,
          registeredUsers: users, // Include users in backup
        }
      };
      const jsonString = JSON.stringify(backupData, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const timestamp = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
      a.download = `hoctapvuive_FULL_backup_${timestamp}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };
    
    const handleRestoreClick = () => {
      restoreInputRef.current?.click();
    };
    
    const handleRestoreFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const text = e.target?.result;
          if (typeof text !== 'string') throw new Error('Invalid file content');
          const parsedData = JSON.parse(text);

          if (parsedData.data && 
              Array.isArray(parsedData.data.questionBank) && 
              Array.isArray(parsedData.data.galleryImages)) {
            
            // Compatibility check: If older backup without users, initialize empty array or keep current
            const usersToRestore = Array.isArray(parsedData.data.registeredUsers) 
                ? parsedData.data.registeredUsers 
                : []; 

            onRestore({
                questionBank: parsedData.data.questionBank,
                galleryImages: parsedData.data.galleryImages,
                registeredUsers: usersToRestore
            });
          } else {
            alert('Tệp sao lưu không hợp lệ hoặc bị hỏng.');
          }
        } catch (error) {
          console.error("Error restoring data:", error);
          alert('Đã xảy ra lỗi khi đọc tệp sao lưu.');
        } finally {
          if (restoreInputRef.current) {
            restoreInputRef.current.value = "";
          }
        }
      };
      reader.readAsText(file);
    };
    
    // User Management Handlers
    const startEditingUser = (username: string, currentGrade: number) => {
        setEditingUser(username);
        setTempGrade(currentGrade || 1);
    };

    const saveUserGrade = (username: string) => {
        if (onUpdateUserGrade) {
            onUpdateUserGrade(username, tempGrade);
        }
        setEditingUser(null);
    };

    const cancelEditUser = () => {
        setEditingUser(null);
    };
    
    const handleDeleteUserClick = (username: string) => {
        if (window.confirm(`Bạn có chắc muốn xóa học sinh "${username}" không?`)) {
            if (onDeleteUser) onDeleteUser(username);
        }
    };

    const handleCreateUserSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (newUsername.trim() === '') {
          alert('Vui lòng nhập tên tài khoản.');
          return;
      }
      
      const newUser: User = {
          username: newUsername,
          role: newRole,
          grade: newRole === 'student' ? newGrade : undefined,
          subscriptionPlan: newRole === 'student' ? newPlan : undefined
      };

      if (onCreateUser) {
          onCreateUser(newUser);
      }
      
      // Reset and close
      setNewUsername('');
      setNewRole('student');
      setNewGrade(5);
      setNewPlan('7_days');
      setIsCreateUserModalOpen(false);
    };
    
    const handleSaveMascot = () => {
        onUpdateMascotConfig({
            type: tempMascotType,
            customUrl: tempCustomUrl
        });
        alert('Đã cập nhật Linh vật thành công!');
    };
    
    const formatDate = (timestamp?: number) => {
        if (!timestamp) return '-';
        return new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(timestamp));
    };

    // Calculations for pagination
    const indexOfLastQuestion = qBankPage * QUESTIONS_PER_PAGE;
    const indexOfFirstQuestion = indexOfLastQuestion - QUESTIONS_PER_PAGE;
    const currentQuestions = questionBank.slice(indexOfFirstQuestion, indexOfLastQuestion);
    const totalPages = Math.ceil(questionBank.length / QUESTIONS_PER_PAGE);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6 md:p-8 min-h-[600px]">
       {isFormOpen && (
        <QuestionForm 
            onSave={handleSaveQuestion} 
            onClose={() => setIsFormOpen(false)}
        />
      )}
      {previewImage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 text-center animate-fade-in-up">
            <h4 className="text-2xl font-bold mb-4">Xem trước ảnh tải lên</h4>
            <img src={previewImage} alt="Preview" className="max-w-full max-h-80 rounded-lg mx-auto mb-6 shadow-md" />
            <div className="flex justify-center gap-4">
              <button onClick={() => setPreviewImage(null)} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg">Hủy</button>
              <button onClick={confirmImageUpload} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg">Xác nhận</button>
            </div>
          </div>
        </div>
      )}
      <h3 className="text-3xl font-bold text-center mb-8 text-red-600">Trang Quản Trị Hệ Thống</h3>
      <div className="flex mb-8 border-b border-gray-200 overflow-x-auto gap-4">
        <button
          onClick={() => setActiveView('qbank')}
          className={`py-3 px-2 text-lg font-semibold whitespace-nowrap transition-colors focus:outline-none border-b-2 ${activeView === 'qbank' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'}`}
        >
          Ngân Hàng Câu Hỏi
        </button>
        <button
          onClick={() => setActiveView('users')}
          className={`py-3 px-2 text-lg font-semibold whitespace-nowrap transition-colors focus:outline-none border-b-2 ${activeView === 'users' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'}`}
        >
          Quản Lý Học Sinh
        </button>
        <button
          onClick={() => setActiveView('images')}
          className={`py-3 px-2 text-lg font-semibold whitespace-nowrap transition-colors focus:outline-none border-b-2 ${activeView === 'images' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'}`}
        >
          Quản Lý Ảnh
        </button>
        <button
          onClick={() => setActiveView('mascot')}
          className={`py-3 px-2 text-lg font-semibold whitespace-nowrap transition-colors focus:outline-none border-b-2 ${activeView === 'mascot' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'}`}
        >
          Cấu Hình Linh Vật
        </button>
        <button
          onClick={() => setActiveView('backup')}
          className={`py-3 px-2 text-lg font-semibold whitespace-nowrap transition-colors focus:outline-none border-b-2 ${activeView === 'backup' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'}`}
        >
          Sao lưu & Khôi phục
        </button>
      </div>

      {activeView === 'qbank' && (
        <div className="page-fade-in">
          {/* ... (Existing QBank content unchanged) ... */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
                <h4 className="text-2xl font-bold text-gray-900">Ngân Hàng Câu Hỏi</h4>
                <p className="text-gray-600 mt-1">Thêm, sửa, xóa các câu hỏi trong hệ thống.</p>
            </div>
            <button onClick={() => setIsFormOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-5 rounded-lg shadow-lg transition-transform hover:scale-105 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              Tạo Câu Hỏi
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white shadow-md">
                <h5 className="text-lg font-semibold opacity-90">Tổng số câu hỏi</h5>
                <p className="text-4xl font-bold mt-2">{questionBank.length}</p>
                <p className="text-sm opacity-75 mt-1">trong ngân hàng dữ liệu</p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(qBankStats).map(([topic, data]: [string, TopicStat]) => (
                    <div key={topic} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-center mb-3 border-b border-gray-100 pb-2">
                            <h5 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                                {topic === 'Toán học' ? '📐' : '📖'} {topic}
                            </h5>
                            <span className="bg-gray-100 text-gray-700 text-sm font-bold px-2.5 py-1 rounded-full">
                                {data.total} câu
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {Object.entries(data.byGrade)
                                .sort(([gradeA], [gradeB]) => Number(gradeA) - Number(gradeB))
                                .map(([grade, count]) => (
                                    <span key={grade} className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                                        Lớp {grade}: <b className="ml-1">{count}</b>
                                    </span>
                                ))
                            }
                        </div>
                    </div>
                ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-white flex flex-col">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">#</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Lớp</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Chủ đề</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Độ khó</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider w-2/5">Nội dung</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Hành Động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {currentQuestions.map((q, index) => {
                    const realIndex = indexOfFirstQuestion + index;
                    return (
                      <tr key={realIndex} className="hover:bg-blue-50/50 transition-colors duration-150">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500">{realIndex + 1}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{q.grade}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${q.topic === 'Toán học' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                                  {q.topic}
                              </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 capitalize">{q.difficulty}</td>
                          <td className="px-6 py-4 text-sm text-gray-700">
                              <div className="flex items-center">
                                  <span className="truncate max-w-xs" title={q.text}>{q.text.substring(0, 60)}{q.text.length > 60 ? '...' : ''}</span>
                                  {q.imageUrl && (
                                      <span className="ml-2 flex-shrink-0 text-xs font-semibold bg-green-100 text-green-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                          Ảnh
                                      </span>
                                  )}
                              </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                              <button className="text-blue-600 hover:text-blue-900 transition-colors">Sửa</button>
                              <button onClick={() => handleDeleteQuestion(realIndex)} className="text-red-600 hover:text-red-900 transition-colors">Xóa</button>
                          </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
             {questionBank.length === 0 && (
                <div className="text-center p-12 text-gray-500 bg-gray-50">
                    <p className="text-lg">Ngân hàng câu hỏi trống.</p>
                    <p className="text-sm mt-1">Hãy tạo câu hỏi đầu tiên để bắt đầu!</p>
                </div>
            )}
            {questionBank.length > 0 && (
              <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
                 <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                       <p className="text-sm text-gray-700">
                          Hiển thị <span className="font-medium">{indexOfFirstQuestion + 1}</span> đến <span className="font-medium">{Math.min(indexOfLastQuestion, questionBank.length)}</span> trong tổng số <span className="font-medium">{questionBank.length}</span> câu hỏi
                       </p>
                    </div>
                    <div>
                       <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                          <button onClick={() => setQBankPage(prev => Math.max(prev - 1, 1))} disabled={qBankPage === 1} className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${qBankPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50'}`}>
                             <span className="sr-only">Trước</span>
                             <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                          </button>
                          <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">Trang {qBankPage} / {totalPages}</span>
                          <button onClick={() => setQBankPage(prev => Math.min(prev + 1, totalPages))} disabled={qBankPage === totalPages} className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${qBankPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50'}`}>
                             <span className="sr-only">Sau</span>
                             <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                          </button>
                       </nav>
                    </div>
                 </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeView === 'users' && (
        <div className="page-fade-in">
          {/* ... (Existing User view unchanged) ... */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
                <h4 className="text-2xl font-bold text-gray-900">Quản lý Học Sinh</h4>
                <p className="text-gray-600 mt-1">Danh sách và thông tin người dùng đã đăng ký.</p>
            </div>
            <button onClick={() => setIsCreateUserModalOpen(true)} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 px-5 rounded-lg shadow-lg transition-transform hover:scale-105 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
              Thêm Học Sinh
            </button>
          </div>
          <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-white">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">STT</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Tên Tài Khoản</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Vai Trò</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Lớp</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Hết Hạn</th>
                  <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Hành Động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {users.map((u, index) => (
                    <tr key={u.username} className="hover:bg-blue-50/50 transition-colors duration-150">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{u.username}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${u.role === 'admin' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                {u.role === 'student' ? 'Học sinh' : 'Quản trị viên'}
                            </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {editingUser === u.username ? (
                                <select value={tempGrade} onChange={(e) => setTempGrade(Number(e.target.value))} className="px-2 py-1 bg-white border border-blue-500 rounded focus:outline-none text-sm" disabled={u.role === 'admin'}>
                                    {[...Array(9)].map((_, i) => <option key={i + 1} value={i + 1}>Lớp {i + 1}</option>)}
                                </select>
                            ) : (u.role === 'student' ? <span className="text-gray-700">Lớp {u.grade || '?'}</span> : <span className="text-gray-400">-</span>)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.role === 'student' ? formatDate(u.subscriptionEnd) : '-'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                            {editingUser === u.username ? (
                                <><button onClick={() => saveUserGrade(u.username)} className="text-green-600 hover:text-green-800">Lưu</button><button onClick={cancelEditUser} className="text-gray-500 hover:text-gray-700">Hủy</button></>
                            ) : (u.role === 'student' && <button onClick={() => startEditingUser(u.username, u.grade || 5)} className="text-blue-600 hover:text-blue-900">Sửa Lớp</button>)}
                            {u.role === 'student' && <><span className="text-gray-300">|</span><button onClick={() => handleDeleteUserClick(u.username)} className="text-red-600 hover:text-red-900">Xóa</button></>}
                        </td>
                    </tr>
                ))}
              </tbody>
            </table>
            {users.length === 0 && <div className="text-center p-12 text-gray-500 bg-gray-50">Chưa có người dùng nào.</div>}
          </div>
        </div>
      )}

      {activeView === 'mascot' && (
          <div className="page-fade-in">
              <h4 className="text-2xl font-bold mb-4 text-gray-900">Cấu Hình Linh Vật</h4>
              <p className="mb-8 text-gray-600">Chọn nhân vật đại diện sẽ xuất hiện trên toàn bộ hệ thống (Trang đăng nhập, Trang chủ, Phòng thi).</p>

              <div className="grid md:grid-cols-2 gap-8">
                  {/* Selection */}
                  <div className="space-y-6">
                      <div className="space-y-4">
                          <label className="flex items-center p-4 border-2 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50">
                              <input 
                                type="radio" 
                                name="mascotType" 
                                value="dino" 
                                checked={tempMascotType === 'dino'} 
                                onChange={() => setTempMascotType('dino')}
                                className="w-5 h-5 text-blue-600"
                              />
                              <span className="ml-3 font-bold text-gray-800">Khủng Long Xanh (Dino)</span>
                          </label>

                          <label className="flex items-center p-4 border-2 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50">
                              <input 
                                type="radio" 
                                name="mascotType" 
                                value="robot" 
                                checked={tempMascotType === 'robot'} 
                                onChange={() => setTempMascotType('robot')}
                                className="w-5 h-5 text-blue-600"
                              />
                              <span className="ml-3 font-bold text-gray-800">Robot Thông Minh</span>
                          </label>

                          <label className="flex items-center p-4 border-2 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50">
                              <input 
                                type="radio" 
                                name="mascotType" 
                                value="owl" 
                                checked={tempMascotType === 'owl'} 
                                onChange={() => setTempMascotType('owl')}
                                className="w-5 h-5 text-blue-600"
                              />
                              <span className="ml-3 font-bold text-gray-800">Cú Mèo Tri Thức</span>
                          </label>

                          <label className="flex items-center p-4 border-2 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50">
                              <input 
                                type="radio" 
                                name="mascotType" 
                                value="custom" 
                                checked={tempMascotType === 'custom'} 
                                onChange={() => setTempMascotType('custom')}
                                className="w-5 h-5 text-blue-600"
                              />
                              <span className="ml-3 font-bold text-gray-800">Ảnh Tùy Chỉnh (Upload/URL)</span>
                          </label>
                      </div>

                      {tempMascotType === 'custom' && (
                          <div className="animate-fade-in-up space-y-3">
                              <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Tải ảnh từ máy tính</label>
                                  <input 
                                      type="file" 
                                      ref={fileInputMascotRef}
                                      onChange={handleMascotUpload}
                                      accept="image/png, image/jpeg, image/gif, image/webp"
                                      className="hidden"
                                  />
                                  <button 
                                      onClick={() => fileInputMascotRef.current?.click()}
                                      className="w-full border-2 border-dashed border-gray-300 rounded-xl p-4 text-gray-500 hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50 transition-all flex flex-col items-center justify-center gap-2"
                                  >
                                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                      <span>Nhấn để chọn ảnh (PNG/GIF)</span>
                                  </button>
                              </div>
                              
                              <div className="relative flex items-center gap-2">
                                  <div className="flex-grow border-t border-gray-300"></div>
                                  <span className="text-xs text-gray-400 font-medium uppercase">Hoặc dùng URL</span>
                                  <div className="flex-grow border-t border-gray-300"></div>
                              </div>

                              <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Đường dẫn ảnh (URL)</label>
                                  <input 
                                    type="text" 
                                    value={tempCustomUrl}
                                    onChange={(e) => setTempCustomUrl(e.target.value)}
                                    placeholder="https://example.com/mascot.png"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                  />
                              </div>
                              <p className="text-xs text-gray-500">Khuyến nghị: Ảnh PNG nền trong suốt để hiển thị đẹp nhất.</p>
                          </div>
                      )}

                      <button 
                        onClick={handleSaveMascot}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-transform transform hover:scale-[1.02]"
                      >
                          Lưu Cấu Hình
                      </button>
                  </div>

                  {/* Preview */}
                  <div className="bg-gray-100 rounded-2xl p-8 flex flex-col items-center justify-center border-2 border-dashed border-gray-300">
                      <h5 className="text-gray-500 font-bold mb-8 uppercase tracking-wide">Xem Trước</h5>
                      <div className="w-48 h-56 relative">
                          <Mascot 
                            config={{ type: tempMascotType, customUrl: tempCustomUrl }} 
                            className="w-full h-full"
                            speechText="Xin chào! Tớ là bạn đồng hành mới."
                            bubblePosition="top-right"
                          />
                      </div>
                  </div>
              </div>
          </div>
      )}

      {activeView === 'images' && (
        <div className="page-fade-in">
          {/* ... (Existing Images view unchanged) ... */}
          <h4 className="text-2xl font-bold mb-2 text-gray-900">Quản lý Ảnh "Khoảnh Khắc Học Tập"</h4>
          <p className="mb-6 text-gray-600">Thêm hoặc xóa ảnh hiển thị trên trang chủ. Ảnh nên có tỷ lệ ngang và kích thước dưới 2MB.</p>
          <input type="file" ref={fileInputRef} onChange={handleImageFileSelect} accept="image/png, image/jpeg, image/gif, image/webp" className="hidden" />
          <button onClick={triggerFileUpload} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg mb-8 transition-transform transform hover:scale-[1.01]">+ Tải Ảnh Mới</button>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {galleryImages.map((src, index) => (
              <div key={`${src.substring(0, 20)}-${index}`} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                <div className="aspect-square relative bg-gray-100 flex items-center justify-center overflow-hidden">
                     <img src={src} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
                </div>
                <div className="p-3 bg-white border-t border-gray-100">
                    <button onClick={(e) => { e.stopPropagation(); if (window.confirm('Bạn có chắc chắn muốn xóa ảnh này?')) { onDeleteImage(index); } }} className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 py-2 rounded-lg font-bold transition-colors border border-red-100" type="button">
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>Xóa
                    </button>
                </div>
              </div>
            ))}
          </div>
          {galleryImages.length === 0 && <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300"><p className="text-lg text-gray-500 font-semibold">Chưa có ảnh nào.</p><p className="text-gray-400">Hãy tải lên ảnh đầu tiên!</p></div>}
        </div>
      )}
      
      {activeView === 'backup' && (
        <div className="page-fade-in">
          {/* ... (Existing Backup view unchanged) ... */}
          <h4 className="text-2xl font-bold mb-2 text-gray-900">Sao lưu và Khôi phục Dữ liệu</h4>
          <p className="mb-6 text-gray-600">Tải xuống hoặc khôi phục toàn bộ dữ liệu ứng dụng, bao gồm Ngân hàng câu hỏi, Thư viện ảnh và <b>Danh sách học sinh</b>.</p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 text-center flex flex-col items-center hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4"><svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg></div>
                <h5 className="text-xl font-bold text-gray-800 mb-2">Sao lưu Toàn bộ Hệ thống</h5>
                <p className="text-gray-600 mb-6 text-sm px-4">Tải xuống tệp JSON chứa Câu hỏi, Hình ảnh và Tài khoản người dùng.</p>
                <button onClick={handleBackup} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-transform transform hover:scale-105">Tải xuống Sao lưu</button>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 text-center flex flex-col items-center hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4"><svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg></div>
                <h5 className="text-xl font-bold text-gray-800 mb-2">Khôi phục từ Tệp</h5>
                <p className="text-gray-600 mb-6 text-sm px-4"><span className="font-bold text-red-600">Cảnh báo:</span> Hành động này sẽ ghi đè toàn bộ dữ liệu hiện tại!</p>
                <input type="file" ref={restoreInputRef} onChange={handleRestoreFileSelect} accept=".json" className="hidden" />
                <button onClick={handleRestoreClick} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-transform transform hover:scale-105">Khôi phục từ Tệp...</button>
            </div>
          </div>
        </div>
      )}
      
      {/* Create User Modal */}
      {isCreateUserModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setIsCreateUserModalOpen(false)}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-gray-200 transform transition-all animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
                <form onSubmit={handleCreateUserSubmit}>
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-2xl font-bold text-gray-900">Thêm Học Sinh Mới</h3>
                    </div>
                    <div className="p-6 space-y-4">
                        <div>
                            <label htmlFor="new-username" className="block text-sm font-medium text-gray-700 mb-1">Tên tài khoản</label>
                            <input type="text" id="new-username" value={newUsername} onChange={(e) => setNewUsername(e.target.value)} className="w-full px-3 py-2 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500" placeholder="Nhập tên tài khoản..." required />
                        </div>
                        <div>
                            <label htmlFor="new-role" className="block text-sm font-medium text-gray-700 mb-1">Vai trò</label>
                            <select id="new-role" value={newRole} onChange={(e) => setNewRole(e.target.value as 'student' | 'admin')} className="w-full px-3 py-2 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500">
                                <option value="student">Học sinh</option>
                                <option value="admin">Quản trị viên</option>
                            </select>
                        </div>
                        {newRole === 'student' && (
                            <>
                                <div>
                                    <label htmlFor="new-grade" className="block text-sm font-medium text-gray-700 mb-1">Lớp</label>
                                    <select id="new-grade" value={newGrade} onChange={(e) => setNewGrade(Number(e.target.value))} className="w-full px-3 py-2 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500">
                                        {[...Array(9)].map((_, i) => <option key={i + 1} value={i + 1}>Lớp {i + 1}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="new-plan" className="block text-sm font-medium text-gray-700 mb-1">Gói đăng ký</label>
                                    <select id="new-plan" value={newPlan} onChange={(e) => setNewPlan(e.target.value as SubscriptionPlan)} className="w-full px-3 py-2 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="7_days">7 ngày (Miễn phí)</option>
                                        <option value="1_month">1 tháng</option>
                                        <option value="3_months">3 tháng</option>
                                        <option value="6_months">6 tháng</option>
                                        <option value="1_year">12 tháng</option>
                                    </select>
                                </div>
                            </>
                        )}
                    </div>
                    <div className="flex justify-end gap-4 p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
                        <button type="button" onClick={() => setIsCreateUserModalOpen(false)} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg transition">Hủy</button>
                        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition shadow-md">Tạo</button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
