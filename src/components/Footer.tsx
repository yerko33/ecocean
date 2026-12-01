import {useState, type FormEvent} from 'react';
import {CheckCircle2, Instagram, Mail, MapPin} from 'lucide-react';
import {RollingLink} from './GreenrayPrimitives';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#f2f2f2] px-3 sm:px-5 pb-3 sm:pb-5">
      <div className="bg-[#00140c] text-white rounded-[10px] overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-8">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12 pb-14 border-b border-white/12">
            {/* Columna izquierda estilo Greenray footer-left: Marca + Resumen + Boletín */}
            <div className="max-w-md space-y-6">
              <div>
                <a
                  href="#inicio"
                  className="font-display text-2xl font-semibold tracking-tight text-white inline-block"
                >
                  Ecocean Chile
                </a>
                <p className="mt-3 text-sm text-[#bfbfbf] leading-relaxed">
                  Organización socioambiental con trabajo territorial en el Archipiélago de Chiloé,
                  dedicada a la educación ambiental, conservación de humedales, reciclaje creativo y
                  gestión cultural comunitaria.
                </p>
              </div>

              <div className="pt-2 space-y-3">
                <p className="font-display text-base font-medium text-white">
                  Recibe la agenda territorial
                </p>
                <p className="text-xs text-[#bfbfbf]">
                  Infórmate sobre próximas ferias, salidas a humedales y talleres abiertos en Chiloé.
                </p>

                {newsletterStatus === 'success' ? (
                  <div
                    role="status"
                    className="flex items-center gap-2 p-3 rounded-[8px] bg-[#00814c]/25 border border-[#00814c] text-xs text-white"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#f5ad11] shrink-0" aria-hidden="true" />
                    <span>¡Suscripción registrada! Recibirás nuestras próximas actividades en Chiloé.</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} noValidate className="flex gap-2">
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Correo electrónico para agenda de Ecocean Chile
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterStatus === 'error') setNewsletterStatus('idle');
                      }}
                      placeholder="tu@correo.cl"
                      className="flex-1 min-h-[44px] px-4 text-sm text-white bg-white/8 border border-white/15 rounded-full placeholder:text-white/50 focus:outline-none focus:border-[#00814c]"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] px-5 text-sm font-medium text-[#00140c] bg-white hover:bg-[#00814c] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Suscribir
                    </button>
                  </form>
                )}

                {newsletterStatus === 'error' && (
                  <p className="text-xs text-[#f5ad11]">
                    Ingresa un correo electrónico válido para recibir la agenda.
                  </p>
                )}
              </div>
            </div>

            {/* Columna derecha estilo Greenray footer-right: Menús con texto rolling */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-14">
              <div>
                <h2 className="text-sm font-medium text-[#00814c] mb-4">Navegación</h2>
                <ul className="space-y-2.5 text-sm text-white/90">
                  <li>
                    <RollingLink label="Quiénes Somos" href="#quienes-somos" />
                  </li>
                  <li>
                    <RollingLink label="Líneas de Acción" href="#lineas-accion" />
                  </li>
                  <li>
                    <RollingLink label="Proyectos" href="#proyectos" />
                  </li>
                  <li>
                    <RollingLink label="Alianzas RSE" href="#alianzas" />
                  </li>
                  <li>
                    <RollingLink label="Preguntas" href="#preguntas" />
                  </li>
                  <li>
                    <RollingLink label="Eventos" href="#eventos" />
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-medium text-[#00814c] mb-4">Programas</h2>
                <ul className="space-y-2.5 text-sm text-white/90">
                  <li>
                    <RollingLink label="Educación Escolar" href="#lineas-accion" />
                  </li>
                  <li>
                    <RollingLink label="Exploradores del Humedal" href="#proyectos" />
                  </li>
                  <li>
                    <RollingLink label="Murales con Tapas" href="#proyectos" />
                  </li>
                  <li>
                    <RollingLink label="Festival de Títeres" href="#proyectos" />
                  </li>
                  <li>
                    <RollingLink label="Fondos FPA / FNDR" href="#alianzas" />
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-medium text-[#00814c] mb-4">Territorio</h2>
                <ul className="space-y-3 text-sm text-white/90">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#00814c] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Archipiélago de Chiloé, Región de Los Lagos, Chile</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#00814c] shrink-0" aria-hidden="true" />
                    <RollingLink label="contacto@ecoceanchile.cl" href="#contacto" />
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Instagram className="w-4 h-4 text-[#00814c] shrink-0" aria-hidden="true" />
                    <RollingLink
                      label="@ecoceanchile"
                      href="https://www.instagram.com/ecoceanchile/"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#bfbfbf]">
            <p>© {currentYear} Ecocean Chile. Educación Ambiental y Conservación en Chiloé.</p>
            <p>Colegios · Municipalidades · Programas RSE · Fondos Públicos FPA / FNDR</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
