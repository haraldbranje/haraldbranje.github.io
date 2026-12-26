export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0D1B2A] text-white border-t border-white/10">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-12 py-14 md:py-16">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-6 flex flex-col gap-5">
            <a
              href="#inicio"
              aria-label="Harald Branje — Volver al inicio"
              className="inline-flex items-center w-12 h-12 rounded-md bg-[#141A32] border border-white/12 overflow-hidden"
            >
              <img
                src="/assets/aistudio/icono_HB_d621f304.png"
                alt="Logotipo oficial Harald Branje"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </a>
            <p className="text-sm text-white/75 max-w-sm leading-[1.65]">
              Consultoría estratégica y soluciones digitales. Estrategia, creatividad y tecnología para transformar necesidades en soluciones concretas.
            </p>
            <p className="text-xs text-white/55">
              Puerto Montt, Chile · Atención remota
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-mono text-[#4DAEE8] mb-4">Navegación</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-white/75">
              <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#enfoque" className="hover:text-white transition-colors">Enfoque y servicios</a></li>
              <li><a href="#proyectos" className="hover:text-white transition-colors">Proyectos</a></li>
              <li><a href="#sobre-mi" className="hover:text-white transition-colors">Sobre mí</a></li>
              <li><a href="#metodologia" className="hover:text-white transition-colors">Metodología</a></li>
              <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-mono text-[#4DAEE8] mb-4">Contacto y recursos</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-white/75">
              <li>
                <a href="https://wa.me/56966362642" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors tabular-nums">
                  +56 9 6636 2642
                </a>
              </li>
              <li>
                <a href="mailto:haraldbranje@gmail.com" className="hover:text-white transition-colors">
                  haraldbranje@gmail.com
                </a>
              </li>
              <li>
                <a href="/brand/brandkit.html" className="hover:text-white transition-colors">
                  Brand Kit
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
          <p>© {year} Harald Branje.</p>
          <p>Consultoría estratégica y soluciones digitales.</p>
        </div>
      </div>
    </footer>
  );
}
