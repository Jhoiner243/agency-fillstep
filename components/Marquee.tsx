import React from 'react';

interface MarqueeProps {
  items: string[];
  direction?: 'left' | 'right';
}

export const Marquee: React.FC<MarqueeProps> = ({ items }) => {
  return (
    <div className="relative flex overflow-x-hidden border-y border-neutral-900 bg-brand-black py-4">
      <div className="animate-marquee whitespace-nowrap flex gap-12 text-neutral-500 font-display font-bold text-lg uppercase tracking-widest">
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <span key={index} className="flex items-center gap-4">
            {item} <span className="w-2 h-2 bg-brand-accent rounded-full inline-block"></span>
          </span>
        ))}
      </div>
      <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex gap-12 text-neutral-500 font-display font-bold text-lg uppercase tracking-widest ml-12">
         {/* Duplicate for seamless loop if needed, but Tailwind animate-marquee usually handles single strip if long enough */}
      </div>
    </div>
  );
};