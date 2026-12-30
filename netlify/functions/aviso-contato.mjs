// Avisa por e-mail cada pedido do formulário de contato (Netlify Forms).
// O envio usa o canal do BGL Fault Intelligence, que já tem o e-mail da BGL configurado
// e também guarda o pedido no painel dele (/admin#contatos).
const CANAL = "https://bgl-fault-intelligence.netlify.app/api/publico/contato";
const t = (v) => (typeof v === "string" ? v.trim() : "");

export function montar(d) {
  const linhas = [
    ["Origem", "formulário do site bglgroup.com.br"],
    ["Área", t(d.area)],
    ["Tipo", t(d.tipo)],
    ["Segmento", t(d.segmento)],
    ["Cidade", t(d.cidade)],
    ["Mensagem", t(d.mensagem)],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  return {
    nome: t(d.nome),
    empresa: t(d.empresa) || "Pessoa física", // campo opcional no site, obrigatório no canal
    email: t(d.email),
    telefone: t(d.telefone),
    mensagem: linhas.join(" | "),
  };
}

export default {
  async formSubmitted(event) {
    const d = event.data || {};
    if (!t(d.nome) || !t(d.email)) return console.error("aviso-contato: envio sem nome ou e-mail; campos:", Object.keys(d).join(","));
    const r = await fetch(CANAL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-bfi": "1" },
      body: JSON.stringify(montar(d)),
      signal: AbortSignal.timeout(25000),
    });
    // O erro faz o Netlify tentar de novo; o pedido continua salvo na aba Forms.
    if (!r.ok) throw new Error(`aviso-contato: canal respondeu ${r.status}`);
    console.log("aviso-contato: pedido encaminhado");
  },
};
