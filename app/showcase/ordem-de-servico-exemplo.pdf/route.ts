import {
  formatOficinaValue,
  oficina,
  oficinaChecklist,
  oficinaStages,
  oficinaTotal,
} from "@/lib/oficina-demo";

export const runtime = "nodejs";

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const requestedStep = Number(params.get("etapa") ?? 2);
  const step = [0, 1, 2].includes(requestedStep) ? requestedStep : 2;
  const requestedChecks = Number(params.get("checklist") ?? 7);
  const checks =
    Number.isInteger(requestedChecks) &&
    requestedChecks >= 0 &&
    requestedChecks <= 7
      ? requestedChecks
      : 7;
  const pdf = renderOrder(step, checks);

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="oficina-norte-os-0182.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}

function renderOrder(step: number, checks: number) {
  const ink = "0.07 0.13 0.24";
  const blue = "0.08 0.29 0.64";
  const muted = "0.25 0.33 0.44";
  const line = "0.86 0.90 0.95";
  const tint = "0.93 0.96 1";
  const white = "1 1 1";
  const commands: string[] = [];
  const text = (
    value: string,
    x: number,
    y: number,
    { size = 11, color = ink, bold = false } = {},
  ) => {
    // WinAnsi covers the fixed Portuguese content. Normalize nonbreaking spaces from BRL.
    const literal = value.replaceAll("\u00a0", " ").replace(/[\\()]/g, "\\$&");
    commands.push(
      `BT /${bold ? "F2" : "F1"} ${size} Tf ${color} rg ${x} ${y} Td (${literal}) Tj ET`,
    );
  };
  const rectangle = (
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
  ) => commands.push(`${color} rg ${x} ${y} ${w} ${h} re f`);
  const rule = (y: number) =>
    commands.push(`${line} RG 0.7 w 42 ${y} m 553 ${y} l S`);

  rectangle(0, 732, 595, 110, ink);
  text("OFICINA NORTE", 42, 784, { color: white, bold: true, size: 23 });
  text("DADOS FICTÍCIOS / EXEMPLO DE DOCUMENTO", 42, 758, {
    color: white,
    size: 9,
  });
  text("ORDEM DE SERVIÇO", 415, 787, { color: white, size: 10 });
  text(`#${oficina.number}`, 415, 758, { color: white, bold: true, size: 24 });
  text(oficina.service, 42, 694, { bold: true, size: 21 });
  text(oficina.vehicle, 42, 671, { color: muted });
  text(oficina.assignedTo, 42, 652, { color: muted });
  rectangle(387, 655, 166, 29, tint);
  text(oficinaStages[step].status, 400, 665, { color: blue, bold: true });
  rule(636);

  text("CHECKLIST DA REVISÃO", 42, 612, { color: blue, bold: true, size: 10 });
  text("HISTÓRICO DA ORDEM", 332, 612, { color: blue, bold: true, size: 10 });
  oficinaChecklist.forEach((item, index) => {
    const y = 586 - index * 22;
    const done = Boolean(checks & (1 << index));
    text(item, 42, y);
    text(done ? "Feito" : "Pendente", 208, y, { size: 10, color: muted });
  });
  oficinaStages.slice(0, step + 1).forEach(({ time, event }, index) => {
    const y = 586 - index * 22;
    text(time, 332, y, { color: muted, size: 10 });
    text(event, 372, y);
  });
  rule(518);

  text("ITENS E VALORES", 42, 494, { color: blue, bold: true, size: 10 });
  rectangle(42, 449, 511, 24, tint);
  text("Descrição", 54, 458, { bold: true });
  text("Qtd.", 302, 458, { bold: true });
  text("Unitário", 385, 458, { bold: true });
  text("Subtotal", 468, 458, { bold: true });
  oficina.items.forEach(({ name, quantity, unitCents }, index) => {
    const y = 428 - index * 28;
    text(name, 54, y);
    text(String(quantity), 305, y);
    text(formatOficinaValue(unitCents), 385, y);
    text(formatOficinaValue(quantity * unitCents), 468, y, { bold: true });
    rule(y - 9);
  });
  rectangle(331, 302, 222, 35, ink);
  text("TOTAL DA ORDEM", 345, 315, { color: white, bold: true, size: 10 });
  text(formatOficinaValue(oficinaTotal), 468, 315, {
    color: white,
    bold: true,
    size: 12,
  });

  text("OBSERVAÇÃO DA OFICINA", 42, 260, { color: blue, bold: true, size: 10 });
  const lines = oficina.note.match(/.{1,78}(?:\s|$)/g) ?? [oficina.note];
  lines.forEach((value, index) => text(value.trim(), 42, 234 - index * 16));
  rule(75);
  text(
    "Demonstração da Vieira Systems. Os valores não são uma proposta comercial.",
    42,
    54,
    { color: muted, size: 9 },
  );
  text("1 / 1", 530, 54, { color: muted, size: 9 });

  const stream = commands.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`,
  ];
  let doc = "%PDF-1.4\n%\xe2\xe3\xcf\xd3\n";
  const offsets = objects.map((object, index) => {
    const offset = Buffer.byteLength(doc, "latin1");
    doc += `${index + 1} 0 obj\n${object}\nendobj\n`;
    return offset;
  });
  const xref = Buffer.byteLength(doc, "latin1");
  doc += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets)
    doc += `${String(offset).padStart(10, "0")} 00000 n \n`;
  doc += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(doc, "latin1");
}
