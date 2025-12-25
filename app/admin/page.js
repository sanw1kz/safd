"use client";
import { useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import { Save, RotateCcw, Plus, Trash2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AdminPage() {
  const { settings, updateSettings, resetSettings, isLoaded } = useSettings();
  
  // Локальное состояние формы, чтобы не сохранять каждый чих
  const [formData, setFormData] = useState(null);
  const [password, setPassword] = useState("");
  const [isAuth, setIsAuth] = useState(false);

  // Инициализация формы данными из контекста
  if (isLoaded && !formData && settings) {
    setFormData(settings);
  }

  const handleLogin = () => {
    // Простой пароль "admin" (можешь поменять)
    if (password === "admin123") setIsAuth(true);
    else alert("Неверный пароль!");
  };

  const handleSave = () => {
    updateSettings(formData);
    alert("Настройки сохранены! Проверь главную страницу.");
  };

  // Управление массивами (Призы/Ранги)
  const updateArrayItem = (key, index, value) => {
    const newArray = [...formData[key]];
    newArray[index] = value;
    setFormData({ ...formData, [key]: newArray });
  };

  const deleteArrayItem = (key, index) => {
    const newArray = formData[key].filter((_, i) => i !== index);
    setFormData({ ...formData, [key]: newArray });
  };

  const addArrayItem = (key) => {
    setFormData({ ...formData, [key]: [...formData[key], "Новый пункт"] });
  };

  if (!isLoaded) return <div className="p-10 text-white">Загрузка...</div>;

  if (!isAuth) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="bg-white/10 p-8 rounded-2xl border border-white/20 w-full max-w-sm backdrop-blur-md">
          <h1 className="text-2xl font-bold text-white mb-4 text-center">Admin Access</h1>
          <input 
            type="password" 
            placeholder="Введите пароль"
            className="w-full p-3 bg-black border border-white/20 rounded-lg text-white mb-4 outline-none focus:border-purple-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin} className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition-colors">
            Войти
          </button>
          <Link href="/" className="block text-center text-gray-500 text-sm mt-4 hover:text-white">Вернуться на сайт</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-black text-purple-500">ADMIN PANEL</h1>
          <div className="flex gap-3">
             <Link href="/" className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 flex items-center gap-2">
                <ArrowLeft size={18}/> На сайт
             </Link>
             <button onClick={resetSettings} className="px-4 py-2 bg-red-900/50 text-red-200 rounded-lg hover:bg-red-900 flex items-center gap-2">
                <RotateCcw size={18}/> Сброс
             </button>
             <button onClick={handleSave} className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-green-900/20">
                <Save size={18}/> Сохранить
             </button>
          </div>
        </div>

        <div className="space-y-8">
          {/* Заголовки */}
          <section className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h2 className="text-xl font-bold mb-4 text-gray-300">Основные тексты</h2>
            <div className="grid gap-4">
              <div>
                <label className="block text-xs uppercase text-gray-500 mb-1">Заголовок (строка 1)</label>
                <input 
                  value={formData.siteTitle} 
                  onChange={(e) => setFormData({...formData, siteTitle: e.target.value})}
                  className="w-full bg-black/50 p-3 rounded-lg border border-white/10 outline-none focus:border-purple-500" 
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-gray-500 mb-1">Выделенное слово (Неон)</label>
                <input 
                  value={formData.siteHighlight} 
                  onChange={(e) => setFormData({...formData, siteHighlight: e.target.value})}
                  className="w-full bg-black/50 p-3 rounded-lg border border-white/10 outline-none focus:border-cyan-500 text-cyan-400 font-bold" 
                />
              </div>
            </div>
          </section>

          {/* Редактор Призов */}
          <section className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <div className="flex justify-between items-center mb-4">
               <h2 className="text-xl font-bold text-gray-300">Список Призов</h2>
               <button onClick={() => addArrayItem('prizes')} className="p-2 bg-purple-600 rounded hover:bg-purple-700">
                 <Plus size={20}/>
               </button>
            </div>
            <div className="grid gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scroll">
              {formData.prizes.map((prize, idx) => (
                <div key={idx} className="flex gap-2">
                  <input 
                    value={prize} 
                    onChange={(e) => updateArrayItem('prizes', idx, e.target.value)}
                    className="w-full bg-black/50 p-2 rounded border border-white/10 text-sm focus:border-purple-500 outline-none"
                  />
                  <button onClick={() => deleteArrayItem('prizes', idx)} className="p-2 text-gray-500 hover:text-red-500">
                    <Trash2 size={18}/>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Редактор Рангов */}
          <section className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <div className="flex justify-between items-center mb-4">
               <h2 className="text-xl font-bold text-gray-300">Список Донатов</h2>
               <button onClick={() => addArrayItem('ranks')} className="p-2 bg-purple-600 rounded hover:bg-purple-700">
                 <Plus size={20}/>
               </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {formData.ranks.map((rank, idx) => (
                <div key={idx} className="flex gap-2">
                  <input 
                    value={rank} 
                    onChange={(e) => updateArrayItem('ranks', idx, e.target.value)}
                    className="w-full bg-black/50 p-2 rounded border border-white/10 text-sm focus:border-purple-500 outline-none"
                  />
                  <button onClick={() => deleteArrayItem('ranks', idx)} className="p-2 text-gray-500 hover:text-red-500">
                    <Trash2 size={18}/>
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
