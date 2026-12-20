import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getContent } from "@/lib/server/public";
import { defaultAbout } from "@/lib/site-content";
import { defaultContent } from "@/lib/server/defaults";
import { breadcrumbSchema, getSiteOrigin, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import styles from "@/components/site/public-content.module.css";

export async function generateMetadata() {
  const content = await getContent("about", defaultAbout);
  return pageMetadata({
    title: "Sobre a VIEIRA SYSTEMS",
    description: content.description,
    path: "/sobre",
  });
}

export default async function AboutPage() {
  const [content, origin] = await Promise.all([
    getContent("about", defaultAbout),
    getSiteOrigin(),
  ]);
  const initialAbout = defaultContent.about as typeof defaultAbout;
  const principle = "Comece pelo problema. A tecnologia vem depois.";
  const customBody = [defaultAbout.body, initialAbout.body].includes(
    content.body,
  )
    ? ""
    : content.body.replaceAll(principle, "").trim();
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(origin, [
          { name: "Início", path: "/" },
          { name: "Sobre", path: "/sobre" },
        ])}
      />
      <section
        className={`page-wrap ${styles.directPage}`}
        aria-labelledby="sobre-title"
      >
        <nav className="breadcrumb" aria-label="Você está em">
          <Link href="/">Início</Link>
          <span aria-hidden="true">/</span>
          <span>Sobre</span>
        </nav>
        <article className={styles.aboutLetter}>
          <header className={styles.directIntro}>
            <h1 id="sobre-title">Caio Vieira</h1>
            <p>Responsável pela Vieira Systems</p>
          </header>
          <p>
            <strong>{principle}</strong>
          </p>
          {customBody ? (
            <p className={styles.paragraphs}>{customBody}</p>
          ) : (
            <>
              <p>
                Na primeira conversa, eu peço para ver como o trabalho acontece
                hoje. Quero saber quem recebe um pedido, onde a equipe confere
                os dados e em que ponto precisa copiar informação de uma
                ferramenta para outra.
              </p>
              <p>
                Com esse mapa, eu proponho o que faz sentido construir e mostro
                os primeiros fluxos ou telas. Depois de combinar o escopo,
                desenvolvo e testo com você o caminho normal e as exceções da
                rotina.
              </p>
            </>
          )}
          <div className={styles.directActions}>
            <Link href="/contato" className="text-link">
              Fale comigo <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/projetos" className="text-link">
              Ver projetos <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
