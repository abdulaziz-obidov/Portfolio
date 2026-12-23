export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  category: string;
}

export interface TechItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools & AI';
  iconName: string;
  level: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export const personalInfo = {
  name: "Abdulaziz Obidov",
  initials: "AO",
  title: "Full-Stack Developer • Frontend Engineer • AI Engineer",
  roles: [
    "Full-Stack Developer",
    "Frontend Engineer",
    "AI Engineer",
    "Telegram WebApp Creator"
  ],
  bio: "Zamonaviy veb-texnologiyalar va sun'iy intellekt (AI) integratsiyasiga asoslangan, yuqori tezlikda ishlovchi, chiroyli va qulay raqamli mahsulotlar yarataman. G'oyangizni real hayotga tez va sifatli tatbiq etishga tayyorman.",
  stats: [
    { value: "10+", label: "Projects Completed", desc: "Muvaffaqiyatli yakunlangan loyihalar" },
    { value: "3+", label: "Years Experience", desc: "Dasturlash sohasidagi amaliy tajriba" },
    { value: "100%", label: "Client Satisfaction", desc: "Mijozlar mamnuniyati va qo'llab-quvvatlash" },
    { value: "24/7", label: "Commitment & Support", desc: "Doimiy aloqa va mas'uliyat" }
  ],
  status: "Available for Freelance & Full-Time",
  email: "theobidov02@gmail.com",
  phone: "+998 20 006 03 09",
  telegram: "@abdulaziz_obidov02",
  telegramUrl: "https://t.me/abdulaziz_obidov02",
  github: "https://github.com/abdulaziz-obidov",
  location: "Toshkent, O'zbekiston",
  resumePath: "/Abdulaziz_Obidov_Resume.pdf",
  profileImage: "/images/profile-main.jpg",
  profileAlt: "/images/profile-alt.jpg"
};

export const services: Service[] = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend Development",
    description: "React, Next.js va Tailwind CSS yordamida tezkor, to'liq moslashuvchan (responsive) va jozibador veb-interfeyslar ishlab chiqish.",
    icon: "Code2",
    tags: ["React", "Next.js", "Tailwind CSS", "TypeScript"]
  },
  {
    id: "ai-engineering",
    number: "02",
    title: "AI Engineering & Chatbots",
    description: "OpenAI, Gemini API, aqlli chatbotlar, LLM integratsiyasi va biznes jarayonlarini sun'iy intellekt bilan avtomatlashtirish.",
    icon: "Brain",
    tags: ["OpenAI", "Gemini API", "AI Agents", "Prompt Engineering"]
  },
  {
    id: "fullstack",
    number: "03",
    title: "Full-Stack Development",
    description: "Node.js, Express, REST API va ma'lumotlar bazalari (PostgreSQL, MongoDB) bilan xavfsiz va yuqori yuklamalarga chidamli backend tizimlar.",
    icon: "Layers",
    tags: ["Node.js", "Express", "PostgreSQL", "MongoDB"]
  },
  {
    id: "telegram-bots",
    number: "04",
    title: "Telegram Botlar & WebApps",
    description: "Biznesingiz uchun buyurtma qabul qilish, to'lovlar, avtomatlashtirilgan xabarnomalar va zamonaviy Telegram WebApp (TMA) ilovalar.",
    icon: "Smartphone",
    tags: ["Telegram WebApp", "Bot API", "Payments", "Automation"]
  }
];

export const projects: Project[] = [
  {
    id: "aura-ai-shopify",
    title: "Aura AI — Shopify Shopping Assistant",
    description: "Production Shopify AI shopping assistant with live GraphQL catalog sync, HMAC-verified webhooks, multi-variant (Size/Color) selection, dynamic currency, Shadow DOM storefront widget, and merchant analytics dashboard.",
    tags: ["Shopify GraphQL", "Google Gemini", "React", "Node.js", "PostgreSQL"],
    image: "/images/aura-ai.jpg",
    githubUrl: "https://github.com/abdulaziz-obidov/shopify",
    liveUrl: "https://shopify-v6zm.onrender.com",
    featured: true,
    category: "AI & Shopify"
  },
  {
    id: "ai-assistant",
    title: "AI Intelligence Assistant",
    description: "Hujjatlar tahlili, jonli veb-qidiruv va aqlli tavsiyalar beruvchi universal AI chatbot platformasi.",
    tags: ["React", "TypeScript", "OpenAI API", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/abdulaziz-obidov",
    liveUrl: "https://github.com/abdulaziz-obidov",
    featured: true,
    category: "AI & Web"
  },
  {
    id: "taskflow",
    title: "TaskFlow Collaborative App",
    description: "Jamoalar uchun vazifalarni boshqarish, Kanban taxtasi, sprintlar va real-time xabardorlik tizimi.",
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/abdulaziz-obidov",
    liveUrl: "https://github.com/abdulaziz-obidov",
    featured: true,
    category: "Full-Stack"
  },
  {
    id: "telegram-commerce",
    title: "Telegram Smart Store & TMA",
    description: "Telegram ichida ishlovchi interaktiv mini-app: katalog, savat, Click/Payme to'lovlari va buyurtma boshqaruvi.",
    tags: ["React", "TypeScript", "Telegram API", "Node.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/abdulaziz-obidov",
    liveUrl: "https://github.com/abdulaziz-obidov",
    featured: true,
    category: "Mobile & TMA"
  },
  {
    id: "fintrack",
    title: "FinTrack Dashboard",
    description: "Daromad va xarajatlarni hisoblovchi, interaktiv grafiklar va moliyaviy bashoratlar taqdim etuvchi zamonaviy analitika portali.",
    tags: ["Next.js", "PostgreSQL", "Tailwind CSS", "Chart.js"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/abdulaziz-obidov",
    liveUrl: "https://github.com/abdulaziz-obidov",
    featured: true,
    category: "Dashboard"
  }
];

export const techStack: TechItem[] = [
  { name: "React", category: "Frontend", iconName: "Atom", level: "Advanced" },
  { name: "JavaScript (ES6+)", category: "Frontend", iconName: "FileCode", level: "Advanced" },
  { name: "TypeScript", category: "Frontend", iconName: "Code", level: "Experienced" },
  { name: "Tailwind CSS", category: "Frontend", iconName: "Palette", level: "Advanced" },
  { name: "HTML5 & CSS3", category: "Frontend", iconName: "Layout", level: "Expert" },
  { name: "Node.js", category: "Backend", iconName: "Server", level: "Experienced" },
  { name: "Express.js", category: "Backend", iconName: "Cpu", level: "Experienced" },
  { name: "REST API", category: "Backend", iconName: "Network", level: "Advanced" },
  { name: "Python", category: "Tools & AI", iconName: "Terminal", level: "Intermediate" },
  { name: "PostgreSQL", category: "Database", iconName: "Database", level: "Intermediate" },
  { name: "MongoDB", category: "Database", iconName: "Boxes", level: "Intermediate" },
  { name: "Git & GitHub", category: "Tools & AI", iconName: "GitBranch", level: "Advanced" },
  { name: "Linux / Ubuntu", category: "Tools & AI", iconName: "TerminalSquare", level: "Intermediate" },
  { name: "OpenAI & Gemini API", category: "Tools & AI", iconName: "Sparkles", level: "Experienced" },
  { name: "Shopify & GraphQL", category: "Backend", iconName: "ShoppingBag", level: "Experienced" }
];

export const processSteps = [
  {
    step: "01",
    title: "Discover & Analyze",
    subtitle: "Talablarni o'rganish",
    desc: "Mijozning maqsadlari, loyiha g'oyasi, auditoriyasi va texnik talablarini to'liq tushunib olish va rejalashtirish."
  },
  {
    step: "02",
    title: "Plan & Architecture",
    subtitle: "Strategiya va arxitektura",
    desc: "Tizim arxitekturasi, ma'lumotlar bazasi tuzilishi va zamonaviy UI/UX prototiplarini tasdiqlash."
  },
  {
    step: "03",
    title: "Develop & Test",
    subtitle: "Dasturlash va sinov",
    desc: "Toza, xavfsiz va optimallashtirilgan kod yozish. Har bir funksionalni sinchiklab testdan o'tkazish."
  },
  {
    step: "04",
    title: "Deliver & Support",
    subtitle: "Ishga tushirish va qo'llab-quvvatlash",
    desc: "Loyihani serverga joylash (deploy), domenni sozlash va uzluksiz texnik ko'mak taqdim etish."
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Alisher Rustamov",
    role: "Project Manager",
    company: "TechSolutions LLC",
    content: "Abdulaziz bilan ishlash juda maroqli kechdi. Berilgan vazifalarni o'z vaqtida, a'lo sifatda va barcha talablarimizga to'liq mos qilib bajardi. Kelgusida ham albatta hamkorlik qilamiz!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "2",
    name: "Sardorbek Qodirov",
    role: "Founder & CEO",
    company: "FinSmart Uzbekistan",
    content: "Veb-ilovamizning frontend qismini qayta ishlab chiqishda Abdulaziz yuqori mahorat ko'rsatdi. Saytning yuklanish tezligi va foydalanish qulayligi sezilarli darajada oshdi.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "3",
    name: "Madina Karimova",
    role: "Marketing Director",
    company: "BrandBoost Agency",
    content: "Telegram Mini App va bot tizimini juda chiroyli va qulay qilib berdi. Mijozlarimiz buyurtmalarni oson bera boshladi. Ishiga mas'uliyatli mutaxassis!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
  }
];
