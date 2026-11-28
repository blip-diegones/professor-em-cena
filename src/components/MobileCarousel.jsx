import React, { useRef, useState } from 'react';
import { MoveRight } from 'lucide-react';

/**
 * Exibe os cards em carrossel horizontal deslizável (com snap e peek) no mobile
 * e em grid padrão no desktop/tablet (sm+).
 */
export default function MobileCarousel({
  children,
  desktopCols = 'sm:grid-cols-2',
  hint = 'Deslize para o lado',
}) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const items = React.Children.toArray(children);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth = el.firstElementChild.getBoundingClientRect().width + 14; // 14px = gap-3.5
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(items.length - 1, index)));
  };

  const scrollTo = (index) => {
    const el = scrollRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth = el.firstElementChild.getBoundingClientRect().width + 14;
    el.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Dica sutil de deslize apenas no mobile */}
      <div className="flex items-center justify-end gap-1.5 text-[11px] font-semibold text-amber-400/90 mb-2.5 sm:hidden">
        <span>{hint}</span>
        <MoveRight className="w-3.5 h-3.5" />
      </div>

      {/* Container: carrossel horizontal no mobile, grid no sm+ */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className={`flex sm:grid ${desktopCols} gap-3.5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0`}
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            className="min-w-[83%] sm:min-w-0 snap-center flex flex-col"
          >
            {child}
          </div>
        ))}
      </div>

      {/* Indicadores (dots) apenas no mobile */}
      {items.length > 1 && (
        <div
          className="flex items-center justify-center gap-2 mt-3 sm:hidden"
          aria-label="Navegação dos cards"
        >
          {items.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollTo(idx)}
              aria-label={`Ir para o card ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? 'w-6 bg-amber-400'
                  : 'w-2 bg-slate-600 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
