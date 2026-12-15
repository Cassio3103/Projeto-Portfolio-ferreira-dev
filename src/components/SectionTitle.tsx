interface SectionTitleProps {
  children: string;
}

/**
 * Título de seção: a primeira palavra fica roxa e o resto
 * acompanha a cor do tema. Ex.: "Projetos em Destaque".
 */
export default function SectionTitle({ children }: SectionTitleProps) {
  const [primeiraPalavra, ...resto] = children.split(" ");

  return (
    <h2>
      <span className="titulo-destaque">{primeiraPalavra}</span>
      {resto.length > 0 && ` ${resto.join(" ")}`}
    </h2>
  );
}
