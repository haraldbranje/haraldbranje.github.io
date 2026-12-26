import { Reveal, Section } from "./layout";

const steps = [
  {
    index: "01",
    title: "Entender",
    description:
      "Conocer el proyecto, su contexto actual y detectar las necesidades reales antes de proponer herramientas o cambios.",
  },
  {
    index: "02",
    title: "Analizar",
    description:
      "Identificar problemas, oportunidades de mejora y prioridades claras según la realidad y los objetivos disponibles.",
  },
  {
    index: "03",
    title: "Planificar",
    description:
      "Definir la solución adecuada, el alcance concreto y una hoja de ruta ordenada para avanzar sin improvisaciones.",
  },
  {
    index: "04",
    title: "Desarrollar",
    description:
      "Construir e implementar lo acordado manteniendo criterio técnico, claridad de uso y coherencia con la necesidad inicial.",
  },
];

export function Process() {
  return (
    <Section id="metodologia" className="bg-[#0D1B2A] text-white border-b border-white/10">
      <Reveal>
        <div className="max-w-2xl mb-14 md:mb-16">
          <p className="font-mono text-xs text-[#4DAEE8] font-medium mb-3">
            Metodología de trabajo
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.12] tracking-[-0.015em] text-white mb-5">
            Orden y criterio antes de construir.
          </h2>
          <p className="text-[1rem] text-white/75 leading-[1.7] max-w-[58ch]">
            Un proceso claro de cuatro etapas que permite tomar mejores decisiones antes de invertir tiempo o presupuesto en una solución digital.
          </p>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-white/14">
        {steps.map((step, idx) => (
          <div key={step.index} className="border-b lg:border-b-0 border-white/12">
            <Reveal delay={idx * 0.06} className="h-full">
              <div className="pt-8 pb-8 lg:pr-8 h-full flex flex-col gap-4">
                <span className="font-mono text-sm text-[#4DAEE8] tabular-nums">
                  {step.index}
                </span>
                <h3 className="text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-white/72 leading-[1.7]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </Section>
  );
}
