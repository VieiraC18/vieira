"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ClipboardList, Wrench } from "lucide-react";
import styles from "./oficina-preview.module.css";
import { recordConversion } from "@/lib/conversion-events";
const status = ["Aguardando", "Em execução", "Pronta para entrega"];
export function OficinaPreview({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0);
  return (
    <div
      className={
        compact ? `${styles.preview} ${styles.compact}` : styles.preview
      }
      role="group"
      aria-label="Demonstração Oficina Norte"
    >
      <div className={styles.bar}>
        <Wrench size={16} />
        <strong>Oficina Norte</strong>
        <span>Demonstração</span>
      </div>
      <div className={styles.content}>
        <span className={styles.caption}>
          <ClipboardList size={16} /> Ordem de serviço
        </span>
        <div className={styles.order}>
          <small>OS #0182 · Revisão preventiva</small>
          <strong>Honda Civic</strong>
          <p>Responsável · Equipe técnica</p>
          <details>
            <summary>Ver histórico fictício</summary>
            <p>
              Revisão anterior concluída. Veículo retornou para manutenção
              preventiva.
            </p>
          </details>
          <div className={styles.progress} aria-hidden="true">
            {status.map((label, i) => (
              <i key={label} data-active={i <= step} />
            ))}
          </div>
          <span className={styles.status} aria-live="polite">
            {step === 2 && <Check size={15} />} {status[step]}
          </span>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            onClick={() => {
              recordConversion("demo_aberta", "sistemas");
              setStep((step + 1) % 3);
            }}
          >
            {step === 0
              ? "Iniciar serviço"
              : step === 1
                ? "Concluir serviço"
                : "Reiniciar demonstração"}{" "}
            <ArrowRight size={15} />
          </button>
          <Link href="/?exemplo=sistemas#demonstracoes">
            Ver demonstração completa
          </Link>
          <a
            href="/showcase/ordem-de-servico-exemplo.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir PDF de exemplo{" "}
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
