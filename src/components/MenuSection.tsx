import { useEffect, useRef, useState } from 'react';
import { menu } from '../data/menu';
import type { AddToCartPayload } from '../types';
import MenuCard from './MenuCard';

type Props = {
  onAdd: (payload: AddToCartPayload) => void;
};

const iconMap: Record<string, string> = {
  rolls: '🌯',
  pasta: '🍝',
  burgers: '🍔',
  pizza: '🍕',
  platter: '🍽️',
  sides: '🍟',
  drinks: '🥤',
  deals: '💎',
};

export default function MenuSection({ onAdd }: Props) {
  const [active, setActive] = useState(menu[0].id);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(e.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="menu" className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-amber text-sm uppercase tracking-[0.3em] mb-3">Our Menu</p>
          <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wide">EXPLORE THE FLAVORS</h2>
          <p className="mt-3 text-silver max-w-xl mx-auto">
            From signature 4B Special pizzas to sizzling rolls and diamond deals — every bite is crafted fresh.
          </p>
        </div>

        {/* Sticky category tabs */}
        <div className="sticky top-20 z-20 -mx-4 px-4 mb-10">
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-2 glass rounded-2xl border border-white/5 px-3">
            {menu.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollTo(cat.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active === cat.id
                    ? 'bg-amber text-black'
                    : 'text-silver hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="text-base">{iconMap[cat.icon]}</span>
                {cat.name.replace('4B Special ', '').replace(' & Member Deals', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-20">
          {menu.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              ref={(el) => {
                sectionRefs.current[cat.id] = el;
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{iconMap[cat.icon]}</span>
                <h3 className="font-display text-3xl sm:text-4xl text-white tracking-wide">{cat.name}</h3>
                <div className="flex-1 h-px bg-gradient-to-r from-amber/40 to-transparent" />
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {cat.items.map((item) => (
                  <MenuCard key={item.id} item={item} onAdd={onAdd} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
