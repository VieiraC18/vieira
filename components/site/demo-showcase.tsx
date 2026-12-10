"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Database,
  Globe,
  LayoutDashboard,
  Mail,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Workflow,
} from "lucide-react";
import styles from "./demo-showcase.module.css";
import { recordConversion } from "@/lib/conversion-events";

const demos = [
  {
    id: "sites",
    label: "Sites",
    icon: Globe,
    name: "Casa Linha",
    need: "Site",
    title: "Um site que abre conversas.",
    intro:
      "Um escritório de arquitetura mostra seus projetos e já recebe as informações para montar um orçamento.",
    steps: [
      {
        label: "Portfólio",
        detail:
          "A pessoa conhece o estúdio e vê um projeto antes de entrar em contato.",
      },
      {
        label: "Orçamento",
        detail:
          "O formulário reúne tipo de projeto, local e prazo, conforme a rotina do escritório.",
      },
      {
        label: "Confirmação",
        detail:
          "O visitante recebe uma confirmação e o escritório fica com o pedido organizado.",
      },
    ],
  },
  {
    id: "sistemas",
    label: "Sistemas",
    icon: LayoutDashboard,
    name: "Oficina Norte",
    need: "Sistema",
    title: "A equipe sabe o que fazer a seguir.",
    intro:
      "Um sistema sob medida acompanha cada ordem de serviço, da entrada do veículo à entrega.",
    steps: [
      {
        label: "Recepção",
        detail:
          "A ordem entra na fila com o serviço e o responsável definidos.",
      },
      {
        label: "Execução",
        detail: "O status muda no painel assim que o técnico começa o serviço.",
      },
      {
        label: "Entrega",
        detail: "A equipe de atendimento vê que o veículo pode ser retirado.",
      },
    ],
  },
  {
    id: "automacoes",
    label: "Automações",
    icon: Workflow,
    name: "Distribuidora Serra",
    need: "Automação de processos",
    title: "O pedido segue seu caminho sozinho.",
    intro:
      "Um fluxo conecta formulário, registro e atendimento para a equipe acompanhar cada pedido.",
    steps: [
      {
        label: "Receber",
        detail: "O formulário dispara o fluxo assim que chega um novo pedido.",
      },
      {
        label: "Validar",
        detail:
          "O fluxo confere os campos obrigatórios e registra o pedido uma única vez.",
      },
      {
        label: "Avisar",
        detail:
          "A equipe recebe uma notificação com o resumo e o número do pedido.",
      },
    ],
  },
  {
    id: "dados",
    label: "Dados e BI",
    icon: BarChart3,
    name: "Loja Horizonte",
    need: "Dashboard",
    title: "Os números respondem a uma pergunta.",
    intro:
      "Um painel reúne vendas de canais diferentes para comparar resultados e entender de onde veio a receita.",
    steps: [
      {
        label: "Visão geral",
        detail:
          "O painel reúne as vendas das lojas e do e-commerce em uma visão semanal.",
      },
      {
        label: "E-commerce",
        detail:
          "O filtro recalcula a receita e redesenha o gráfico para o canal selecionado.",
      },
      {
        label: "Lojas físicas",
        detail:
          "Ao trocar de canal, a equipe consegue comparar o desempenho no mesmo período.",
      },
    ],
  },
  {
    id: "ia",
    label: "IA aplicada",
    icon: Sparkles,
    name: "Equipe Atlas",
    need: "Inteligência artificial",
    title: "A IA consulta a documentação da empresa.",
    intro:
      "Um assistente de atendimento busca a política aplicável e prepara uma resposta para a equipe revisar.",
    steps: [
      {
        label: "Pergunta",
        detail:
          "O assistente recebe a pergunta de quem está atendendo o cliente.",
      },
      {
        label: "Consultar fonte",
        detail:
          "A busca localiza a regra no manual interno e indica o trecho usado.",
      },
      {
        label: "Revisar resposta",
        detail:
          "O atendente recebe uma sugestão com a fonte e decide se ela pode ser enviada.",
      },
    ],
  },
];

const stageLabels = ["Aguardando", "Em execução", "Pronta para entrega"];
const salesOnline = [3640, 4950, 4290, 6420, 5750, 7630];
const salesStores = [3780, 4120, 2980, 4740, 5210, 4910];
const channels = [
  {
    label: "Todos os canais",
    values: salesOnline.map((amount, index) => amount + salesStores[index]),
  },
  { label: "E-commerce", values: salesOnline },
  { label: "Lojas físicas", values: salesStores },
];
const maxDailySales = Math.max(...channels[0].values);
const weekdays = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

function DemoVisual({
  demo,
  step,
  advance,
}: {
  demo: number;
  step: number;
  advance: () => void;
}) {
  if (demo === 0) {
    if (step === 0)
      return (
        <div className={styles.architecture}>
          <Image
            src="/showcase/casa-linha.webp"
            alt=""
            fill
            sizes="(max-width: 820px) 95vw, 760px"
          />
          <div>
            <span>CASA LINHA · ARQUITETURA</span>
            <strong>Casa do Pátio</strong>
            <button type="button" onClick={advance}>
              Solicitar orçamento <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      );
    return (
      <div className={styles.siteForm}>
        {step === 1 ? (
          <div>
            <strong>Conte sobre seu projeto</strong>
            <dl>
              <div>
                <dt>Tipo</dt>
                <dd>Residencial</dd>
              </div>
              <div>
                <dt>Local</dt>
                <dd>Curitiba, PR</dd>
              </div>
              <div>
                <dt>Prazo</dt>
                <dd>3 meses</dd>
              </div>
            </dl>
            <button type="button" onClick={advance}>
              Simular envio <ArrowRight size={15} />
            </button>
          </div>
        ) : (
          <div>
            <Check size={28} />
            <strong>Pedido recebido</strong>
            <p>O estúdio já tem os dados para preparar o próximo contato.</p>
          </div>
        )}
      </div>
    );
  }

  if (demo === 1)
    return (
      <div className={styles.system}>
        <div className={styles.visualCaption}>
          <ClipboardList size={17} /> Ordens de serviço
        </div>
        <div className={styles.order}>
          <small>OS #0182</small>
          <strong>Revisão preventiva</strong>
          <div className={styles.orderProgress} aria-hidden="true">
            {stageLabels.map((label, index) => (
              <span key={label} data-active={index <= step} />
            ))}
          </div>
          <div className={styles.orderBottom}>
            <span className={styles.status} key={step}>
              {stageLabels[step]}
            </span>
            <span>Equipe técnica</span>
          </div>
        </div>
        {step < 2 && (
          <button
            type="button"
            className={styles.visualAction}
            onClick={advance}
          >
            {step === 0 ? "Iniciar serviço" : "Concluir serviço"}{" "}
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    );

  if (demo === 2)
    return (
      <div className={styles.workflow}>
        <div className={styles.visualCaption}>
          <Workflow size={17} /> Fluxo do pedido #1042
        </div>
        {[
          {
            icon: ClipboardList,
            name: "Formulário recebido",
            info: "Dados do pedido",
          },
          {
            icon: Database,
            name: "Validação e registro",
            info: "Campos conferidos",
          },
          { icon: Mail, name: "Aviso à equipe", info: "Resumo do pedido" },
        ].map(({ name, info, icon: Icon }, index) => (
          <div
            className={styles.workflowRow}
            data-active={index <= step}
            key={name}
          >
            <Icon size={17} />
            <div>
              <strong>{name}</strong>
              <small>{info}</small>
            </div>
            {index <= step ? (
              <>
                <Check size={16} />
                <span className="sr-only">Concluído</span>
              </>
            ) : (
              <small>Pendente</small>
            )}
          </div>
        ))}
      </div>
    );

  if (demo === 3) {
    const channel = channels[step];
    const total = currency.format(
      channel.values.reduce((sum, amount) => sum + amount, 0),
    );
    return (
      <div className={styles.chart}>
        <div className={styles.visualCaption}>
          <BarChart3 size={17} /> Receita por canal
        </div>
        <div className={styles.chartHeader}>
          <strong key={step}>{total}</strong>
          <span>{channel.label}</span>
        </div>
        <div
          className={styles.bars}
          role="img"
          aria-label={`Receita diária em ${channel.label.toLowerCase()}. ${channel.values.map((amount, index) => `${weekdays[index]} ${currency.format(amount)}`).join(", ")}.`}
        >
          {channel.values.map((value, index) => (
            <div key={index}>
              <span style={{ transform: `scaleY(${value / maxDailySales})` }} />
              <small aria-hidden="true">{weekdays[index]}</small>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.assistant}>
      <div className={styles.visualCaption}>
        <Bot size={17} /> Assistente interno
      </div>
      <p className={styles.question}>Qual é o prazo para pedir uma troca?</p>
      {step >= 1 && (
        <div className={styles.source}>
          <ClipboardList size={16} /> Manual de atendimento · Trocas
        </div>
      )}
      {step === 2 && (
        <div className={styles.answer}>
          <strong>Sugestão para revisão</strong>
          <p>
            Segundo o manual, o prazo é de 30 dias após o recebimento, mediante
            comprovante de compra.
          </p>
        </div>
      )}
    </div>
  );
}

export function DemoShowcase({ example }: { example?: string }) {
  const demoRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const [demo, setDemo] = useState(() =>
    Math.max(
      0,
      demos.findIndex(({ id }) => id === example),
    ),
  );
  const openedDemo = useRef(
    demos[demo].id as "sites" | "sistemas" | "automacoes" | "dados" | "ia",
  );
  const recordedOpen = useRef(false);
  const [step, setStep] = useState(0);
  const [playback, setPlayback] = useState<"auto" | "playing" | "paused">(
    "auto",
  );
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const node = demoRef.current;
    if (!node) return;
    let onScreen = false;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setVisible(onScreen && !document.hidden);
    const updateMotion = () => setReduced(media.matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen && !recordedOpen.current) {
          recordedOpen.current = true;
          recordConversion("demo_aberta", openedDemo.current);
        }
        update();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    updateMotion();
    document.addEventListener("visibilitychange", update);
    media.addEventListener("change", updateMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      media.removeEventListener("change", updateMotion);
    };
  }, []);

  const active = demos[demo];
  const lastStep = active.steps.length - 1;
  const finished = step === lastStep;
  const paused = playback === "paused" || (playback === "auto" && reduced);
  const playing = visible && !paused && !finished;

  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(
      () => setStep((current) => Math.min(current + 1, lastStep)),
      6800,
    );
    return () => window.clearTimeout(timeout);
  }, [demo, lastStep, playing, step]);

  function selectDemo(index: number) {
    recordConversion(
      "demo_aberta",
      demos[index].id as "sites" | "sistemas" | "automacoes" | "dados" | "ia",
    );
    if (index === demo) return;
    setDemo(index);
    setStep(0);
  }

  function selectStep(index: number) {
    setPlayback("paused");
    setStep(index);
  }

  function advanceFromCanvas() {
    const next = Math.min(step + 1, lastStep);
    selectStep(next);
    const nextButton = stepsRef.current?.children.item(next);
    if (nextButton instanceof HTMLButtonElement) nextButton.focus();
  }

  function togglePlayback() {
    if (paused || finished) {
      if (finished) setStep(0);
      setPlayback("playing");
    } else {
      setPlayback("paused");
    }
  }

  const PlayIcon = !paused && !finished ? Pause : finished ? RotateCcw : Play;
  const playLabel =
    !paused && !finished
      ? "Pausar animação"
      : finished
        ? "Reiniciar animação"
        : "Reproduzir animação";

  return (
    <div
      ref={demoRef}
      className={`${styles.showcase} demo-showcase`}
      data-paused={paused}
    >
      <div
        className={styles.tabs}
        role="group"
        aria-label="Escolha uma demonstração"
      >
        {demos.map(({ label, icon: Icon }, index) => (
          <button
            type="button"
            aria-pressed={demo === index}
            key={label}
            onClick={() => selectDemo(index)}
          >
            <Icon size={18} strokeWidth={1.7} />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className={styles.body}>
        <div className={styles.copy} key={demo}>
          <span className={styles.projectName}>
            <ArrowDownRight size={16} /> {active.name}
          </span>
          <h3>{active.title}</h3>
          <p>{active.intro}</p>
          <Link
            href={`/orcamento?necessidade=${encodeURIComponent(active.need)}${demo === 1 ? "&exemplo=oficina" : ""}`}
            className={styles.cta}
          >
            Quero algo parecido <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className={styles.window}>
          <div className={styles.windowBar}>
            <span className={styles.windowDots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>{active.name}</span>
            <span className={styles.windowLabel}>Ambiente de demonstração</span>
          </div>
          <div
            className={styles.canvas}
            key={demo}
            onFocus={() => setPlayback("paused")}
          >
            <DemoVisual demo={demo} step={step} advance={advanceFromCanvas} />
          </div>
          <div className={styles.player}>
            <div
              ref={stepsRef}
              className={styles.steps}
              role="group"
              aria-label="Etapas da demonstração"
            >
              {active.steps.map(({ label }, index) => (
                <button
                  type="button"
                  key={label}
                  onClick={() => selectStep(index)}
                  aria-pressed={index === step}
                >
                  <span className={styles.progress} aria-hidden="true">
                    <i
                      key={index === step && playing ? "playing" : "idle"}
                      data-running={index === step && playing}
                      data-complete={index <= step}
                    />
                  </span>
                  {label}
                </button>
              ))}
            </div>
            <div
              className={styles.controls}
              role="group"
              aria-label="Controle da demonstração"
            >
              <button
                type="button"
                aria-label="Etapa anterior"
                disabled={step === 0}
                onClick={() => selectStep(step - 1)}
              >
                <ChevronLeft size={19} />
              </button>
              <button
                type="button"
                aria-label={playLabel}
                onClick={togglePlayback}
              >
                <PlayIcon size={17} />
              </button>
              <button
                type="button"
                aria-label="Próxima etapa"
                disabled={finished}
                onClick={() => selectStep(step + 1)}
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>
          <p className={styles.detail} aria-live={paused ? "polite" : "off"}>
            {active.steps[step].detail}
          </p>
        </div>
      </div>
    </div>
  );
}
