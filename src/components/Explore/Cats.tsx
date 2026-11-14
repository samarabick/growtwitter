import { type Cats } from "../../types/index";
import { CatsCard } from "./CatsCard";

import levi from "../../assets/levi.jpg";
import ivy from "../../assets/ivy.jpg";
import jade from "../../assets/jade.jpg";

export function Cats() {
  const cats: Cats[] = [
    {
      id: "levi",
      name: "Levi",
      image: levi,
      activities: [
        "Vigiando a Jade",
        "Investigando em cima da geladeira",
        "Dormindo na cadeira da cozinha",
        "Esperando o petisco",
        "Esperando os humanos na porta",
        "Dando banho na Ivy",
        "Guardando coisas embaixo do sofá",
        "Correndo pela casa em alta velocidade",
        "Subindo onde claramente não deveria",
      ],
    },
    {
      id: "ivy",
      name: "Ivy",
      image: ivy,
      activities: [
        "Dormindo na gaveta do quarto",
        "Testando a resistência do sofá",
        "Odiando tudo e todos",
        "Julgando os humanos",
        "Fingindo que não ouviu o próprio nome",
        "Exigindo carinho e se arrependendo imediatamente",
        "Encarando o nada com muita concentração",
      ],
    },
    {
      id: "jade",
      name: "Jade",
      image: jade,
      activities: [
        "Dormindo no teclado",
        "Se escondendo do Levi",
        "Tomando posse de uma cadeira desocupada",
        "Pedindo carinho como se não tivesse ganhado há 5 minutos",
        "Deitado em cima da roupa recém-dobrada",
        "Amassando pãozinho em uma coberta",
        "Acordando o humano miando muito alto",
        "Conferindo se a porta continua fechada",
        "Assistindo o movimento da rua pela janela",
      ],
    },
  ];

  return (
    <>
      <div>
        {cats.map((cat: Cats) => (
          <CatsCard
            id={cat.id}
            name={cat.name}
            image={cat.image}
            activities={cat.activities}
          />
        ))}
      </div>
    </>
  );
}
