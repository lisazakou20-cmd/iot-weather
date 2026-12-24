const date = t => new Date(t).toLocaleString("fr-FR", { timeZone: "Africa/Algiers" });

async function fillTable(url, id) {
  const list = await (await fetch(url)).json();
  document.getElementById(id).innerHTML = list.map(r =>
    `<tr><td>${date(r.timestamp)}</td><td>${r.temperature}</td><td>${r.humidity}</td></tr>`
  ).join("");
}

async function refresh() {
  const res = await fetch("/api/readings/current");
  const r = await res.json();
  document.getElementById("current").textContent = res.ok
    ? `${r.temperature} °C | ${r.humidity} % (${date(r.timestamp)})`
    : "Aucune mesure";
  await fillTable("/api/readings/last24", "last24");
  await fillTable("/api/readings", "all");
}

document.getElementById("btn").addEventListener("click", async () => {
  const res = await fetch("/api/readings/fetch-now", { method: "POST" });
  if (!res.ok) alert("Erreur de collecte");
  refresh();
});

refresh();
