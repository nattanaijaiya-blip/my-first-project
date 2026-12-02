const themeToggle = document.querySelector("#themeToggle");
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project-card");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter;
    projects.forEach((project) => {
      const shouldShow = selected === "all" || project.dataset.category === selected;
      project.classList.toggle("hidden", !shouldShow);
    });
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
