import { getPublicSettings } from "@/lib/server/public";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { QuoteWizard } from "@/components/site/quote-wizard";
export const generateMetadata = () =>
  pageMetadata({
    title: "Conte seu projeto",
    description:
      "Conte como funciona o processo que você quer melhorar. A VIEIRA SYSTEMS ajuda a identificar o próximo passo.",
    path: "/orcamento",
  });
export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ necessidade?: string; exemplo?: string }>;
}) {
  const [settings, params] = await Promise.all([
    getPublicSettings(),
    searchParams,
  ]);
  return (
    <section className="quote-page">
      <div className="page-wrap">
        <div className="quote-layout">
          <div className="quote-side">
            <span className="eyebrow">VIEIRA SYSTEMS · PROJETOS</span>
            <h1>O próximo passo é entender o cenário.</h1>
            <p>
              Não precisa chegar com uma solução pronta. Conte como o trabalho
              acontece hoje e nós ajudamos a descobrir o que pode melhorar.
            </p>
            <div className="quote-side-points">
              <span>
                <i /> Uma conversa começa pelo seu processo.
              </span>
              <span>
                <i /> Suas informações não viram uma proposta automática.
              </span>
              <span>
                <i /> A tecnologia é definida depois do diagnóstico.
              </span>
            </div>
          </div>
          <QuoteWizard
            initialNeed={
              typeof params.necessidade === "string" ? params.necessidade : ""
            }
            initialExample={
              typeof params.exemplo === "string" ? params.exemplo : ""
            }
            whatsapp={settings.whatsapp}
          />
        </div>
        <div className="quote-foot">
          <ShieldCheck size={14} /> Seus dados são utilizados apenas para dar
          retorno sobre este pedido.
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
        </div>
      </div>
    </section>
  );
}
