const setLanguage = (language) => {
  const selectedLanguage = language === "en" ? "en" : "bn";
  document.documentElement.lang = selectedLanguage;
  document.title = document.body.dataset[`title${selectedLanguage === "bn" ? "Bn" : "En"}`] || document.title;

  document.querySelectorAll("[data-bn][data-en]").forEach((element) => {
    element.textContent = element.dataset[selectedLanguage];
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === selectedLanguage));
  });

  document.querySelectorAll("[data-wa-bn][data-wa-en]").forEach((link) => {
    const message = link.dataset[selectedLanguage === "bn" ? "waBn" : "waEn"];
    link.href = `https://wa.me/8801711980949?text=${encodeURIComponent(message)}`;
  });
};

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

document.querySelectorAll('.mobile-menu-panel a[href="#contact"]').forEach((link) => {
  link.addEventListener("click", () => {
    link.closest(".mobile-navigation").open = false;
  });
});

document.querySelectorAll("[data-whatsapp-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const language = document.documentElement.lang === "en" ? "en" : "bn";
    const intro = form.dataset[language === "en" ? "waIntroEn" : "waIntroBn"];
    const lines = [intro];

    form.querySelectorAll("[name]").forEach((field) => {
      const label = form.querySelector(`label[for="${field.id}"]`)?.textContent.trim();
      const value = field instanceof HTMLSelectElement
        ? field.selectedOptions[0]?.textContent.trim()
        : field.value.trim();

      if (label && value) lines.push(`${label}: ${value}`);
    });

    const href = `https://wa.me/8801711980949?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(href, "_blank", "noopener,noreferrer");
  });
});

setLanguage(document.documentElement.lang);
