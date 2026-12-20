import styles from "./public-content.module.css";

export function isLegacyPlatformCover(slug: string, cover?: string) {
  return (
    slug === "plataforma-vieira-systems" &&
    cover?.endsWith("/projects/plataforma-vieira-systems.webp")
  );
}

export function PlatformFlow() {
  return (
    <div className={styles.projectFlow}>
      <strong>Plataforma Vieira Systems</strong>
      <ol>
        <li>Formulário de orçamento</li>
        <li>Registro do pedido</li>
        <li>Painel de acompanhamento</li>
      </ol>
    </div>
  );
}
