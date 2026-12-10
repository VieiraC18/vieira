"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  AudioLines,
  BrainCircuit,
  ChartNoAxesCombined,
  Check,
  Database,
  Pause,
  Play,
  Workflow,
} from "lucide-react";
import s from "./integration-network.module.css";

const stages = [
  {
    label: "Dados",
    icon: Database,
    example: "sistemas",
    action: "Pedido recebido",
    detail: "O formulário envia os dados do pedido ao sistema.",
    route: "M 187 150 C 333 150 330 215 500 215",
  },
  {
    label: "IA aplicada",
    icon: BrainCircuit,
    example: "ia",
    action: "Assunto identificado",
    detail:
      "A IA identifica uma solicitação de orçamento e sugere a categoria.",
    route: "M 500 215 C 680 215 650 150 813 150",
  },
  {
    label: "Automação",
    icon: Workflow,
    example: "automacoes",
    action: "Equipe notificada",
    detail: "A regra encaminha o orçamento para a equipe comercial.",
    route: "M 500 215 C 325 215 340 365 187 365",
  },
  {
    label: "Painel de dados",
    icon: ChartNoAxesCombined,
    example: "dados",
    action: "Indicador atualizado",
    detail: "O painel registra mais uma oportunidade de venda.",
    route: "M 500 215 C 686 215 640 365 813 365",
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
    const respectPreference = () => {
      setReducedMotion(preference.matches);
    };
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
  const Control = reducedMotion || !playing ? Play : Pause;

  return (
    <div ref={root} className={s.network} data-running={running}>
      <div className={s.stage}>
        <Image
          src="/showcase/reator-digital.webp"
          alt=""
          fill
          sizes="(max-width: 1430px) 91vw, 1280px"
        />
        <div className={s.energy} aria-hidden="true">
          <i className={s.orbit} />
          <i className={s.orbit} />
          <i className={s.orbit} />
          <i className={s.flare} />
        </div>
        <svg
          className={s.traces}
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {stages.map(({ route }, i) => (
            <g key={route} data-selected={i === step}>
              <path d={route} className={s.wire} />
              {i === step && (
                <>
                  <path d={route} pathLength="100" className={s.trail} />
                  <path d={route} pathLength="100" className={s.packet} />
                </>
              )}
            </g>
          ))}
        </svg>
        <div className={s.nodes} role="group" aria-label="Etapas da integração">
          {stages.map(({ label, icon: Icon, action }, i) => (
            <button
              type="button"
              key={label}
              className={s.node}
              aria-pressed={step === i}
              onClick={() => {
                setStep(i);
                setPlaying(false);
              }}
            >
              <span className={s.nodeHead}>
                <Icon size={17} />
                {label}
              </span>
              <span className={s.nodeBody} aria-hidden="true">
                {i === 0 ? (
                  <>
                    <span>Pedido</span>
                    <b>#0248</b>
                  </>
                ) : i === 1 ? (
                  <>
                    <AudioLines size={16} />
                    <span>Orçamento</span>
                    <b>#0248</b>
                  </>
                ) : i === 2 ? (
                  <>
                    <Check size={15} />
                    <span>Comercial</span>
                    <b>#0248</b>
                  </>
                ) : (
                  <>
                    <span className={s.bars}>
                      {[33, 52, 39, 68, 55, 84, 100].map((n) => (
                        <i key={n} style={{ height: n + "%" }} />
                      ))}
                    </span>
                    <b>{step === 3 ? "+1" : "—"}</b>
                  </>
                )}
              </span>
              <span className="sr-only">{action}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={s.console}>
        <button
          type="button"
          className={s.control}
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
          <Control size={18} />
        </button>
        <div className={s.readout} aria-live={running ? "off" : "polite"}>
          <small>Pedido #0248 · Simulação · {step + 1} de 4</small>
          <strong>{stages[step].action}</strong>
          <p>{stages[step].detail}</p>
        </div>
        <Link className={s.link} href="/?exemplo=sistemas#demonstracoes">
          Ver a ordem de serviço <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className={s.progress} aria-hidden="true">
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
