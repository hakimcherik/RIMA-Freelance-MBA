// Basic interactivity: language toggle, menu toggle, form send (mailto fallback), year
document.addEventListener("DOMContentLoaded", function () {
  // Set year
  const y = new Date().getFullYear();
  document.getElementById("year") &&
    (document.getElementById("year").textContent = y);
  document.getElementById("year2") &&
    (document.getElementById("year2").textContent = y);
  document.getElementById("year3") &&
    (document.getElementById("year3").textContent = y);

  // Mobile menu toggles (simple)
  ["menuBtn", "menuBtn2", "menuBtn3"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn)
      btn.addEventListener("click", () => {
        const nav = btn.closest(".header-inner").querySelector(".nav");
        // simple toggle of nav links visibility
        nav.querySelectorAll(".nav-link").forEach((a) => {
          a.style.display =
            a.style.display === "inline-block" ? "none" : "inline-block";
        });
      });
  });

  // Language toggle (FR/EN)
  function toggleLang(el) {
    const newLang = el.textContent.trim() === "EN" ? "FR" : "EN";
    el.textContent = newLang;
    // swap text for elements that have data-en and data-fr
    document.querySelectorAll("[data-en]").forEach((node) => {
      node.textContent =
        newLang === "EN"
          ? node.getAttribute("data-en")
          : node.getAttribute("data-fr");
    });
  }
  ["langToggle", "langToggle2", "langToggle3"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => toggleLang(el));
  });

  // Contact form handling: validate and open mailto fallback
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const company = form.company.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        showMsg(
          "Veuillez remplir les champs requis / Please fill required fields",
          true
        );
        return;
      }

      const subject = encodeURIComponent(
        `Demande - ${name} / Inquiry - ${name}`
      );
      const body = encodeURIComponent(
        `Nom / Name: ${name}\nEmail: ${email}\nEntreprise / Company: ${company}\n\nMessage:\n${message}`
      );

      // Try to open mail client (fallback); can be replaced with fetch to API
      window.location.href = `mailto:rimacherik.com@gmail.com?subject=${subject}&body=${body}`;
      showMsg(
        "Votre client mail va s’ouvrir. Vous pouvez aussi envoyer un CV par email. / Your mail client will open. You can also send a CV by email.",
        false
      );
      form.reset();
    });
  }

  function showMsg(msg, isError) {
    const el = document.getElementById("formMsg");
    if (!el) return;
    el.textContent = msg;
    el.style.color = isError ? "#b91c1c" : "#2364d5";
    setTimeout(() => {
      el.textContent = "";
    }, 8000);
  }

  // Small hover animation for accessible focus
  document.querySelectorAll(".btn").forEach((b) => {
    b.addEventListener(
      "mouseenter",
      () => (b.style.transform = "translateY(-3px)")
    );
    b.addEventListener(
      "mouseleave",
      () => (b.style.transform = "translateY(0)")
    );
  });
});
