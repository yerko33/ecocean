import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {GreenrayButton, RollingLink} from './GreenrayPrimitives';

interface NavbarProps {
  onRequestWorkshop: () => void;
}

const NAV_LINKS = [
  {label: 'Quiénes Somos', href: '#quienes-somos'},
  {label: 'Líneas de Acción', href: '#lineas-accion'},
  {label: 'Proyectos', href: '#proyectos'},
  {label: 'Eventos', href: '#eventos'},
  {label: 'Alianzas RSE', href: '#alianzas'},
];

export function Navbar({onRequestWorkshop}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handlePrimaryClick = () => {
    setMobileOpen(false);
    onRequestWorkshop();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#00140c]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#00140c]/65 to-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zona 1: Wordmark institucional */}
        <a
          href="#inicio"
          className="font-display text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 py-1.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5ad11]"
        >
          Ecocean Chile
        </a>

        {/* Zona 2: Enlaces con animación vertical rolling */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-white"
        >
          {NAV_LINKS.map((link) => (
            <RollingLink
              key={link.href}
              label={link.label}
              href={link.href}
              className="text-white"
            />
          ))}
        </nav>

        {/* Zona 3: Acción primaria única */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <GreenrayButton
              label="Solicitar Taller / Alianza"
              onClick={handlePrimaryClick}
              variant="green-to-white"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5ad11]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#00140c] border-b border-white/12 px-4 py-5 space-y-1"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="min-h-[44px] flex items-center px-3 py-2.5 text-base font-medium text-white hover:text-[#f5ad11] hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/12">
            <GreenrayButton
              label="Solicitar Taller / Alianza"
              onClick={handlePrimaryClick}
              variant="green-to-white"
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
