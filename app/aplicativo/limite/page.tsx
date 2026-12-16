import type { Metadata } from "next";
import { LimitCalculator } from "./limit-calculator";

export const metadata: Metadata = {
  title: "Limite do MEI | Diquinho",
  description: "Acompanhe o limite anual de faturamento do MEI e simule uma venda.",
};

export default function LimiteDoMeiPage() {
  return <LimitCalculator />;
}
