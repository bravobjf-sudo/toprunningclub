const ACTIVITIES = [
  {
    id: "act-1",
    title: "10K Ruta Maracay",
    date: "21 DIC 2026",
    distance: "10.02 km",
    time: "42:55",
    pace: "4:17 /km",
    note: "Torre Sindoni → Av. Bolívar"
  },
  {
    id: "act-2",
    title: "Series de Velocidad",
    date: "19 DIC 2026",
    distance: "4.80 km",
    time: "18:40",
    pace: "3:53 /km",
    note: "8x200m explosivos"
  },
  {
    id: "act-3",
    title: "Subida Cerro Hotel Maracay",
    date: "15 DIC 2026",
    distance: "6.40 km",
    time: "31:12",
    pace: "4:52 /km",
    note: "Fuerza y técnica en pendiente"
  }
];

let currentShareContext = null;

// Navegación por pestañas
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Renderizar actividades
function renderActivities() {
  const grid = document.getElementById("activitiesGrid");
  grid.innerHTML = ACTIVITIES.map(
    (act) => `
      <article class="card activity-card">
        <h3>${act.title}</h3>
        <div class="activity-meta">${act.date} • ${act.note}</div>
        <div class="activity-stats">
          <div><strong>${act.distance}</strong><span>Distancia</span></div>
          <div><strong>${act.time}</strong><span>Tiempo</span></div>
          <div><strong>${act.pace}</strong><span>Ritmo</span></div>
        </div>
        <button class="btn btn-primary" onclick="openShareModal('actividad', '${act.id}')">
          Compartir actividad
        </button>
      </article>
    `
  ).join("");
}
renderActivities();

// Modal Compartir
const shareModal = document.getElementById("shareModal");
const shareCard = document.getElementById("shareCard");
const cardPhoto = document.getElementById("cardPhoto");
const cardVideo = document.getElementById("cardVideo");
const cardTitle = document.getElementById("cardTitle");
const cardDate = document.getElementById("cardDate");
const cardStats = document.getElementById("cardStats");
const cardCaption = document.getElementById("cardCaption");
const motionStatus = document.getElementById("motionStatus");
const chkShowStats = document.getElementById("chkShowStats");
const chkMovedInVideo = document.getElementById("chkMovedInVideo");
const inputCardTitle = document.getElementById("inputCardTitle");
const cardTheme = document.getElementById("cardTheme");

window.openShareModal = function (type, id = null) {
  if (type === "perfil") {
    currentShareContext = {
      type: "perfil",
      title: "José Bravo • Top Running Club",
      date: "PERFIL DE CORREDOR",
      stats: [
        { label: "Este mes", value: "142.5 km" },
        { label: "Ritmo medio", value: "4:18 /km" },
        { label: "Actividades", value: "18" }
      ],
      caption: "@jfbravo.run • Velocista & 10K Ruta"
    };
  } else {
    const act = ACTIVITIES.find((a) => a.id === id);
    currentShareContext = {
      type: "actividad",
      title: act.title,
      date: act.date,
      stats: [
        { label: "Distancia", value: act.distance },
        { label: "Tiempo", value: act.time },
        { label: "Ritmo", value: act.pace }
      ],
      caption: act.note
    };
  }

  inputCardTitle.value = currentShareContext.title;
  cardTitle.textContent = currentShareContext.title;
  cardDate.textContent = currentShareContext.date;
  cardCaption.textContent = currentShareContext.caption;
  renderCardStats();
  updateVideoMotionState();
  shareModal.classList.remove("hidden");
};

window.closeShareModal = function () {
  shareModal.classList.add("hidden");
  cardVideo.pause();
};

function renderCardStats() {
  if (!currentShareContext || !chkShowStats.checked) {
    cardStats.innerHTML = "";
    return;
  }
  cardStats.innerHTML = currentShareContext.stats
    .map((s) => `<div class="card-stat"><strong>${s.value}</strong><span>${s.label}</span></div>`)
    .join("");
}

function updateVideoMotionState() {
  const hasVideo = !cardVideo.classList.contains("hidden");
  if (!hasVideo) {
    motionStatus.textContent = "";
    return;
  }
  if (chkMovedInVideo.checked) {
    cardVideo.play().catch(() => {});
    motionStatus.textContent = "Video activo: se muestra el desplazamiento registrado.";
  } else {
    // Regla estricta: si el corredor no se movió de lugar, no debe aparecer movimiento alguno
    cardVideo.pause();
    cardVideo.currentTime = 0;
    motionStatus.textContent = "Sin desplazamiento: video en fotograma estático (0 movimiento).";
  }
}

inputCardTitle.addEventListener("input", () => {
  cardTitle.textContent = inputCardTitle.value || "Top Running Club";
});
cardTheme.addEventListener("change", () => {
  shareCard.className = `share-card ${cardTheme.value}`;
});
chkShowStats.addEventListener("change", renderCardStats);
chkMovedInVideo.addEventListener("change", updateVideoMotionState);

document.getElementById("inputCardPhoto").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  cardPhoto.src = url;
  cardPhoto.classList.remove("hidden");
  cardVideo.classList.add("hidden");
  cardVideo.pause();
  updateVideoMotionState();
});

document.getElementById("inputCardVideo").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  cardVideo.src = url;
  cardVideo.classList.remove("hidden");
  cardPhoto.classList.add("hidden");
  updateVideoMotionState();
});

// Exportar tarjeta a PNG (incluye logo obligatorio de Top Running Club)
async function renderShareCanvas() {
  const canvas = document.getElementById("exportCanvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  if (cardTheme.value === "theme-sunset") {
    grad.addColorStop(0, "#2b1055");
    grad.addColorStop(0.6, "#d946ef");
    grad.addColorStop(1, "#fb7185");
  } else if (cardTheme.value === "theme-minimal") {
    grad.addColorStop(0, "#f8fafc");
    grad.addColorStop(1, "#e2e8f0");
  } else {
    grad.addColorStop(0, "#061224");
    grad.addColorStop(0.6, "#0a2a47");
    grad.addColorStop(1, "#004e92");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  if (!cardPhoto.classList.contains("hidden") && cardPhoto.complete && cardPhoto.naturalWidth > 0) {
    ctx.drawImage(cardPhoto, 0, 0, w, h);
  }

  const overlay = ctx.createLinearGradient(0, h, 0, 0);
  overlay.addColorStop(0, "rgba(3,8,18,0.9)");
  overlay.addColorStop(0.55, "rgba(3,8,18,0.2)");
  overlay.addColorStop(1, "rgba(3,8,18,0.45)");
  ctx.fillStyle = overlay;
  ctx.fillRect(0, 0, w, h);

  const logoImg = new Image();
  logoImg.src = "assets/top-running-club-logo.svg";
  await new Promise((res) => {
    logoImg.onload = res;
    logoImg.onerror = res;
  });
  ctx.save();
  ctx.globalAlpha = 0.14;
  ctx.drawImage(logoImg, w - 700, 220, 820, 820);
  ctx.restore();
  ctx.drawImage(logoImg, w - 200, 60, 140, 140);

  ctx.fillStyle = "#00e5ff";
  ctx.font = "bold 34px Arial";
  ctx.fillText("TOP RUNNING CLUB", 64, 110);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "28px Arial";
  ctx.fillText(cardDate.textContent, 64, 160);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 72px Arial";
  ctx.fillText(cardTitle.textContent, 64, h - 270);

  if (chkShowStats.checked && currentShareContext) {
    let x = 64;
    currentShareContext.stats.forEach((s) => {
      ctx.fillStyle = "#00e5ff";
      ctx.font = "bold 52px Arial";
      ctx.fillText(s.value, x, h - 180);
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "26px Arial";
      ctx.fillText(s.label, x, h - 140);
      x += 310;
    });
  }

  ctx.fillStyle = "#f1f5f9";
  ctx.font = "30px Arial";
  ctx.fillText(cardCaption.textContent, 64, h - 75);

  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

document.getElementById("btnDownloadCard").addEventListener("click", async () => {
  const blob = await renderShareCanvas();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "top-running-club-share.png";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("btnNativeShare").addEventListener("click", async () => {
  const blob = await renderShareCanvas();
  const file = new File([blob], "top-running-club.png", { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    await navigator.share({
      title: cardTitle.textContent,
      text: `${cardTitle.textContent} — Top Running Club`,
      files: [file]
    });
  } else {
    alert("Tu navegador no soporta compartir directo. Se descargará la imagen para que la subas a tu red social.");
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "top-running-club-share.png";
    a.click();
    URL.revokeObjectURL(url);
  }
});

// Uniforme 3D interactivo (tocar, rotar y voltear)
const jersey3d = document.getElementById("jersey3d");
const mockupStage = document.getElementById("mockupStage");
let rotX = 0;
let rotY = 0;
let isDragging = false;
let startX = 0;
let startY = 0;

function applyRotation() {
  jersey3d.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
}

mockupStage.addEventListener("pointerdown", (e) => {
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
  mockupStage.setPointerCapture(e.pointerId);
});

mockupStage.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const dx = e.clientX - startX;
  const dy = e.clientY - startY;
  rotY += dx * 0.7;
  rotX = Math.max(-45, Math.min(45, rotX - dy * 0.5));
  startX = e.clientX;
  startY = e.clientY;
  applyRotation();
});

mockupStage.addEventListener("pointerup", () => { isDragging = false; });
mockupStage.addEventListener("pointercancel", () => { isDragging = false; });

document.getElementById("btnFlipJersey").addEventListener("click", () => {
  rotY += 180;
  applyRotation();
});
document.getElementById("btnResetJersey").addEventListener("click", () => {
  rotX = 0;
  rotY = 0;
  applyRotation();
});

document.querySelectorAll(".chip[data-jersey]").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip[data-jersey]").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const isAlt = chip.dataset.jersey === "visitante";
    document.querySelectorAll(".shirt-shape").forEach((el) => el.classList.toggle("local-alt", isAlt));
  });
});

document.getElementById("uploadFront").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const img = document.getElementById("frontImg");
  img.src = URL.createObjectURL(file);
  img.classList.remove("hidden");
  document.getElementById("frontPlaceholder").classList.add("hidden");
});

document.getElementById("uploadBack").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const img = document.getElementById("backImg");
  img.src = URL.createObjectURL(file);
  img.classList.remove("hidden");
  document.getElementById("backPlaceholder").classList.add("hidden");
});
