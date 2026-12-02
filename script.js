const themeToggle = document.querySelector("#themeToggle");
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project-card");
const progressBar = document.querySelector("#scrollProgress");
const pointerGlow = document.querySelector(".pointer-glow");
const dialog = document.querySelector("#projectDialog");

const projectInfo = {
  portfolio: {
    category: "CODE / PERSONAL WEBSITE",
    title: "My Creative Lab",
    description: "เว็บไซต์ Portfolio ส่วนตัวที่ใช้เป็นพื้นที่แนะนำตัวและรวบรวมงานด้าน Design, Coding และ AI",
    process: "วางโครงสร้างหน้าเว็บด้วย HTML, ออกแบบหน้าตาด้วย CSS และเพิ่มการโต้ตอบด้วย JavaScript จากนั้นเผยแพร่ผ่าน GitHub Pages",
    tools: "HTML · CSS · JavaScript · GitHub Pages",
    status: "BUILT · FIRST PORTFOLIO PROJECT"
  },
  design: {
    category: "DESIGN / VISUAL COMMUNICATION",
    title: "Visual Design Studies",
    description: "พื้นที่สำหรับรวบรวมงานกราฟิก โปสเตอร์ และการทดลองสื่อสารไอเดียผ่านภาพ",
    process: "เลือกโจทย์ → หา reference → ทดลอง layout และ typography → ปรับแก้ → บันทึกภาพผลงานพร้อมอธิบายแนวคิด",
    tools: "Canva · Photoshop",
    status: "PLANNED · ADD REAL PROJECTS"
  },
  ai: {
    category: "AI / CREATIVE WORKFLOW",
    title: "AI Creative Experiments",
    description: "พื้นที่ทดลองใช้ AI เป็นผู้ช่วยในกระบวนการคิดและสร้างสรรค์ โดยยังคงใช้การตัดสินใจและการปรับแก้ของตัวเอง",
    process: "ตั้งโจทย์ → brainstorm กับ AI → คัดเลือกแนวคิด → พัฒนาต่อด้วยเครื่องมือที่เหมาะสม → บันทึก prompt และผลลัพธ์",
    tools: "AI assistants · Creative software",
    status: "PLANNED · DOCUMENT EXPERIMENTS"
  }
};

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeToggle.setAttribute("aria-label", isLight ? "เปลี่ยนเป็นธีมมืด" : "เปลี่ยนเป็นธีมสว่าง");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", isLight ? "#f4f2ed" : "#101114");
});

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "ปิดเมนู" : "เปิดเมนู");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    const selected = button.dataset.filter;
    projects.forEach((project) => {
      const shouldShow = selected === "all" || project.dataset.category === selected;
      project.classList.toggle("hidden", !shouldShow);
    });
  });
});

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const info = projectInfo[button.dataset.project];
    if (!info || !dialog) return;
    document.querySelector("#dialogCategory").textContent = info.category;
    document.querySelector("#dialogTitle").textContent = info.title;
    document.querySelector("#dialogDescription").textContent = info.description;
    document.querySelector("#dialogProcess").textContent = info.process;
    document.querySelector("#dialogTools").textContent = info.tools;
    document.querySelector("#dialogStatus").textContent = info.status;
    dialog.showModal();
  });
});

document.querySelector("#dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

window.addEventListener("pointermove", (event) => {
  if (!pointerGlow || event.pointerType === "touch") return;
  pointerGlow.style.left = `${event.clientX}px`;
  pointerGlow.style.top = `${event.clientY}px`;
});

document.querySelector("#year").textContent = new Date().getFullYear();

// ==========================================
// MY CREATIVE LAB — PROJECT DETAIL SYSTEM
// ==========================================

const projectData = {
  portfolio: {
    category: "CODE · WEB DEVELOPMENT",
    title: "My Creative Lab",
    description:
      "เว็บไซต์ Personal Portfolio ที่ผสมผสาน Design, Coding และ AI เพื่อแสดงตัวตน ทักษะ และผลงานสร้างสรรค์",
    process:
      "เริ่มจากการวางแนวคิด Creative Technology Portfolio ออกแบบ Layout และ Color System จากนั้นพัฒนาด้วย HTML, CSS และ JavaScript พร้อมระบบกรองโปรเจกต์และ Dark/Light Mode",
    tools: "HTML, CSS, JavaScript, GitHub Pages",
    status: "BUILT · FIRST PROJECT"
  },

  design: {
    category: "DESIGN · GRAPHIC DESIGN",
    title: "Visual Design Studies",
    description:
      "พื้นที่ทดลองสร้างสรรค์ผลงานกราฟิก โปสเตอร์ Typography และการจัดองค์ประกอบภาพ",
    process:
      "เริ่มจากการหาแรงบันดาลใจ กำหนด Mood & Tone เลือกสีและตัวอักษร ทดลองจัดวางองค์ประกอบ และปรับปรุงผลงานให้มีเอกลักษณ์",
    tools: "Canva, Adobe Photoshop",
    status: "IN PROGRESS · ADD REAL WORK"
  },

  ai: {
    category: "AI · CREATIVE EXPERIMENTS",
    title: "AI Creative Experiments",
    description:
      "การทดลองนำ AI มาเป็นเครื่องมือช่วยพัฒนาไอเดีย สร้างแนวคิด และต่อยอดกระบวนการทำงานสร้างสรรค์",
    process:
      "ทดลองใช้ AI ช่วย Brainstorming วางโครงเรื่อง สร้าง Prompt และสำรวจแนวทางการสร้างสรรค์ใหม่ ๆ โดยใช้ความคิดของมนุษย์เป็นตัวกำหนดทิศทาง",
    tools: "ChatGPT, AI Creative Tools",
    status: "IN PROGRESS · DOCUMENT PROCESS"
  }
};

// Elements
const projectDialog = document.getElementById("projectDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogCategory = document.getElementById("dialogCategory");
const dialogDescription = document.getElementById("dialogDescription");
const dialogProcess = document.getElementById("dialogProcess");
const dialogTools = document.getElementById("dialogTools");
const dialogStatus = document.getElementById("dialogStatus");
const dialogClose = document.getElementById("dialogClose");

// Open project details
document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectData[button.dataset.project];

    if (!project || !projectDialog) return;

    dialogCategory.textContent = project.category;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    dialogProcess.textContent = project.process;
    dialogTools.textContent = project.tools;
    dialogStatus.textContent = project.status;

    projectDialog.showModal();
  });
});

// Close button
dialogClose?.addEventListener("click", () => {
  projectDialog.close();
});

// Close when clicking outside the dialog
projectDialog?.addEventListener("click", (event) => {
  if (event.target === projectDialog) {
    projectDialog.close();
  }
});
