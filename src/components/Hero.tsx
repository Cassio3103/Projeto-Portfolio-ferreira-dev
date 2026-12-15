import RevealOnScroll from "./RevealOnScroll";
import { useLanguage } from "./LanguageContext";

function Hero() {
  const { t } = useLanguage();

  // "Sobre" (1ª palavra) fica roxo; o resto acompanha o tema
  const [primeiraPalavra, ...resto] = t.about.title.split(" ");

  return (
    <section id="sobre" className="section section--alt">
      <div className="container container--narrow grid-sobre">
        <RevealOnScroll className="texto-sobre">
          <h2>
            <span className="titulo-destaque">{primeiraPalavra}</span>
            {resto.length > 0 && ` ${resto.join(" ")}`}
          </h2>

          <div className="sobre-paragrafos">
            <p>
              {t.about.paragraph1.start}
              <strong>{t.about.paragraph1.highlight1}</strong>
              {t.about.paragraph1.middle}
              <strong>{t.about.paragraph1.highlight2}</strong>
              {t.about.paragraph1.end}
            </p>

            <p>
              {t.about.paragraph2.start}
              <strong>{t.about.paragraph2.highlight1}</strong>
              {t.about.paragraph2.middle}
              <strong>{t.about.paragraph2.highlight2}</strong>
              {t.about.paragraph2.end}
              <strong>{t.about.paragraph2.highlight3}</strong>
              {t.about.paragraph2.finish}
            </p>

            <p>
              {t.about.paragraph3.start}
              <strong>{t.about.paragraph3.highlight1}</strong>
              {t.about.paragraph3.middle}
              <strong>{t.about.paragraph3.highlight2}</strong>
              {t.about.paragraph3.middle2}
              <strong>{t.about.paragraph3.highlight3}</strong>
              {t.about.paragraph3.end}
              <strong>{t.about.paragraph3.highlight4}</strong>
              {t.about.paragraph3.finish}
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export default Hero;
