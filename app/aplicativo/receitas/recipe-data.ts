export type RecipeImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Recipe = {
  slug: string;
  status: "draft" | "ready";
  label: string;
  title: string;
  description: string;
  coverImage?: RecipeImage;
  yield: string;
  workTime: string;
  totalTimeUntilChilled: string;
  planningNote?: string;
  ingredients: { id: string; name: string; quantity: string }[];
  steps: { title: string; instruction: string; tip?: string; image?: RecipeImage }[];
  consumptionNote: string;
  source?: { label: string; url: string };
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
  label: "RECEITA PRINCIPAL",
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

// Receitas pesquisadas e adaptadas para a tela do app. Ainda precisam de teste de preparo.
// As medidas abaixo seguem as fontes indicadas em cada receita; tempo de geladeira
// e rendimento ficam vazios quando a fonte não confirma esses valores.
export const kvassDarkRecipe: Recipe = {
  slug: "kvass-escuro-de-pao-de-centeio",
  status: "draft",
  label: "RECEITA PREMIUM",
  title: "Kvass escuro de pão de centeio",
  description: "Pão bem tostado dá uma cor mais escura e um sabor mais marcado a esta versão.",
  yield: "Cerca de 3 litros",
  workTime: "20 minutos",
  totalTimeUntilChilled: "",
  planningNote: "Você pode deixar o pão em infusão durante a noite. Depois de coar, reserve cerca de 12 horas para fermentar e mais tempo para gelar.",
  ingredients: [
    { id: "water", name: "Água", quantity: "3,5 litros" },
    { id: "bread", name: "Pão escuro de centeio", quantity: "500 g" },
    { id: "sugar", name: "Açúcar", quantity: "150 g" },
    { id: "yeast", name: "Fermento biológico fresco", quantity: "10 g" },
  ],
  steps: [
    { title: "Tostar o pão", instruction: "Corte o pão em pedaços e leve ao forno a 150 °C até ficar bem escuro e seco, sem deixar queimar. A torra mais intensa aprofunda a cor da bebida." },
    { title: "Fazer a infusão", instruction: "Ferva a água, desligue o fogo e despeje-a sobre o pão tostado. Cubra e deixe em infusão por 4 horas ou durante a noite, até esfriar." },
    { title: "Coar o pão", instruction: "Passe o líquido por um pano limpo ou peneira fina e pressione o pão para extrair o líquido." },
    { title: "Adicionar açúcar e fermento", instruction: "Misture o açúcar ao líquido. Dissolva o fermento fresco em um pouco da infusão e junte ao restante. Cubra com um pano limpo e deixe fermentar por cerca de 12 horas em temperatura ambiente." },
    { title: "Gelar e servir", instruction: "Transfira o kvass para uma jarra limpa, leve à geladeira e sirva quando estiver bem gelado." },
  ],
  consumptionNote: "Contém glúten e pode conter álcool. Não feche hermeticamente durante a fermentação. Descarte se houver mofo ou odor desagradável.",
  source: { label: "Dzērvene, Homemade rye bread kvass", url: "https://dzervene.lv/en/recepte/rupjmaizes-kvass/" },
};

export const kvassAppleRecipe: Recipe = {
  slug: "kvass-de-maca",
  status: "draft",
  label: "FRUTAS",
  title: "Kvass de maçã",
  description: "Uma versão frutada feita com suco de maçã, sem pão no preparo.",
  yield: "",
  workTime: "",
  totalTimeUntilChilled: "",
  planningNote: "A fermentação leva cerca de 18 horas. Se começar à noite, você pode levar a bebida à geladeira no dia seguinte.",
  ingredients: [
    { id: "juice", name: "Suco de maçã", quantity: "8 xícaras de 240 ml" },
    { id: "water", name: "Água filtrada", quantity: "6 xícaras de 240 ml" },
    { id: "sugar", name: "Açúcar branco", quantity: "½ xícara de 240 ml" },
    { id: "yeast", name: "Fermento biológico seco ativo", quantity: "½ colher de sopa" },
    { id: "molasses", name: "Melado escuro", quantity: "½ colher de chá, opcional para dar cor" },
  ],
  steps: [
    { title: "Misturar os ingredientes", instruction: "Em uma jarra grande e limpa, coloque o suco de maçã, o açúcar, o fermento e o melado, se usar. Mexa até dissolver o açúcar." },
    { title: "Adicionar a água", instruction: "Acrescente a água filtrada e misture novamente. Deixe espaço livre no alto da jarra para a fermentação." },
    { title: "Fermentar", instruction: "Cubra a boca da jarra com pano limpo preso por um elástico, sem vedar. Deixe em temperatura ambiente por cerca de 18 horas." },
    { title: "Gelar", instruction: "Leve a jarra à geladeira ainda coberta com o pano. Espere a bebida ficar completamente gelada." },
    { title: "Servir", instruction: "Sirva gelado em copos limpos." },
  ],
  consumptionNote: "Pode conter álcool por ser uma bebida fermentada. Não feche hermeticamente a jarra enquanto estiver em temperatura ambiente. Descarte se houver mofo ou odor desagradável.",
  source: { label: "Natasha's Kitchen, Russian Apple Kvas", url: "https://natashaskitchen.com/russian-apple-kvas-recipe/" },
};

export const kvassBerryRecipe: Recipe = {
  slug: "kvass-de-frutas-vermelhas",
  status: "draft",
  label: "FRUTAS",
  title: "Kvass de frutas vermelhas",
  description: "Morango, framboesa e mirtilo criam uma bebida de cor viva e sabor frutado.",
  yield: "Cerca de 1 litro",
  workTime: "5 minutos",
  totalTimeUntilChilled: "",
  planningNote: "Reserve cerca de 3 dias para a fermentação; depois, leve à geladeira até gelar.",
  ingredients: [
    { id: "strawberries", name: "Morangos sem folhas, cortados em quatro", quantity: "1 xícara de 240 ml" },
    { id: "raspberries", name: "Framboesas", quantity: "1 xícara de 240 ml" },
    { id: "blueberries", name: "Mirtilos", quantity: "½ xícara de 240 ml" },
    { id: "water", name: "Água", quantity: "4 xícaras de 240 ml" },
    { id: "salt", name: "Sal marinho fino", quantity: "½ colher de chá" },
    { id: "honey", name: "Mel", quantity: "2 colheres de sopa" },
  ],
  steps: [
    { title: "Preparar as frutas", instruction: "Lave e separe as frutas. Coloque-as em um pote limpo com capacidade de cerca de 1 litro." },
    { title: "Misturar a base", instruction: "Em uma jarra, dissolva o sal e o mel na água. Despeje sobre as frutas até deixar cerca de 2,5 cm livres no alto do pote. Descarte a mistura de água que sobrar." },
    { title: "Fermentar", instruction: "Feche o pote e deixe em temperatura ambiente por cerca de 3 dias. Abra com cuidado duas vezes ao dia para liberar o gás e agite o pote diariamente, como orienta a receita original." },
    { title: "Coar", instruction: "Passe o líquido por uma peneira fina e descarte as frutas." },
    { title: "Servir", instruction: "Sirva em seguida ou leve a uma jarra limpa na geladeira para beber gelado." },
  ],
  consumptionNote: "Pode conter álcool. A fermentação forma gás: abra o pote com cuidado durante o preparo. Descarte se houver mofo ou odor desagradável.",
  source: { label: "Nourished Kitchen, Fruit Kvass", url: "https://nourishedkitchen.com/fruit-kvass/" },
};

export const kvassBeetRecipe: Recipe = {
  slug: "kvass-de-beterraba",
  status: "draft",
  label: "LEGUMES",
  title: "Kvass de beterraba",
  description: "Uma variação de cor rubi feita com beterraba e uma salmoura simples.",
  yield: "Cerca de 700 ml",
  workTime: "",
  totalTimeUntilChilled: "",
  planningNote: "A fermentação costuma levar de 4 a 7 dias, antes do tempo necessário para gelar.",
  ingredients: [
    { id: "beets", name: "Beterrabas médias a grandes", quantity: "3 unidades" },
    { id: "salt", name: "Sal marinho", quantity: "1 colher de chá" },
    { id: "water", name: "Água filtrada", quantity: "O suficiente para completar um pote de 1 litro" },
  ],
  steps: [
    { title: "Preparar a beterraba", instruction: "Lave bem as beterrabas, corte as pontas e pique em cubos de aproximadamente 2,5 cm. Não rale nem bata no liquidificador." },
    { title: "Montar o pote", instruction: "Coloque a beterraba em um pote limpo de 1 litro. Adicione o sal e cubra com água filtrada, mantendo todos os pedaços submersos." },
    { title: "Fermentar", instruction: "Tampe o pote e deixe em temperatura ambiente de 18 a 21 °C por 4 a 7 dias. Abra com cuidado todos os dias para liberar a pressão." },
    { title: "Provar e coar", instruction: "A partir do terceiro dia, prove uma pequena amostra. Quando estiver agradavelmente ácido, coe o líquido para uma jarra limpa." },
    { title: "Gelar e servir", instruction: "Leve a jarra à geladeira e sirva gelado." },
  ],
  consumptionNote: "Pode conter álcool. Descarte o preparo se aparecer mofo ou se o líquido ficar viscoso. Não deixe o pote fechado sem liberar o gás diariamente.",
  source: { label: "American Homebrewers Association, How to Make Beet Kvass", url: "https://homebrewersassociation.org/beyond-beer/how-to-make-beet-kvass/" },
};
