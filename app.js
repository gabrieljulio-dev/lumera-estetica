(() => {
  "use strict";
  const config = window.LUMERA;
  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const serviceGrid = document.querySelector("#service-grid");
  const serviceSelect = document.querySelector("#booking-service");
  config.services.forEach((service) => {
    const card = make("article", "service-card");
    const figure = make("figure", "service-image");
    const image = make("img");
    image.src = `assets/${service.image}-640.webp`;
    image.srcset = `assets/${service.image}-420.webp 420w, assets/${service.image}-640.webp 640w, assets/${service.image}-1280.webp 1280w`;
    image.sizes = "(max-width: 420px) calc(100vw - 40px), (max-width: 760px) 50vw, (max-width: 1200px) 33vw, 380px";
    image.alt = service.alt;
    image.width = 1280;
    image.height = 854;
    image.loading = "lazy";
    image.decoding = "async";
    figure.append(image);
    const meta = make("div", "service-meta");
    meta.append(make("span", "", "TRATAMENTO"), make("span", "", service.number));
    const title = make("h3", "", service.title);
    const description = make("p", "", service.description);
    const details = make("a", "", "Saiba mais");
    details.href = "#agendamento";
    details.setAttribute("aria-label", `Saiba mais sobre ${service.title}`);
    details.addEventListener("click", () => { serviceSelect.value = service.title; });
    const arrow = make("span", "", "↗");
    arrow.setAttribute("aria-hidden", "true");
    details.append(" ", arrow);
    card.append(figure, meta, title, description, details);
    serviceGrid.append(card);

    const option = make("option", "", service.title);
    option.value = service.title;
    serviceSelect.append(option);
  });

  const faqList = document.querySelector("#faq-list");
  config.faqs.forEach((faq, index) => {
    const item = make("details", "faq-item");
    const summary = make("summary");
    summary.append(make("span", "faq-number", String(index + 1).padStart(2, "0")));
    summary.append(make("span", "", faq.question));
    const plus = make("span", "faq-plus", "+");
    plus.setAttribute("aria-hidden", "true");
    summary.append(plus);
    item.append(summary, make("p", "", faq.answer));
    faqList.append(item);
  });

  document.querySelector("#address-value").textContent = config.contact.address;
  const hours = document.querySelector("#hours-value");
  config.contact.hours.split("\n").forEach((line, index) => {
    if (index) hours.append(document.createElement("br"));
    hours.append(document.createTextNode(line));
  });
  document.querySelectorAll(".whatsapp-link").forEach((link) => {
    if (/^\d{10,15}$/.test(config.contact.whatsapp)) {
      link.href = `https://wa.me/${config.contact.whatsapp}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Converse pelo WhatsApp ↗";
    } else {
      link.href = "#contato";
      link.removeAttribute("aria-label");
    }
  });
  document.querySelector("#year").textContent = new Date().getFullYear();

  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const closeMenu = () => {
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
  };
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });

  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  const dateInput = document.querySelector("#booking-date");
  const todayISO = () => today.toISOString().slice(0, 10);
  dateInput.min = todayISO();
  const fieldError = (id, message) => {
    const node = document.querySelector(`#${id}-error`);
    if (node) node.textContent = message;
  };
  const clearErrors = (form) => {
    form.querySelectorAll(".field-error").forEach((node) => { node.textContent = ""; });
    form.querySelectorAll("[aria-invalid]").forEach((node) => node.removeAttribute("aria-invalid"));
  };
  const fail = (input, id, message) => {
    input.setAttribute("aria-invalid", "true");
    fieldError(id, message);
  };
  const clearFieldError = (input) => {
    if (!input.hasAttribute("aria-invalid")) return;
    input.removeAttribute("aria-invalid");
    const errorId = input.getAttribute("aria-describedby");
    const error = errorId ? document.getElementById(errorId) : null;
    if (error) error.textContent = "";
  };
  document.querySelectorAll("#booking-form input, #booking-form select, #contact-form input, #contact-form textarea").forEach((input) => {
    input.addEventListener("input", () => clearFieldError(input));
    input.addEventListener("change", () => clearFieldError(input));
  });

  document.querySelector("#booking-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    clearErrors(form);
    document.querySelector("#booking-status").textContent = "";
    const { service, name, phone, date, time } = form.elements;
    let valid = true;
    [[service, "service", "Selecione um serviço."], [name, "name", "Informe seu nome."], [phone, "phone", "Informe um telefone válido."], [date, "date", "Escolha uma data."], [time, "time", "Selecione um período."]].forEach(([input, id, message]) => {
      if (!input.value.trim()) { fail(input, id, message); valid = false; }
    });
    if (phone.value && phone.value.replace(/\D/g, "").length < 10) { fail(phone, "phone", "Digite um telefone com DDD."); valid = false; }
    if (date.value && date.value < todayISO()) { fail(date, "date", "Escolha uma data a partir de hoje."); valid = false; }
    if (!valid) { form.querySelector('[aria-invalid="true"]').focus(); return; }
    document.querySelector("#booking-status").textContent = "Demonstração: seus dados não foram enviados nem armazenados. Nenhum agendamento foi realizado.";
    form.reset();
    dateInput.min = todayISO();
  });

  const contactForm = document.querySelector("#contact-form");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors(contactForm);
    const status = document.querySelector("#contact-status");
    status.textContent = "";
    const { name, email, message } = contactForm.elements;
    let valid = true;
    if (!name.value.trim()) { fail(name, "contact-name", "Informe seu nome."); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { fail(email, "contact-email", "Informe um e-mail válido."); valid = false; }
    if (!message.value.trim()) { fail(message, "contact-message", "Escreva uma mensagem."); valid = false; }
    if (!valid) { contactForm.querySelector('[aria-invalid="true"]').focus(); return; }
    status.textContent = "Demonstração: sua mensagem não foi enviada nem armazenada.";
    contactForm.reset();
  });

  const dialog = document.querySelector("#privacy-dialog");
  document.querySelectorAll('a[href="#privacidade"]').forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    dialog.showModal();
  }));
  document.querySelectorAll(".dialog-close, .dialog-ok").forEach((button) => button.addEventListener("click", () => dialog.close()));
})();
