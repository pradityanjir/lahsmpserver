// Ubah tiga nilai di bawah ini sesuai server kamu.
const SERVER_IP = "game-gnl-jh5.raznar.net:25047";
const DISCORD_INVITE = "https://discord.gg/HJsvqGWf9R";
const DISCORD_SERVER_ID = "1233293958789075025";

document.getElementById("serverIp").textContent = SERVER_IP;
document.getElementById("discordInvite").href = DISCORD_INVITE;
if (DISCORD_SERVER_ID !== "GANTI_SERVER_ID") {
  document.getElementById("discordWidget").src =
    `https://discord.com/widget?id=${DISCORD_SERVER_ID}&theme=dark`;
}
document.getElementById("year").textContent = new Date().getFullYear();

const toast = document.getElementById("toast");
let toastTimer;
async function copyIp() {
  try {
    await navigator.clipboard.writeText(SERVER_IP);
    toast.textContent = "IP server berhasil disalin!";
  } catch {
    toast.textContent = "Alamat IP: " + SERVER_IP;
  }
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
document.getElementById("copyIp").addEventListener("click", copyIp);
document.getElementById("copyIpBottom").addEventListener("click", copyIp);
document.getElementById("menu").addEventListener("click", () => document.getElementById("links").classList.toggle("open"));
document.querySelectorAll("#links a").forEach(a => a.addEventListener("click", () => document.getElementById("links").classList.remove("open")));
