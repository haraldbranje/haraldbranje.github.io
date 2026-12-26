import { Reveal, Section } from "./layout";

const pillars = [
  {
    label: "Creación de contenido",
    detail: "Comunicación visual, orden narrativo y claridad en cada pieza.",
  },
  {
    label: "Producción musical",
    detail: "Criterio creativo, disciplina técnica y acompañamiento a proyectos independientes.",
  },
  {
    label: "Herramientas digitales",
    detail: "Desarrollo de aplicaciones, sistemas internos y utilidades concretas.",
  },
  {
    label: "Desarrollo de proyectos",
    detail: "Visión integral desde la necesidad inicial hasta la implementación.",
  },
];

export function About() {
  return (
    <Section id="sobre-mi" className="bg-white text-[#0D1B2A] border-b border-[#DDE5EE]">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Fotografía personal real de Harald Branje */}
        <div className="lg:col-span-5">
          <Reveal>
            <figure className="max-w-md w-full rounded-md overflow-hidden border border-[#DDE5EE] bg-[#0D1B2A]">
              <div className="aspect-square w-full overflow-hidden bg-[#0D1B2A]">
                <img
                  src="/assets/aistudio/Casual_portrait_for_Twitter_2K_202607240320_9d274f4e.jpeg"
                  alt="Harald Branje — Consultoría estratégica y soluciones digitales"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <figcaption className="px-5 py-4 bg-white border-t border-[#DDE5EE] flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#0D1B2A]">
                    Harald Branje
                  </p>
                  <p className="text-xs text-[#5B6E82] mt-0.5">
                    Puerto Montt, Chile · Atención remota
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-[#141A32] overflow-hidden border border-[#DDE5EE] shrink-0">
                  <img
                    src="/assets/aistudio/icono_HB_d621f304.png"
                    alt="HB"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Presentación personal y trayectoria */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Reveal>
            <p className="font-mono text-xs text-[#1B6CA8] font-medium mb-3">
              Sobre mí
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#0D1B2A] mb-6">
              Harald Branje
            </h2>

            <div className="flex flex-col gap-5 text-[1rem] text-[#334559] leading-[1.75] max-w-[62ch]">
              <p>
                Soy un profesional independiente enfocado en comprender qué necesita una persona o un negocio antes de definir qué herramienta, pieza o desarrollo conviene construir.
              </p>
              <p>
                Mi experiencia se ha formado en la intersección entre la creación de contenido, la producción musical, el diseño de herramientas digitales y el desarrollo de proyectos propios. Esa combinación me permite abordar los problemas desde dos frentes que rara vez trabajan juntos: el criterio creativo y la estructura técnica.
              </p>
              <p>
                Hoy aplico ese recorrido a la consultoría estratégica y a la construcción de soluciones digitales concretas — ayudando a ordenar procesos, definir prioridades y desarrollar recursos que respondan a necesidades reales.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-4 pt-8 border-t border-[#DDE5EE] grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {pillars.map((pillar) => (
                <div key={pillar.label}>
                  <h3 className="text-sm font-semibold text-[#0D1B2A] mb-1">
                    {pillar.label}
                  </h3>
                  <p className="text-sm text-[#5B6E82] leading-[1.6]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <blockquote className="mt-6 py-6 border-y border-[#DDE5EE] font-display text-xl md:text-2xl italic text-[#0D1B2A] leading-[1.4] max-w-[44ch]">
              “Identificar qué problema vale la pena resolver primero evita tiempo perdido en soluciones innecesarias.”
            </blockquote>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
