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
      instruction: "Torre o pão de centeio em uma assadeira até ficar dourado.",
      image: {
        src: "/ilustracao/Three toasted rye slices.webp",
        alt: "Assadeira com três fatias de pão de centeio torrado",
        width: 1448,
        height: 1086,
      },
    },
    {
      title: "Fazer a infusão",
      instruction: "Faça uma infusão com o pão torrado, a água e as uvas-passas.",
      image: {
        src: "/ilustracao/Rye Toast and Raisins in a Pot.webp",
        alt: "Panela com pão de centeio torrado e uvas-passas em infusão",
        width: 1448,
        height: 1086,
      },
    },
    {
      title: "Adicionar açúcar e fermento",
      instruction: "Com o líquido já frio, adicione o açúcar e o fermento biológico seco. Deixe fermentar.",
    },
    {
      title: "Coar e gelar",
      instruction: "Coe para separar os sólidos e leve o líquido à geladeira.",
      image: {
        src: "/ilustracao/Straining Kvass Into a Glass Jar.webp",
        alt: "Kvass sendo coado por uma peneira para uma jarra de vidro",
        width: 1448,
        height: 1086,
      },
    },
    {
      title: "Servir gelado",
      instruction: "Sirva o kvass bem gelado.",
      image: kvassGlass,
    },
  ],
  consumptionNote: "Contém glúten e pode conter álcool.",
};
