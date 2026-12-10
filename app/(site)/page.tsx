import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Check,
  FileSpreadsheet,
  Globe2,
  Workflow,
  Wrench,
} from "lucide-react";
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

const services = [
  {
    title: "Sites e sistemas",
    description:
      "Receba pedidos e organize a operação em ferramentas feitas para sua empresa.",
    href: "/servicos",
    icon: Globe2,
  },
  {
    title: "Automação e integrações",
    description: "Conecte as ferramentas e reduza tarefas repetitivas.",
    href: "/automacao",
    icon: Workflow,
  },
  {
    title: "Dados e IA",
    description: "Acompanhe indicadores e encontre informações para decidir.",
    href: "/dados",
    icon: BarChart3,
  },
];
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
          <div className={styles.heroArtwork} aria-hidden="true">
            <Image
              src="/showcase/estrutura-cobalto.webp"
              alt=""
              fill
              sizes="(max-width: 800px) 100vw, 67vw"
              fetchPriority="high"
              loading="eager"
            />
          </div>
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
            <p className={styles.heroDescription}>{heroText("description")}</p>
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
          <div className={styles.heroProduct}>
            <OficinaPreview compact />
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.work}`}
        id="projetos-em-destaque"
        aria-labelledby="work-title"
      >
        <div className={styles.wrap}>
          <div className={styles.sectionIntro}>
            <div>
              <span className={styles.label}>Projetos em destaque</span>
              <h2 id="work-title">Da ideia à tela.</h2>
            </div>
            <Link href="/projetos" className={styles.inlineLink}>
              Ver portfólio <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className={styles.workGrid}>
            <Link
              href="/?exemplo=sites#demonstracoes"
              className={`${styles.workCard} ${styles.workFeature}`}
            >
              <div className={styles.workVisual}>
                <Image
                  src="/showcase/casa-linha.webp"
                  alt=""
                  fill
                  sizes="(max-width: 720px) 92vw, (max-width: 1290px) 53vw, 694px"
                />
              </div>
              <div className={styles.workMeta}>
                <div>
                  <span>Site sob medida · Demonstração</span>
                  <h3>Casa Linha</h3>
                  <p>
                    Um portfólio de arquitetura que recebe pedidos de orçamento.
                  </p>
                </div>
                <span className={styles.workArrow} aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </Link>
            <Link
              href="/?exemplo=sistemas#demonstracoes"
              className={styles.workCard}
            >
              <div
                className={`${styles.workVisual} ${styles.orderVisual}`}
                aria-hidden="true"
              >
                <div className={styles.orderSample}>
                  <Wrench size={16} /> <strong>OS #0182</strong>
                  <span>
                    <Check size={13} /> Pronta para entrega
                  </span>
                </div>
              </div>
              <div className={styles.workMeta}>
                <div>
                  <span>Sistema sob medida · Demonstração</span>
                  <h3>Oficina Norte</h3>
                  <p>Do histórico do veículo à ordem de serviço em PDF.</p>
                </div>
                <span className={styles.workArrow} aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </Link>
            <Link
              href="/?exemplo=dados#demonstracoes"
              className={styles.workCard}
            >
              <div
                className={`${styles.workVisual} ${styles.reportVisual}`}
                aria-hidden="true"
              >
                <div className={styles.reportSample}>
                  <FileSpreadsheet size={17} /> <strong>relatorio.xlsx</strong>
                  <div className={styles.reportBars}>
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
              <div className={styles.workMeta}>
                <div>
                  <span>Dados e automação · Demonstração</span>
                  <h3>Relatórios em um painel</h3>
                  <p>Do arquivo recebido ao indicador atualizado.</p>
                </div>
                <span className={styles.workArrow} aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.demoSection}`}
        id="demonstracoes"
        aria-labelledby="demo-title"
      >
        <div className={styles.wrap}>
          <div className={styles.sectionIntro}>
            <div>
              <h2 id="demo-title">Experimente antes de conversar.</h2>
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
            <h2 id="case-title">Um pedido. Quatro etapas conectadas.</h2>
            <p>
              Conectamos o que sua empresa já usa para que os dados certos
              cheguem a quem precisa e as tarefas repetitivas rodem sozinhas.
            </p>
          </div>
          <div className={styles.caseImage}>
            <IntegrationNetwork />
            <div className={styles.caseCaption}>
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
            </div>
          </div>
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
            {services.map(({ title, description, href, icon: Icon }) => (
              <Link key={href} href={href} className={styles.service}>
                <span className={styles.serviceIcon}>
                  <Icon size={21} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <ArrowUpRight className={styles.serviceArrow} size={19} />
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
