import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, TrendingUp } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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
  const reduceMotion = useReducedMotion();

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
    `relative rounded-full px-2.5 py-2 text-[13px] font-semibold transition xl:px-3.5 xl:text-[13.5px] ${
      isActive
        ? 'bg-white/5 text-cream-50 after:absolute after:bottom-0.5 after:left-1/2 after:h-[3px] after:w-5 after:-translate-x-1/2 after:rounded-full after:bg-orange'
        : 'text-cream-200/80 hover:bg-white/5 hover:text-cream-50'
    }`;

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-[0_12px_32px_-16px_rgba(0,0,0,.55)]' : ''}`}>
      {/* Top strip */}
      <div className="hidden bg-teal-950 text-cream-200/80 md:block">
        <div className="container-x flex h-9 items-center justify-between text-[12px]">
          <p className="flex items-center gap-2">
            <TrendingUp className="h-3.5 w-3.5 text-orange-400" />
            Trading Institute — online &amp; classroom learning for every level
          </p>
          <p className="hidden text-cream-200/60 lg:block">Education only · No investment advice · Markets involve risk</p>
        </div>
      </div>

      <div className={`border-b border-white/5 bg-teal-900/95 backdrop-blur-md transition-colors duration-300 ${scrolled ? 'bg-teal-900' : ''}`}>
        <nav className="container-x flex h-[72px] items-center justify-between gap-4" aria-label="Main navigation">
          <Logo dark />

          <div className="hidden items-center gap-0.5 lg:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link to="/contact" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              Enquire Now <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-11 w-11 place-items-center rounded-xl border border-cream-200/20 text-cream-50 transition hover:border-orange-400/60 hover:text-orange-400 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="mobile-menu"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/10 bg-teal-950/95 lg:hidden"
            >
              <div className="container-x flex flex-col gap-1 py-4">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-[15px] font-semibold transition ${
                        isActive
                          ? 'bg-orange/15 text-orange-300'
                          : 'text-cream-100/85 hover:bg-white/5 hover:text-cream-50'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
                <Link to="/contact" className="btn-primary mt-3 w-full">
                  Enquire Now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
