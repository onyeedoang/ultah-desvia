/* =====================================================
   BAGIAN YANG BOLEH DIUBAH  (teks, tanggal, foto)
   ===================================================== */
const CONFIG = {
  // Tanggal ulang tahun: format TAHUN-BULAN-TANGGAL
  birthday: "2026-12-20",

  // Foto: taruh file di folder "photos", lalu samakan namanya di sini
  coverPhoto: "photos/cover.jpeg",
  cakePhotos: [
    "photos/foto1.jpeg",
    "photos/foto2.jpeg",
    "photos/foto3.jpeg",
    "photos/foto4.jpeg"
  ],

  // Teks
  coverTitle: "Happy Birthday Desviaaarn Lovee",
  calendarHeading: "Today is your special day",
  calendarHint: "Klik tanggal yang berwarna merah",
  giftsCaption: "Special gift for u!",

  letterTitle: "Happy Birthday To My Beloved Gorgeous Girl XoXoXo \u2764\uFE0F",
  letterBody:
`Hey babee,

Today is your special day! Happy birthday to the most incredible woman with you own life! Every single day still with you is a gift, and I'm so grateful for all the quiet moments, chat immediately, and big dream we've shared. You bring so much calm, happiness, and strength into my world, and I hope this coming year brings you all the success and joy you truly deserve. I can't wait to celebrate you today and keep building this amazing life together.

I love you, bestiee \u2764\uFE0F`,

  cakeTitle: "A Cake Full Of Love",
  cakeCaption: "Wish you a day full of laughter and happiness!",

  wishTitle: "Make a Birthday Wish \u2728",
  wishSub: "Type your wish below and lock it in!",
  wishDone: "Your wish has been saved and sent to my heart!",
  wishEmpty: "Please write a wish first!"
};
/* =====================================================
   SELESAI. Di bawah ini sebaiknya jangan diubah.
   ===================================================== */

const $ = (id) => document.getElementById(id);

function goToScreen(screenId) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) target.classList.add("active");

  const music = $("bg-music");
  if (music && music.paused) {
    music.play().catch(() => {});
  }
}

function openEnvelope() {
  $("envelope").classList.add("open");
  setTimeout(() => goToScreen("screen-cover"), 750);
}

function submitWish() {
  const wishInput = $("user-wish");
  const confirmation = $("wish-confirmation");

  if (wishInput.value.trim() !== "") {
    try { localStorage.setItem("birthday-wish", wishInput.value.trim()); } catch (e) {}
    confirmation.textContent = CONFIG.wishDone;
    confirmation.classList.add("show");
    wishInput.disabled = true;
  } else {
    alert(CONFIG.wishEmpty);
  }
}

function buildCalendar() {
  const [y, m, d] = CONFIG.birthday.split("-").map(Number);
  const first = new Date(y, m - 1, 1);
  const daysInMonth = new Date(y, m, 0).getDate();
  const offset = (first.getDay() + 6) % 7; // minggu mulai hari Senin

  $("cal-month").textContent = first.toLocaleString("en-US", { month: "long" });

  const grid = $("cal-grid");
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach((n) => {
    const el = document.createElement("div");
    el.className = "dow";
    el.textContent = n;
    grid.appendChild(el);
  });
  for (let i = 0; i < offset; i++) grid.appendChild(document.createElement("span"));

  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = day === d;
    const el = document.createElement(isToday ? "button" : "span");
    el.className = "day" + (isToday ? " today" : "");
    el.textContent = day;
    if (isToday) {
      el.setAttribute("aria-label", "Tanggal ulang tahun, klik untuk lanjut");
      el.addEventListener("click", () => goToScreen("screen-gifts"));
    }
    grid.appendChild(el);
  }
}

function formatDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

function init() {
  $("cover-photo").src = CONFIG.coverPhoto;
  $("cover-date").textContent = formatDate(CONFIG.birthday);
  $("cover-title").textContent = CONFIG.coverTitle;

  $("cal-heading").textContent = CONFIG.calendarHeading;
  $("cal-hint").textContent = CONFIG.calendarHint;
  buildCalendar();

  $("gifts-caption").textContent = CONFIG.giftsCaption;

  $("letter-title").textContent = CONFIG.letterTitle;
  $("letter-body").textContent = CONFIG.letterBody;

  $("cake-title").textContent = CONFIG.cakeTitle;
  $("cake-caption").textContent = CONFIG.cakeCaption;
  CONFIG.cakePhotos.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Foto " + (i + 1);
    $("photo-grid").appendChild(img);
  });

  $("wish-title").textContent = CONFIG.wishTitle;
  $("wish-sub").textContent = CONFIG.wishSub;
}

init();
