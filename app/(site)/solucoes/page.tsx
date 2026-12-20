import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  getLandingContent,
  landingMetadata,
} from "@/components/site/content-landing";
import { ProblemSelector } from "@/components/site/problem-selector";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbSchema, getSiteOrigin } from "@/lib/seo";
import { servicePages } from "@/lib/site-content";
import styles from "@/components/site/public-content.module.css";

const scenarios = [
  {
    title: "Um pedido fica sem resposta",
    need: "Site",
    description:
      "Se os dados chegam em mensagens soltas, vale definir o que precisa vir em todo pedido e quem fica responsável pela resposta.",
  },
  {
    title: "Ninguém sabe em que etapa está o serviço",
    need: "Sistema",
    description:
      "Quando atendimento e execução trabalham em lugares separados, o primeiro passo é combinar quais status importam e quem atualiza cada um.",
  },
  {
    title: "A mesma tarefa se repete todo dia",
    need: "Automação de processos",
    description:
      "Identifique o que dispara a tarefa, o que sempre segue a mesma regra e quais exceções ainda precisam de uma pessoa.",
  },
  {
    title: "Cada planilha mostra um número diferente",
    need: "Automação de dados",
    description:
      "Antes de reunir os arquivos, vale definir a fonte de cada número e como lidar com linhas incompletas ou repetidas.",
  },
  {
    title: "As respostas se perdem nos manuais",
    need: "Inteligência artificial",
    description:
      "Quando as orientações mudam, a equipe precisa localizar a versão correta e revisar qualquer sugestão antes de responder.",
  },
];

export function generateMetadata() {
  return landingMetadata("solucoes");
}

export default async function SolutionsPage() {
  const [origin, content] = await Promise.all([
    getSiteOrigin(),
    getLandingContent("solucoes"),
  ]);
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(origin, [
          { name: "Início", path: "/" },
          { name: "Soluções", path: "/solucoes" },
        ])}
      />
      <section
        className={`page-wrap ${styles.directPage}`}
        aria-labelledby="solucoes-title"
      >
        <nav className="breadcrumb" aria-label="Você está em">
          <Link href="/">Início</Link>
          <span aria-hidden="true">/</span>
          <span>Soluções</span>
        </nav>
        <header className={styles.directIntro}>
          <h1 id="solucoes-title">
            {content.title === servicePages.solucoes.title
              ? "O que está travando seu trabalho?"
              : content.title}
          </h1>
          <p>
            {content.description === servicePages.solucoes.description
              ? "Escolha uma situação parecida com a da sua empresa para ver por onde eu começaria a investigar."
              : content.description}
          </p>
        </header>
        <ProblemSelector items={scenarios} resultHeading="h2" />
        <div className={styles.directActions}>
          <Link href="/servicos" className="text-link">
            Ver o que eu entrego <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/?exemplo=sistemas#demonstracoes" className="text-link">
            Testar a Oficina Norte <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
