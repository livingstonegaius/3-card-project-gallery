document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".theme-toggle");
  const root = document.documentElement;

  // Load theme from localStorage
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  }

  // Theme toggle event
  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // Fade-in observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Button feedback (toast-like)
  document.querySelectorAll(".btn.primary").forEach((btn) => {
    btn.addEventListener("click", () => {
      const toast = document.createElement("div");
      toast.textContent = "Added to cart!";
      toast.style.position = "fixed";
      toast.style.bottom = "20px";
      toast.style.right = "20px";
      toast.style.padding = "10px 16px";
      toast.style.background = "var(--accent)";
      toast.style.color = "#fff";
      toast.style.borderRadius = "8px";
      toast.style.boxShadow = "var(--shadow-lg)";
      toast.style.zIndex = 9999;
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 2000);
    });
  });
});
