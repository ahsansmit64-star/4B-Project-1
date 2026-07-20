import { MapPin, Phone, Mail, Globe, Linkedin, Instagram, ShoppingBag, ExternalLink } from 'lucide-react';
import { branches } from '../data/menu';

type Props = {
  onNavigate: (id: string) => void;
};

export default function Footer({ onNavigate }: Props) {
  const dev = {
    name: 'MAN.DEV',
    links: [
      { label: 'Portfolio', url: 'https://portfolio-4-jet-rho.vercel.app/', icon: Globe },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/muhammad-ahsan-622880409', icon: Linkedin },
      { label: 'Fiverr', url: 'https://www.fiverr.com/mohammad_ahsan6/buying?source=avatar_menu_profile', icon: ShoppingBag },
      { label: 'Instagram', url: 'https://www.instagram.com/man.devs/', icon: Instagram },
      { label: 'Email', url: 'mailto:ahsansmit64@gmail.com', icon: Mail },
    ],
  };

  return (
    <footer id="contact" className="bg-canvas border-t border-white/5">
      {/* Top CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="rounded-3xl bg-gradient-to-br from-amber/15 via-card to-card border border-amber/20 p-8 sm:p-12 text-center">
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wide">HUNGRY YET?</h2>
          <p className="mt-3 text-silver max-w-lg mx-auto">Order your favorite 4 Brothers meal now and get it delivered hot to your doorstep.</p>
          <button
            onClick={() => onNavigate('menu')}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber text-black font-bold hover:bg-amber-light transition-colors btn-shine"
          >
            Browse Full Menu
          </button>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
        <div className="grid lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl overflow-hidden ring-2 ring-amber/40 shrink-0">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsEfZVVyR91BerZKkqfNeQmzXR53bNZmt6Hwc8qy3oRw&s"
                  alt="4 Brothers Pizza logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-display text-2xl text-white tracking-wide">4 BROTHERS</div>
                <div className="text-[10px] tracking-[0.3em] text-amber uppercase">Pizza · Quetta</div>
              </div>
            </div>
            <p className="text-sm text-silver leading-relaxed">
              Serving Quetta's finest pizzas, rolls, burgers and deals across 4 branches. Crafted with love, delivered with pride.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {['Home', 'Menu', 'Deals', 'Branches'].map((l) => (
                <li key={l}>
                  <button onClick={() => onNavigate(l.toLowerCase())} className="text-silver hover:text-amber transition-colors">
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Our Branches</h4>
            <ul className="space-y-3 text-sm">
              {branches.map((b) => (
                <li key={b.id}>
                  <p className="text-white font-medium">{b.name}</p>
                  <p className="text-xs text-silver flex items-start gap-1.5 mt-0.5">
                    <MapPin className="w-3 h-3 text-amber shrink-0 mt-0.5" />
                    {b.address}
                  </p>
                  <p className="text-xs text-amber flex items-center gap-1.5 mt-0.5">
                    <Phone className="w-3 h-3" /> {b.phone}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Get In Touch</h4>
            <p className="text-sm text-silver mb-2">Order online or call your nearest branch for delivery & takeaway.</p>
            <a href="mailto:info@4brotherspizza.pk" className="text-sm text-amber flex items-center gap-2 hover:underline">
              <Mail className="w-4 h-4" /> info@4brotherspizza.pk
            </a>
          </div>
        </div>

        {/* Developer section */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="rounded-2xl bg-card border border-white/5 p-6 sm:p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <p className="text-silver text-sm">Designed & Developed by</p>
                <p className="font-display text-3xl tracking-wider text-amber text-glow mt-1">{dev.name}</p>
                <p className="text-xs text-silver mt-2">Crafting premium digital experiences, one slice at a time.</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {dev.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-card2 border border-white/10 text-sm text-white hover:border-amber/50 hover:bg-amber/10 transition-all group"
                  >
                    <l.icon className="w-4 h-4 text-amber" />
                    <span className="hidden sm:inline">{l.label}</span>
                    <ExternalLink className="w-3 h-3 text-silver opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-silver">
          <p>© {new Date().getFullYear()} 4 Brothers Pizza · Quetta. All rights reserved.</p>
          <p>Made with passion in Quetta, Pakistan.</p>
        </div>
      </div>
    </footer>
  );
}
