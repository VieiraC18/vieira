"use client";

type ConversionEvent = "demo_aberta" | "orcamento_iniciado" | "pedido_enviado";
type DemoCategory = "sites" | "sistemas" | "automacoes" | "dados" | "ia";

export function recordConversion(
  event: ConversionEvent,
  category?: DemoCategory,
) {
  window.dispatchEvent(
    new CustomEvent("vs:conversion", { detail: { event, category } }),
  );
}
