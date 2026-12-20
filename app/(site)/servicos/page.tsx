import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  getLandingContent,
  landingMetadata,
} from "@/components/site/content-landing";
import { JsonLd } from "@/components/site/json-ld";
import { getPublicServices } from "@/lib/server/public";
import { breadcrumbSchema, getSiteOrigin } from "@/lib/seo";
import { servicePages } from "@/lib/site-content";
import styles from "@/components/site/public-content.module.css";

const offers = [
  {
    title: "Pedidos que chegam espalhados no WhatsApp",
    delivery:
      "Crio um site com formulário para reunir os dados de cada pedido, com WhatsApp como opção de conversa.",
    link: "Sites e portais sob medida",
    slug: "sites",
    fallback: "/solucoes",
  },
  {
    title: "Ordens de serviço perdidas na planilha",
    delivery:
      "Crio um sistema com histórico, status por etapa, checklist e PDF para acompanhar cada atendimento.",
    link: "Desenvolvimento de software",
    slug: "software",
    fallback: "/?exemplo=sistemas#demonstracoes",
  },
  {
    title: "Dados que a equipe digita duas vezes",
    delivery:
      "Automatizo conferências, encaminhamentos e trocas de informação entre as ferramentas compatíveis com a sua operação.",
    link: "Automação de processos",
    slug: "automacao-de-processos",
    fallback: "/automacao",
  },
  {
    title: "Relatórios montados de novo toda semana",
    delivery:
      "Reúno planilhas e outras fontes em um painel com filtros e dados atualizados a partir dos arquivos conferidos.",
    link: "Dados e Business Intelligence",
    slug: "dados-e-bi",
    fallback: "/dados",
  },
  {
    title: "Respostas que dependem de procurar em vários documentos",
    delivery:
      "Crio assistentes que consultam materiais internos, citam o trecho usado e deixam a resposta para revisão da equipe.",
    link: "Inteligência artificial",
    slug: "inteligencia-artificial",
    fallback: "/inteligencia-artificial",
  },
];

export function generateMetadata() {
  return landingMetadata("servicos");
}

export default async function ServicesPage() {
  const [services, origin, content] = await Promise.all([
    getPublicServices(),
    getSiteOrigin(),
    getLandingContent("servicos"),
  ]);
  const additional = services.filter(
    (service) => !offers.some(({ slug }) => slug === service.slug),
  );
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(origin, [
          { name: "Início", path: "/" },
          { name: "Serviços", path: "/servicos" },
        ])}
      />
      <section
        className={`page-wrap ${styles.directPage}`}
        aria-labelledby="servicos-title"
      >
        <nav className="breadcrumb" aria-label="Você está em">
          <Link href="/">Início</Link>
          <span aria-hidden="true">/</span>
          <span>Serviços</span>
        </nav>
        <header className={styles.directIntro}>
          <h1 id="servicos-title">
            {content.title === servicePages.servicos.title
              ? "Serviços sob medida"
              : content.title}
          </h1>
          <p>
            {content.description === servicePages.servicos.description
              ? "Veja o que eu construo para organizar pedidos, acompanhar serviços e reduzir tarefas manuais."
              : content.description}
          </p>
        </header>
        <ul className={styles.offerList}>
          {offers.map(({ title, delivery, link, slug, fallback }) => {
            const service = services.find((item) => item.slug === slug);
            return (
              <li key={slug}>
                <h2>{title}</h2>
                <div>
                  <p>{delivery}</p>
                  <Link
                    className="text-link"
                    href={service ? `/servicos/${slug}` : fallback}
                  >
                    {service?.name ?? link}{" "}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
        {additional.length > 0 && (
          <section
            className={styles.additionalOffers}
            aria-labelledby="tambem-faco"
          >
            <h2 id="tambem-faco">Também faço</h2>
            <ul>
              {additional.map((service) => (
                <li key={service.id}>
                  <Link href={`/servicos/${service.slug}`}>{service.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className={styles.directActions}>
          <Link className="button button-primary" href="/orcamento">
            Pedir orçamento <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link className="text-link" href="/solucoes">
            Ver situações que atendo{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
