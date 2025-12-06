
import React, { useState, useRef, useEffect } from 'react';
import { BankQuestion } from '../../types';

interface QuestionFormProps {
  onSave: (question: BankQuestion) => void;
  onClose: () => void;
}

const QuestionForm: React.FC<QuestionFormProps> = ({ onSave, onClose }) => {
  const [grade, setGrade] = useState(1);
  const [topic, setTopic] = useState<'Toán học' | 'Tiếng Anh'>('Toán học');
  const [difficulty, setDifficulty] = useState<'dễ' | 'trung bình' | 'khó'>('trung bình');
  const [text, setText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [answer, setAnswer] = useState(0);
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle Paste Event for Images (Solution 2 Feature)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          if (blob) {
            processFile(blob);
            e.preventDefault(); 
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => {
      window.removeEventListener('paste', handlePaste);
    };
  }, []);

  const processFile = (file: File) => {
    if (file.size > 2 * 1024 * 1024) { // 2MB limit
        alert("Kích thước ảnh không được vượt quá 2MB.");
        return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
        if (typeof reader.result === 'string') {
            setImageUrl(reader.result);
        }
    };
    reader.readAsDataURL(file);
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        processFile(file);
    }
  };

  // Drag and Drop Handlers (Solution 2 Feature)
  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
          processFile(file);
      } else {
          alert('Vui lòng chỉ thả file hình ảnh.');
      }
  };
  
  const handleRemoveImage = () => {
    setImageUrl(undefined);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  // Auto-fill text helper (Solution 2 Feature)
  const handleAutoFillText = () => {
      setText('Quan sát hình ảnh bên dưới và chọn đáp án đúng:');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() === '' || options.some(opt => opt.trim() === '')) {
        alert('Vui lòng điền đầy đủ nội dung câu hỏi và các lựa chọn.');
        return;
    }
    const newQuestion: BankQuestion = {
        grade,
        topic,
        text,
        options,
        answer,
        difficulty,
        imageUrl,
    };
    onSave(newQuestion);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl border border-gray-200 transform transition-all animate-fade-in-up flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50 rounded-t-2xl">
            <div>
                <h3 className="text-2xl font-bold text-gray-900">Tạo Câu Hỏi Mới</h3>
                <p className="text-sm text-gray-500 mt-1">Chế độ nâng cao: Kéo thả & Dán ảnh (Ctrl+V)</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-200">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col overflow-hidden h-full">
          <div className="p-6 space-y-5 overflow-y-auto custom-scrollbar flex-grow">
            
            {/* Solution 2 Instruction Banner */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-3">
                <div className="text-blue-500 mt-0.5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div className="text-sm text-blue-800">
                    <span className="font-bold">Mẹo nhanh:</span>
                    <ul className="list-disc list-inside mt-1 ml-1 space-y-1 text-blue-700">
                        <li>Kéo thả ảnh từ thư mục vào khung bên dưới.</li>
                        <li>Chụp màn hình hoặc copy ảnh, sau đó nhấn <kbd className="bg-white px-1 rounded border border-blue-200 font-sans">Ctrl + V</kbd> để dán.</li>
                    </ul>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Lớp</label>
                    <select value={grade} onChange={e => setGrade(Number(e.target.value))} className="w-full px-3 py-2 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition-shadow focus:shadow-md">
                        {[...Array(9)].map((_, i) => <option key={i + 1} value={i + 1}>Lớp {i + 1}</option>)}
                    </select>
               </div>
               <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Chủ đề</label>
                    <select value={topic} onChange={e => setTopic(e.target.value as any)} className="w-full px-3 py-2 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition-shadow focus:shadow-md">
                        <option value="Toán học">Toán học</option>
                        <option value="Tiếng Anh">Tiếng Anh</option>
                    </select>
               </div>
               <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Độ khó</label>
                    <select value={difficulty} onChange={e => setDifficulty(e.target.value as any)} className="w-full px-3 py-2 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition-shadow focus:shadow-md">
                        <option value="dễ">Dễ</option>
                        <option value="trung bình">Trung bình</option>
                        <option value="khó">Khó</option>
                    </select>
               </div>
            </div>

            {/* Image Upload Area */}
            <div>
              <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-700">Ảnh minh họa</label>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">Hỗ trợ Paste & Drop</span>
              </div>
              <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
              
              {imageUrl ? (
                  <div className="relative group inline-block border border-gray-300 rounded-xl p-2 bg-gray-50 w-full text-center">
                    <img src={imageUrl} alt="Preview" className="h-48 w-auto object-contain rounded-lg mx-auto" />
                    <div className="absolute inset-0 bg-white/80 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-3 backdrop-blur-sm">
                         <button type="button" onClick={handleRemoveImage} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-100 border border-red-200 shadow-sm transition-all hover:scale-105 flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                            Xóa
                         </button>
                         <button type="button" onClick={() => fileInputRef.current?.click()} className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-100 border border-blue-200 shadow-sm transition-all hover:scale-105 flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                            Thay đổi
                         </button>
                    </div>
                  </div>
              ) : (
                <div 
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                    onDrop={onDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`w-full h-40 border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 group relative overflow-hidden
                        ${isDragging 
                            ? 'border-blue-500 bg-blue-50 scale-[1.01] shadow-inner' 
                            : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/30'
                        }`}
                >
                    <div className={`p-4 rounded-full mb-3 transition-colors duration-300 ${isDragging ? 'bg-blue-100 text-blue-600' : 'bg-white text-gray-400 shadow-sm group-hover:text-blue-500 group-hover:shadow-md'}`}>
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    </div>
                    <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                        {isDragging ? 'Thả ảnh vào đây để tải lên!' : 'Nhấn để chọn hoặc Kéo thả ảnh vào đây'}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">Hoặc nhấn <b>Ctrl + V</b> để dán ảnh từ clipboard</p>
                </div>
              )}
            </div>

            <div className="relative">
              <div className="flex justify-between items-end mb-1">
                  <label className="block text-sm font-medium text-gray-700">Nội dung câu hỏi</label>
                  {imageUrl && (
                      <button 
                        type="button" 
                        onClick={handleAutoFillText}
                        className="text-xs bg-indigo-50 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-800 border border-indigo-100 px-2 py-1 rounded-md font-medium flex items-center gap-1 transition-colors"
                        title="Tự động điền văn bản mẫu cho câu hỏi hình ảnh"
                      >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                          Điền mẫu câu hỏi ảnh
                      </button>
                  )}
              </div>
              <textarea 
                value={text} 
                onChange={e => setText(e.target.value)} 
                rows={3} 
                required 
                className="w-full px-3 py-2 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition-shadow focus:shadow-sm" 
                placeholder={imageUrl ? "Ví dụ: Quan sát hình ảnh và chọn đáp án đúng..." : "Nhập nội dung câu hỏi tại đây..."} 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Các lựa chọn & Đáp án đúng</label>
              <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                  {options.map((opt, index) => (
                    <div key={index} className="flex items-center gap-3">
                        <div className="relative flex items-center justify-center group">
                            <input 
                                type="radio" 
                                name="correctAnswer" 
                                checked={answer === index}
                                onChange={() => setAnswer(index)}
                                className="peer h-6 w-6 text-blue-600 focus:ring-blue-500 border-gray-300 cursor-pointer"
                                title="Chọn làm đáp án đúng"
                            />
                            {answer === index && <span className="absolute pointer-events-none w-2 h-2 bg-white rounded-full"></span>}
                        </div>
                        
                        <div className="flex-grow relative">
                            <div className="absolute left-0 top-0 bottom-0 w-10 flex items-center justify-center bg-gray-200 rounded-l-lg border-r border-gray-300 font-bold text-gray-600 text-sm">
                                {String.fromCharCode(65 + index)}
                            </div>
                            <input
                                type="text"
                                placeholder={`Nhập lựa chọn ${String.fromCharCode(65 + index)}`}
                                value={opt}
                                onChange={(e) => handleOptionChange(index, e.target.value)}
                                required
                                className={`w-full pl-12 pr-3 py-2 bg-white rounded-lg border focus:ring-2 focus:outline-none transition-all ${answer === index ? 'border-blue-500 ring-1 ring-blue-200' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
                            />
                        </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-4 p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
            <button type="button" onClick={onClose} className="bg-white hover:bg-gray-100 text-gray-700 font-semibold py-2 px-6 rounded-lg border border-gray-300 shadow-sm transition-all">Hủy</button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-8 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">Lưu Câu Hỏi</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuestionForm;
