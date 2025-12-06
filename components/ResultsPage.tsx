import React, { useState } from 'react';
import { QuizState, TopicAnalysis, Page } from '../types';

interface ResultsPageProps {
  quizState: QuizState;
  topicAnalysis: TopicAnalysis | null;
  onNavigate: (page: Page) => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ quizState, topicAnalysis, onNavigate }) => {
  const { level, questions, answers, startTime } = quizState;
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});

  const score = answers.reduce((acc, answer, index) => {
    return answer === questions[index].answer ? acc + 1 : acc;
  }, 0);
  
  const scorePercentage = Math.round((score / questions.length) * 100);

  const timeElapsed = (Date.now() - startTime) / 1000;
  const minutes = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
  const seconds = Math.floor(timeElapsed % 60).toString().padStart(2, '0');

  const toggleTopicExpansion = (topic: string) => {
    setExpandedTopics(prev => ({ ...prev, [topic]: !prev[topic] }));
  };

  const CorrectIcon = () => (
    <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
  );

  const IncorrectIcon = () => (
    <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
  );

  return (
    <div className="text-center">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
        <h3 className="text-4xl font-bold text-green-600 mb-2">Hoàn Thành Bài Thi!</h3>
        <p className="text-xl text-gray-500 mb-8">Bạn đã làm bài thi <span className="font-semibold text-gray-800">Lớp {level}</span></p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <p className="text-lg text-gray-500 mb-2">Điểm Số</p>
                <p className="text-5xl font-bold text-green-600">{score} / {questions.length}</p>
                <p className="text-2xl font-semibold text-gray-700">({scorePercentage}%)</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <p className="text-lg text-gray-500 mb-2">Thời Gian Hoàn Thành</p>
                <p className="text-5xl font-bold text-blue-600">{minutes}:{seconds}</p>
                <p className="text-2xl font-semibold text-gray-700">(phút:giây)</p>
            </div>
        </div>

        {topicAnalysis && (
            <div className="text-left mt-8 pt-6 border-t border-gray-200">
              <h4 className="text-2xl font-bold text-gray-800 mb-4">Phân tích Kết Quả theo Chủ Đề:</h4>
              <div className="space-y-4">
                {/* Fix: Replaced Object.entries with Object.keys to ensure proper type inference on topic data. */}
                {Object.keys(topicAnalysis).map((topic) => {
                  const data = topicAnalysis[topic];
                  const percentage = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                  const color = percentage >= 75 ? 'bg-green-500' : (percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500');
                  const isExpanded = !!expandedTopics[topic];

                  return (
                    <div key={topic} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleTopicExpansion(topic)}>
                            <div>
                                <p className="font-semibold text-gray-800 text-lg">{topic}</p>
                                <p className="text-sm font-medium text-gray-600">{data.correct}/{data.total} ({percentage}%)</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-blue-600">
                                    {isExpanded ? 'Ẩn' : 'Chi tiết'}
                                </span>
                                <svg className={`w-5 h-5 text-blue-600 transition-transform ${isExpanded ? 'transform rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                            <div className={`${color} h-2.5 rounded-full transition-all duration-500`} style={{width: `${percentage}%`}}></div>
                        </div>
                        {isExpanded && (
                            <div className="mt-4 pt-3 border-t border-gray-200 space-y-2">
                                {questions
                                    .map((q, index) => ({ ...q, originalIndex: index }))
                                    .filter(q => q.topic === topic)
                                    .map(q => {
                                        const isCorrect = answers[q.originalIndex] === q.answer;
                                        return (
                                            <div key={q.originalIndex} className="flex items-start text-sm p-2 rounded-md hover:bg-gray-100">
                                                {isCorrect ? <CorrectIcon /> : <IncorrectIcon />}
                                                <div className="ml-2 flex-1">
                                                    <p className="text-gray-800">
                                                        <span className="font-semibold text-gray-600">Câu {q.originalIndex + 1}:</span> {q.text}
                                                    </p>
                                                    <p className="mt-1 text-green-700">
                                                        <span className="font-semibold">Đáp án:</span> {q.options[q.answer]}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })
                                }
                            </div>
                        )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        <div className="flex justify-center space-x-4 mt-10">
          <button onClick={() => onNavigate('review')} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition shadow-md">Xem Lại Bài Làm</button>
          <button onClick={() => onNavigate('home')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition shadow-md">Về Trang Chủ</button>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;