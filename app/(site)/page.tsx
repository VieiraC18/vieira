import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  FileSpreadsheet,
  Mail,
  MessageCircle,
  Wrench,
} from "lucide-react";
import { DemoShowcase } from "@/components/site/demo-showcase";
import { ProblemSelector } from "@/components/site/problem-selector";
import { ServiceCarousel } from "@/components/site/service-carousel";
import { IntegrationNetwork } from "@/components/site/integration-network";
import { OficinaSnapshot } from "@/components/site/oficina-preview";
import { getContent, getPublicSettings } from "@/lib/server/public";
import { defaultContent } from "@/lib/server/defaults";
import { pageMetadata } from "@/lib/seo";
import { emailUrl, whatsappUrl } from "@/lib/public-links";
import { oficina } from "@/lib/oficina-demo";
import styles from "./home.module.css";

const editorialHero = {
  title: "Sites, sistemas e automação para empresas",
  description:
    "Sou Caio Vieira. Eu desenvolvo sites que recebem pedidos, sistemas que acompanham serviços e automações que atualizam planilhas e painéis.",
  primaryCta: "Pedir orçamento",
};

const initialHero = defaultContent.hero as typeof editorialHero;
const previousHero = {
  title: "Sistemas e automações para tirar sua operação do improviso.",
  description:
    "Criamos sites que recebem pedidos, sistemas que organizam o trabalho e painéis que mostram o que precisa de atenção.",
  primaryCta: "Conversar sobre meu projeto",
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
  const [hero, solutions, differentials, faq, settings] = await Promise.all([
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
    getPublicSettings(),
  ]);

  function heroText(field: keyof typeof editorialHero) {
    return Object.is(hero[field], previousHero[field]) ||
      Object.is(hero[field], initialHero[field])
      ? editorialHero[field]
      : hero[field];
  }

  const whatsapp = whatsappUrl(settings.whatsapp);
  const email = emailUrl(settings.email);
  const { exemplo } = await searchParams;
  const example = typeof exemplo === "string" ? exemplo : undefined;

  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={`${styles.wrap} ${styles.heroLayout}`}>
          <div className={styles.heroCopy}>
            <h1 id="home-title">{heroText("title")}</h1>
            <p className={styles.heroDescription}>{heroText("description")}</p>
            <div className={styles.actions}>
              <Link href="/orcamento" className={styles.primary}>
                {heroText("primaryCta")} <ArrowUpRight size={17} />
              </Link>
              <Link href="#demonstracoes" className={styles.heroLink}>
                Ver demonstrações <ArrowDown size={16} aria-hidden="true" />
              </Link>
            </div>
            {(whatsapp || email) && (
              <div className={styles.heroContact} aria-label="Contato direto">
                {whatsapp && (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} aria-hidden="true" /> WhatsApp
                  </a>
                )}
                {email && (
                  <a href={email}>
                    <Mail size={16} aria-hidden="true" /> E-mail
                  </a>
                )}
              </div>
            )}
          </div>
          <div className={styles.heroProduct}>
            <OficinaSnapshot />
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
              <h2 id="work-title">Exemplos de projetos</h2>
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
                  <Wrench size={16} /> <strong>OS #{oficina.number}</strong>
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
              <h2 id="demo-title">Demonstrações interativas</h2>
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
          <IntegrationNetwork />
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
              <h2 id="service-title">Serviços</h2>
            </div>
            <Link href="/servicos" className={styles.inlineLink}>
              Ver todos os serviços <ArrowUpRight size={17} />
            </Link>
          </div>
          <ServiceCarousel />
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
                <h2 id="approach-title">Como eu trabalho</h2>
              </div>
              <p>Eu acompanho o projeto da primeira conversa à entrega.</p>
            </div>
            <div className={styles.differences}>
              {[
                {
                  title: "Mapa do processo",
                  description:
                    "Eu registro as etapas, os responsáveis e as informações que já circulam na empresa.",
                },
                {
                  title: "Protótipo",
                  description:
                    "Eu mostro as telas e o fluxo principal para você revisar antes da construção.",
                },
                {
                  title: "Entrega validada e documentada",
                  description:
                    "Eu testo os caminhos combinados com você e documento como usar o que foi entregue.",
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
            <h2 id="contact-title">Orçamento para seu projeto</h2>
            <p>
              Conte o que precisa resolver. Posso marcar uma conversa e mostrar
              como as primeiras telas ou etapas do projeto ficariam.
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
