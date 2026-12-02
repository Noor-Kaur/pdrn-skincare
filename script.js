document.getElementById("year").textContent = new Date().getFullYear();

// Waitlist forms post straight to the Brevo list. Brevo doesn't return a readable
// response to other sites, so a successful send is assumed once the request completes.
document.querySelectorAll("form.signup").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    fetch(form.action, { method: "POST", mode: "no-cors", body: new FormData(form) })
      .then(() => {
        form.hidden = true;
        document.getElementById(form.dataset.thanks).hidden = false;
      })
      .catch(() => alert("Sorry, something went wrong. Please try again."));
  });
});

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

