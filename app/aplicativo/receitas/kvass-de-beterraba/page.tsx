import type { Metadata } from "next";
import { kvassBeetRecipe } from "../recipe-data";
import { RecipeScreen } from "../recipe-screen";

export const metadata: Metadata = {
  title: `${kvassBeetRecipe.title} | Cerveja de Pão`,
  description: kvassBeetRecipe.description,
};

export default function KvassDeBeterrabaPage() {
  return <RecipeScreen recipe={kvassBeetRecipe} />;
}
