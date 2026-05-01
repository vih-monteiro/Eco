
const frases = [
"A natureza sente,\nos animais também.\nDefendê-los é um ato de amor.",
"Preserve a natureza hoje para garantir o amanhã.",
"Cada ação conta na luta pela biodiversidade.",
"Denunciar é proteger o que é nosso.",
"Juntos, fazemos a diferença pelo meio ambiente.",
"Educar é plantar sementes de preservação."
];

const hoje = new Date();
const diaDoAno = Math.floor((hoje - new Date(hoje.getFullYear(), 0, 0)) / 86400000);
const fraseDoDia = frases[diaDoAno % frases.length];

document.getElementById("frase-do-dia").innerText = fraseDoDia;

