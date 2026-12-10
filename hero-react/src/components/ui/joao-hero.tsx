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
    <section className="flex h-svh min-h-[640px] w-full flex-col bg-[var(--dark)] text-[var(--on-dark)] lg:grid lg:grid-cols-[1fr_min(50%,66.7svh)]">
      <figure className="relative m-0 min-h-0 flex-1 overflow-hidden lg:order-2 lg:h-full">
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

      <div className="flex flex-col gap-6 px-4 pt-6 pb-6 sm:px-6 lg:order-1 lg:justify-end lg:gap-10 lg:px-12 lg:pt-32 lg:pb-12">
        <h1 className="m-0 text-[44px] leading-[0.92] font-medium tracking-[-0.02em] lg:text-[clamp(72px,7.5vw,128px)]">
          <span className="block overflow-hidden pb-[0.08em]">
            <span className={`block ${rise}`}>João</span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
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
          <button
            type="button"
            className="btn btn-ghost col-span-2"
            data-i18n="torcida.btn"
            onClick={() => window.abrirTorcida?.()}
            dangerouslySetInnerHTML={{ __html: "Entrar pra torcida" }}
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
