import { useEffect } from "react";
import type { MouseEvent } from "react";

// Adaptado do ecommerce-hero (21st.dev), em formato editorial: foto limpa, sem véu e sem caixa por cima.
// A foto da chegada é pequena (854x1280, em pé), então nunca é esticada:
// no celular ela ocupa o alto da tela e o texto fica num bloco roxo sólido embaixo;
// no computador ela vira a coluna da direita e o texto fica à esquerda, no meio da altura.
const PHOTO = "fotos/hero.webp";

declare global {
  interface Window {
    openModal?: (e: MouseEvent) => void;
    applyLanguage?: (lang: string) => void;
  }
}

export const JoaoHero = () => {
  // script.js traduz o que tem data-i18n no carregamento, antes deste hero existir.
  useEffect(() => {
    window.applyLanguage?.(localStorage.getItem("joao-lang") || "pt");
  }, []);

  return (
    <section className="flex h-svh font-[Roboto,Arial,sans-serif] min-h-[640px] w-full flex-col bg-[#221428] text-[#fcfbfa] lg:grid lg:grid-cols-[1fr_46%]">
      <div className="min-h-0 flex-1 overflow-hidden lg:order-2 lg:h-full">
        <img
          src={PHOTO}
          width="854"
          height="1280"
          alt="João comemorando ao cruzar a linha de chegada do Manaus Tri"
          data-i18n-alt="hero.photoAlt"
          fetchPriority="high"
          className="h-full w-full object-cover object-[50%_30%]"
        />
      </div>

      <div className="flex flex-col gap-6 px-4 pt-6 pb-6 sm:px-6 lg:order-1 lg:justify-center lg:gap-8 lg:px-12 lg:py-24">
        <h1 className="sr-only" data-i18n="hero.name" dangerouslySetInnerHTML={{ __html: "João <span>Fuguete</span>" }} />
        <div>
          <p
            className="text-4xl leading-none font-medium tracking-[-0.02em] lg:text-7xl"
            data-i18n="hero.tag"
            dangerouslySetInnerHTML={{ __html: "future is now" }}
          />
        </div>
        <div className="grid grid-cols-2 gap-3 lg:flex [&_.btn]:justify-center">
          <button
            type="button"
            className="btn btn-accent !bg-[#fcfbfa] !text-[#221428] hover:!bg-[#f1efec]"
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
      </div>
    </section>
  );
};
