"use client";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  ChartNoAxesCombined,
} from "lucide-react";
import s from "./relatorio-preview.module.css";
import { recordConversion } from "@/lib/conversion-events";
const phases = [
  {
    title: "Arquivo recebido",
    detail: "vendas-exemplo.csv · 24 registros fictícios",
    icon: FileSpreadsheet,
  },
  {
    title: "Dados validados",
    detail: "Campos obrigatórios conferidos · 24 registros válidos",
    icon: Check,
  },
  {
    title: "Painel atualizado",
    detail: "24 vendas incluídas no relatório de exemplo",
    icon: ChartNoAxesCombined,
  },
];
export function RelatorioPreview() {
  const [step, setStep] = useState(0);
  return (
    <div className={s.preview}>
      <div className={s.heading}>
        <strong>Relatório de vendas</strong>
        <span>Dados fictícios</span>
      </div>
      <ol>
        {phases.map(({ title, detail, icon: Icon }, i) => (
          <li key={title} data-current={step === i} data-complete={step >= i}>
            <Icon size={18} />
            <div>
              <strong>{title}</strong>
              <p>{step >= i ? detail : "Aguardando etapa anterior"}</p>
            </div>
            <span>{step >= i ? "Concluído" : "Pendente"}</span>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => {
          recordConversion("demo_aberta", "automacoes");
          setStep((step + 1) % phases.length);
        }}
      >
        {step === 0
          ? "Validar arquivo"
          : step === 1
            ? "Atualizar painel"
            : "Reiniciar demonstração"}{" "}
        <ArrowRight size={15} />
      </button>
      <p className={s.note} aria-live="polite">
        {phases[step].title}
      </p>
    </div>
  );
}
