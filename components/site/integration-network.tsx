"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  FileText,
  Pause,
  Play,
  Workflow,
} from "lucide-react";
import styles from "./integration-network.module.css";

const stages = [
  {
    label: "Dados",
    icon: FileText,
    action: "Pedido recebido",
    result: "#0248 · Novo pedido",
    detail: "O formulário envia os dados do pedido ao sistema.",
  },
  {
    label: "IA aplicada",
    icon: BrainCircuit,
    action: "Assunto identificado",
    result: "#0248 · Orçamento",
    detail:
      "A IA identifica uma solicitação de orçamento e sugere a categoria.",
  },
  {
    label: "Automação",
    icon: Workflow,
    action: "Equipe notificada",
    result: "#0248 · Comercial",
    detail: "A regra encaminha o orçamento para a equipe comercial.",
  },
  {
    label: "Painel de dados",
    icon: ChartNoAxesCombined,
    action: "Indicador atualizado",
    result: "#0248 · +1 oportunidade",
    detail: "O painel registra mais uma oportunidade de venda.",
  },
];

export function IntegrationNetwork() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (!root.current) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const respectPreference = () => setReducedMotion(preference.matches);
    respectPreference();
    let onscreen = false;
    const sync = () => setVisible(onscreen && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        onscreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(root.current);
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener("change", respectPreference);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      preference.removeEventListener("change", respectPreference);
    };
  }, []);

  const running = visible && playing && !reducedMotion;
  const Control = reducedMotion ? ArrowRight : playing ? Pause : Play;

  return (
    <div ref={root} className={styles.network} data-running={running}>
      <div className={styles.stage}>
        <p className={styles.reference}>
          <span>Fluxo demonstrativo</span>
          <strong>Pedido #0248</strong>
        </p>
        <ol className={styles.nodes} aria-label="Etapas da integração">
          {stages.map(({ label, icon: Icon, action, result }, index) => (
            <li key={label} data-complete={index < step}>
              <button
                type="button"
                className={styles.node}
                aria-pressed={step === index}
                onClick={() => {
                  setStep(index);
                  setPlaying(false);
                }}
              >
                <span className={styles.nodeLabel}>
                  <Icon size={17} aria-hidden="true" /> {label}
                </span>
                <strong>{action}</strong>
                <small>{result}</small>
              </button>
              {index < stages.length - 1 && (
                <span className={styles.connector} aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.console}>
        <button
          type="button"
          className={styles.control}
          onClick={() => {
            if (reducedMotion)
              setStep((current) => (current + 1) % stages.length);
            else setPlaying((current) => !current);
          }}
          aria-label={
            reducedMotion
              ? "Próxima etapa"
              : playing
                ? "Pausar fluxo"
                : "Reproduzir fluxo"
          }
        >
          <Control size={18} aria-hidden="true" />
        </button>
        <div className={styles.readout} aria-live={running ? "off" : "polite"}>
          <small>
            Etapa {step + 1} de {stages.length}
          </small>
          <strong>{stages[step].action}</strong>
          <p>{stages[step].detail}</p>
        </div>
        <Link className={styles.link} href="/?exemplo=sistemas#demonstracoes">
          Ver a ordem de serviço <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.progress} aria-hidden="true">
        <span
          key={step}
          onAnimationIteration={() => {
            if (running) setStep((current) => (current + 1) % stages.length);
          }}
        />
      </div>
    </div>
  );
}
