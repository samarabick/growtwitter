interface Cats {
  id: string;
  name: string;
  activities: string[];
}

export function Cats() {
  const cats: Cats[] = [
    {
      id: "levi",
      name: "Levi",
      activities: [
        "Vigiando a Jade",
        "Investigando em cima da geladeira",
        "Dormindo na cadeira da cozinha",
        "Esperando o petisco",
        "Esperando os humanos na porta",
        "Dando banho na Ivy",
      ],
    },
    {
      id: "ivy",
      name: "Ivy",
      activities: [
        "Dormindo na gaveta do quarto",
        "Testando a resistência do sofá",
        "Odiando tudo e todos",
        "Julgando os humanos",
        "Fingindo que não ouviu o próprio nome",
        "Exigindo carinho e se arrependendo imediatamente",
      ],
    },
    {
      id: "jade",
      name: "Jade",
      activities: [
        "Dormindo no teclado",
        "Se escondendo do Levi",
        "Tomando posse de uma cadeira desocupada",
        "Pedindo carinho como se não tivesse ganhado há 5 minutos",
        "Deitado em cima da roupa recém-dobrada",
        "Amassando pãozinho em uma coberta",
      ],
    },
  ];
}
