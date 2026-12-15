/**
 * Dados dos projetos que NÃO mudam com o idioma.
 * A chave é o `id` do projeto em pt.ts / en.ts.
 *
 * repo:  link do repositório no GitHub (vazio = o botão "Código" não aparece)
 * image: caminho da imagem dentro de /public (vazio = o card fica sem imagem)
 *        ex.: "img/projects/sysagent.png"
 */
export interface ProjectExtras {
  repo?: string;
  image?: string;
}

export const projectExtras: Record<string, ProjectExtras> = {
  sysagent: {
    repo: "https://github.com/Cassio3103/sysagent",
    image: "img/projeto/sysagent.png",
  },

  "idus-observabilidade": {
    repo: "https://github.com/Cassio3103/Desafio-Tecnico-DevOps",
    image: "img/projeto/desafioIdus.png",
  },

  wishak: {
    repo: "https://github.com/Cassio3103/WiShark-BackEnd",
    image: "",
  },
};
