// Live local clock + copy-email button. No dependencies.
const clock = document.getElementById("clock");
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

function tick() {
  clock.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
tick();
setInterval(tick, 15000);

document.getElementById("copy").addEventListener("click", async () => {
  const note = document.getElementById("copied");
  try {
    await navigator.clipboard.writeText("alex@example.dev");
    note.textContent = "· copied";
  } catch {
    note.textContent = "· select & copy";
  }
  setTimeout(() => (note.textContent = ""), 1800);
});
