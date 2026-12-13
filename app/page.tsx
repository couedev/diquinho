import Link from "next/link";
import { Mascot } from "./components/mascot";
import "./shinne.css";

export default function Home() {
  return (
    <main className="quiz-intro">
      <div className="quiz-intro__mascot" aria-hidden="true">
        <Mascot withShadow />
      </div>

      <h1>Você é MEI? Vamos preparar seu negócio para 2027!</h1>
      <p className="quiz-intro__description">
        Quero te fazer algumas perguntas rápidas para entender seu negócio e te
        ajudar a se preparar para as mudanças de 2027.
      </p>

      <Link className="quiz-intro__button shine-button" href="/quiz">
        <span className="shine-button__text">COMEÇAR</span>
      </Link>

      <p className="quiz-intro__duration">◷ Leva menos de 1 minuto</p>
    </main>
  );
}
