(() => {
  const params = new URLSearchParams(location.search);
  // Static hosts can serve index.html before Next.js checks legacy links.
  if (params.get("plan") === "1" || params.get("session") === "1") {
    location.replace("/emprendedores" + location.search + location.hash);
    return;
  }

  const button = document.querySelector(".menub");
  const nav = document.querySelector(".navlinks");

  function toggleMenu(open) {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
  }

  button.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", () => toggleMenu(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      toggleMenu(false);
      button.focus();
    }
  });

  const form = document.querySelector("#contacto form");
  // Zoho's validation.js reads these settings from the window and document.forms.form.
  if (typeof window.zf_ValidateAndSubmit === "function") {
    const formats = window.zf_SetDateAndMonthRegexBasedOnDateFormate("dd-MMM-yyyy");
    window.zf_DateRegex = new RegExp(formats[0]);
    window.zf_MonthYearRegex = new RegExp(formats[1]);
    window.zf_MandArray = [
      "Radio2", "Radio4", "SingleLine10", "Radio3", "Radio",
      "SingleLine", "PhoneNumber_countrycode", "Email", "Radio1",
    ];
    window.zf_FieldArray = [...window.zf_MandArray];
    window.isSalesIQIntegrationEnabled = false;
    window.salesIQFieldsArray = [];

    form.addEventListener("submit", (event) => {
      if (!window.zf_ValidateAndSubmit()) event.preventDefault();
    });
    form.addEventListener("input", (event) => {
      const key = event.target.name.split("_")[0];
      const error = document.getElementById(key + "_error");
      if (error) error.style.display = "none";
    });
    // Keep native required checks as a fallback when the Zoho script is unavailable.
    form.noValidate = true;
  }

  const campaign = new URLSearchParams();
  const fields = [
    "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
    "gclid", "zc_gad", "zf_referrer_name",
  ];
  for (const key of fields) {
    const value = params.get(key);
    if (!value) continue;
    campaign.set(key, value);
    form.elements[key].value = key === "utm_content" ? "formulario_clasico_" + value : value;
  }

  // Only the contact form uses the formulario_clasico prefix.
  if (campaign.size) {
    for (const link of document.querySelectorAll(".nav-aff, .aff-btn")) {
      link.search = campaign.toString();
    }
  }
})();
