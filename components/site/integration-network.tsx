"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BellRing,
  Check,
  CircleCheck,
  Inbox,
  LayoutDashboard,
  MousePointer2,
  Tag,
  Wrench,
} from "lucide-react";
import styles from "./integration-network.module.css";

const stages = [
  {
    title: "Pedido recebido",
    detail:
      "O formulário do site recebe o relato sobre os freios e cria o pedido #0248.",
    icon: Inbox,
  },
  {
    title: "Assunto identificado",
    detail:
      "A automação lê o relato do formulário e adiciona a etiqueta Orçamento de oficina ao pedido.",
    icon: Tag,
  },
  {
    title: "Equipe avisada",
    detail:
      "O pedido classificado vira um resumo com número e assunto para um aviso simulado por e-mail.",
    icon: BellRing,
  },
  {
    title: "Painel atualizado",
    detail:
      "O painel recebe o pedido classificado e mostra o registro na fila de atendimento com o status Novo.",
    icon: LayoutDashboard,
  },
];

export function IntegrationNetwork() {
  const timeline = useRef<HTMLOListElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const list = timeline.current;
    if (!list) return;
    const guided = window.matchMedia(
      "(min-width: 901px) and (min-height: 690px) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    function measure() {
      frame = 0;
      if (!guided.matches || !list) return;
      const rect = list.getBoundingClientRect();
      const progress = (window.innerHeight * 0.54 - rect.top) / rect.height;
      setStep(
        Math.min(
          stages.length - 1,
          Math.max(0, Math.floor(progress * stages.length)),
        ),
      );
    }
    function schedule() {
      if (!frame && guided.matches) frame = requestAnimationFrame(measure);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    guided.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      guided.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div className={styles.layout}>
      <div className={styles.story}>
        <h2 id="case-title">Do formulário ao painel da oficina</h2>
        <p className={styles.intro}>
          Acompanhe um pedido fictício de revisão de freios. O aviso por e-mail
          é simulado.
        </p>
        <ol
          className={styles.timeline}
          ref={timeline}
          aria-label="Etapas da automação"
        >
          {stages.map(({ title, detail, icon: Icon }, index) => (
            <li key={title} data-complete={index < step}>
              <button
                type="button"
                aria-pressed={index === step}
                aria-controls="oficina-simulacao"
                onClick={() => setStep(index)}
              >
                <span className={styles.marker}>
                  {index < step ? <Check size={18} /> : <Icon size={18} />}
                </span>
                <span>
                  <strong>{title}</strong>
                  <span className={styles.detail}>{detail}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.preview}>
        <div className={styles.window} id="oficina-simulacao">
          <div className={styles.toolbar}>
            <strong>
              <Wrench size={17} />
              Oficina Norte
            </strong>
            <span>Simulação · Dados fictícios</span>
          </div>
          <div className={styles.progress} aria-hidden="true">
            {stages.map(({ title }, index) => (
              <i key={title} data-filled={index <= step} />
            ))}
          </div>
          <div
            className={styles.canvas}
            data-step={step}
            aria-live="polite"
            aria-atomic="true"
          >
            <div className={styles.heading}>
              <span>Etapa {step + 1} de 4</span>
              <strong>{stages[step].title}</strong>
              <p className={styles.mobileDetail}>{stages[step].detail}</p>
            </div>
            <div className={styles.ticket}>
              <div className={styles.source}>
                {step === 3 ? (
                  <>
                    <LayoutDashboard size={17} />
                    Painel de atendimento
                  </>
                ) : (
                  <>
                    <Inbox size={17} />
                    Formulário do site
                  </>
                )}
              </div>
              <div className={styles.row}>
                <strong>Pedido #0248</strong>
                {step === 3 && <span className={styles.status}>Novo</span>}
              </div>
              <p>Preciso revisar os freios</p>
              {step >= 1 && (
                <span className={styles.tag}>
                  <Tag size={14} />
                  Orçamento de oficina
                </span>
              )}
            </div>
            {step >= 2 && (
              <div className={styles.notice}>
                <CircleCheck size={18} />
                <strong>Aviso simulado enviado à equipe</strong>
                <span className={styles.noticeChannel}>
                  Canal de exemplo: e-mail
                </span>
              </div>
            )}
            <MousePointer2
              aria-hidden="true"
              className={styles.cursor}
              size={25}
              fill="#194eb4"
            />
          </div>
          <Link
            className={styles.order}
            href="/?exemplo=sistemas#demonstracoes"
          >
            Ver a ordem de serviço <ArrowUpRight size={16} />
          </Link>
        </div>
        <Link
          href="/projetos/plataforma-vieira-systems"
          className={styles.caseLink}
        >
          Ver como o site recebe pedidos <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}
