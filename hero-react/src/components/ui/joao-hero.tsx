import { useEffect } from "react";
import type { MouseEvent } from "react";

// Adaptado do ecommerce-hero (21st.dev), em formato editorial: foto limpa e o nome como único elemento grande.
// A foto da chegada é pequena (854x1280, em pé), então nunca é esticada:
// no celular ela ocupa o alto da tela e o texto fica num bloco roxo sólido embaixo;
// no computador ela vira a coluna da direita (no máximo a largura da foto em pé, para não ampliar) e o texto fica à esquerda, apoiado na base.
const PHOTO = "fotos/hero.webp";

declare global {
  interface Window {
    openModal?: (e: MouseEvent) => void;
    abrirTorcida?: () => void;
    applyLanguage?: (lang: string) => void;
  }
}

// Um único movimento na abertura: cada linha do nome sobe por trás de uma máscara.
const rise = "animate-[hero-rise_0.9s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none";

export const JoaoHero = () => {
  // script.js traduz o que tem data-i18n no carregamento, antes deste hero existir.
  useEffect(() => {
    window.applyLanguage?.(localStorage.getItem("joao-lang") || "pt");
  }, []);

  return (
    <section className="relative flex h-svh min-h-[640px] w-full flex-col bg-[var(--dark)] text-[var(--on-dark)] lg:grid lg:grid-cols-[1fr_min(50%,66.7svh)]">
      {/* Celular: a foto ocupa a tela toda e o texto fica por cima. Computador: foto na coluna da direita. */}
      <figure className="absolute inset-0 m-0 overflow-hidden lg:relative lg:order-2 lg:h-full">
        <img
          src={PHOTO}
          width="854"
          height="1280"
          alt="João comemorando ao cruzar a linha de chegada do Manaus Tri"
          data-i18n-alt="hero.photoAlt"
          fetchPriority="high"
          className="h-full w-full object-cover object-[50%_30%]"
        />
        <figcaption
          className="absolute right-6 bottom-6 hidden text-sm text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.5)] lg:block"
          data-i18n="hero.caption"
        >
          Chegada do Manaus Tri
        </figcaption>
      </figure>

      <div className="@container relative isolate mt-auto flex flex-col gap-6 bg-[linear-gradient(to_top,rgba(0,0,0,0.85)_45%,transparent)] px-4 pt-24 pb-6 sm:px-6 lg:order-1 lg:mt-0 lg:overflow-hidden lg:bg-none lg:justify-end lg:gap-10 lg:px-12 lg:pt-32 lg:pb-12">
        {/* Fundo no computador, no clima de pôster: o João correndo em preto e branco, borrado e com grão, sob uma cruz bem fina. */}
        <img
          src="fotos/hero-fundo-corrida.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden h-full w-full object-cover object-[50%_40%] opacity-20 mix-blend-luminosity lg:block"
        />
        <svg
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden h-full w-full text-white/12 lg:block"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M0 50H100M50 0V100" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* Nome ocupa a largura toda da coluna: "Fuguete" mede 3,2em em Inter Tight, 30cqi preencheria; 22cqi deixa folga. */}
        <h1 className="m-0 font-['Inter_Tight',sans-serif] text-[22cqi] leading-[0.88] font-normal text-[color-mix(in_srgb,var(--on-dark)_78%,transparent)] tracking-[-0.045em]">
          <span className="-mb-[0.12em] block overflow-hidden pb-[0.2em]">
            <span className={`block ${rise}`}>João</span>
          </span>
          <span className="-mb-[0.12em] block overflow-hidden pb-[0.2em]">
            <span className={`block ${rise} [animation-delay:90ms]`}>Fuguete</span>
          </span>
        </h1>

        <div className="grid grid-cols-2 gap-3 lg:flex [&_.btn]:justify-center">
          <button
            type="button"
            className="btn btn-accent"
            data-i18n="hero.ctaLink"
            onClick={(e) => window.openModal?.(e)}
            dangerouslySetInnerHTML={{ __html: "Seja um apoiador" }}
          />
          <a
            href="#provas"
            className="btn btn-ghost"
            data-i18n="hero.ctaResults"
            dangerouslySetInnerHTML={{ __html: "Ver resultados" }}
          />
        </div>

        {/* Informação real no lugar de slogan: a próxima prova, a mesma da contagem regressiva logo abaixo. */}
        <a
          href="#proxima"
          className="mt-6 hidden items-baseline justify-between gap-6 border-t border-white/15 pt-5 text-base text-[var(--on-dark)] no-underline lg:flex"
        >
          <span data-i18n="hero.nextLabel">Próximo desafio</span>
          <span>
            <span data-i18n="upcoming.card1.title">Troféu Brasil</span>,{" "}
            <span data-i18n="upcoming.card1.date">13 de dezembro de 2026</span>
          </span>
        </a>
      </div>
    </section>
  );
};
