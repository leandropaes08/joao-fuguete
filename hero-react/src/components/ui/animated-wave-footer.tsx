import { useEffect } from "react";
import { Activity, Camera, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

// Adaptado do animated-wave-footer (21st.dev): só o conteúdo real do site, sem newsletter nem endereço.
const WHATSAPP = "https://wa.me/5592991619983";

const NAV = [
  ["#sobre", "nav.sobre", "Sobre"],
  ["#provas", "nav.provas", "Provas"],
  ["#trajetoria", "nav.trajetoria", "Trajetória"],
  ["#galeria", "nav.galeria", "Galeria"],
  ["#apoiadores", "nav.apoiadores", "Apoiadores"],
] as const;

const SOCIAL = [
  ["https://www.instagram.com/tri.fuguete/", "Instagram", Camera],
  ["https://www.strava.com/athletes/198053718", "Strava", Activity],
  [WHATSAPP, "WhatsApp", MessageCircle],
] as const;

const link = "flex h-11 items-center hover:underline hover:underline-offset-4";

// A onda é desenhada duas vezes lado a lado; andar 50% fecha o ciclo sem salto.
const Wave = () => (
  <svg className="h-full w-1/2 shrink-0" viewBox="0 0 1800 500" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 250C200 150 400 50 600 100C800 150 1000 350 1200 300C1400 250 1600 150 1800 250V500H0V250Z" fill="currentColor" fillOpacity="0.025" />
    <path d="M0 250C200 200 400 100 600 150C800 200 1000 350 1200 300C1400 250 1600 200 1800 250V500H0V250Z" fill="currentColor" fillOpacity="0.035" />
  </svg>
);

export default function AnimatedWaveFooter() {
  // script.js traduz o que tem data-i18n no carregamento, antes deste rodapé existir.
  useEffect(() => {
    window.applyLanguage?.(localStorage.getItem("joao-lang") || "pt");
  }, []);

  return (
    <footer className="relative overflow-hidden bg-[var(--dark)] text-[var(--on-dark)]">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[200px]">
        <div className="flex h-full w-[3600px] animate-[wave_30s_linear_infinite] motion-reduce:animate-none">
          <Wave />
          <Wave />
        </div>
      </div>

      <div className="relative z-10 px-[var(--gutter)] pt-16 pb-8 lg:pt-24">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 border-b border-[var(--line-dark)] pb-14 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 flex flex-col items-start gap-6 lg:col-span-1">
            <span className="logo">
              <span className="logo-mark">
                <img src="fotos/logo-jf-branco.png" alt="João Fuguete" width="58" height="24" />
              </span>
            </span>
            <p
              className="m-0 max-w-[18em] text-[clamp(24px,2.2vw,32px)] leading-[1.12] font-medium tracking-[-0.01em]"
              data-i18n="social.title"
            >
              Treinos e provas no Instagram e no Strava
            </p>
            <Button
              asChild
              className="h-11 gap-2 rounded-lg bg-[var(--on-dark)] px-5 text-base text-[var(--dark)] no-underline hover:bg-[var(--on-dark-hover)]"
            >
              <a href={WHATSAPP} target="_blank" rel="noopener">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span data-i18n="footer.whatsapp">WhatsApp</span>
              </a>
            </Button>
          </div>

          <nav className="flex flex-col text-[0.95rem]">
            <span className="mb-2 font-medium" data-i18n="footer.navLabel">Navegue</span>
            {NAV.map(([href, key, label]) => (
              <a key={href} href={href} className={link} data-i18n={key}>
                {label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-start text-[0.95rem]">
            <span className="mb-2 font-medium" data-i18n="footer.followLabel">Acompanhe</span>
            {SOCIAL.map(([href, label, Icon]) => (
              <Button
                key={label}
                asChild
                variant="ghost"
                className="-ml-3 h-11 justify-start gap-3 px-3 text-[0.95rem] font-normal no-underline hover:bg-white/10"
              >
                <a href={href} target="_blank" rel="noopener">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </a>
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 pt-6 text-[0.85rem] sm:pr-16">
          <p className="m-0">
            <span className="tabular-nums">© {new Date().getFullYear()}</span> João Fuguete.{" "}
            <span data-i18n="footer.note">Todo contato de apoio é intermediado pelo responsável do atleta.</span>
          </p>
          <p className="m-0">
            <span data-i18n="footer.madeBy">Desenvolvido por</span>{" "}
            <a href="https://zero8digital.com" target="_blank" rel="noopener" className="-my-3 inline-block py-3 underline">
              zero8 digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
