import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "../utils";

const navLinks = [
  { name: "Enfoque", href: "#enfoque" },
  { name: "Proyectos", href: "#proyectos" },
  { name: "Sobre mí", href: "#sobre-mi" },
  { name: "Metodología", href: "#metodologia" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b",
        isScrolled
          ? "bg-[#0D1B2A]/95 backdrop-blur-sm border-white/12"
          : "bg-[#0D1B2A] border-white/8"
      )}
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-12 h-[72px] flex items-center justify-between gap-8">
        {/* Zona 1: Logotipo oficial adjunto sin alteraciones ni tipografía sustituta */}
        <a
          href="#inicio"
          aria-label="Harald Branje — Inicio"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DAEE8] rounded-md"
        >
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#141A32] border border-white/10 overflow-hidden">
            <img
              src="/assets/aistudio/icono_HB_d621f304.png"
              alt="Logotipo oficial Harald Branje"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </span>
        </a>

        {/* Zona 2: Enlaces de navegación en una sola línea */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#4DAEE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DAEE8] rounded-sm"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Zona 3: Acción principal */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contacto"
            className="text-sm font-semibold bg-[#2484C8] text-white px-5 py-2.5 rounded-sm hover:bg-[#4DAEE8] hover:text-[#0D1B2A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1B2A] focus-visible:ring-[#4DAEE8]"
          >
            Contacto
          </a>
        </div>

        {/* Toggle móvil */}
        <button
          type="button"
          className="md:hidden p-2 text-white/90 hover:text-white rounded-sm border border-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DAEE8]"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Menú móvil */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0D1B2A] border-t border-white/10 px-6 py-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-base font-medium text-white/85 hover:text-[#4DAEE8] border-b border-white/8 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-5 text-center text-sm font-semibold bg-[#2484C8] text-white px-5 py-3.5 rounded-sm hover:bg-[#4DAEE8] hover:text-[#0D1B2A] transition-colors"
          >
            Conversar sobre tu proyecto
          </a>
        </div>
      )}
    </header>
  );
}
