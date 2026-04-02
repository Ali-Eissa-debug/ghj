/* app.js — أكاديمية التمريض */
"use strict";

// ═══════════════════════════════════════════════
//  DATA
// ═══════════════════════════════════════════════
const COURSES = [
  {
    id:1, emoji:"🫀", color:"#FF4D6D",
    title:"أساسيات التمريض الباطني والجراحي",
    author:"د. منال إبراهيم",
    level:"مبتدئ", hours:"١٢", students:1840, badge:"الأكثر مشاهدة",
    videos:[
      {id:1, title:"مقدمة في التمريض الباطني",    dur:"18:40"},
      {id:2, title:"رعاية مرضى القلب",            dur:"24:15"},
      {id:3, title:"إدارة ضغط الدم",              dur:"20:30"},
      {id:4, title:"التمريض ما بعد الجراحة",      dur:"32:10"},
    ],
    files:[
      {id:1, name:"ملخص التمريض الباطني.pdf",       size:"3.2 MB", icon:"📄"},
      {id:2, name:"بروتوكولات رعاية القلب.pdf",     size:"1.8 MB", icon:"📋"},
      {id:3, name:"جداول جرعات الدواء.xlsx",        size:"0.9 MB", icon:"📊"},
    ],
  },
  {
    id:2, emoji:"🧠", color:"#1A8FE3",
    title:"تمريض الحالات الحرجة والطوارئ",
    author:"د. أحمد السعيد",
    level:"متقدم", hours:"١٦", students:1220, badge:"جديد",
    videos:[
      {id:1, title:"تقييم المريض في الطوارئ",     dur:"22:00"},
      {id:2, title:"الإنعاش القلبي الرئوي CPR",   dur:"28:45"},
      {id:3, title:"إدارة الجرعات الحرجة",        dur:"19:20"},
    ],
    files:[
      {id:1, name:"بروتوكول الطوارئ.pdf",          size:"4.1 MB", icon:"🚨"},
      {id:2, name:"خوارزميات ACLS.pdf",            size:"2.3 MB", icon:"📄"},
    ],
  },
  {
    id:3, emoji:"👶", color:"#00B8A9",
    title:"تمريض الأطفال حديثي الولادة",
    author:"د. سمر الحسيني",
    level:"متوسط", hours:"١٠", students:980, badge:"",
    videos:[
      {id:1, title:"رعاية المولود الجديد",          dur:"26:30"},
      {id:2, title:"تمريض الخداج",                 dur:"34:00"},
      {id:3, title:"التطعيمات ومتابعة النمو",       dur:"18:15"},
    ],
    files:[
      {id:1, name:"جدول التطعيمات الوطني.pdf",     size:"1.2 MB", icon:"💉"},
      {id:2, name:"منحنيات النمو الطبيعية.pdf",    size:"2.0 MB", icon:"📈"},
      {id:3, name:"بروتوكول رعاية الخداج.pdf",     size:"3.5 MB", icon:"📄"},
    ],
  },
  {
    id:4, emoji:"💊", color:"#FFB830",
    title:"الصيدلة السريرية للممرضين",
    author:"د. هبة منصور",
    level:"متوسط", hours:"٨", students:2100, badge:"الأكثر طلباً",
    videos:[
      {id:1, title:"أساسيات حساب الجرعات",         dur:"15:40"},
      {id:2, title:"أدوية الجهاز القلبي الوعائي", dur:"29:10"},
    ],
    files:[
      {id:1, name:"دليل الأدوية الشائعة.pdf",     size:"6.8 MB", icon:"💊"},
      {id:2, name:"حسابات الجرعات - تدريبات.pdf", size:"1.5 MB", icon:"📝"},
    ],
  },
  {
    id:5, emoji:"🩺", color:"#A78BFA",
    title:"التقييم السريري والفحص الجسدي",
    author:"د. وليد حسن",
    level:"مبتدئ", hours:"١٤", students:1560, badge:"",
    videos:[
      {id:1, title:"مهارات الفحص السريري",         dur:"21:00"},
      {id:2, title:"قراءة العلامات الحيوية",       dur:"17:30"},
      {id:3, title:"الفحص الجسدي من الرأس للقدم", dur:"38:00"},
    ],
    files:[
      {id:1, name:"نموذج التقييم السريري.pdf",     size:"2.1 MB", icon:"📋"},
    ],
  },
  {
    id:6, emoji:"🧪", color:"#F472B6",
    title:"قراءة وتفسير التحاليل المعملية",
    author:"د. ريم الشافعي",
    level:"متقدم", hours:"١١", students:870, badge:"حصري",
    videos:[
      {id:1, title:"CBC وتفسيره للممرضين",         dur:"23:15"},
      {id:2, title:"وظائف الكبد والكلى",          dur:"27:40"},
    ],
    files:[
      {id:1, name:"مرجع القيم الطبيعية للتحاليل.pdf", size:"3.8 MB", icon:"🔬"},
    ],
  },
];

// Level → pill class
const LEVEL_COLOR = { "مبتدئ": "teal", "متوسط": "blue", "متقدم": "danger" };

// ═══════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════
let currentUser   = null;
let currentCourse = null;
let activeVid     = null;
let activeMethod  = "card";

// ═══════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  buildHomeCoursess();
  buildAllCourses();
  blockContext();
});

// Block right-click everywhere
function blockContext() {
  document.addEventListener("contextmenu", e => e.preventDefault());
}

// ═══════════════════════════════════════════════
//  SCREEN NAVIGATION
// ═══════════════════════════════════════════════
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById("screen-" + id).classList.add("active");
  window.scrollTo(0, 0);
}

// ═══════════════════════════════════════════════
//  LOGIN
// ═══════════════════════════════════════════════
function doLogin() {
  const email = document.getElementById("login-email").value.trim();
  const pass  = document.getElementById("login-pass").value.trim();
  const err   = document.getElementById("login-err");
  const btn   = document.getElementById("login-btn-text");

  err.classList.add("hide");
  btn.textContent = "جارٍ التحقق...";

  setTimeout(() => {
    if (email === "nurse@academy.com" && pass === "123456") {
      currentUser = { name: "م. فاطمة الزهراء", email, avatar: "ف" };
      setUserUI();
      showScreen("dash");
      navTo("home", document.querySelector('[data-page="home"]'));
    } else if (email && pass) {
      err.textContent = "⚠️ حسابك غير مفعّل أو البيانات غير صحيحة. تحقق من الاشتراك.";
      err.classList.remove("hide");
    } else {
      err.textContent = "⚠️ أدخل البريد الإلكتروني وكلمة المرور.";
      err.classList.remove("hide");
    }
    btn.textContent = "دخول للمنصة";
  }, 800);
}

function togglePass() {
  const inp = document.getElementById("login-pass");
  inp.type = inp.type === "password" ? "text" : "password";
}

function setUserUI() {
  if (!currentUser) return;
  const first = currentUser.name.split(" ").pop() || currentUser.name;
  document.getElementById("welcome-msg").textContent  = `أهلاً، ${first} 👋`;
  document.getElementById("su-name").textContent      = currentUser.name;
  document.getElementById("su-avatar").textContent    = currentUser.avatar;
  document.getElementById("header-avatar").textContent= currentUser.avatar;
  document.getElementById("profile-name").textContent = currentUser.name;
  document.getElementById("profile-email").textContent= currentUser.email;
  document.getElementById("profile-avatar").textContent= currentUser.avatar;
}

function doLogout() {
  currentUser = null;
  closeSidebar();
  showScreen("login");
}

// ═══════════════════════════════════════════════
//  PAYMENT
// ═══════════════════════════════════════════════
function selectMethod(method, el) {
  activeMethod = method;

  document.querySelectorAll(".method-item").forEach(m => m.classList.remove("active"));
  el.classList.add("active");

  const forms = { card:"form-card", instapay:"form-instapay", vodafone:"form-vodafone" };
  Object.values(forms).forEach(id => document.getElementById(id).classList.add("hide"));
  document.getElementById(forms[method]).classList.remove("hide");

  const btn = document.getElementById("pay-btn-text");
  const labels = {
    card:     "💳 ادفع الآن — ٣٤٩ جنيه",
    instapay: "📲 أرسل الإيصال للمراجعة",
    vodafone: "📱 أرسل الإيصال للمراجعة",
  };
  btn.textContent = labels[method];
}

function doPay() {
  const btn  = document.getElementById("pay-btn");
  const text = document.getElementById("pay-btn-text");
  btn.disabled = true;
  text.textContent = "⏳ جارٍ المعالجة...";

  const msg = document.getElementById("success-msg");
  msg.textContent = activeMethod === "card"
    ? "جارٍ تفعيل اشتراكك..."
    : "تم استلام الإيصال، سيتم تفعيل حسابك خلال ٢٤ ساعة ✅";

  setTimeout(() => {
    showScreen("pay-success");
    setTimeout(() => {
      currentUser = { name: "م. مشترك جديد", email: "new@user.com", avatar: "م" };
      setUserUI();
      showScreen("dash");
      navTo("home", document.querySelector('[data-page="home"]'));
      btn.disabled = false;
      text.textContent = "💳 ادفع الآن — ٣٤٩ جنيه";
    }, 2500);
  }, 1800);
}

function copyNum(id) {
  const el = document.getElementById(id);
  const txt = el.textContent.trim();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(txt).then(() => showToast("✅ تم نسخ الرقم"));
  } else {
    showToast("📋 " + txt);
  }
}

function fmtCard(inp) {
  let v = inp.value.replace(/\D/g, "").slice(0, 16);
  inp.value = v.replace(/(.{4})/g, "$1 ").trim();
}
function fmtExp(inp) {
  let v = inp.value.replace(/\D/g, "").slice(0, 4);
  inp.value = v.length > 2 ? v.slice(0,2) + "/" + v.slice(2) : v;
}

// ═══════════════════════════════════════════════
//  DASHBOARD NAVIGATION
// ═══════════════════════════════════════════════
function navTo(pageId, btn) {
  // Hide all pages
  document.querySelectorAll(".dash-page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + pageId).classList.add("active");

  // Sidebar nav active state
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  const sideBtn = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (sideBtn) sideBtn.classList.add("active");

  // Bottom nav active state
  document.querySelectorAll(".bn-item").forEach(n => n.classList.remove("active"));
  const bnBtn = document.querySelector(`.bn-item[data-page="${pageId}"]`);
  if (bnBtn) bnBtn.classList.add("active");

  closeSidebar();
  window.scrollTo(0, 0);
}

function bnActive(el) {
  document.querySelectorAll(".bn-item").forEach(n => n.classList.remove("active"));
  el.classList.add("active");
}

// ═══════════════════════════════════════════════
//  SIDEBAR (MOBILE)
// ═══════════════════════════════════════════════
function toggleSidebar() {
  const sidebar  = document.getElementById("sidebar");
  const overlay  = document.getElementById("sidebar-overlay");
  const isOpen   = sidebar.classList.contains("open");
  if (isOpen) { closeSidebar(); } else { openSidebar(); }
}
function openSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebar-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebar-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

// ═══════════════════════════════════════════════
//  BUILD COURSE CARDS (HOME)
// ═══════════════════════════════════════════════
function buildHomeCoursess() {
  const container = document.getElementById("home-courses");
  container.innerHTML = COURSES.map(c => courseCard(c)).join("");
}

function courseCard(c) {
  const lvlColor = LEVEL_COLOR[c.level] || "muted";
  const badge    = c.badge ? `<span class="cc-badge pill pill-${c.color === "#FFB830" ? "gold" : "teal"}" style="background:${c.color}22;color:${c.color};border-color:${c.color}44">${c.badge}</span>` : "";
  return `
  <div class="course-card" onclick="openCourse(${c.id})">
    <div class="cc-stripe" style="background:${c.color}"></div>
    ${badge}
    <span class="cc-emoji" style="margin-top:${c.badge ? "20px" : "6px"}">${c.emoji}</span>
    <div class="cc-title">${c.title}</div>
    <div class="cc-author">${c.author}</div>
    <div class="cc-tags">
      <span class="pill pill-${lvlColor}">${c.level}</span>
      <span class="pill pill-muted">⏱ ${c.hours}س</span>
      <span class="pill pill-blue">🎬 ${c.videos.length}</span>
    </div>
    <div class="cc-students">👥 ${c.students.toLocaleString("ar")} طالب</div>
  </div>`;
}

// ═══════════════════════════════════════════════
//  BUILD COURSE LIST (COURSES PAGE)
// ═══════════════════════════════════════════════
function buildAllCourses() {
  const container = document.getElementById("all-courses-list");
  container.innerHTML = COURSES.map(c => {
    const lvlColor = LEVEL_COLOR[c.level] || "muted";
    return `
    <div class="cl-item" onclick="openCourse(${c.id})">
      <div class="cl-icon" style="background:${c.color}22">${c.emoji}</div>
      <div style="flex:1;min-width:0">
        <div class="cl-title">${c.title}</div>
        <div class="cl-meta">${c.author} · ${c.videos.length} فيديو</div>
        <div class="cl-tags">
          <span class="pill pill-${lvlColor}">${c.level}</span>
          <span class="pill pill-muted">${c.hours} ساعة</span>
        </div>
      </div>
      <div class="cl-arrow">←</div>
    </div>`;
  }).join("");
}

// ═══════════════════════════════════════════════
//  OPEN COURSE
// ═══════════════════════════════════════════════
function openCourse(courseId) {
  currentCourse = COURSES.find(c => c.id === courseId);
  if (!currentCourse) return;

  activeVid = currentCourse.videos[0];

  // Header
  document.getElementById("cd-emoji").textContent  = currentCourse.emoji;
  document.getElementById("cd-title").textContent  = currentCourse.title;
  document.getElementById("cd-author").textContent = currentCourse.author;

  // Reset video
  const vid = document.getElementById("course-video");
  vid.src   = "https://www.w3schools.com/html/mov_bbb.mp4";
  vid.load();
  updateVideoInfo();

  // Build playlist & files
  buildPlaylist();
  buildFiles();

  // Reset tab
  switchTab("playlist", document.querySelector('[data-tab="playlist"]'));

  // Show page
  document.querySelectorAll(".dash-page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-course-detail").classList.add("active");

  // Bottom nav — deactivate all
  document.querySelectorAll(".bn-item").forEach(n => n.classList.remove("active"));

  closeSidebar();
  window.scrollTo(0, 0);
}

function updateVideoInfo() {
  if (!activeVid) return;
  document.getElementById("active-vid-title").textContent = activeVid.title;
  document.getElementById("active-vid-dur").textContent   = "⏱ " + activeVid.dur;
}

// ═══════════════════════════════════════════════
//  PLAYLIST
// ═══════════════════════════════════════════════
function buildPlaylist() {
  const container = document.getElementById("playlist-container");
  container.innerHTML = currentCourse.videos.map((v, i) => `
    <div class="pl-item ${activeVid && activeVid.id === v.id ? "active" : ""}" onclick="playVid(${v.id})">
      <div class="pl-num">${i + 1}</div>
      <div>
        <div class="pl-title">${v.title}</div>
        <div class="pl-dur">⏱ ${v.dur}</div>
      </div>
    </div>`).join("");
}

function playVid(vidId) {
  activeVid = currentCourse.videos.find(v => v.id === vidId);
  if (!activeVid) return;

  // Reload video
  const vid = document.getElementById("course-video");
  vid.src   = "https://www.w3schools.com/html/mov_bbb.mp4";
  vid.load();
  vid.play().catch(() => {});

  updateVideoInfo();
  buildPlaylist();

  // Scroll video into view on mobile
  document.querySelector(".video-wrap").scrollIntoView({ behavior: "smooth", block: "start" });
}

// ═══════════════════════════════════════════════
//  FILES
// ═══════════════════════════════════════════════
function buildFiles() {
  const container = document.getElementById("files-container");
  container.innerHTML = currentCourse.files.map(f => `
    <div class="file-item">
      <div class="fi-left">
        <span class="fi-icon">${f.icon}</span>
        <div>
          <div class="fi-name">${f.name}</div>
          <div class="fi-size">${f.size}</div>
        </div>
      </div>
      <div class="fi-right">
        <span class="pill pill-green">🔒 محمي</span>
        <button class="btn btn-ghost btn-sm" onclick="viewFile('${f.name}')">👁 عرض</button>
      </div>
    </div>`).join("");
}

function viewFile(name) {
  showToast("📄 " + name + " — عرض داخل المنصة فقط");
}

// ═══════════════════════════════════════════════
//  TABS
// ═══════════════════════════════════════════════
function switchTab(tabId, btn) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
  if (btn) btn.classList.add("active");
  document.getElementById("tab-" + tabId).classList.add("active");
}

// ═══════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════
let _toastTimer = null;
function showToast(msg) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}
