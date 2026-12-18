export type RecipeImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Recipe = {
  slug: string;
  status: "draft" | "ready";
  title: string;
  description: string;
  coverImage: RecipeImage;
  yield: string;
  workTime: string;
  totalTimeUntilChilled: string;
  planningNote?: string;
  ingredients: { id: string; name: string; quantity: string }[];
  steps: { title: string; instruction: string; tip?: string; image?: RecipeImage }[];
  consumptionNote: string;
};

const kvassGlass: RecipeImage = {
  src: "/ilustracao/Golden kvass with rye toast.webp",
  alt: "Tulipa de kvass dourado com fatias de pão de centeio",
  width: 1448,
  height: 1086,
};

export const kvassClassicRecipe: Recipe = {
  slug: "kvass-classico-de-pao-de-centeio",
  status: "draft",
  title: "Kvass clássico de pão de centeio",
  description: "Um preparo caseiro com pão de centeio, passas, açúcar e fermento.",
  coverImage: kvassGlass,
  yield: "",
  workTime: "",
  totalTimeUntilChilled: "",
  planningNote: "Opcional: faça a infusão no fim da tarde. Quando o líquido estiver frio, adicione o fermento à noite para deixar a bebida fermentar enquanto você dorme e continuar o preparo no dia seguinte.",
  ingredients: [
    { id: "rye-bread", name: "Pão de centeio", quantity: "" },
    { id: "water", name: "Água", quantity: "" },
    { id: "raisins", name: "Uvas-passas", quantity: "" },
    { id: "sugar", name: "Açúcar", quantity: "" },
    { id: "dry-yeast", name: "Fermento biológico seco", quantity: "" },
  ],
  steps: [
    {
      title: "Torrar o pão",
      instruction: "Corte o pão de centeio em fatias ou pedaços, espalhe em uma assadeira e torre até ficar seco e bem dourado, sem queimar.",
      image: {
        src: "/ilustracao/Three toasted rye slices.webp",
        alt: "Assadeira com três fatias de pão de centeio torrado",
        width: 1448,
        height: 1086,
      },
    },
    {
      title: "Fazer a infusão",
      instruction: "Ferva a água e desligue o fogo. Coloque o pão torrado e as uvas-passas em uma panela, despeje a água quente, cubra e deixe a infusão descansar até o líquido esfriar.",
      image: {
        src: "/ilustracao/Rye Toast and Raisins in a Pot.webp",
        alt: "Panela com pão de centeio torrado e uvas-passas em infusão",
        width: 1448,
        height: 1086,
      },
    },
    {
      title: "Adicionar açúcar e fermento",
      // Faixa provisória: validar com as quantidades finais antes de marcar a receita como pronta.
      instruction: "Com o líquido já frio, misture o açúcar e o fermento biológico seco. Cubra a panela com um pano limpo, sem vedar, e deixe fermentar em temperatura ambiente por cerca de 12 a 24 horas.",
    },
    {
      title: "Coar e gelar",
      instruction: "Passe o líquido por uma peneira fina para retirar o pão e as passas. Transfira para uma jarra limpa e leve à geladeira até ficar bem gelado.",
      image: {
        src: "/ilustracao/Straining Kvass Into a Glass Jar.webp",
        alt: "Kvass sendo coado por uma peneira para uma jarra de vidro",
        width: 1448,
        height: 1086,
      },
    },
    {
      title: "Servir gelado",
      instruction: "Depois de gelar, sirva o kvass em copos. A bebida fica pronta para esta etapa quando estiver bem fria.",
      image: kvassGlass,
    },
  ],
  consumptionNote: "Contém glúten e pode conter álcool.",
};
