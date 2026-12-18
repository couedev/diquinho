import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Moon } from "lucide-react";
import { AppShell } from "../app-shell";
import type { Recipe, RecipeImage } from "./recipe-data";
import styles from "./recipe-screen.module.css";

function Illustration({ image, className }: { image: RecipeImage; className: string }) {
  return (
    <Image
      className={className}
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes="(max-width: 390px) calc(100vw - 82px), 310px"
      unoptimized
    />
  );
}

export function RecipeScreen({ recipe }: { recipe: Recipe }) {
  const stats = [
    { label: "Rendimento", value: recipe.yield },
    { label: "Tempo de trabalho", value: recipe.workTime },
    { label: "Tempo total até servir gelado", value: recipe.totalTimeUntilChilled },
  ];

  return (
    <AppShell>
      <Link className={styles.backLink} href="/aplicativo#receitas"><ArrowLeft size={18} aria-hidden="true" /> Voltar às receitas</Link>

      {process.env.NODE_ENV === "development" && recipe.status === "draft" && (
        <aside className={styles.draftNotice}>
          Prévia de desenvolvimento: receita ainda não validada. Confirme quantidades, rendimento, tempo total, faixa de fermentação e instruções antes de publicar.
        </aside>
      )}

      <article className={styles.recipe}>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>{recipe.label}</span>
          <h1>{recipe.title}</h1>
          <p>{recipe.description}</p>
          {recipe.coverImage && (
            <figure className={styles.coverFigure}>
              <Illustration image={recipe.coverImage} className={styles.coverImage} />
            </figure>
          )}
          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div className={styles.statRow} key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value || "\u00a0"}</dd>
              </div>
            ))}
          </dl>
          {recipe.planningNote && <p className={styles.planningNote}><Moon size={18} aria-hidden="true" /><span>{recipe.planningNote}</span></p>}
        </header>

        <section className={styles.section} aria-labelledby="ingredients-heading">
          <h2 id="ingredients-heading">Ingredientes</h2>
          <p className={styles.sectionIntro}>Marque cada ingrediente à medida que separar.</p>
          <ul className={styles.ingredientList}>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient.id}>
                <label className={styles.ingredientRow}>
                  <input type="checkbox" name={`ingredient-${ingredient.id}`} />
                  <span className={styles.ingredientText}>{ingredient.name}</span>
                  {ingredient.quantity && <span className={styles.ingredientQuantity}>{ingredient.quantity}</span>}
                </label>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="steps-heading">
          <h2 id="steps-heading">Modo de preparo</h2>
          <ol className={styles.stepList}>
            {recipe.steps.map((step, index) => (
              <li className={styles.stepCard} key={`${recipe.slug}-${index}`}>
                <div className={styles.stepHeading}>
                  <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                </div>
                <p className={styles.stepInstruction}>{step.instruction}</p>
                {step.tip && <p className={styles.stepTip}><strong>Dica:</strong> {step.tip}</p>}
                {step.image && (
                  <figure className={styles.stepFigure}>
                    <Illustration image={step.image} className={styles.stepImage} />
                  </figure>
                )}
              </li>
            ))}
          </ol>
        </section>

        <aside className={styles.consumptionNote} aria-labelledby="consumption-heading">
          <h2 id="consumption-heading">Nota de consumo</h2>
          <p>{recipe.consumptionNote}</p>
        </aside>
        {recipe.source && (
          <p className={styles.sourceNote}>
            Receita adaptada de <a href={recipe.source.url} target="_blank" rel="noopener noreferrer">{recipe.source.label}</a>.
          </p>
        )}
      </article>
    </AppShell>
  );
}
