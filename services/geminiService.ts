import { GoogleGenAI } from "@google/genai";
import { Question, QuizSubject } from '../types';

// Initialize Gemini AI
// Note: Using process.env.API_KEY as required. 
// Ensure the environment variable is set in the execution context.
// Fallback to empty string to prevent build crash if env var is missing during build time.
const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const generateQuizQuestions = async (level: number, subject: QuizSubject): Promise<Question[]> => {
  console.warn("AI question generation feature is currently reserved for future updates.");
  return Promise.reject(new Error("Feature not enabled yet."));
};

export const getExplanationForQuestion = async (question: Question, level: number): Promise<string> => {
  if (!apiKey) {
      return "Vui lòng cấu hình API KEY để sử dụng tính năng này.";
  }
  
  try {
    const prompt = `
      Bạn là một giáo viên giỏi, thân thiện và hài hước. Hãy giải thích ngắn gọn (dưới 100 từ) câu hỏi trắc nghiệm sau cho học sinh lớp ${level}.
      
      Môn học: ${question.topic}
      Câu hỏi: "${question.text}"
      Các lựa chọn:
      A. ${question.options[0]}
      B. ${question.options[1]}
      C. ${question.options[2]}
      D. ${question.options[3]}
      
      Đáp án đúng là: ${question.options[question.answer]}
      
      Hãy giải thích tại sao đáp án này đúng và tại sao các đáp án kia sai (nếu cần thiết). Hãy dùng giọng văn khích lệ, vui vẻ.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Không thể tạo lời giải thích lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Rất tiếc, Gia sư AI đang bận. Vui lòng thử lại sau.";
  }
};