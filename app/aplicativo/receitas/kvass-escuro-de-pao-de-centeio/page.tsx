import type { Metadata } from "next";
import { kvassDarkRecipe } from "../recipe-data";
import { RecipeScreen } from "../recipe-screen";

export const metadata: Metadata = {
  title: `${kvassDarkRecipe.title} | Cerveja de Pão`,
  description: kvassDarkRecipe.description,
};

export default function KvassEscuroPage() {
  return <RecipeScreen recipe={kvassDarkRecipe} />;
}
