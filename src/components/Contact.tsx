import { useState } from "react";
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, MessageCircle } from "lucide-react";
import { Reveal, Section } from "./layout";

const CONTACT_EMAIL = "haraldbranje@gmail.com";
const WHATSAPP_NUMBER_DISPLAY = "+56 9 6636 2642";
const WHATSAPP_DIGITS = "56966362642";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(
  "Hola Harald, vi tu sitio web y me gustaría consultar por un proyecto."
)}`;
const MAILTO_URL = `mailto:${CONTACT_EMAIL}?subject=Consulta%20desde%20la%20web`;

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = async (text: string, setFlag: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setFlag(true);
    window.setTimeout(() => setFlag(false), 2200);
  };

  return (
    <Section id="contacto" className="bg-[#F4F8FC] text-[#0D1B2A]">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        {/* Información directa real */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <Reveal>
            <p className="font-mono text-xs text-[#1B6CA8] font-medium mb-3">
              Contacto
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#0D1B2A] mb-5">
              Conversemos sobre lo que necesitas resolver.
            </h2>
            <p className="text-[1rem] text-[#334559] leading-[1.7] max-w-[46ch]">
              Cuéntame brevemente en qué punto se encuentra tu negocio o proyecto. Podemos revisar qué necesita realmente y si tiene sentido trabajar juntos.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="border-t border-[#C5D2E0] flex flex-col">
              <div className="py-5 border-b border-[#C5D2E0] flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MessageCircle size={18} className="text-[#1B6CA8] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-mono text-[#5B6E82] mb-1">
                      WhatsApp
                    </dt>
                    <dd>
                      <a
                        href={`https://wa.me/${WHATSAPP_DIGITS}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold text-[#0D1B2A] hover:text-[#1B6CA8] transition-colors tabular-nums"
                      >
                        {WHATSAPP_NUMBER_DISPLAY}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(WHATSAPP_NUMBER_DISPLAY, setCopiedPhone)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B6CA8] border border-[#C5D2E0] bg-white px-3 py-1.5 rounded-sm hover:border-[#1B6CA8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B6CA8]"
                >
                  {copiedPhone ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copiedPhone ? "Copiado" : "Copiar"}
                </button>
              </div>

              <div className="py-5 border-b border-[#C5D2E0] flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Mail size={18} className="text-[#1B6CA8] mt-1 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-mono text-[#5B6E82] mb-1">
                      Correo electrónico
                    </dt>
                    <dd className="truncate">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-base font-semibold text-[#0D1B2A] hover:text-[#1B6CA8] transition-colors"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_EMAIL, setCopiedEmail)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B6CA8] border border-[#C5D2E0] bg-white px-3 py-1.5 rounded-sm hover:border-[#1B6CA8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B6CA8]"
                >
                  {copiedEmail ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copiedEmail ? "Copiado" : "Copiar"}
                </button>
              </div>

              <div className="py-5 border-b border-[#C5D2E0] flex items-start gap-3">
                <MapPin size={18} className="text-[#1B6CA8] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-mono text-[#5B6E82] mb-1">
                    Ubicación y modalidad
                  </dt>
                  <dd className="text-base font-semibold text-[#0D1B2A]">
                    Puerto Montt, Chile
                  </dd>
                  <dd className="text-sm text-[#5B6E82] mt-0.5">
                    Atención remota para cualquier ubicación.
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Tarjeta limpia de contacto directo */}
        <div className="lg:col-span-7 flex">
          <Reveal delay={0.1} className="w-full flex">
            <div className="w-full bg-white border border-[#DDE5EE] rounded-md p-8 md:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-3">
                <p className="font-mono text-xs text-[#1B6CA8] font-medium">
                  Canal directo
                </p>
                <h3 className="font-display text-3xl md:text-[2.15rem] font-medium leading-[1.15] tracking-[-0.015em] text-[#0D1B2A]">
                  Escríbeme directo
                </h3>
                <p className="text-[1rem] text-[#334559] leading-[1.7] max-w-[46ch]">
                  Sin formularios largos. Elige el canal que prefieras y conversamos sobre tu proyecto.
                </p>
              </div>

              <div className="flex flex-col gap-3.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between gap-3 bg-[#0D1B2A] text-white px-6 py-4 rounded-sm text-base font-semibold hover:bg-[#16283B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D1B2A]"
                >
                  <span className="inline-flex items-center gap-3">
                    <MessageCircle size={19} aria-hidden="true" />
                    Hablar por WhatsApp
                  </span>
                  <ArrowUpRight size={18} className="text-[#4DAEE8] shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={MAILTO_URL}
                  className="w-full inline-flex items-center justify-between gap-3 bg-[#2484C8] text-white px-6 py-4 rounded-sm text-base font-semibold hover:bg-[#1B6CA8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B6CA8]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Mail size={19} aria-hidden="true" />
                    Enviar correo
                  </span>
                  <ArrowUpRight size={18} className="text-white/85 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-5 border-t border-[#DDE5EE] flex items-center gap-2.5 text-sm text-[#5B6E82]">
                <Clock size={16} className="text-[#1B6CA8] shrink-0" aria-hidden="true" />
                <span>Respuesta directa en menos de 24 horas.</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
