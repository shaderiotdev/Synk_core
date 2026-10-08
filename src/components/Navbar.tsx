import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Leaf, Menu, X } from 'lucide-react';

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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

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
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center transition-transform group-hover:scale-105">
              <Leaf className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">
              LINN
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              if (link.to === '/platform') {
                return (
                  <div key={link.to} className="relative group">
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `text-sm font-medium transition flex items-center gap-1 ${
                          isActive
                            ? 'text-foreground font-semibold'
                            : 'text-foreground/65 hover:text-foreground'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                    {/* Link inside / beneath Platform */}
                    <div className="absolute left-0 top-full pt-2 opacity-0 translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50 min-w-[170px]">
                      <div className="rounded-xl border border-border bg-card/95 backdrop-blur-xl p-1.5 shadow-lg">
                        <NavLink
                          to="/platform"
                          className={({ isActive }) =>
                            `block px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                              isActive ? 'bg-primary/10 text-primary font-semibold' : 'text-foreground/80 hover:bg-muted'
                            }`
                          }
                        >
                          Platform Overview
                        </NavLink>
                        <NavLink
                          to="/demo"
                          className={({ isActive }) =>
                            `px-3 py-1.5 text-xs font-medium rounded-lg transition-colors flex items-center justify-between gap-2 ${
                              isActive ? 'bg-primary/10 text-primary font-semibold' : 'text-foreground/80 hover:bg-muted'
                            }`
                          }
                        >
                          <span>Live demo</span>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-primary/15 text-primary uppercase">
                            Demo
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
                    `text-sm font-medium transition ${
                      isActive
                        ? 'text-foreground font-semibold'
                        : 'text-foreground/65 hover:text-foreground'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              );
            })}

            <Link
              to="/contact#pioneer-program"
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Join the Pioneer Program
            </Link>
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
                  className="block w-full text-left py-2.5 text-foreground/80 font-medium hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
                {link.to === '/platform' && (
                  <Link
                    to="/demo"
                    className="flex items-center justify-between w-full text-left py-2 pl-4 pr-2 text-xs font-medium text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    <span>↳ Live demo</span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-primary/20 text-primary uppercase">
                      Demo
                    </span>
                  </Link>
                )}
              </React.Fragment>
            ))}
            <Link
              to="/contact#pioneer-program"
              className="inline-flex items-center justify-center w-full rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 mt-2"
            >
              Join the Pioneer Program
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};
