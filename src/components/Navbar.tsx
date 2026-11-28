import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Products', to: '/products' },
  { label: 'Platform', to: '/platform' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Technology', to: '/technology' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleJoinPilotClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    const localPilotSection = document.getElementById('join-a-pilot');
    if (localPilotSection) {
      e.preventDefault();
      localPilotSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `${pathname}#join-a-pilot`);
    } else {
      e.preventDefault();
      navigate('/#join-a-pilot');
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-xl border-b border-border/60 shadow-sm'
          : 'bg-background/40 backdrop-blur-md'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-[#2E3D28] border border-[#2E3D28] flex items-center justify-center transition-transform group-hover:scale-105 text-[#E8E9DF] shadow-sm">
              <svg
                className="w-4.5 h-4.5"
                viewBox="0 0 512 512"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="13"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d="M 297.02 248.5 L 208.97 160.45 L 251.39 118.03 L 385.08 248.5 Z" />
                <path d="M 297.02 263.5 L 385.08 263.5 L 251.39 393.97 L 208.97 351.55 Z" />
                <path d="M 284.05 256.0 L 207.69 179.64 L 165.26 222.06 L 199.2 256.0 L 165.26 289.94 L 207.69 332.36 Z" />
              </svg>
            </div>
            <span className="dm-22 uppercase text-[#2E3D28]">
              SYNK
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              if (link.to === '/platform') {
                return (
                  <div key={link.to} className="relative group">
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `dm-16 transition flex items-center gap-1 ${
                          isActive
                            ? 'text-foreground underline underline-offset-4'
                            : 'text-muted-foreground hover:text-foreground'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                    {/* Link inside / beneath Platform */}
                    <div className="absolute left-0 top-full pt-2 opacity-0 translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50 min-w-[210px]">
                      <div className="rounded-xl border border-border bg-card/95 backdrop-blur-xl p-1.5 shadow-lg">
                        <NavLink
                          to="/platform"
                          className={({ isActive }) =>
                            `block px-3 py-1.5 dm-16 rounded-lg transition-colors ${
                              isActive
                                ? 'bg-primary/10 text-primary'
                                : 'text-foreground hover:bg-muted'
                            }`
                          }
                        >
                          Platform Overview
                        </NavLink>
                        <NavLink
                          to="/demo"
                          className={({ isActive }) =>
                            `px-3 py-1.5 dm-16 rounded-lg transition-colors flex items-center justify-between gap-2 ${
                              isActive
                                ? 'bg-primary/10 text-primary'
                                : 'text-foreground hover:bg-muted'
                            }`
                          }
                        >
                          <span>See it run</span>
                          <span className="dm-11 px-1.5 py-0.5 rounded bg-[#A9B887] text-[#2E3D28] uppercase">
                            Demo
                          </span>
                        </NavLink>
                        <NavLink
                          to="/field-test"
                          className={({ isActive }) =>
                            `px-3 py-1.5 dm-16 rounded-lg transition-colors flex items-center justify-between gap-2 ${
                              isActive
                                ? 'bg-primary/10 text-primary'
                                : 'text-foreground hover:bg-muted'
                            }`
                          }
                        >
                          <span>Field test</span>
                          <span className="dm-11 px-1.5 py-0.5 rounded bg-[#2E3D28] text-[#E8E9DF] uppercase">
                            A/B
                          </span>
                        </NavLink>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `dm-16 transition ${
                      isActive
                        ? 'text-foreground underline underline-offset-4'
                        : 'text-muted-foreground hover:text-foreground'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              );
            })}

            <a
              href="#join-a-pilot"
              onClick={handleJoinPilotClick}
              className="dm-16 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-ring"
            >
              Join a pilot
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-foreground rounded-md hover:bg-muted/50 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-1 border-t border-border animate-fade-in">
            {NAV_LINKS.map((link) => (
              <React.Fragment key={link.to}>
                <Link
                  to={link.to}
                  className="dm-16 block w-full text-left py-2.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
                {link.to === '/platform' && (
                  <Link
                    to="/demo"
                    className="dm-16 flex items-center justify-between w-full text-left py-2 pl-4 pr-2 text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    <span>↳ See it run</span>
                    <span className="dm-11 px-1.5 py-0.5 rounded bg-[#A9B887] text-[#2E3D28] uppercase">
                      Demo
                    </span>
                  </Link>
                )}
                {link.to === '/platform' && (
                  <Link
                    to="/field-test"
                    className="dm-16 flex items-center justify-between w-full text-left py-2 pl-4 pr-2 text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    <span>↳ Field test</span>
                    <span className="dm-11 px-1.5 py-0.5 rounded bg-[#2E3D28] text-[#E8E9DF] uppercase">
                      A/B
                    </span>
                  </Link>
                )}
              </React.Fragment>
            ))}
            <a
              href="#join-a-pilot"
              onClick={handleJoinPilotClick}
              className="dm-16 inline-flex items-center justify-center w-full rounded-full bg-primary px-5 py-2.5 text-primary-foreground shadow transition-colors hover:bg-primary/90 mt-2"
            >
              Join a pilot
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};
