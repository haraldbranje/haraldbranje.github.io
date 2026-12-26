import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Reveal, Section } from "./layout";
import { cn } from "../utils";

interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  need: string;
  solution: string;
  contribution: string;
  tools: string;
  image: string;
  imageAlt: string;
}

const projects: ProjectItem[] = [
  {
    id: "atlas-workspace",
    index: "01",
    title: "Atlas Workspace",
    category: "Organización y gestión",
    summary: "Centro de inteligencia operacional, finanzas y CRM unificado.",
    need: "Centralizar finanzas, trabajos, agenda, contactos, documentación y automatizaciones en un solo entorno con visión ejecutiva.",
    solution:
      "Workspace modular con dashboard de analítica en tiempo real, evolución de ingresos, estado de contactos CRM y sincronización en la nube.",
    contribution:
      "Conceptualización funcional, arquitectura de información, diseño de interfaz y desarrollo full-stack.",
    tools: "React, TypeScript, Tailwind CSS y Firebase (sincronización en línea).",
    image: "/assets/aistudio/atlas_39a99013.png",
    imageAlt: "Captura del dashboard ejecutivo de Atlas Workspace",
  },
  {
    id: "gestion-faena",
    index: "02",
    title: "Sistema de Gestión de Faena",
    category: "Gestión operativa",
    summary: "Panel de control de terreno, cuadrillas y evidencias en tiempo real.",
    need: "Coordinar obras en terreno, controlar cuadrillas, hacer seguimiento de materiales y respaldar avances con evidencia fotográfica ordenada.",
    solution:
      "Dashboard operativo con estado de faenas, geolocalización de obras, presupuesto de materiales utilizados y galería de evidencias antes/después.",
    contribution:
      "Diseño de flujo operativo, interfaz de panel de control, estructura de datos y lógica de reportes.",
    tools:
      "Desarrollo web modular, visualización de datos y gestión de estado en tiempo real.",
    image: "/assets/aistudio/sgf_51d7f426.png",
    imageAlt: "Captura del panel de control de terreno del Sistema de Gestión de Faena",
  },
  {
    id: "erp-gastronomico-smart-cost",
    index: "03",
    title: "ERP Gastronómico & POS (Smart Cost)",
    category: "ERP y gestión comercial",
    summary: "Sistema de punto de venta, inventario, recetas y cálculo de costos.",
    need: "Integrar en un solo sistema el cobro en mostrador, el control de stock de productos y materias primas, el costo real de recetas y el cierre diario de caja.",
    solution:
      "ERP con módulo POS (venta rápida y por peso), descuento automático de inventario, gestión de compras, gastos, proveedores, recetas y costos.",
    contribution:
      "Levantamiento de requerimientos operativos, diseño de lógica de costos/recetas, arquitectura del POS e interfaz administrativa.",
    tools:
      "Aplicación web interactiva, gestión de inventario/caja y módulo de asistencia inteligente.",
    image: "/assets/aistudio/dloERP_fc9221cb.png",
    imageAlt: "Captura del punto de venta POS del ERP Gastronómico Smart Cost",
  },
  {
    id: "trk-pro-lab-beat-station",
    index: "04",
    title: "TRK PRO // Lab & Beat Station",
    category: "Música y creación digital",
    summary: "Estación interactiva de escritura, práctica y revisión de audio para artistas.",
    need: "Reunir en una sola herramienta sin instalaciones un cuaderno de composición con métrica en español, reproductor de instrumentales y utilidades de entrenamiento.",
    solution:
      "Estación creativa con carga de MP3 local, loop A-B, simulación DSP (estudio, teléfono, auto), contador silábico por línea, modo Sparring por BPM y calculadora de delay.",
    contribution:
      "Dirección de producto, diseño de experiencia para músicos, lógica de audio/DSP y desarrollo frontend.",
    tools:
      "Web Audio API, JavaScript/TypeScript, almacenamiento local y despliegue estático.",
    image: "/assets/aistudio/labstation_b255fc9b.png",
    imageAlt: "Captura de la estación creativa TRK PRO Lab & Beat Station",
  },
];

export function Portfolio() {
  const [selectedId, setSelectedId] = useState<string>(projects[0].id);
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);
  const activeProject = projects.find((p) => p.id === selectedId) ?? projects[0];

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxProject]);

  return (
    <Section id="proyectos" className="bg-[#F4F8FC] text-[#0D1B2A] border-b border-[#DDE5EE]">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#1B6CA8] font-medium mb-3">
              Proyectos y portafolio
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#0D1B2A]">
              Soluciones desarrolladas desde necesidades reales.
            </h2>
          </div>
          <p className="text-[0.95rem] text-[#5B6E82] max-w-sm leading-[1.6]">
            Proyectos propios, sistemas ERP y herramientas construidas para resolver problemas concretos. Sin métricas ni casos ficticios.
          </p>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Lista interactiva de proyectos */}
        <div
          className="lg:col-span-5 flex flex-col border-t border-[#C5D2E0]"
          role="tablist"
          aria-label="Seleccionar proyecto"
        >
          {projects.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${project.id}`}
                onClick={() => setSelectedId(project.id)}
                className={cn(
                  "text-left py-6 px-5 border-b border-[#C5D2E0] transition-colors flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B6CA8]",
                  isSelected
                    ? "bg-[#0D1B2A] text-white"
                    : "bg-transparent text-[#0D1B2A] hover:bg-white"
                )}
              >
                <div className="flex flex-col gap-1.5 min-w-0">
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className={cn(
                        "font-mono tabular-nums",
                        isSelected ? "text-[#4DAEE8]" : "text-[#1B6CA8]"
                      )}
                    >
                      {project.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className={isSelected ? "text-white/35" : "text-[#5B6E82]/60"}
                    >
                      ·
                    </span>
                    <span className={isSelected ? "text-white/75" : "text-[#5B6E82]"}>
                      {project.category}
                    </span>
                  </div>
                  <span className="text-lg font-semibold leading-snug">
                    {project.title}
                  </span>
                  <span
                    className={cn(
                      "text-sm leading-relaxed",
                      isSelected ? "text-white/75" : "text-[#334559]"
                    )}
                  >
                    {project.summary}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Panel de detalle del proyecto seleccionado */}
        <div
          id={`panel-${activeProject.id}`}
          role="tabpanel"
          className="lg:col-span-7 bg-white border border-[#DDE5EE] rounded-md overflow-hidden"
        >
          {/* Captura real a sangre completa en aspect-[16/9], sin textos superpuestos */}
          <button
            type="button"
            onClick={() => setLightboxProject(activeProject)}
            aria-label={`Ampliar captura de ${activeProject.title}`}
            className="block w-full aspect-[16/9] bg-[#0D1B2A] border-b border-[#DDE5EE] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2484C8]"
          >
            <img
              src={activeProject.image}
              alt={activeProject.imageAlt}
              className="w-full h-full object-cover object-top transition-transform duration-200 hover:scale-[1.015]"
              referrerPolicy="no-referrer"
            />
          </button>

          <div className="p-6 md:p-8 grid sm:grid-cols-2 gap-6 md:gap-8">
            <div>
              <h3 className="text-xs font-mono font-medium text-[#1B6CA8] mb-2">
                Necesidad que aborda
              </h3>
              <p className="text-sm text-[#334559] leading-[1.65]">
                {activeProject.need}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-mono font-medium text-[#1B6CA8] mb-2">
                Solución desarrollada
              </h3>
              <p className="text-sm text-[#334559] leading-[1.65]">
                {activeProject.solution}
              </p>
            </div>
            <div className="pt-5 border-t border-[#DDE5EE]">
              <h3 className="text-xs font-mono font-medium text-[#1B6CA8] mb-2">
                Aporte al proyecto
              </h3>
              <p className="text-sm text-[#334559] leading-[1.65]">
                {activeProject.contribution}
              </p>
            </div>
            <div className="pt-5 border-t border-[#DDE5EE]">
              <h3 className="text-xs font-mono font-medium text-[#1B6CA8] mb-2">
                Tecnologías y herramientas
              </h3>
              <p className="text-sm text-[#334559] leading-[1.65]">
                {activeProject.tools}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox limpio para ampliar captura real */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de ${lightboxProject.title}`}
          onClick={() => setLightboxProject(null)}
          className="fixed inset-0 z-50 bg-[#0D1B2A]/90 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl bg-[#0D1B2A] border border-white/15 rounded-md overflow-hidden flex flex-col max-h-[92vh]"
          >
            <div className="px-5 py-3.5 border-b border-white/12 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {lightboxProject.index} · {lightboxProject.title}
                </p>
                <p className="text-xs text-white/65 truncate">
                  {lightboxProject.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Cerrar vista ampliada"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-white/20 text-white/85 hover:text-white hover:border-[#4DAEE8] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DAEE8]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-auto bg-[#0D1B2A] flex items-center justify-center p-2 md:p-4">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.imageAlt}
                className="w-full h-auto max-h-[80vh] object-contain rounded-sm"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
