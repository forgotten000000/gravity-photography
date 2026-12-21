const WA_NUMBER = "6285265421321";
const ADDRESS_TEXT = "Jl. Mekar Sari Raya No.mor 46B, Tengkerang Sel., Bukit, Kota";
const toastEl = document.getElementById("toast");

function showToast(text) {
  if (!toastEl) return;
  toastEl.textContent = text;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function openWA(message) {
  const baseUrl = ["https:", "", "wa.me", WA_NUMBER].join("/");
  const targetUrl = baseUrl + "?text=" + encodeURIComponent(message);
  window.open(targetUrl, "_blank", "noopener");
}

document.querySelectorAll("[data-wa]").forEach((btn) => {
  btn.addEventListener("click", () => {
    openWA(btn.dataset.wa || "Halo Gravity Photography, saya ingin tanya paket.");
  });
});

const progressBar = document.getElementById("progressBar");
window.addEventListener("scroll", () => {
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  progressBar.style.width = pct + "%";
});

function toggleTheme() {
  document.body.classList.toggle("theme-ivory");
  const isLight = document.body.classList.contains("theme-ivory");
  showToast(isLight ? "Tema Ivory aktif" : "Tema Emerald Gelap aktif");
}

const themeBtn = document.getElementById("themeBtn");
const dockThemeBtn = document.getElementById("dockThemeBtn");
if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
if (dockThemeBtn) dockThemeBtn.addEventListener("click", toggleTheme);

async function copyText(value, okMsg) {
  try {
    await navigator.clipboard.writeText(value);
    showToast(okMsg);
  } catch {
    showToast("Gagal menyalin otomatis");
  }
}

const copyPhoneBtn = document.getElementById("copyPhoneBtn");
const copyAddrBtn = document.getElementById("copyAddrBtn");
const copyAddrBtn2 = document.getElementById("copyAddrBtn2");

if (copyPhoneBtn) {
  copyPhoneBtn.addEventListener("click", () => {
    copyText("+62 852-6542-1321", "Nomor WhatsApp disalin");
  });
}

if (copyAddrBtn) {
  copyAddrBtn.addEventListener("click", () => {
    copyText(ADDRESS_TEXT, "Alamat studio disalin");
  });
}

if (copyAddrBtn2) {
  copyAddrBtn2.addEventListener("click", () => {
    copyText(ADDRESS_TEXT, "Alamat studio disalin");
  });
}

const shareBtn = document.getElementById("shareBtn");
if (shareBtn) {
  shareBtn.addEventListener("click", async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Gravity Photography",
          text: "Prewedding & Wedding Documentation — +62 852-6542-1321",
          url: location.href
        });
        return;
      } catch {
        return;
      }
    }
    showToast("Salin tautan dari bilah alamat browser");
  });
}

const filterBtns = document.querySelectorAll(".filter-btn");
const pkgCards = document.querySelectorAll(".pkg-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    pkgCards.forEach((card) => {
      card.style.display =
        filter === "all" || card.dataset.category === filter ? "flex" : "none";
    });
  });
});

const addonBtns = document.querySelectorAll(".addon-btn");
addonBtns.forEach((btn) => {
  btn.addEventListener("click", () => btn.classList.toggle("selected"));
});

const resetFormBtn = document.getElementById("resetFormBtn");
if (resetFormBtn) {
  resetFormBtn.addEventListener("click", () => {
    const clientName = document.getElementById("clientName");
    const eventDate = document.getElementById("eventDate");
    const eventLocation = document.getElementById("eventLocation");
    if (clientName) clientName.value = "";
    if (eventDate) eventDate.value = "";
    if (eventLocation) eventLocation.value = "";
    addonBtns.forEach((b) => b.classList.remove("selected"));
    showToast("Form direset");
  });
}

const sendScheduleBtn = document.getElementById("sendScheduleBtn");
if (sendScheduleBtn) {
  sendScheduleBtn.addEventListener("click", () => {
    const clientName = document.getElementById("clientName");
    const eventDate = document.getElementById("eventDate");
    const serviceType = document.getElementById("serviceType");
    const eventLocation = document.getElementById("eventLocation");

    const name = clientName && clientName.value.trim() ? clientName.value.trim() : "-";
    const date = eventDate && eventDate.value ? eventDate.value : "Belum ditentukan";
    const service = serviceType ? serviceType.value : "Prewedding";
    const loc = eventLocation && eventLocation.value.trim() ? eventLocation.value.trim() : "-";
    const addons = Array.from(addonBtns)
      .filter((b) => b.classList.contains("selected"))
      .map((b) => b.dataset.addon);

    const msg = [
      "Halo Gravity Photography, saya ingin cek ketersediaan jadwal:",
      "Nama: " + name,
      "Layanan: " + service,
      "Tanggal: " + date,
      "Lokasi: " + loc,
      "Tambahan: " + (addons.length ? addons.join(", ") : "Tidak ada")
    ].join("\n");

    openWA(msg);
  });
}
