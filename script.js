document.getElementById("year").textContent = new Date().getFullYear();

const btn = document.querySelector(".menu-btn");
const links = document.querySelector(".nav-links");
btn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    links.classList.remove("open");
    btn.setAttribute("aria-expanded", false);
  }
});

// Demo-only waitlist forms: no data is sent or stored anywhere.
document.querySelectorAll("form.signup").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.hidden = true;
    document.getElementById(form.dataset.thanks).hidden = false;
  });
});
