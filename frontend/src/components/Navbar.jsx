import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, TrendingUp } from 'lucide-react';
import Logo from './Logo.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/learning-methods', label: 'Learning Methods' },
  { to: '/why-tradzone', label: 'Why TradZone' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const linkCls = ({ isActive }) =>
    `relative rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition xl:px-4 ${
      isActive ? 'text-gold-dark bg-gold/10' : 'text-ink-600 hover:text-ink-900 hover:bg-emerald-50'
    }`;

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 shadow-card backdrop-blur-md' : 'bg-white'}`}>
      {/* Top strip */}
      <div className="hidden bg-emerald-900 text-emerald-100 md:block">
        <div className="container-x flex h-9 items-center justify-between text-[12px]">
          <p className="flex items-center gap-2">
            <TrendingUp className="h-3.5 w-3.5 text-gold" />
            Trading Institute — online &amp; classroom learning for every level
          </p>
          <p className="hidden lg:block text-emerald-200">Education only · No investment advice · Markets involve risk</p>
        </div>
      </div>

      <nav className="container-x flex h-[72px] items-center justify-between gap-4" aria-label="Main navigation">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn-primary hidden !px-5 sm:inline-flex">
            Enquire Now <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center rounded-xl border border-emerald-100 text-ink-900 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden border-emerald-100 bg-white transition-[max-height] duration-300 ${open ? 'max-h-[520px] border-t' : 'max-h-0'}`}>
        <div className="container-x flex flex-col gap-1 py-4">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-[15px] font-semibold ${isActive ? 'bg-gold/10 text-gold-dark' : 'text-ink-700 hover:bg-emerald-50'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-primary mt-3 w-full">
            Enquire Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
