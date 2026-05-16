// InsighFlow Solutions — contact form
// Validates fields client-side and POSTs to a configurable endpoint.
// Configure the endpoint in each language's contact form via data-endpoint or by editing FORM_ENDPOINT.

(function () {
  const form = document.querySelector("[data-if-form]");
  if (!form) return;

  const status = form.querySelector(".form-status");
  const submit = form.querySelector("button[type=submit]");
  const FORM_ENDPOINT = form.dataset.endpoint || ""; // e.g. Formspree https://formspree.io/f/xxxxxx

  const i18n = {
    es: {
      required: "Este campo es obligatorio.",
      email: "Introduce un email válido.",
      loading: "Enviando…",
      success: "Gracias. Te responderemos en 1–2 días laborables.",
      error: "No se pudo enviar. Inténtalo de nuevo o escribe a hola@insighflow.example.",
      notConfigured: "Formulario en modo demo: configura un endpoint en data-endpoint para activar el envío."
    },
    en: {
      required: "This field is required.",
      email: "Enter a valid email.",
      loading: "Sending…",
      success: "Thanks. We'll get back to you within 1–2 business days.",
      error: "Could not send. Try again or email hello@insighflow.example.",
      notConfigured: "Form in demo mode: set a data-endpoint to enable submissions."
    }
  };
  const lang = (document.documentElement.getAttribute("lang") || "es").startsWith("en") ? "en" : "es";
  const t = i18n[lang];

  function setFieldError(field, msg) {
    const wrap = field.closest(".field");
    if (!wrap) return;
    const err = wrap.querySelector(".error");
    if (msg) {
      wrap.classList.add("is-invalid");
      if (err) err.textContent = msg;
      field.setAttribute("aria-invalid", "true");
    } else {
      wrap.classList.remove("is-invalid");
      field.removeAttribute("aria-invalid");
    }
  }

  function validate() {
    let firstInvalid = null;
    form.querySelectorAll("[required]").forEach((f) => {
      const val = (f.value || "").trim();
      let msg = "";
      if (!val) msg = t.required;
      else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) msg = t.email;
      setFieldError(f, msg);
      if (msg && !firstInvalid) firstInvalid = f;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  function setStatus(state, message) {
    if (!status) return;
    status.classList.remove("is-loading", "is-success", "is-error");
    if (state) status.classList.add(state);
    status.textContent = message || "";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!FORM_ENDPOINT) {
      setStatus("is-success", t.notConfigured);
      return;
    }

    submit.disabled = true;
    setStatus("is-loading", t.loading);
    try {
      const data = new FormData(form);
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      });
      if (!res.ok) throw new Error("Bad response");
      setStatus("is-success", t.success);
      form.reset();
    } catch (_) {
      setStatus("is-error", t.error);
    } finally {
      submit.disabled = false;
    }
  });
})();
