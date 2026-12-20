"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChartColumn,
  Check,
  ClipboardList,
  Database,
  Globe2,
  Inbox,
  PanelTop,
  Workflow,
} from "lucide-react";
import styles from "./service-carousel.module.css";

const services = [
  {
    title: "Sites e sistemas",
    problem: "Os pedidos chegam por vários canais e se perdem nas conversas?",
    delivery:
      "Um site com formulário ligado a um sistema que organiza os pedidos por status.",
    href: "/servicos",
    cta: "Conhecer sites e sistemas",
    icon: Globe2,
  },
  {
    title: "Automação e integrações",
    problem: "Sua equipe copia os mesmos dados de uma ferramenta para outra?",
    delivery:
      "Um fluxo que confere os dados do formulário, registra o pedido e avisa a equipe.",
    href: "/automacao",
    cta: "Explorar automações",
    icon: Workflow,
  },
  {
    title: "Dados e IA",
    problem:
      "Você precisa abrir várias planilhas para saber como vão as vendas?",
    delivery:
      "Um painel que reúne os arquivos e mostra as vendas por período e canal.",
    href: "/dados",
    cta: "Ver soluções de dados e IA",
    icon: ChartColumn,
  },
];

function ServicePreview({ href }: { href: string }) {
  if (href === "/servicos")
    return (
      <div className={styles.browser}>
        <span>
          <PanelTop size={16} /> Solicitar orçamento
        </span>
        <div>
          <i />
          <i />
          <b>Enviar pedido</b>
        </div>
      </div>
    );
  if (href === "/automacao")
    return (
      <div className={styles.flow}>
        <ClipboardList />
        <i />
        <Database />
        <i />
        <Inbox />
        <span>
          <Check size={13} /> Equipe avisada
        </span>
      </div>
    );
  return (
    <div className={styles.chart}>
      <span>Vendas por mês</span>
      <div>
        {[35, 54, 43, 71, 55, 86, 77, 98].map((value) => (
          <i key={value} style={{ height: value + "%" }} />
        ))}
      </div>
    </div>
  );
}

const serviceAt = (position: number) =>
  services[((position % services.length) + services.length) % services.length];

export function ServiceCarousel() {
  const [position, setPosition] = useState(1);
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = serviceAt(position);
  const controls = useRef<HTMLDivElement>(null);

  function advance(direction: number) {
    setPosition((index) => index + direction);
  }

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-label="Serviços da Vieira Systems"
      aria-roledescription="carrossel"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        if (!controls.current?.contains(event.target as Node)) {
          controls.current
            ?.querySelectorAll("button")
            [direction === 1 ? 1 : 0].focus({ preventScroll: true });
        }
        advance(direction);
      }}
    >
      <div
        className={styles.stage}
        onTouchStart={(event) => {
          const point = event.touches[0];
          start.current =
            event.touches.length === 1
              ? { x: point.clientX, y: point.clientY }
              : null;
        }}
        onTouchCancel={() => {
          start.current = null;
        }}
        onTouchEnd={(event) => {
          if (!start.current) return;
          const point = event.changedTouches[0];
          const dx = point.clientX - start.current.x;
          const dy = point.clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4)
            advance(dx < 0 ? 1 : -1);
        }}
      >
        {/* The two offstage slots let a card enter from either edge without crossing the center. */}
        {[-2, -1, 0, 1, 2].map((offset) => {
          const index = position + offset;
          const service = serviceAt(index);
          const Icon = service.icon;
          return (
            <article
              key={index}
              data-position={offset}
              inert={Math.abs(offset) > 1}
              className={styles.card}
            >
              <div className={styles.art} aria-hidden="true">
                <ServicePreview href={service.href} />
              </div>
              <div className={styles.copy}>
                <h3>
                  <Icon size={21} aria-hidden="true" />
                  {service.title}
                </h3>
                <p>{service.problem}</p>
                <p>{service.delivery}</p>
                <Link href={service.href} className={styles.cta}>
                  {service.cta}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <div className={styles.controls} ref={controls}>
        <button type="button" onClick={() => advance(-1)}>
          <ArrowLeft size={17} />
          Anterior
        </button>
        <span aria-live="polite" aria-atomic="true">
          <span className="sr-only">{current.title}, </span>
          {services.indexOf(current) + 1} de {services.length}
        </span>
        <button type="button" onClick={() => advance(1)}>
          Próximo
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
