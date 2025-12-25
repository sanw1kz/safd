import { forwardRef } from "react";

const CapsuleCard = forwardRef(({ data }, ref) => {
  const hasPrizes = data.prizes && data.prizes.length > 0;

  return (
    <div 
      ref={ref} 
      className="w-[400px] bg-[#0a0a0f] rounded-3xl overflow-hidden relative border border-white/10 shadow-2xl font-sans"
      style={{ minHeight: '600px' }}
    >
      {/* Фоновые эффекты */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-blue-900/40 to-transparent pointer-events-none" />
      <div className="absolute -top-20 -left-20 w-60 h-60 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="p-8 relative z-10 flex flex-col h-full">
        
        {/* --- ШАПКА КАРТОЧКИ --- */}
        <div className="flex items-center gap-5 mb-8">
            {/* ИЗМЕНЕНИЕ ЗДЕСЬ:
                Было: rounded-full (круг)
                Стало: rounded-2xl (закругленный квадрат)
            */}
            <div className="w-20 h-20 rounded-2xl border-2 border-blue-400/50 p-1 shadow-[0_0_15px_rgba(59,130,246,0.3)] bg-black/40 backdrop-blur-md">
                <div className="w-full h-full rounded-xl overflow-hidden relative bg-black">
                  <img 
                    src={data.avatarUrl || "https://skin.vimeworld.com/head/Steve/128.png"} 
                    alt="Avatar" 
                    className="w-full h-full object-cover"
                    crossOrigin="anonymous" 
                  />
                </div>
            </div>

            {/* Текст */}
            <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Итоги капсул</p>
                <h2 className="text-2xl font-black text-white tracking-wide">
                  @{data.username || "username"}
                </h2>
                {(data.fromRank !== data.toRank) && (
                  <span className="inline-block mt-2 bg-gradient-to-r from-purple-600 to-blue-600 text-[10px] font-bold px-2 py-0.5 rounded text-white uppercase shadow-lg">
                    {data.fromRank} ➔ {data.toRank}
                  </span>
                )}
            </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>

        {/* --- ЗАГОЛОВОК --- */}
        <div className="text-center mb-6">
            <h3 className="text-4xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white via-blue-200 to-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">
              Мои Призы
            </h3>
        </div>

        {/* --- СПИСОК --- */}
        <div className={`flex-grow border-2 border-dashed border-white/10 rounded-2xl p-6 ${hasPrizes ? 'bg-blue-900/10' : 'flex items-center justify-center'}`}>
           {hasPrizes ? (
             <ul className="space-y-3">
               {data.prizes.map((prize, idx) => (
                 <li key={idx} className="flex items-start gap-3 text-sm font-bold text-blue-100/90 leading-tight">
                    <span className="text-blue-400 mt-0.5">✦</span>
                    {prize}
                 </li>
               ))}
             </ul>
           ) : (
             <div className="text-center text-gray-500 font-bold text-sm uppercase tracking-widest">
               Список пуст
             </div>
           )}
        </div>

        {/* ФУТЕР */}
        <div className="mt-8 text-center opacity-30">
          <p className="text-[10px] font-bold tracking-[0.3em] uppercase">VimeWorld Capsule</p>
        </div>

      </div>
    </div>
  );
});

CapsuleCard.displayName = "CapsuleCard";

export default CapsuleCard;

