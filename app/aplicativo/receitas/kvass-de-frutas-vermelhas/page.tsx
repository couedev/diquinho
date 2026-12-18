import type { Metadata } from "next";
import { kvassBerryRecipe } from "../recipe-data";
import { RecipeScreen } from "../recipe-screen";

export const metadata: Metadata = {
  title: `${kvassBerryRecipe.title} | Cerveja de Pão`,
  description: kvassBerryRecipe.description,
};

export default function KvassDeFrutasVermelhasPage() {
  return <RecipeScreen recipe={kvassBerryRecipe} />;
}
