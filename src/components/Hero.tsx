import { ArrowRight, Star, Clock, Truck } from 'lucide-react';

type Props = {
  onOrderNow: () => void;
  onExploreDeals: () => void;
};

export default function Hero({ onOrderNow, onExploreDeals }: Props) {
  return (
    <section id="home" className="relative min-h-screen flex items-center hero-gradient overflow-hidden pt-28 pb-16">
      {/* Decorative */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-amber/10 blur-3xl" />
      <div className="absolute bottom-0 -left-32 w-96 h-96 rounded-full bg-amber/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left */}
        <div className="animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber/10 border border-amber/30 mb-6">
            <Star className="w-3.5 h-3.5 text-amber fill-amber" />
            <span className="text-xs font-medium text-amber tracking-wide">Quetta's #1 Pizza Destination</span>
          </div>
          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl text-white leading-[0.95] tracking-wide">
            4 BROTHERS
            <span className="block text-amber text-glow">PIZZA</span>
          </h1>
          <p className="mt-6 text-silver text-lg max-w-md leading-relaxed">
            Handcrafted pizzas, sizzling rolls, juicy burgers and unbeatable diamond deals — delivered hot from 4 branches across Quetta.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={onOrderNow}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber text-black font-semibold hover:bg-amber-light transition-all btn-shine"
            >
              Order Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onExploreDeals}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-card border border-white/10 text-white font-semibold hover:border-amber/50 transition-colors"
            >
              Explore Deals
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2 text-silver">
              <Clock className="w-4 h-4 text-amber" /> Open 11AM – 1AM
            </div>
            <div className="flex items-center gap-2 text-silver">
              <Truck className="w-4 h-4 text-amber" /> Rs. 100 Delivery
            </div>
            <div className="flex items-center gap-2 text-silver">
              <Star className="w-4 h-4 text-amber" /> 4.8 / 5 Rating
            </div>
          </div>
        </div>

        {/* Right - hero image */}
        <div className="relative animate-scaleIn">
          <div className="relative aspect-square max-w-lg mx-auto">
            <div className="absolute inset-0 rounded-full bg-amber/20 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=900"
              alt="4 Brothers Pizza"
              className="relative rounded-full object-cover w-full h-full shadow-2xl border-4 border-amber/30"
            />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full glass border border-amber/30 text-sm font-semibold text-amber whitespace-nowrap">
              From Rs. 649
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-silver text-xs tracking-[0.3em] uppercase animate-pulse">
        Scroll to explore
      </div>
    </section>
  );
}
