
import React, { useState, useMemo } from 'react';
import { LeaderboardEntry } from '../types';


const mockData: LeaderboardEntry[] = [
    { rank: 1, name: 'Nguyễn Văn An', classLevel: 5, score: '30/30', time: '05:12' },
    { rank: 2, name: 'Trần Thị Bích', classLevel: 9, score: '29/30', time: '12:45' },
    { rank: 3, name: 'Lê Văn Cường', classLevel: 7, score: '29/30', time: '15:02' },
    { rank: 4, name: 'Phạm Thị Dung', classLevel: 8, score: '27/30', time: '20:11' },
    { rank: 5, name: 'Hoàng Văn E', classLevel: 3, score: '25/30', time: '18:30' },
    { rank: 6, name: 'Đỗ Thị F', classLevel: 5, score: '24/30', time: '22:01' },
    { rank: 7, name: 'Vũ Văn G', classLevel: 9, score: '23/30', time: '11:55' },
    { rank: 8, name: 'Lý Thị H', classLevel: 2, score: '22/30', time: '14:20' },
    { rank: 9, name: 'Bùi Văn I', classLevel: 6, score: '21/30', time: '19:05' },
    { rank: 10, name: 'Đặng Thị K', classLevel: 4, score: '20/30', time: '21:40' },
];

const PodiumItem: React.FC<{ entry: LeaderboardEntry; podiumStyle: 'gold' | 'silver' | 'bronze' }> = ({ entry, podiumStyle }) => {
    const styles = {
        gold: {
            container: 'bg-gradient-to-b from-amber-300 to-amber-500 border-amber-500 order-1 md:order-2 md:scale-110 z-10',
            rank: 'text-amber-700',
            icon: '🥇'
        },
        silver: {
            container: 'bg-gradient-to-b from-gray-200 to-gray-400 border-gray-400 order-2 md:order-1',
            rank: 'text-gray-600',
            icon: '🥈'
        },
        bronze: {
            container: 'bg-gradient-to-b from-orange-300 to-yellow-600 border-yellow-600 order-3 md:order-3',
            rank: 'text-yellow-800',
            icon: '🥉'
        }
    };
    const style = styles[podiumStyle];

    return (
        <div className={`flex-1 min-w-[200px] max-w-[240px] p-4 rounded-t-xl border-b-4 transform transition-transform duration-300 hover:-translate-y-2 ${style.container}`}>
            <div className="text-center">
                <div className="text-5xl font-bold mb-2">{style.icon}</div>
                <div className="w-16 h-16 bg-white/50 backdrop-blur-sm rounded-full mx-auto mb-3 flex items-center justify-center shadow-inner">
                     <span className={`text-3xl font-bold ${style.rank}`}>{entry.rank}</span>
                </div>
                <h4 className="text-lg font-bold text-white">{entry.name}</h4>
                <p className="text-white font-semibold">{entry.score}</p>
                <p className="text-sm text-white/80">{entry.time}</p>
            </div>
        </div>
    );
};


const LeaderboardPage: React.FC = () => {
    const [classFilter, setClassFilter] = useState('all');
    const [timeFilter, setTimeFilter] = useState('all');
    const [sortBy, setSortBy] = useState<'score' | 'time'>('score');

    const filteredAndSortedData = useMemo(() => {
        // 1. Filter
        const filtered = mockData.filter(entry => {
            const classMatch = classFilter === 'all' || entry.classLevel === parseInt(classFilter);
            
            // This is just a simulation for demo purposes, strictly based on original rank which is static
            if (timeFilter === 'week' && entry.rank > 5) return false;
            if (timeFilter === 'month' && entry.rank > 7) return false;

            return classMatch;
        });

        // 2. Sort
        const sorted = [...filtered].sort((a, b) => {
            const getScore = (s: string) => parseInt(s.split('/')[0]);
            const getTime = (t: string) => {
                const [m, s] = t.split(':').map(Number);
                return m * 60 + s;
            };

            const scoreA = getScore(a.score);
            const scoreB = getScore(b.score);
            const timeA = getTime(a.time);
            const timeB = getTime(b.time);

            if (sortBy === 'score') {
                // Primary: Score Descending
                if (scoreB !== scoreA) return scoreB - scoreA;
                // Secondary: Time Ascending
                return timeA - timeB;
            } else {
                // Primary: Time Ascending
                if (timeA !== timeB) return timeA - timeB;
                // Secondary: Score Descending
                return scoreB - scoreA;
            }
        });

        // 3. Re-assign ranks based on new order
        return sorted.map((item, index) => ({
            ...item,
            rank: index + 1
        }));
    }, [classFilter, timeFilter, sortBy]);
    
    // Split data for podium and list
    const topThree = filteredAndSortedData.filter(e => e.rank <= 3);
    const restOfLeaderboard = filteredAndSortedData.filter(e => e.rank > 3);
    
    // Find specific top 3 entries to control render order
    const first = topThree.find(e => e.rank === 1);
    const second = topThree.find(e => e.rank === 2);
    const third = topThree.find(e => e.rank === 3);

    return (
        <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-4 md:p-8">
          <div className="text-center mb-8">
            <h3 className="text-4xl font-extrabold text-gray-900">Bảng Vinh Danh</h3>
            <p className="text-lg text-gray-500 mt-1">Vinh danh những học sinh xuất sắc nhất!</p>
          </div>

          {/* Podium for Top 3 */}
          {topThree.length > 0 && (
            <div className="flex flex-col md:flex-row justify-center items-end gap-2 md:gap-0 mb-12 min-h-[220px]">
                {first && <PodiumItem entry={first} podiumStyle="gold" />}
                {second && <PodiumItem entry={second} podiumStyle="silver" />}
                {third && <PodiumItem entry={third} podiumStyle="bronze" />}
            </div>
          )}

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6 bg-gray-50 p-4 rounded-lg border border-gray-200 items-center">
            <h4 className="text-lg font-semibold text-gray-800">Bảng Xếp Hạng Chung</h4>
            <div className="flex-grow"></div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <label htmlFor="leaderboard-class-filter" className="text-sm font-medium text-gray-700">Lớp:</label>
                <select id="leaderboard-class-filter" value={classFilter} onChange={e => setClassFilter(e.target.value)} className="w-full sm:w-auto px-3 py-2 bg-white rounded-lg text-gray-900 border border-gray-300 focus:ring-blue-500 focus:border-blue-500">
                  <option value="all">Tất cả</option>
                  {[...Array(9)].map((_, i) => <option key={i + 1} value={i + 1}>Lớp {i + 1}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="leaderboard-time-filter" className="text-sm font-medium text-gray-700">Thời gian:</label>
                <select id="leaderboard-time-filter" value={timeFilter} onChange={e => setTimeFilter(e.target.value)} className="w-full sm:w-auto px-3 py-2 bg-white rounded-lg text-gray-900 border border-gray-300 focus:ring-blue-500 focus:border-blue-500">
                  <option value="all">Toàn thời gian</option>
                  <option value="week">Tuần này</option>
                  <option value="month">Tháng này</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="leaderboard-sort" className="text-sm font-medium text-gray-700">Sắp xếp:</label>
                <select id="leaderboard-sort" value={sortBy} onChange={e => setSortBy(e.target.value as 'score' | 'time')} className="w-full sm:w-auto px-3 py-2 bg-white rounded-lg text-gray-900 border border-gray-300 focus:ring-blue-500 focus:border-blue-500">
                  <option value="score">Điểm cao nhất</option>
                  <option value="time">Tốc độ nhanh nhất</option>
                </select>
              </div>
            </div>
          </div>

          {/* Rest of the Leaderboard */}
          <div className="space-y-2">
            {restOfLeaderboard.map((entry, index) => (
                <div key={`${entry.name}-${entry.rank}`} className={`flex items-center p-3 rounded-lg transition-all duration-200 ${index % 2 === 0 ? 'bg-gray-100/70' : 'bg-white hover:bg-gray-50'}`}>
                    <div className="w-12 text-center text-lg font-bold text-gray-500">{entry.rank}</div>
                    <div className="flex-1 font-semibold text-gray-800 text-base">{entry.name}</div>
                    <div className="w-28 text-center text-gray-600 hidden sm:block">Lớp {entry.classLevel}</div>
                    <div className="w-28 text-center text-green-600 font-bold">{entry.score}</div>
                    <div className="w-28 text-center text-gray-500 hidden sm:block">{entry.time}</div>
                </div>
            ))}
          </div>
          {filteredAndSortedData.length === 0 && (
              <div className="text-center text-gray-500 py-10">
                <p className="text-lg font-semibold">Không tìm thấy kết quả</p>
                <p className="text-sm">Vui lòng thử lại với bộ lọc khác.</p>
              </div>
          )}
        </div>
    );
};

export default LeaderboardPage;
