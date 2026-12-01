// Edite este arquivo para adicionar projetos ao portfólio.
// Status: "development" (em desenvolvimento), "completed" (concluído), "academic" (acadêmico).
// O campo github deve apontar para o repositório do projeto; deixe vazio se ainda não foi publicado.
const portfolioProjects = [
  {
    id: "vestigia",
    name: "Vestigia",
    status: "development",
    technologies: ["Java"],
    description: {
      pt: "Projeto autoral em Java para registrar e organizar evidências digitais enquanto aprendo programação desde os fundamentos.",
      en: "A personal Java project to register and organize digital evidence while learning programming from the fundamentals."
    },
    details: {
      pt: "Prática inicial de programação, com registro de evidências como ideia central. Funcionalidades futuras serão documentadas conforme forem desenvolvidas.",
      en: "Early-stage programming practice, with evidence registration as the central idea. Future features will be documented as they are built."
    },
    github: ""
  }
  // Para adicionar outro projeto, coloque uma vírgula depois do objeto acima e cole outro objeto:
  // {
  //   id: "meu-projeto",
  //   name: "Nome do projeto",
  //   status: "completed",
  //   technologies: ["Java"],
  //   description: { pt: "Descrição em português", en: "Description in English" },
  //   details: { pt: "O que desenvolvi e aprendi", en: "What I built and learned" },
  //   github: "https://github.com/Polittaa/nome-do-repositorio"
  // }
];
