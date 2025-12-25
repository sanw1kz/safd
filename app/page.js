"use client";
import { useState, useRef, useEffect } from "react";
import CapsuleCard from "../components/CapsuleCard"; 
import * as htmlToImage from "html-to-image";
import { Download, Share2, ChevronsUp, Check, Gift } from "lucide-react";
import queryString from "query-string";

const SETTINGS = {
  title: "Итоги капсул на",
  highlight: "VIMEWORLD",
  ranks: ["Игрок", "VIP", "Premium", "Holy", "Immortal", "Divine", "Thane", "Elite", "Eternal", "Celestial", "Absolute"],
  prizes: [
    "Вимеры (любое кол-во)", "Сокровищница", "Прайм (Prime) статус", 
    "Повышение доната", "Уникальный вид ника", "Капсулы (100 - 500 шт.)", 
    "Танцевальная/убийственная капсула", "Свой уникальный персонаж", 
    "Коины (любое кол-во)", "Скидка на Соло Левелинг", 
    "iPhone 17 / iPhone 17 Pro Max", "Монитор ASUS ROG Strix 27", 
    "AirPods Pro 3", "Кресло Zone 51", "Секретный приз", 
    "Бонусная мини-игра", "Absolute"
  ]
};

const Snowfall = () => {
  const [flakes, setFlakes] = useState([]);
  useEffect(() => {
    setFlakes(Array.from({ length: 30 }).map((_, i) => ({
      id: i, left: Math.random() * 100, top: Math.random() * 100,
      size: Math.random() * 15 + 10, duration: Math.random() * 5 + 3
    })));
  }, []);
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {flakes.map(f => (
        <div key={f.id} className="absolute text-white text-opacity-40 animate-pulse" 
             style={{ left: `${f.left}%`, top: `${f.top}%`, fontSize: `${f.size}px`, animationDuration: `${f.duration}s` }}>❄</div>
      ))}
    </div>
  );
};

export default function Home() {
  const cardRef = useRef(null);
  const [shareLink, setShareLink] = useState("");
  const [form, setForm] = useState({ username: "", selectedPrizes: {}, fromRank: "Игрок", toRank: "Игрок" });

  const handleInput = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const togglePrize = (p) => setForm(prev => ({ ...prev, selectedPrizes: { ...prev.selectedPrizes, [p]: !prev.selectedPrizes[p] } }));
  const getPrizes = () => Object.entries(form.selectedPrizes).filter(([_, v]) => v).map(([k]) => k);

  // --- ЛОГИКА АВАТАРКИ (Официальный VimeWorld) ---
  // Используем новую ссылку: https://skin.vimeworld.com/head/{ник}/128.png
  const avatarUrl = form.username 
    ? `https://skin.vimeworld.com/head/${form.username}/128.png` 
    : "https://skin.vimeworld.com/head/Steve/128.png"; // Дефолтный Стив

  useEffect(() => {
    if (typeof window !== "undefined") {
      const q = queryString.stringify({ username: form.username, prizes: getPrizes().join(','), fromRank: form.fromRank, toRank: form.toRank });
      setShareLink(`${window.location.origin}/view?${q}`);
    }
  }, [form]);

  const download = async () => {
    if (cardRef.current) {
        // cacheBust важен для внешних картинок, чтобы они корректно попадали в скриншот
        const url = await htmlToImage.toPng(cardRef.current, { pixelRatio: 2, cacheBust: true });
        const link = document.createElement("a");
        link.download = `capsule-${form.username || "user"}.png`; 
        link.href = url; link.click();
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shareLink);
    alert("Ссылка скопирована!");
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans relative overflow-x-hidden flex items-center justify-center p-6">
      <Snowfall />
      
      <div className="w-full max-w-6xl flex flex-col xl:flex-row gap-12 justify-center items-start relative z-10">
        
        {/* --- ЛЕВАЯ КОЛОНКА --- */}
        <div className="w-full xl:w-[500px] flex-shrink-0 space-y-6">
          
          <div className="text-center xl:text-left">
            <h1 className="text-3xl font-bold text-white mb-1">
              {SETTINGS.title}
            </h1>
            <span className="block text-5xl font-black uppercase text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.6)]">
              {SETTINGS.highlight}
            </span>
          </div>
          
          <div className="bg-[#111] p-6 rounded-3xl border border-white/10 space-y-6 shadow-2xl backdrop-blur-sm bg-opacity-90">
            {/* Ник + Превью с VimeWorld */}
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase block mb-2 tracking-wider">Никнейм (VimeWorld)</label>
              <div className="relative">
                <input 
                    name="username" 
                    placeholder="Nick" 
                    className="w-full bg-black/50 border border-white/20 p-4 pl-[70px] rounded-xl outline-none focus:border-cyan-400 text-white transition-all font-medium text-lg" 
                    onChange={handleInput} 
                />
                {/* Маленькое превью слева в поле ввода */}
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg overflow-hidden border border-white/20 bg-black">
                    <img 
                      src={avatarUrl} 
                      alt="Avatar" 
                      className="w-full h-full object-cover"
                      // Если ник не найден или ошибка загрузки, ставим Стива с нового домена
                      onError={(e) => { e.target.src = "https://skin.vimeworld.com/head/Steve/128.png"; }}
                    />
                </div>
              </div>
            </div>
            
            {/* Донаты */}
            <div className="p-5 bg-purple-900/10 border border-purple-500/20 rounded-2xl">
               <div className="flex items-center gap-2 mb-4 text-purple-300 text-sm font-bold uppercase tracking-wider">
                  <ChevronsUp size={18}/> Апгрейд Доната
               </div>
               <div className="flex gap-5">
                  <div className="w-1/2">
                     <label className="text-[10px] text-gray-400 uppercase mb-2 block font-bold">Был</label>
                     <select name="fromRank" className="w-full bg-black/80 p-3 rounded-xl border border-white/20 text-sm outline-none focus:border-purple-500 text-white cursor-pointer appearance-none font-bold" onChange={handleInput}>
                        {SETTINGS.ranks.map(r => <option key={r} value={r} className="bg-[#111]">{r}</option>)}
                     </select>
                  </div>
                  <div className="w-1/2">
                     <label className="text-[10px] text-gray-400 uppercase mb-2 block font-bold">Стал</label>
                     <select name="toRank" className="w-full bg-black/80 p-3 rounded-xl border border-white/20 text-sm outline-none focus:border-purple-500 text-white cursor-pointer appearance-none font-bold" onChange={handleInput}>
                        {SETTINGS.ranks.map(r => <option key={r} value={r} className="bg-[#111]">{r}</option>)}
                     </select>
                  </div>
               </div>
            </div>
            
            {/* Список призов */}
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase block mb-3 flex items-center gap-2 tracking-wider">
                 <Gift size={16}/> Список дропа
              </label>
              <div className="max-h-[350px] overflow-y-auto pr-2 space-y-2 custom-scroll">
                {SETTINGS.prizes.map(p => (
                   <div key={p} onClick={() => togglePrize(p)} className={`p-3.5 rounded-xl border cursor-pointer flex items-center gap-4 transition-all ${form.selectedPrizes[p] ? 'bg-cyan-900/30 border-cyan-500/50' : 'bg-black/40 border-white/10 hover:border-white/30 hover:bg-white/5'}`}>
                      <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-colors ${form.selectedPrizes[p] ? 'bg-cyan-400 border-cyan-400' : 'border-gray-600'}`}>
                         {form.selectedPrizes[p] && <Check size={16} className="text-black" strokeWidth={4} />}
                      </div>
                      <span className={`text-sm font-bold ${form.selectedPrizes[p] ? 'text-cyan-50' : 'text-gray-300'}`}>{p}</span>
                   </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
              <button onClick={download} className="bg-white text-black py-4 rounded-2xl font-black uppercase tracking-wider flex justify-center items-center gap-3 hover:bg-gray-200 transition-all shadow-lg text-lg">
                <Download size={24}/> Скачать
              </button>
              <button onClick={copyLink} className="bg-gray-800 text-white py-4 rounded-2xl font-black uppercase tracking-wider flex justify-center items-center gap-3 hover:bg-gray-700 transition-all shadow-lg text-lg">
                <Share2 size={24}/> Ссылка
              </button>
          </div>
        </div>

        {/* --- ПРАВАЯ КОЛОНКА (КАРТОЧКА) --- */}
        <div className="flex-shrink-0 flex justify-center xl:sticky xl:top-10 xl:mt-[110px]">
           <div className="scale-100 transition-transform">
             {/* Передаем новую avatarUrl */}
             <CapsuleCard 
                ref={cardRef} 
                data={{
                    ...form, 
                    prizes: getPrizes(), 
                    avatarUrl: avatarUrl 
                }} 
             />
           </div>
        </div>
        
      </div>
      
      <style jsx global>{`
        .custom-scroll::-webkit-scrollbar { width: 5px; }
        .custom-scroll::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); border-radius: 10px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
        select { background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e"); background-position: right 0.5rem center; background-repeat: no-repeat; background-size: 1.5em 1.5em; padding-right: 2.5rem; }
      `}</style>
    </main>
  );
}

