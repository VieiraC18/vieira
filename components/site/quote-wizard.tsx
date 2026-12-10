"use client";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowLeft, LoaderCircle } from "lucide-react";
import { getAttribution } from "@/lib/attribution";
import { recordConversion } from "@/lib/conversion-events";
import { whatsappUrl } from "@/lib/public-links";

type Props = {
  initialNeed?: string;
  initialExample?: string;
  whatsapp?: string;
};
export function QuoteWizard({
  initialNeed = "",
  initialExample = "",
  whatsapp = "",
}: Props) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [problem, setProblem] = useState("");
  const [currentProcess, setCurrentProcess] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const key = useRef<string | null>(null);
  const pending = useRef(false);
  const started = useRef(false);
  const whatsappLink = whatsappUrl(whatsapp);
  function change(action: () => void) {
    action();
    key.current = null;
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const issues: Record<string, string> = {};
    if (step === 0 && problem.trim().length < 12)
      issues.problem = "Conte um pouco mais, com pelo menos 12 caracteres.";
    if (step === 1) {
      if (name.trim().length < 2) issues.name = "Informe seu nome.";
      if (!phone.trim() && !email.trim())
        issues.phone = "Informe WhatsApp ou e-mail.";
      if (phone.trim() && !/^\+?\d{10,15}$/.test(phone.replace(/[^\d+]/g, "")))
        issues.phone = "Informe um WhatsApp válido com DDD.";
      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
        issues.email = "Informe um e-mail válido.";
      if (!consent)
        issues.consent = "Autorize o contato para respondermos ao pedido.";
    }
    setErrors(issues);
    if (Object.keys(issues).length) {
      document.getElementById(Object.keys(issues)[0])?.focus();
      return;
    }
    if (!step) {
      setStep(1);
      setTimeout(() => document.getElementById("name")?.focus(), 0);
      return;
    }
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError("");
    key.current ??= crypto.randomUUID();
    try {
      const result = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": key.current,
        },
        body: JSON.stringify({
          name,
          phone,
          email: email.trim(),
          problem,
          need: initialNeed || "Ainda não sei",
          currentProcess,
          manualWork: "Não informado",
          usesSpreadsheets: false,
          hasSystem: false,
          features: [],
          priority: "",
          consent,
          ...getAttribution(),
          idempotencyKey: key.current,
        }),
      });
      const data = await result.json();
      if (!result.ok)
        throw new Error(
          typeof data.error === "string"
            ? data.error
            : "Não foi possível enviar. Tente novamente.",
        );
      setDone(true);
      recordConversion("pedido_enviado");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível enviar. Tente novamente.",
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  if (done)
    return (
      <div className="wizard-shell wizard-success" role="status">
        <h2>Obrigado por compartilhar seu cenário.</h2>
        <p>
          Recebemos seu pedido. Vamos analisar as informações e entrar em
          contato pelo canal informado.
        </p>
        <Link href="/" className="text-link">
          Voltar para o início <ArrowRight size={16} />
        </Link>
      </div>
    );
  return (
    <form
      className="wizard-shell"
      onSubmit={submit}
      onInput={() => {
        if (!started.current) {
          started.current = true;
          recordConversion("orcamento_iniciado");
        }
      }}
      noValidate
    >
      <div className="wizard-heading">
        <div>
          <span className="eyebrow">PASSO {step + 1} DE 2</span>
          <h2>
            {step ? "Como posso te responder?" : "O que você quer resolver?"}
          </h2>
        </div>
      </div>
      {initialExample === "oficina" && (
        <p className="quote-context">
          Você veio da demo Oficina Norte · Sistema sob medida
        </p>
      )}
      {initialExample !== "oficina" && initialNeed && (
        <p className="quote-context">Interesse selecionado · {initialNeed}</p>
      )}
      {step === 0 ? (
        <div className="wizard-content">
          <p>
            Descreva brevemente o que você precisa ou o que gostaria de
            melhorar.
          </p>
          <label className="field" htmlFor="problem">
            <span>O que você quer resolver? *</span>
            <textarea
              id="problem"
              rows={5}
              value={problem}
              onChange={(e) => change(() => setProblem(e.target.value))}
              maxLength={8000}
              aria-invalid={!!errors.problem}
              aria-describedby={errors.problem ? "problem-error" : undefined}
            />
            {errors.problem && (
              <span className="field-error" id="problem-error">
                {errors.problem}
              </span>
            )}
          </label>
        </div>
      ) : (
        <div className="wizard-content">
          <p>Informe seu nome e pelo menos uma forma de contato.</p>
          <details className="quote-briefing">
            <summary>Acrescentar detalhes do processo atual (opcional)</summary>
            <label className="field field-spaced" htmlFor="currentProcess">
              <span>Como funciona hoje?</span>
              <textarea
                id="currentProcess"
                rows={3}
                maxLength={8000}
                value={currentProcess}
                onChange={(e) =>
                  change(() => setCurrentProcess(e.target.value))
                }
              />
            </label>
          </details>
          <label className="field" htmlFor="name">
            <span>Nome *</span>
            <input
              id="name"
              autoComplete="name"
              value={name}
              onChange={(e) => change(() => setName(e.target.value))}
              maxLength={120}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <span className="field-error" id="name-error">
                {errors.name}
              </span>
            )}
          </label>
          <label className="field field-spaced" htmlFor="phone">
            <span>WhatsApp</span>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => change(() => setPhone(e.target.value))}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone && (
              <span className="field-error" id="phone-error">
                {errors.phone}
              </span>
            )}
          </label>
          <label className="field field-spaced" htmlFor="email">
            <span>E-mail</span>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => change(() => setEmail(e.target.value))}
              maxLength={254}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <span className="field-error" id="email-error">
                {errors.email}
              </span>
            )}
          </label>
          <label className="wizard-privacy">
            <input
              id="consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => change(() => setConsent(e.target.checked))}
              aria-invalid={!!errors.consent}
            />{" "}
            Autorizo o uso dos dados para responder a este pedido.{" "}
            <Link href="/politica-de-privacidade">Política de privacidade</Link>
          </label>
          {errors.consent && (
            <span className="field-error">{errors.consent}</span>
          )}
        </div>
      )}
      {error && (
        <p role="alert" className="wizard-error">
          {error}
        </p>
      )}
      <div className="wizard-actions">
        {step > 0 && (
          <button
            type="button"
            className="button button-outline"
            onClick={() => {
              setStep(0);
              setErrors({});
            }}
          >
            <ArrowLeft size={16} /> Voltar
          </button>
        )}
        <button type="submit" className="button button-primary" disabled={busy}>
          {busy ? <LoaderCircle className="spin-icon" size={16} /> : null}
          {step ? "Enviar pedido" : "Continuar"} <ArrowRight size={16} />
        </button>
      </div>
      {whatsappLink && (
        <p className="quote-alternative">
          Prefere conversar diretamente?{" "}
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            Fale pelo WhatsApp
          </a>
        </p>
      )}
    </form>
  );
}
