
import { BankQuestion } from '../types';

// Helper to generate unique ID
const genId = (prefix: string, index: number) => `${prefix}-${index}-${Date.now().toString(36)}`;

// Function to generate simple math questions for Grade 5
export const generateGrade5MathQuestions = (): BankQuestion[] => {
    const questions: BankQuestion[] = [];
    for (let i = 1; i <= 300; i++) {
        const num1 = Math.floor(Math.random() * 50) + i;
        const num2 = Math.floor(Math.random() * 50) + 1;
        const correctAnswer = num1 + num2;
        const options = [
            (correctAnswer + 10).toString(),
            (correctAnswer - 5).toString(),
            correctAnswer.toString(),
            (correctAnswer + 1).toString(),
        ];
        // Shuffle options and find new correct index
        const shuffledOptions = options.sort(() => Math.random() - 0.5);
        const answerIndex = shuffledOptions.findIndex(opt => opt === correctAnswer.toString());
        
        const rand = Math.random();
        const difficulty: 'dễ' | 'trung bình' | 'khó' = rand < 0.4 ? 'dễ' : (rand < 0.8 ? 'trung bình' : 'khó');

        questions.push({
            id: genId('g5-math', i),
            grade: 5,
            topic: 'Toán học',
            text: `Phép tính ${i}: ${num1} + ${num2} = ?`,
            options: shuffledOptions,
            answer: answerIndex,
            difficulty: difficulty,
        });
    }
    return questions;
};

// Function to generate 120 Advanced Math questions for Grade 5 (Geometry, Motion, Percentages)
export const generateGrade5AdvancedMath = (): BankQuestion[] => {
    const questions: BankQuestion[] = [];
    
    // Loop specifically for 120 questions
    for (let i = 1; i <= 120; i++) {
        const type = i % 4; // Cycle through 4 types of questions
        let text = '';
        let options: string[] = [];
        let difficulty: 'dễ' | 'trung bình' | 'khó' = 'trung bình';

        if (type === 0) {
            // Hình học (Diện tích tam giác / Hình thang)
            const base = Math.floor(Math.random() * 20) + 5; // 5 - 25
            const height = Math.floor(Math.random() * 10) + 4; // 4 - 14
            // Diện tích tam giác: (a * h) / 2
            const area = (base * height) / 2;
            
            text = `Tính diện tích hình tam giác có độ dài đáy là ${base}cm và chiều cao là ${height}cm.`;
            options = [
                `${area} cm²`,
                `${area * 2} cm²`,
                `${area + 10} cm²`,
                `${(base + height) * 2} cm²`
            ];
            difficulty = 'trung bình';
        } else if (type === 1) {
            // Tỉ số phần trăm
            const total = Math.floor(Math.random() * 40) + 10; // 10 - 50 học sinh
            const percent = (Math.floor(Math.random() * 4) + 1) * 10; // 10%, 20%, 30%, 40%
            const part = (total * percent) / 100;
            
            // Đảm bảo số nguyên
            if (Number.isInteger(part)) {
                text = `Lớp 5A có ${total} học sinh. Số học sinh giỏi chiếm ${percent}% cả lớp. Hỏi lớp 5A có bao nhiêu học sinh giỏi?`;
                options = [
                    `${part} học sinh`,
                    `${part + 2} học sinh`,
                    `${total - part} học sinh`,
                    `${part * 2} học sinh`
                ];
                difficulty = 'dễ';
            } else {
                // Fallback nếu ra số lẻ: Phép nhân số thập phân
                const a = (Math.random() * 10).toFixed(1);
                const b = (Math.random() * 5).toFixed(1);
                const res = (parseFloat(a) * parseFloat(b)).toFixed(2);
                text = `Tính kết quả: ${a} x ${b} = ?`;
                options = [`${res}`, `${(parseFloat(res) + 0.1).toFixed(2)}`, `${(parseFloat(res) - 0.5).toFixed(2)}`, `${(parseFloat(res) * 10).toFixed(2)}`];
                difficulty = 'trung bình';
            }
        } else if (type === 2) {
            // Toán chuyển động đều (v = s / t)
            const v = (Math.floor(Math.random() * 8) + 3) * 10; // 30, 40, ... 100 km/h
            const t = Math.floor(Math.random() * 4) + 2; // 2 - 5 giờ
            const s = v * t;
            
            text = `Một ô tô đi với vận tốc ${v} km/giờ. Hỏi trong ${t} giờ ô tô đó đi được quãng đường bao nhiêu km?`;
            options = [
                `${s} km`,
                `${s + v} km`,
                `${s - 10} km`,
                `${v + t} km`
            ];
            difficulty = 'dễ';
        } else {
            // Đổi đơn vị đo
            const m = Math.floor(Math.random() * 50) + 10; // 10 - 60
            // m sang cm hoặc km
            const isKilo = Math.random() > 0.5;
            
            if (isKilo) {
                const km = m; 
                const meters = km * 1000;
                text = `Số thích hợp để điền vào chỗ chấm: ${km} km = ....... m`;
                options = [`${meters}`, `${km * 100}`, `${km * 10}`, `${km * 10000}`];
                difficulty = 'dễ';
            } else {
                const ha = m;
                const m2 = ha * 10000;
                text = `Số thích hợp để điền vào chỗ chấm: ${ha} ha = ....... m²`;
                options = [`${m2}`, `${ha * 100}`, `${ha * 1000}`, `${ha * 10}`];
                difficulty = 'trung bình';
            }
        }

        const correctOption = options[0];
        const shuffledOptions = [...options].sort(() => Math.random() - 0.5);
        const answerIndex = shuffledOptions.indexOf(correctOption);

        questions.push({
            id: genId('g5-math-adv', i),
            grade: 5,
            topic: 'Toán học',
            text: text,
            options: shuffledOptions,
            answer: answerIndex,
            difficulty: difficulty
        });
    }
    
    return questions;
};

// Function to generate English vocabulary questions for Grade 5
export const generateGrade5EnglishQuestions = (): BankQuestion[] => {
    const questions: BankQuestion[] = [];
    const vocabulary = [
        { word: 'apple', meaning: 'quả táo' },
        { word: 'book', meaning: 'quyển sách' },
        { word: 'school', meaning: 'trường học' },
        { word: 'teacher', meaning: 'giáo viên' },
        { word: 'student', meaning: 'học sinh' },
        { word: 'house', meaning: 'ngôi nhà' },
        { word: 'computer', meaning: 'máy tính' },
        { word: 'water', meaning: 'nước' },
        { word: 'friend', meaning: 'bạn bè' },
        { word: 'family', meaning: 'gia đình' },
        { word: 'dog', meaning: 'con chó' },
        { word: 'cat', meaning: 'con mèo' },
        { word: 'bird', meaning: 'con chim' },
        { word: 'fish', meaning: 'con cá' },
        { word: 'happy', meaning: 'hạnh phúc' },
        { word: 'sad', meaning: 'buồn' },
        { word: 'run', meaning: 'chạy' },
        { word: 'eat', meaning: 'ăn' },
        { word: 'sleep', meaning: 'ngủ' },
        { word: 'play', meaning: 'chơi' },
        { word: 'big', meaning: 'to lớn' },
        { word: 'small', meaning: 'nhỏ bé' },
        { word: 'red', meaning: 'màu đỏ' },
        { word: 'blue', meaning: 'màu xanh dương' },
        { word: 'green', meaning: 'màu xanh lá' },
        { word: 'yellow', meaning: 'màu vàng' },
        { word: 'car', meaning: 'xe hơi' },
        { word: 'bike', meaning: 'xe đạp' },
        { word: 'pen', meaning: 'cây bút' },
        { word: 'pencil', meaning: 'bút chì' },
        { word: 'ruler', meaning: 'thước kẻ' },
        { word: 'bag', meaning: 'cặp sách' },
        { word: 'mother', meaning: 'mẹ' },
        { word: 'father', meaning: 'bố' },
        { word: 'brother', meaning: 'anh/em trai' },
        { word: 'sister', meaning: 'chị/em gái' },
    ];
    
    const allMeanings = vocabulary.map(v => v.meaning);

    for (let i = 1; i <= 300; i++) {
        const vocabIndex = (i - 1) % vocabulary.length;
        const currentVocab = vocabulary[vocabIndex];
        const correctAnswer = currentVocab.meaning;
        
        const wrongOptions = allMeanings
            .filter(m => m !== correctAnswer)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
            
        const options = [correctAnswer, ...wrongOptions];
        const shuffledOptions = options.sort(() => Math.random() - 0.5);
        const answerIndex = shuffledOptions.findIndex(opt => opt === correctAnswer);

        const rand = Math.random();
        const difficulty: 'dễ' | 'trung bình' | 'khó' = rand < 0.4 ? 'dễ' : (rand < 0.8 ? 'trung bình' : 'khó');

        questions.push({
            id: genId('g5-eng', i),
            grade: 5,
            topic: 'Tiếng Anh',
            text: `What does "${currentVocab.word}" mean?`,
            options: shuffledOptions,
            answer: answerIndex,
            difficulty: difficulty,
        });
    }
    return questions;
};

// Function to generate Grade 9 English questions (Grammar focus)
export const generateGrade9EnglishQuestions = (): BankQuestion[] => {
    const questions: BankQuestion[] = [];
    
    const subjects = ['He', 'She', 'My father', 'My mother', 'The teacher', 'Tom', 'Sarah', 'The doctor', 'John', 'Mary'];
    
    const verbs = [
        { base: 'write', past: 'wrote', pp: 'written', cont: 'writing', s: 'writes', obj: 'a letter' },
        { base: 'read', past: 'read', pp: 'read', cont: 'reading', s: 'reads', obj: 'a newspaper' },
        { base: 'buy', past: 'bought', pp: 'bought', cont: 'buying', s: 'buys', obj: 'a new car' },
        { base: 'eat', past: 'ate', pp: 'eaten', cont: 'eating', s: 'eats', obj: 'dinner' },
        { base: 'see', past: 'saw', pp: 'seen', cont: 'seeing', s: 'sees', obj: 'a movie' },
        { base: 'do', past: 'did', pp: 'done', cont: 'doing', s: 'does', obj: 'homework' },
        { base: 'make', past: 'made', pp: 'made', cont: 'making', s: 'makes', obj: 'a cake' },
        { base: 'take', past: 'took', pp: 'taken', cont: 'taking', s: 'takes', obj: 'a photo' },
        { base: 'speak', past: 'spoke', pp: 'spoken', cont: 'speaking', s: 'speaks', obj: 'English' },
        { base: 'wear', past: 'wore', pp: 'worn', cont: 'wearing', s: 'wears', obj: 'a uniform' },
    ];

    let count = 0;

    const scenarios = [
        {
            tense: 'Past Simple',
            timeMarker: 'yesterday',
            getQuestion: (s: string, v: any) => `${s} _____ ${v.obj} yesterday.`,
            getCorrect: (v: any) => v.past,
            getDistractors: (v: any) => [v.base, v.s, `will ${v.base}`]
        },
        {
            tense: 'Future Simple',
            timeMarker: 'tomorrow',
            getQuestion: (s: string, v: any) => `${s} _____ ${v.obj} tomorrow.`,
            getCorrect: (v: any) => `will ${v.base}`,
            getDistractors: (v: any) => [v.past, v.s, v.pp]
        },
        {
            tense: 'Present Continuous',
            timeMarker: 'now',
            getQuestion: (s: string, v: any) => `Look! ${s} _____ ${v.obj} now.`,
            getCorrect: (v: any) => `is ${v.cont}`,
            getDistractors: (v: any) => [v.past, `will ${v.base}`, v.s]
        },
        {
            tense: 'Present Perfect',
            timeMarker: 'already',
            getQuestion: (s: string, v: any) => `${s} has _____ ${v.obj} already.`,
            getCorrect: (v: any) => v.pp,
            getDistractors: (v: any) => [v.past, v.base, v.cont]
        }
    ];

    for (let sIndex = 0; sIndex < subjects.length; sIndex++) {
        for (let vIndex = 0; vIndex < verbs.length; vIndex++) {
            for (let tIndex = 0; tIndex < scenarios.length; tIndex++) {
                if (count >= 300) break;

                const subj = subjects[sIndex];
                const verb = verbs[vIndex];
                const scenario = scenarios[tIndex];

                const correctAnswer = scenario.getCorrect(verb);
                const distractors = scenario.getDistractors(verb);
                
                const options = [correctAnswer, ...distractors];
                const shuffledOptions = options.sort(() => Math.random() - 0.5);
                const answerIndex = shuffledOptions.findIndex(opt => opt === correctAnswer);
                
                const rand = Math.random();
                const difficulty: 'dễ' | 'trung bình' | 'khó' = rand < 0.3 ? 'dễ' : (rand < 0.7 ? 'trung bình' : 'khó');

                questions.push({
                    id: genId('g9-eng', count),
                    grade: 9,
                    topic: 'Tiếng Anh',
                    text: `Choose the correct verb form. "${scenario.getQuestion(subj, verb)}"`,
                    options: shuffledOptions,
                    answer: answerIndex,
                    difficulty: difficulty,
                });
                count++;
            }
        }
    }

    return questions;
};

// Function to generate Grade 9 Math questions
export const generateGrade9MathQuestions = (): BankQuestion[] => {
    const questions: BankQuestion[] = [];
    
    for (let i = 1; i <= 300; i++) {
        const type = i % 5;
        let text = '';
        let options: string[] = [];
        const difficulty: 'dễ' | 'trung bình' | 'khó' = Math.random() < 0.3 ? 'dễ' : (Math.random() < 0.7 ? 'trung bình' : 'khó');

        if (type === 0) {
            const x1 = Math.floor(Math.random() * 10) + 1;
            const x2 = Math.floor(Math.random() * 10) + 1;
            const r1 = Math.random() < 0.5 ? x1 : -x1;
            const r2 = Math.random() < 0.5 ? x2 : -x2;
            
            const S = r1 + r2;
            const P = r1 * r2;
            
            const operator1 = S >= 0 ? `- ${Math.abs(S)}x` : `+ ${Math.abs(S)}x`;
            const operator2 = P >= 0 ? `+ ${Math.abs(P)}` : `- ${Math.abs(P)}`;
            
            text = `Giải phương trình bậc hai: x² ${operator1} ${operator2} = 0`;
            
            const correct = `x = ${r1}; x = ${r2}`;
            const w1 = `x = ${-r1}; x = ${-r2}`;
            const w2 = `x = ${r1}; x = ${-r2}`;
            const w3 = `x = ${-r1}; x = ${r2}`;
            
            options = [correct, w1, w2, w3];
        } else if (type === 1) {
            const x = Math.floor(Math.random() * 10) + 1;
            const y = Math.floor(Math.random() * 10) + 1;
            const a = x + y;
            const b = x - y;
            
            text = `Tìm nghiệm (x; y) của hệ phương trình: { x + y = ${a} ; x - y = ${b} }`;
            const correct = `(${x}; ${y})`;
            const w1 = `(${y}; ${x})`;
            const w2 = `(${-x}; ${y})`;
            const w3 = `(${x}; ${-y})`;
            
            options = [correct, w1, w2, w3];
        } else if (type === 2) {
            const base = Math.floor(Math.random() * 15) + 2;
            const square = base * base;
            text = `Căn bậc hai số học của ${square} là bao nhiêu?`;
            
            const correct = `${base}`;
            const w1 = `${-base}`;
            const w2 = `±${base}`;
            const w3 = `${base * 2}`;
            
            options = [correct, w1, w2, w3];
        } else if (type === 3) {
            const items = [
                { q: 'sin(30°)', a: '0.5' },
                { q: 'cos(60°)', a: '0.5' },
                { q: 'tan(45°)', a: '1' },
                { q: 'sin(90°)', a: '1' },
                { q: 'cos(0°)', a: '1' },
                { q: 'sin(0°)', a: '0' },
                { q: 'cos(90°)', a: '0' },
            ];
            const item = items[Math.floor(Math.random() * items.length)];
            text = `Giá trị của ${item.q} bằng bao nhiêu?`;
            
            const correct = item.a;
            const dists = ['0', '0.5', '1', '√3/2', '√2/2'].filter(d => d !== correct).slice(0, 3);
            options = [correct, ...dists];
        } else {
            const r = Math.floor(Math.random() * 10) + 2;
            const askArea = Math.random() > 0.5;
            
            if (askArea) {
                text = `Tính diện tích hình tròn có bán kính r = ${r} cm?`;
                const val = r * r;
                options = [`${val}π cm²`, `${2 * r}π cm²`, `${val} cm²`, `${4 * val}π cm²`];
            } else {
                text = `Tính chu vi hình tròn có bán kính r = ${r} cm?`;
                const val = 2 * r;
                options = [`${val}π cm`, `${r * r}π cm`, `${val} cm`, `${val / 2}π cm`];
            }
        }
        
        const correctOption = options[0];
        const shuffledOptions = [...options].sort(() => Math.random() - 0.5);
        const answerIndex = shuffledOptions.indexOf(correctOption);
        
        questions.push({
            id: genId('g9-math', i),
            grade: 9,
            topic: 'Toán học',
            text: `Câu ${i}: ${text}`,
            options: shuffledOptions,
            answer: answerIndex,
            difficulty: difficulty
        });
    }
    
    return questions;
};
