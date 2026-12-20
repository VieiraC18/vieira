export const oficina = {
  number: "0182",
  vehicle: "Honda Civic · 48.320 km",
  service: "Revisão preventiva",
  assignedTo: "Equipe técnica",
  note: "Se as pastilhas estiverem abaixo de 3 mm, fotografar e pedir aprovação antes da troca. A troca não está incluída.",
  items: [
    { name: "Óleo 0W-20 (1 L)", quantity: 4, unitCents: 4990 },
    { name: "Filtro de óleo", quantity: 1, unitCents: 4860 },
    { name: "Mão de obra e inspeção", quantity: 1, unitCents: 14500 },
  ],
};

export const oficinaStages = [
  { status: "Aguardando", time: "08:42", event: "Ordem aberta na recepção" },
  { status: "Em execução", time: "09:07", event: "Revisão iniciada" },
  { status: "Pronta para entrega", time: "10:26", event: "Revisão concluída" },
];

export const oficinaChecklist = [
  "Conferir nível dos fluidos",
  "Trocar óleo e filtro",
  "Medir pastilhas de freio",
];

export const oficinaTotal = oficina.items.reduce(
  (sum, { quantity, unitCents }) => sum + quantity * unitCents,
  0,
);

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const formatOficinaValue = (cents: number) => brl.format(cents / 100);
export const oficinaPdf = "/showcase/ordem-de-servico-exemplo.pdf";
