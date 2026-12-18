import type { Metadata } from "next";
import { kvassAppleRecipe } from "../recipe-data";
import { RecipeScreen } from "../recipe-screen";

export const metadata: Metadata = {
  title: `${kvassAppleRecipe.title} | Cerveja de Pão`,
  description: kvassAppleRecipe.description,
};

export default function KvassDeMacaPage() {
  return <RecipeScreen recipe={kvassAppleRecipe} />;
}
