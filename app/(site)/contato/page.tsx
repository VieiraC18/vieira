import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/site/json-ld";
import { getContent, getPublicSettings } from "@/lib/server/public";
import { defaultContact } from "@/lib/site-content";
import { defaultContent } from "@/lib/server/defaults";
import { emailUrl, safeWebUrl, whatsappUrl } from "@/lib/public-links";
import { breadcrumbSchema, getSiteOrigin, pageMetadata } from "@/lib/seo";
import styles from "@/components/site/public-content.module.css";

export async function generateMetadata() {
  const content = await getContent("contact", defaultContact);
  return pageMetadata({
    title: "Contato",
    description: content.description,
    path: "/contato",
  });
}

export default async function ContactPage() {
  const [settings, origin, content] = await Promise.all([
    getPublicSettings(),
    getSiteOrigin(),
    getContent("contact", defaultContact),
  ]);
  const initialContact = defaultContent.contact as typeof defaultContact;
  const description = [
    defaultContact.description,
    initialContact.description,
  ].includes(content.description)
    ? "Me conte como o trabalho acontece hoje e o que você quer resolver."
    : content.description;
  const whatsapp = whatsappUrl(settings.whatsapp);
  const email = emailUrl(settings.email);
  const socials = [
    ["Instagram", settings.instagram],
    ["LinkedIn", settings.linkedin],
    ["GitHub", settings.github],
  ].flatMap(([name, value]) => {
    const href = safeWebUrl(value);
    return href ? [{ name, href }] : [];
  });
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(origin, [
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato" },
        ])}
      />
      <section
        className={`page-wrap ${styles.directPage}`}
        aria-labelledby="contato-title"
      >
        <nav className="breadcrumb" aria-label="Você está em">
          <Link href="/">Início</Link>
          <span aria-hidden="true">/</span>
          <span>Contato</span>
        </nav>
        <header className={styles.directIntro}>
          <h1 id="contato-title">Fale com Caio Vieira</h1>
          <p>{description}</p>
        </header>
        <ul className={styles.contactChannels}>
          {whatsapp && (
            <li>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={21} aria-hidden="true" />
                <span>
                  <strong>WhatsApp</strong>
                  <small>Conversar no WhatsApp</small>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          )}
          {email && (
            <li>
              <a href={email}>
                <Mail size={21} aria-hidden="true" />
                <span>
                  <strong>E-mail</strong>
                  <small>{settings.email}</small>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          )}
        </ul>
        <div className={styles.directActions}>
          <Link href="/orcamento" className="button button-primary">
            Pedir orçamento <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {socials.map(({ name, href }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              {name} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
