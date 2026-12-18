import type { Metadata } from "next";
import { kvassClassicRecipe } from "../recipe-data";
import { RecipeScreen } from "../recipe-screen";

export const metadata: Metadata = {
  title: `${kvassClassicRecipe.title} | Cerveja de Pão`,
  description: kvassClassicRecipe.description,
};

export default function KvassClassicoPage() {
  return <RecipeScreen recipe={kvassClassicRecipe} />;
}
