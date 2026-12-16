import type { Metadata } from "next";
import { CalendarView } from "./calendar-view";

export const metadata: Metadata = {
  title: "Calendário MEI | Diquinho",
  description: "Acompanhe os vencimentos do DAS das competências de 2027.",
};

export default function CalendarioMeiPage() {
  return <CalendarView />;
}
