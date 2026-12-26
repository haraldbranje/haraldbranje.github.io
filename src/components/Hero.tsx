import { ArrowDownRight, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section
      id="inicio"
      className="bg-[#0D1B2A] text-white pt-[124px] pb-20 md:pt-[152px] md:pb-28 relative overflow-hidden hb-grid-dark border-b border-white/10"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Columna editorial principal */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <p className="text-sm text-white/70 font-medium tracking-wide">
              Harald Branje <span aria-hidden="true" className="mx-2 text-[#4DAEE8]">·</span> Consultoría estratégica y soluciones digitales
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.6vw,4rem)] font-normal leading-[1.08] tracking-[-0.015em] text-white max-w-[18ch]">
              Entender lo que necesitas.{" "}
              <span className="italic text-[#4DAEE8]">Diseñar cómo resolverlo.</span>
            </h1>

            <div className="flex flex-col gap-4 max-w-[58ch]">
              <p className="text-lg md:text-[1.2rem] text-white/90 leading-[1.55] font-normal">
                Consultoría estratégica y soluciones digitales para negocios, profesionales y proyectos independientes.
              </p>
              <p className="text-[0.98rem] text-white/70 leading-[1.7]">
                Combino estrategia, creatividad y tecnología para transformar necesidades e ideas en soluciones concretas.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 bg-[#2484C8] text-white px-6 py-3.5 rounded-sm font-semibold text-sm hover:bg-[#4DAEE8] hover:text-[#0D1B2A] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1B2A] focus-visible:ring-[#4DAEE8]"
              >
                Conversar sobre tu proyecto
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href="#proyectos"
                className="inline-flex items-center justify-center gap-2 text-white/85 border border-white/25 px-6 py-3.5 rounded-sm font-medium text-sm hover:border-[#4DAEE8] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1B2A] focus-visible:ring-[#4DAEE8]"
              >
                Ver proyectos
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Ancla visual derecha: logotipo oficial en su fondo nativo #141A32 */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="w-full max-w-[380px] border border-white/14 rounded-md bg-[#141A32] p-10 md:p-12 flex flex-col items-center justify-between gap-8">
              <div className="w-full flex items-center justify-between text-xs font-mono text-white/55">
                <span>HB</span>
                <span>Puerto Montt, Chile</span>
              </div>

              <div className="w-full max-w-[230px] aspect-square flex items-center justify-center">
                <img
                  src="/assets/aistudio/icono_HB_d621f304.png"
                  alt="Logotipo oficial de Harald Branje"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="w-full pt-5 border-t border-white/10 flex flex-col gap-1 text-center">
                <p className="text-sm font-medium text-white/90">
                  Estrategia, creatividad y tecnología
                </p>
                <p className="text-xs text-[#4DAEE8]">
                  Atención presencial y remota
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Línea resumen inferior de una sola franja */}
        <div className="mt-16 md:mt-20 pt-8 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="font-mono text-xs text-[#4DAEE8] mb-1">01</p>
            <p className="text-white/85 font-medium">Primero analizamos la necesidad</p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#4DAEE8] mb-1">02</p>
            <p className="text-white/85 font-medium">Definimos el alcance adecuado</p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#4DAEE8] mb-1">03</p>
            <p className="text-white/85 font-medium">Construimos la solución digital</p>
          </div>
        </div>
      </div>
    </section>
  );
}
