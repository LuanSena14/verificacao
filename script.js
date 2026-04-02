// Mude para true quando quiser mostrar que sim.
const friendIsOut = false;

const statusText = document.getElementById("statusText");
const lastCheck = document.getElementById("lastCheck");

if (statusText) {
  statusText.textContent = friendIsOut ? "SIM" : "NÃO";
  statusText.style.color = friendIsOut ? "#15b097" : "#ff6f3c";
}

if (lastCheck) {
  const now = new Date();
  const formattedDateTime = now.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  lastCheck.textContent = `ultima verificacao: ${formattedDateTime}`;
}
