// ==================== DEFAULT DATA ==================== 
const DEFAULT_DATA = {
    bedrock: [
        {
            id: 1,
            name: 'Ultimate FPS Boost',
            description: 'Tối ưu hiệu năng, giảm lag, chạy mượt 60+ FPS',
            image: 'https://via.placeholder.com/300x200/1a1f3a/00ff9f?text=FPS+Boost',
            tags: ['16x', 'Lightweight', 'Optimized'],
            link: '#'
        },
        {
            id: 2,
            name: 'Competitive PvP Pack',
            description: 'Cải thiện hitbox, clear hud, dễ nhìn đối thủ',
            image: 'https://via.placeholder.com/300x200/1a1f3a/7c3aed?text=PvP+Pack',
            tags: ['32x', 'PvP Ready', 'HD'],
            link: '#'
        },
        {
            id: 3,
            name: 'Modern UI Pack',
            description: 'Giao diện sạch, hiện đại, dễ nhìn',
            image: 'https://via.placeholder.com/300x200/1a1f3a/00ff00?text=UI+Pack',
            tags: ['Customizable', 'Modern', 'Clean'],
            link: '#'
        }
    ],
    java: [
        {
            id: 1,
            name: 'Crystal Clear HD',
            description: 'Texture siêu nét, màu sắc rực rỡ, tuyệt đẹp',
            image: 'https://via.placeholder.com/300x200/1a1f3a/00ffff?text=Crystal+Clear',
            tags: ['32x', 'HD Clear', 'Photorealistic'],
            link: '#'
        },
        {
            id: 2,
            name: 'Celestial PvP Pack',
            description: 'Tối ưu cho combat, hitbox chuẩn, hiệu ứng sáng',
            image: 'https://via.placeholder.com/300x200/1a1f3a/ff00ff?text=Celestial',
            tags: ['16x/32x', 'Combat', 'Glow'],
            link: '#'
        },
        {
            id: 3,
            name: 'Neon Cyber Pack',
            description: 'Theme neon, hiệu ứng glow, phong cách gaming futuristic',
            image: 'https://via.placeholder.com/300x200/1a1f3a/ffff00?text=Neon+Cyber',
            tags: ['64x', 'Neon', 'Shader Ready'],
            link: '#'
        }
    ],
    sword: [
        {
            position: 1,
            name: 'XxProGamerxX',
            kills: 1250,
            rank: 'pro'
        },
        {
            position: 2,
            name: 'SilentAssassin',
            kills: 1050,
            rank: 'kim cương'
        },
        {
            position: 3,
            name: 'BlazeFury',
            kills: 980,
            rank: 'kim cương'
        }
    ],
    crystal: [
        {
            position: 1,
            name: 'CrystalKing',
            kills: 890,
            rank: 'pro'
        },
        {
            position: 2,
            name: 'ShatteredDream',
            kills: 750,
            rank: 'kim cương'
        },
        {
            position: 3,
            name: 'FrostBite',
            kills: 680,
            rank: 'bạch kim'
        }
    ]
};

const ACCOUNTS = {
    'ZeroxGaming': {
        password: '19032010',
        role: 'admin'
    }
};

let currentUser = null;
let isAdmin = false;
let currentEditingMode = null;
let currentEditingId = null;
let currentPvPType = 'sword';
let currentEditingPlayerId = null;

// ==================== INITIALIZATION ==================== 
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    updateUI();
    setupEventListeners();