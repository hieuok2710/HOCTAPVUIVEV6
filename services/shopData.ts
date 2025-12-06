
import { ShopItem } from '../types';

export const SHOP_ITEMS: ShopItem[] = [
    // --- Avatars (Updated Cute/Chibi style + New Items) ---
    {
        id: 'avatar_stork',
        type: 'avatar',
        name: 'Cánh Cò Chăm Chỉ',
        description: 'Biểu tượng của sự cần cù, chịu khó học tập.',
        price: 300,
        previewClass: 'bg-sky-100',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/826/826906.png' 
    },
    {
        id: 'avatar_scholar',
        type: 'avatar',
        name: 'Trạng Nguyên Tí Hon',
        description: 'Thông minh, lanh lợi, bảng vàng đề danh.',
        price: 500,
        previewClass: 'bg-yellow-100',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' 
    },
    {
        id: 'avatar_writer',
        type: 'avatar',
        name: 'Thầy Đồ Nhí',
        description: 'Nét chữ nết người, gìn giữ văn hóa.',
        price: 400,
        previewClass: 'bg-red-50',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/1995/1995515.png' 
    },
    {
        id: 'avatar_astronaut',
        type: 'avatar',
        name: 'Phi Hành Gia',
        description: 'Bay vào vũ trụ tri thức bao la.',
        price: 600,
        previewClass: 'bg-indigo-900',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/2026/2026521.png',
        isNew: true
    },
    {
        id: 'avatar_lucky_cat',
        type: 'avatar',
        name: 'Mèo Thần Tài',
        description: 'Mang lại may mắn trong mọi kỳ thi.',
        price: 450,
        previewClass: 'bg-yellow-50',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/616/616430.png',
        isNew: true
    },
    {
        id: 'avatar_dino',
        type: 'avatar',
        name: 'Khủng Long Xanh',
        description: 'Mạnh mẽ và đáng yêu vô đối.',
        price: 550,
        previewClass: 'bg-green-100',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/3069/3069172.png',
        isNew: true
    },
    
    // --- Avatar Frames ---
    {
        id: 'frame_default',
        type: 'frame',
        name: 'Cơ Bản',
        description: 'Khung mặc định đơn giản.',
        price: 0,
        previewClass: 'border-2 border-white'
    },
    {
        id: 'frame_tech',
        type: 'frame',
        name: 'Công Nghệ',
        description: 'Khung vi mạch điện tử hiện đại.',
        price: 400,
        previewClass: 'ring-4 ring-cyan-500 border-2 border-black bg-slate-900',
        isNew: true
    },
    {
        id: 'frame_gold',
        type: 'frame',
        name: 'Vàng Ròng',
        description: 'Khung làm bằng vàng 24k sang trọng.',
        price: 100,
        previewClass: 'ring-4 ring-yellow-400 border-2 border-yellow-200 shadow-[0_0_10px_rgba(250,204,21,0.6)]'
    },
    {
        id: 'frame_rainbow',
        type: 'frame',
        name: 'Cầu Vồng',
        description: 'Rực rỡ sắc màu hy vọng.',
        price: 150,
        previewClass: 'ring-4 ring-transparent border-2 border-white bg-gradient-to-tr from-red-500 via-yellow-500 to-blue-500 p-[2px] bg-clip-border'
    },
    {
        id: 'frame_neon',
        type: 'frame',
        name: 'Neon Tím',
        description: 'Phong cách Cyberpunk rực rỡ.',
        price: 250,
        previewClass: 'ring-4 ring-purple-500 border-2 border-fuchsia-400 shadow-[0_0_15px_rgba(192,38,211,0.8)]'
    },
    {
        id: 'frame_nature',
        type: 'frame',
        name: 'Rừng Xanh',
        description: 'Dành cho người yêu thiên nhiên.',
        price: 150,
        previewClass: 'ring-4 ring-green-500 border-dashed border-2 border-emerald-300'
    },
    {
        id: 'frame_ice',
        type: 'frame',
        name: 'Băng Giá',
        description: 'Lạnh lùng và quyền lực.',
        price: 300,
        previewClass: 'ring-4 ring-cyan-400 border-2 border-white shadow-[0_0_15px_rgba(34,211,238,0.8)]'
    },
    {
        id: 'frame_warrior',
        type: 'frame',
        name: 'Chiến Binh',
        description: 'Khung thép đỏ rực lửa chiến đấu.',
        price: 350,
        previewClass: 'ring-4 ring-red-800 border-4 border-red-600 shadow-inner bg-red-900/20'
    },
    {
        id: 'frame_fire',
        type: 'frame',
        name: 'Hỏa Long',
        description: 'Nóng bỏng như lửa.',
        price: 500,
        previewClass: 'ring-4 ring-red-600 border-4 border-orange-500 shadow-[0_0_20px_rgba(239,68,68,0.8)] animate-pulse'
    },
    {
        id: 'frame_superhero',
        type: 'frame',
        name: 'Siêu Anh Hùng',
        description: 'Mạnh mẽ và công lý.',
        price: 600,
        previewClass: 'ring-4 ring-blue-600 border-4 border-red-500 bg-blue-900/20 shadow-[0_0_15px_rgba(37,99,235,0.8)]'
    },
    {
        id: 'frame_snow_princess',
        type: 'frame',
        name: 'Công Chúa Tuyết',
        description: 'Lấp lánh như kim cương.',
        price: 600,
        previewClass: 'ring-4 ring-cyan-200 border-4 border-white shadow-[0_0_15px_rgba(255,255,255,0.8)]'
    },
    {
        id: 'frame_matrix_code',
        type: 'frame',
        name: 'Ma Trận Code',
        description: 'Dành cho hacker nhí.',
        price: 550,
        previewClass: 'ring-4 ring-green-500 border-2 border-black bg-black/80 font-mono'
    },

    // --- Themes ---
    {
        id: 'theme_default',
        type: 'theme',
        name: 'Mặc định',
        description: 'Giao diện sáng sủa, dễ nhìn.',
        price: 0,
        previewClass: 'bg-gray-50 dark:bg-gray-900'
    },
    {
        id: 'theme_ocean',
        type: 'theme',
        name: 'Đại Dương',
        description: 'Thư giãn với màu xanh biển cả.',
        price: 200,
        previewClass: 'bg-gradient-to-br from-cyan-50 to-blue-100 dark:from-blue-900 dark:to-cyan-900'
    },
    {
        id: 'theme_sunset',
        type: 'theme',
        name: 'Hoàng Hôn',
        description: 'Ấm áp và lãng mạn.',
        price: 200,
        previewClass: 'bg-gradient-to-br from-orange-50 to-rose-100 dark:from-rose-900 dark:to-orange-900'
    },
    {
        id: 'theme_matrix',
        type: 'theme',
        name: 'Ma Trận',
        description: 'Giao diện Hacker ngầu lòi.',
        price: 300,
        previewClass: 'bg-black text-green-500 font-mono border border-green-500/30'
    },
    {
        id: 'theme_candy',
        type: 'theme',
        name: 'Kẹo Ngọt',
        description: 'Màu hồng phấn dễ thương.',
        price: 300,
        previewClass: 'bg-gradient-to-br from-pink-50 to-purple-100 dark:from-pink-900 dark:to-purple-900'
    },
    {
        id: 'theme_galaxy',
        type: 'theme',
        name: 'Vũ Trụ',
        description: 'Bí ẩn và bao la.',
        price: 400,
        previewClass: 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white'
    },
    {
        id: 'theme_hacker_black',
        type: 'theme',
        name: 'Hacker Đen',
        description: 'Bóng tối bao trùm.',
        price: 450,
        previewClass: 'bg-gray-950 text-green-400'
    },
    {
        id: 'theme_hacker_green',
        type: 'theme',
        name: 'Hacker Xanh',
        description: 'Mã nguồn tuôn chảy.',
        price: 450,
        previewClass: 'bg-green-950 text-green-200'
    },

    // --- Titles (Danh hiệu) ---
    {
        id: 'title_explorer',
        type: 'title',
        name: 'Nhà Thám Hiểm',
        description: 'Người thích khám phá tri thức mới.',
        price: 150,
        previewClass: 'bg-blue-100 text-blue-700'
    },
    {
        id: 'title_prodigy',
        type: 'title',
        name: 'Thần Đồng',
        description: 'Thông minh xuất chúng.',
        price: 800,
        previewClass: 'bg-red-100 text-red-800 border border-red-300',
        isNew: true
    },
    {
        id: 'title_knight',
        type: 'title',
        name: 'Hiệp Sĩ',
        description: 'Dũng cảm đối mặt với câu hỏi khó.',
        price: 300,
        previewClass: 'bg-gray-200 text-gray-800'
    },
    {
        id: 'title_wizard',
        type: 'title',
        name: 'Phù Thủy',
        description: 'Biến hóa khôn lường với các con số.',
        price: 500,
        previewClass: 'bg-purple-100 text-purple-700'
    },
    {
        id: 'title_legend',
        type: 'title',
        name: 'Huyền Thoại',
        description: 'Đẳng cấp vượt thời gian.',
        price: 1000,
        previewClass: 'bg-yellow-100 text-yellow-800 border border-yellow-300'
    }
];
