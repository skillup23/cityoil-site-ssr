export default function NewYearGarland() {
  // Количество лампочек для десктопа
  const bulbs = Array.from({ length: 28 });

  return (
    <div
      className="relative w-full h-5 overflow-hidden pointer-events-none select-none z-10 -mt-1"
      aria-hidden="true"
    >
      {/* Тонкий провод */}
      <div className="absolute top-0 left-0 w-full h-2 border-b border-black/15 rounded-[50%]" />

      {/* Лампочки */}
      <ul className="flex justify-between items-start w-[104%] -ml-[2%] px-2">
        {bulbs.map((_, i) => {
          // Чередуем фирменные и тёплые новогодние цвета
          const colors = [
            'bg-[#faba00] shadow-[#faba00]', // фирменный жёлтый
            'bg-[#ffffff] shadow-[#ffffff]', // тёплый белый
            'bg-[#ff5252] shadow-[#ff5252]', // мягкий красный
            'bg-[#64dd17] shadow-[#64dd17]', // фирменный зелёный
          ];
          const colorClass = colors[i % colors.length];
          const delayClass = i % 2 === 0 ? 'ny-twinkle-1' : 'ny-twinkle-2';

          return (
            <li
              key={i}
              className={`relative flex-col items-center ${
                i % 2 !== 0 ? 'hidden sm:flex' : 'flex'
              }`}
            >
              {/* Цоколь */}
              <span className="w-1.5 h-1.5 bg-[#2a2a2e] rounded-b-[2px]" />
              {/* Сама лампочка */}
              <span
                className={`w-2.5 h-3.5 rounded-full ${colorClass} shadow-[0_0_8px_1px] ${delayClass}`}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
