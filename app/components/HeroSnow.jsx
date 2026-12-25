export default function HeroSnow() {
  // 45 снежинок с разным размером, скоростью и задержкой
  const flakes = Array.from({ length: 45 }, (_, i) => ({
    left: `${(i * 17) % 100}%`, // равномерно распределяем по ширине
    size: 3 + (i % 5), // размер от 3px до 7px
    duration: 7 + (i % 6) * 1.5, // скорость падения от 7s до 14.5s
    delay: (i % 10) * 0.8, // разброс старта от 0s до 7.2s
  }));

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {flakes.map((flake, i) => (
        <span
          key={i}
          className="ny-snowflake absolute -top-4 rounded-full bg-white/75"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
