import { Reveal, Section } from "./layout";

const capabilities = [
  {
    index: "01",
    title: "Estrategia y consultoría",
    description:
      "Diagnóstico, planificación, asesoría estratégica, organización de proyectos y definición de soluciones antes de iniciar cualquier desarrollo.",
    scope: "Diagnóstico · Planificación · Organización de proyectos",
  },
  {
    index: "02",
    title: "Soluciones digitales",
    description:
      "Desarrollo de sitios web, aplicaciones, herramientas personalizadas, sistemas de gestión y automatizaciones ajustadas a la operación real.",
    scope: "Sitios web · Aplicaciones · Sistemas de gestión · Automatización",
  },
  {
    index: "03",
    title: "Contenido y comunicación digital",
    description:
      "Diseño, producción de contenido, identidad visual y recursos de comunicación coherentes para negocios y profesionales.",
    scope: "Diseño · Contenido · Identidad visual · Comunicación",
  },
  {
    index: "04",
    title: "Proyectos creativos y musicales",
    description:
      "Herramientas digitales, producción musical y soluciones específicas para artistas, productores y creadores independientes.",
    scope: "Herramientas digitales · Producción musical · Proyectos independientes",
  },
];

export function Areas() {
  return (
    <Section id="enfoque" className="bg-white text-[#0D1B2A] border-b border-[#DDE5EE]">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <Reveal>
            <p className="font-mono text-xs text-[#1B6CA8] font-medium mb-3">
              Enfoque y servicios
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#0D1B2A] mb-6">
              Cuatro capacidades dentro de una misma propuesta.
            </h2>
            <p className="text-[1rem] text-[#334559] leading-[1.7] max-w-[44ch] mb-6">
              No opero como una agencia fragmentada ni como cuatro negocios separados. Cada proyecto se aborda desde una mirada integral para elegir y combinar únicamente los recursos que realmente necesita.
            </p>
            <p className="text-sm text-[#5B6E82] leading-[1.65] max-w-[42ch] pt-6 border-t border-[#DDE5EE]">
              Identificar necesidades, ordenar prioridades y ejecutar soluciones coherentes con el contexto de cada persona o negocio.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7 border-t border-[#DDE5EE]">
          {capabilities.map((item, idx) => (
            <div key={item.index} className="border-b border-[#DDE5EE]">
              <Reveal delay={idx * 0.05}>
                <article className="py-8 md:py-10 grid sm:grid-cols-12 gap-4 sm:gap-6 items-baseline">
                <span className="sm:col-span-2 font-mono text-sm font-medium text-[#1B6CA8] tabular-nums">
                  {item.index}
                </span>
                <div className="sm:col-span-10 flex flex-col gap-3">
                  <h3 className="text-xl md:text-[1.35rem] font-semibold tracking-tight text-[#0D1B2A]">
                    {item.title}
                  </h3>
                  <p className="text-[0.98rem] text-[#334559] leading-[1.7] max-w-[58ch]">
                    {item.description}
                  </p>
                  <p className="text-xs text-[#5B6E82] pt-1">
                    {item.scope}
                  </p>
                </div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
