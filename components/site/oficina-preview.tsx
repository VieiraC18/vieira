"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, FileText, Wrench } from "lucide-react";
import { recordConversion } from "@/lib/conversion-events";
import {
  formatOficinaValue,
  oficina,
  oficinaChecklist,
  oficinaPdf,
  oficinaStages,
  oficinaTotal,
} from "@/lib/oficina-demo";
import styles from "./oficina-preview.module.css";

export function OficinaPanel({
  step,
  advance,
  summary = false,
}: {
  step: number;
  advance?: () => void;
  summary?: boolean;
}) {
  const [checks, setChecks] = useState(summary ? 1 : 0);
  const stage = oficinaStages[step];

  return (
    <div
      className={`${styles.preview}${summary ? ` ${styles.summary}` : ""}`}
      role="group"
      aria-label="Ordem de serviço da Oficina Norte"
    >
      <div className={styles.bar}>
        <Wrench size={16} aria-hidden="true" />
        <strong>Oficina Norte</strong>
        <span>Dados fictícios</span>
      </div>
      <div className={styles.content}>
        <div className={styles.orderHeading}>
          <div>
            <span className={styles.label}>
              Ordem de serviço #{oficina.number}
            </span>
            <strong className={styles.title}>{oficina.service}</strong>
            <p>{oficina.vehicle}</p>
          </div>
          <span
            className={styles.status}
            aria-live={summary ? undefined : "polite"}
          >
            {stage.status}
          </span>
        </div>
        <div className={styles.columns}>
          <div className={styles.checklist}>
            <strong>Checklist da revisão</strong>
            <ul>
              {oficinaChecklist.map((item, index) => {
                const checked = Boolean(checks & (1 << index));
                return (
                  <li key={item}>
                    {summary ? (
                      <>
                        <span className={styles.box} aria-hidden="true">
                          {checked && <Check size={12} />}
                        </span>
                        <span className="sr-only">
                          {checked ? "Concluído: " : "Pendente: "}
                        </span>
                        {item}
                      </>
                    ) : (
                      <label>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setChecks((previous) => previous ^ (1 << index))
                          }
                        />
                        {item}
                      </label>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className={styles.timeline}>
            <strong>Histórico da ordem</strong>
            <ol>
              {oficinaStages.slice(0, step + 1).map(({ time, event }) => (
                <li key={time}>
                  <time>{time}</time> {event}
                </li>
              ))}
            </ol>
          </div>
        </div>
        {!summary && (
          <details className={styles.items}>
            <summary>Itens e valores</summary>
            <dl>
              {oficina.items.map(({ name, quantity, unitCents }) => (
                <div key={name}>
                  <dt>
                    {quantity} × {name}
                  </dt>
                  <dd>{formatOficinaValue(quantity * unitCents)}</dd>
                </div>
              ))}
            </dl>
            <p>{oficina.note}</p>
          </details>
        )}
        <div className={styles.total}>
          <span>Total da ordem</span>
          <strong>{formatOficinaValue(oficinaTotal)}</strong>
        </div>
        {advance && (
          <div className={styles.actions}>
            <button type="button" onClick={advance}>
              {
                [
                  "Iniciar serviço",
                  "Concluir serviço",
                  "Reiniciar demonstração",
                ][step]
              }
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <a
              href={`${oficinaPdf}?etapa=${step}&checklist=${checks}`}
              download
            >
              <FileText size={15} aria-hidden="true" /> Baixar PDF da ordem
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export function OficinaSnapshot() {
  return (
    <figure className={styles.figure}>
      <OficinaPanel step={1} summary />
      <figcaption>
        Prévia estática ·{" "}
        <Link href="/?exemplo=sistemas#demonstracoes">
          Testar a ordem de serviço <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </figcaption>
    </figure>
  );
}

export function OficinaPreview() {
  const [step, setStep] = useState(0);
  return (
    <OficinaPanel
      step={step}
      advance={() => {
        recordConversion("demo_aberta", "sistemas");
        setStep((value) => (value + 1) % oficinaStages.length);
      }}
    />
  );
}
