import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  ChartNoAxesCombined,
  Database,
  Network,
  PanelsTopLeft,
  Sparkles,
  Workflow,
} from "lucide-react";
import { DemoShowcase } from "@/components/site/demo-showcase";
import { ProblemSelector } from "@/components/site/problem-selector";
import { IntegrationNetwork } from "@/components/site/integration-network";
import {
  getContent,
  getPublicServices,
  getPublicSettings,
} from "@/lib/server/public";
import { defaultContent } from "@/lib/server/defaults";
import { pageMetadata } from "@/lib/seo";
import styles from "./home.module.css";

const editorialHero = {
  eyebrow: "Desenvolvimento sob medida",
  title: "Sites e sistemas que acompanham seu negócio.",
  description:
    "Criamos sites para conquistar clientes, sistemas para organizar a operação e automações para liberar tempo da sua equipe.",
  primaryCta: "Conte seu projeto",
  secondaryCta: "Veja as demonstrações",
};

const previousHero = defaultContent.hero as typeof editorialHero;
const serviceIcons: Record<string, typeof Braces> = {
  sites: PanelsTopLeft,
  software: Braces,
  "automacao-de-processos": Workflow,
  "automacao-de-dados": Database,
  "dados-e-bi": ChartNoAxesCombined,
  integracoes: Network,
  "inteligencia-artificial": Sparkles,
};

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
  const [hero, solutions, differentials, faq, services] = await Promise.all([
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
    getPublicServices(),
  ]);

  function heroText(field: keyof typeof editorialHero) {
    return hero[field] === previousHero[field]
      ? editorialHero[field]
      : hero[field];
  }

  const featured = services.filter((service) => service.featured).slice(0, 6);
  const customSecondary =
    heroText("secondaryCta") !== editorialHero.secondaryCta;
  const { exemplo } = await searchParams;
  const example = typeof exemplo === "string" ? exemplo : undefined;

  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.wrap}>
          <div className={styles.heroCopy}>
            <span className={styles.heroLabel}>{heroText("eyebrow")}</span>
            <h1 id="home-title">
              {heroText("title") === editorialHero.title ? (
                <>
                  Sites e sistemas
                  <br className={styles.heroBreak} /> que acompanham{" "}
                  <em>seu negócio.</em>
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
          <figure className={styles.product}>
            <Image
              src="/showcase/estudio-produto.webp"
              alt="Painel de indicadores em um monitor e lista de ordens de serviço em um celular"
              width={1350}
              height={780}
              sizes="(max-width: 750px) 94vw, 1120px"
              loading="eager"
              fetchPriority="high"
              className={styles.cover}
            />
          </figure>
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
                Veja o que podemos
                <br /> criar para sua empresa.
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
        <div className={styles.wrap}>
          <div className={styles.caseCopy}>
            <span className={styles.label}>Integrações sob medida</span>
            <h2 id="case-title">
              Dados, automação e IA.
              <br /> Tudo conectado.
            </h2>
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
              <Link href="/projetos" className={styles.inlineLink}>
                Conheça a plataforma <ArrowUpRight size={17} />
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {featured.length > 0 && (
        <section
          className={styles.section}
          id="servicos"
          aria-labelledby="service-title"
        >
          <div className={styles.wrap}>
            <div className={styles.sectionIntro}>
              <div>
                <span className={styles.label}>Serviços</span>
                <h2 id="service-title">
                  Do primeiro site à operação integrada.
                </h2>
              </div>
              <Link href="/servicos" className={styles.inlineLink}>
                Ver todos os serviços <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className={styles.services}>
              {featured.map((service) => {
                const Icon = serviceIcons[service.slug] ?? Braces;
                return (
                  <Link
                    key={service.id}
                    href={`/servicos/${service.slug}`}
                    className={styles.service}
                  >
                    <span>
                      <Icon strokeWidth={1.6} size={22} />
                      <ArrowUpRight size={17} />
                    </span>
                    <h3>{service.name}</h3>
                    <p>{service.summary}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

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
          <ProblemSelector items={solutions.items} />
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
              {differentials.items.map(({ title, description }) => (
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
