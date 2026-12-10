import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { DemoShowcase } from "@/components/site/demo-showcase";
import { ProblemSelector } from "@/components/site/problem-selector";
import { IntegrationNetwork } from "@/components/site/integration-network";
import { OficinaPreview } from "@/components/site/oficina-preview";
import { getContent, getPublicSettings } from "@/lib/server/public";
import { defaultContent } from "@/lib/server/defaults";
import { pageMetadata } from "@/lib/seo";
import styles from "./home.module.css";

const editorialHero = {
  eyebrow: "Desenvolvimento sob medida",
  title: "Sistemas e automações para tirar sua operação do improviso.",
  description:
    "Criamos sites que recebem pedidos, sistemas que organizam o trabalho e painéis que mostram o que precisa de atenção.",
  primaryCta: "Conversar sobre meu projeto",
  secondaryCta: "Testar uma demonstração",
};

const previousHero = defaultContent.hero as typeof editorialHero;
export async function generateMetadata() {
  const settings = await getPublicSettings();
  return pageMetadata({
    title: settings.seoTitle,
    description: settings.seoDescription,
    path: "/",
  });
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ exemplo?: string }>;
}) {
  const [hero, solutions, differentials, faq] = await Promise.all([
    getContent("hero", editorialHero),
    getContent(
      "solutions",
      defaultContent.solutions as {
        title: string;
        description: string;
        items: { title: string; description: string; need: string }[];
      },
    ),
    getContent(
      "differentials",
      defaultContent.differentials as {
        title: string;
        description: string;
        items: { title: string; description: string }[];
      },
    ),
    getContent(
      "faq",
      defaultContent.faq as {
        title: string;
        items: { question: string; answer: string }[];
      },
    ),
  ]);

  function heroText(field: keyof typeof editorialHero) {
    return hero[field] === previousHero[field]
      ? editorialHero[field]
      : hero[field];
  }

  const customSecondary =
    heroText("secondaryCta") !== editorialHero.secondaryCta;
  const { exemplo } = await searchParams;
  const example = typeof exemplo === "string" ? exemplo : undefined;

  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={`${styles.wrap} ${styles.heroLayout}`}>
          <div className={styles.heroCopy}>
            <span className={styles.heroLabel}>{heroText("eyebrow")}</span>
            <h1 id="home-title">
              {heroText("title") === editorialHero.title ? (
                <>
                  Sistemas e automações para tirar sua operação do{" "}
                  <em>improviso.</em>
                </>
              ) : (
                heroText("title")
              )}
            </h1>
            <p>{heroText("description")}</p>
            <div className={styles.actions}>
              <Link href="/orcamento" className={styles.primary}>
                {heroText("primaryCta")} <ArrowUpRight size={17} />
              </Link>
              <Link
                href={customSecondary ? "/solucoes" : "#demonstracoes"}
                className={styles.heroLink}
              >
                {heroText("secondaryCta")}{" "}
                {customSecondary ? (
                  <ArrowUpRight size={16} />
                ) : (
                  <ArrowDown size={16} />
                )}
              </Link>
            </div>
          </div>
          <OficinaPreview />
        </div>
      </section>

      <section
        className={styles.section}
        id="demonstracoes"
        aria-labelledby="demo-title"
      >
        <div className={styles.wrap}>
          <div className={styles.sectionIntro}>
            <div>
              <span className={styles.label}>Demonstrações interativas</span>
              <h2 id="demo-title">
                Veja o que podemos criar para sua empresa.
              </h2>
            </div>
            <p>
              Escolha um exemplo e acompanhe cada etapa. As demonstrações usam
              dados fictícios.
            </p>
          </div>
          <DemoShowcase key={example} example={example} />
        </div>
      </section>

      <section
        id="integracoes"
        className={styles.caseSection}
        aria-labelledby="case-title"
      >
        <div className={`${styles.wrap} ${styles.caseLayout}`}>
          <div className={styles.caseCopy}>
            <span className={styles.label}>Integrações sob medida</span>
            <h2 id="case-title">Dados, automação e IA. Tudo conectado.</h2>
            <p>
              Conectamos o que sua empresa já usa para que os dados certos
              cheguem a quem precisa e as tarefas repetitivas rodem sozinhas.
            </p>
          </div>
          <figure className={styles.caseImage}>
            <IntegrationNetwork />
            <figcaption className={styles.caseCaption}>
              <p>
                Na nossa plataforma, cada pedido enviado pelo site chega direto
                ao painel da equipe.
              </p>
              <Link
                href="/projetos/plataforma-vieira-systems"
                className={styles.inlineLink}
              >
                Ver como o site recebe pedidos <ArrowUpRight size={17} />
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        className={styles.section}
        id="servicos"
        aria-labelledby="service-title"
      >
        <div className={styles.wrap}>
          <div className={styles.sectionIntro}>
            <div>
              <span className={styles.label}>Como podemos ajudar</span>
              <h2 id="service-title">
                Tecnologia para cada etapa do trabalho.
              </h2>
            </div>
            <Link href="/servicos" className={styles.inlineLink}>
              Ver todos os serviços <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className={styles.services}>
            {[
              [
                "Sites e sistemas",
                "Receba pedidos e organize a operação em ferramentas feitas para sua empresa.",
                "/servicos",
              ],
              [
                "Automação e integrações",
                "Conecte as ferramentas e reduza tarefas repetitivas.",
                "/automacao",
              ],
              [
                "Dados e IA",
                "Acompanhe indicadores e encontre informações para decidir.",
                "/dados",
              ],
            ].map(([title, description, href]) => (
              <Link key={href} href={href} className={styles.service}>
                <span>
                  <ArrowUpRight size={19} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.explorer}`}
        id="solucoes"
        aria-labelledby="solutions-title"
      >
        <div className={styles.wrap}>
          <div className={styles.sectionIntro}>
            <div>
              <span className={styles.label}>Soluções</span>
              <h2 id="solutions-title">{solutions.title}</h2>
            </div>
            <p>{solutions.description}</p>
          </div>
          <ProblemSelector
            items={solutions.items
              .filter((item) =>
                [
                  "Automação de processos",
                  "Automação de dados",
                  "Sistema",
                  "Site",
                  "Consultoria",
                ].includes(item.need),
              )
              .slice(0, 5)}
          />
        </div>
      </section>

      {differentials.items.length > 0 && (
        <section
          className={styles.section}
          id="diferenciais"
          aria-labelledby="approach-title"
        >
          <div className={styles.wrap}>
            <div className={styles.sectionIntro}>
              <div>
                <span className={styles.label}>Como trabalhamos</span>
                <h2 id="approach-title">{differentials.title}</h2>
              </div>
              <p>{differentials.description}</p>
            </div>
            <div className={styles.differences}>
              {[
                {
                  title: "Mapa do processo",
                  description:
                    "Entendemos as etapas, as pessoas envolvidas e as necessidades do projeto.",
                },
                {
                  title: "Protótipo",
                  description:
                    "Apresentamos uma proposta visual para conversar sobre o caminho antes da construção.",
                },
                {
                  title: "Entrega validada e documentada",
                  description:
                    "Validamos o que foi desenvolvido e documentamos a solução entregue.",
                },
              ].map(({ title, description }) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {faq.items.length > 0 && (
        <section className={styles.faq} id="faq" aria-labelledby="faq-title">
          <div className={`${styles.wrap} ${styles.faqLayout}`}>
            <h2 id="faq-title">{faq.title}</h2>
            <div className={styles.questions}>
              {faq.items.map(({ question, answer }) => (
                <details key={question}>
                  <summary>
                    {question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
              {[
                {
                  question: "Como funciona a implantação?",
                  answer:
                    "A implantação é planejada conforme a solução, as ferramentas utilizadas e o escopo acordado na proposta.",
                },
                {
                  question: "Como funciona a manutenção?",
                  answer:
                    "A necessidade de manutenção e o acompanhamento após a entrega são definidos na proposta, de acordo com o projeto.",
                },
                {
                  question: "O que recebo ao final do projeto?",
                  answer:
                    "A proposta detalha o que será entregue, a documentação e as condições de acesso e propriedade dos materiais.",
                },
              ]
                .filter(
                  (item) =>
                    !faq.items.some(
                      (existing) => existing.question === item.question,
                    ),
                )
                .map((item) => (
                  <details key={item.question}>
                    <summary>
                      {item.question}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
            </div>
          </div>
        </section>
      )}

      <section className={styles.finish} aria-labelledby="contact-title">
        <div className={`${styles.wrap} ${styles.finishInner}`}>
          <div>
            <h2 id="contact-title">
              Como seria uma solução para a sua empresa?
            </h2>
            <p>
              Conte o que você precisa. Podemos marcar uma conversa e apresentar
              uma prévia do que faria sentido para o seu projeto.
            </p>
          </div>
          <Link href="/orcamento" className={styles.primary}>
            Conte seu projeto <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
