(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PLACEHOLDER =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><rect width="160" height="100" fill="#ececea"/><text x="80" y="55" font-family="sans-serif" font-size="9" fill="#8a8f96" text-anchor="middle">No preview</text></svg>',
    );

  const esc = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const url = (p) => encodeURI(String(p ?? ""));
  const list = (v) =>
    Array.isArray(v)
      ? v.filter((x) => (x && typeof x === "object" ? false : x))
      : [];
  const safeLink = (u) => /^https?:\/\//i.test(u || "");

  function getRegistry() {
    const r = window.PORTFOLIO_ASSETS;
    const ok = r && typeof r === "object";
    if (!ok)
      console.error(
        "PORTFOLIO_ASSETS is missing or malformed. Run scripts/generate_assets.py.",
      );
    const arr = (k) =>
      ok && Array.isArray(r[k])
        ? r[k].filter((e) => e && typeof e === "object" && !e.missing)
        : [];
    return {
      ok,
      projects: arr("projects"),
      samples: arr("samples"),
      certificates: arr("certificates"),
    };
  }

  function projectCard(p) {
    const tech = list(p.technologies)
      .map((t) => `<li>${esc(t)}</li>`)
      .join("");
    const feats = list(p.features)
      .map((f) => `<li>${esc(f)}</li>`)
      .join("");
    const links = [
      safeLink(p.github) &&
        `<a class="btn small" href="${esc(p.github)}" target="_blank" rel="noopener">Source code</a>`,
      safeLink(p.demo) &&
        `<a class="btn small" href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo</a>`,
    ]
      .filter(Boolean)
      .join("");
    const details =
      p.problem || feats
        ? `<details><summary>Problem and key features</summary>${p.problem ? `<p><strong>Problem:</strong> ${esc(p.problem)}</p>` : ""}${feats ? `<ul>${feats}</ul>` : ""}</details>`
        : "";

    // Determine the card-level link target
    const cardHref = safeLink(p.url)
      ? p.url
      : safeLink(p.github)
        ? p.github
        : safeLink(p.demo)
          ? p.demo
          : "";
    const isExternal = /^https?:\/\//i.test(cardHref);
    const linkAttrs = isExternal
      ? `href="${esc(cardHref)}" target="_blank" rel="noopener"`
      : `href="${esc(cardHref)}"`;

    const inner = `
      <img class="thumb" loading="lazy" width="640" height="400" src="${p.image ? url(p.image) : PLACEHOLDER}" alt="${p.image ? esc(p.title) + " screenshot" : ""}">
      <div class="card-body">
        <span class="badge">${esc(p.category || "Other")}</span>
        <h3>${esc(p.title || "Untitled")}</h3>
        ${p.description ? `<p>${esc(p.description)}</p>` : ""}
        ${details}
        ${tech ? `<ul class="tags">${tech}</ul>` : ""}
        ${links ? `<div class="card-actions">${links}</div>` : ""}
      </div>`;

    return cardHref
      ? `<a class="card card-link reveal" data-category="${esc(p.category || "Other")}" ${linkAttrs}>${inner}</a>`
      : `<article class="card reveal" data-category="${esc(p.category || "Other")}">${inner}</article>`;
  }

  function certificateCard(c) {
    const type = String(
      c.type || (c.file || "").split(".").pop() || "",
    ).toLowerCase();
    const isPdf = type === "pdf",
      isImg = ["png", "jpg", "jpeg", "webp"].includes(type);
    if (!c.file || (!isPdf && !isImg)) return "";
    const f = url(c.file),
      title = esc(c.title || "Certificate");
    const thumb = isImg
      ? `<button class="thumb-btn" data-preview="${f}" data-alt="${title}" aria-label="Preview ${title}"><img class="thumb" loading="lazy" src="${f}" alt="${title} certificate preview"></button>`
      : `<img class="thumb" src="${PLACEHOLDER}" alt="" aria-hidden="true">`;
    const view = isImg
      ? `<button class="btn small" data-preview="${f}" data-alt="${title}">View certificate</button>`
      : `<a class="btn small" href="${f}" target="_blank" rel="noopener">View certificate</a>`;
    return `<article class="card reveal">${thumb}<div class="card-body">
      <span class="badge">${esc(c.kind || "Certificate")} · ${esc(type.toUpperCase())}</span><h3>${title}</h3>
      <p class="meta">${esc([c.issuer, c.date].filter(Boolean).join(", "))}</p>${c.description ? `<p>${esc(c.description)}</p>` : ""}
      <div class="card-actions">${view}<a class="btn small" href="${f}" download>Download</a></div></div></article>`;
  }

  function render(el, items, fn, empty) {
    if (!el) return;
    let html = "";
    try {
      html = items.map(fn).join("");
    } catch (e) {
      console.error(e);
    }
    el.innerHTML = html || `<p class="state">${empty}</p>`;
    $$("img.thumb", el).forEach((img) =>
      img.addEventListener(
        "error",
        () => {
          img.src = PLACEHOLDER;
        },
        { once: true },
      ),
    );
  }

  function buildFilters(projects) {
    const box = $("#project-filters"),
      cats = [...new Set(projects.map((p) => p.category || "Other"))];
    if (!box || cats.length < 2) return;
    box.innerHTML = ["All", ...cats]
      .map(
        (c, i) =>
          `<button class="chip" aria-pressed="${i === 0}" data-filter="${esc(c)}">${esc(c)}</button>`,
      )
      .join("");
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b) return;
      $$(".chip", box).forEach((x) =>
        x.setAttribute("aria-pressed", String(x === b)),
      );
      $$("#project-grid .card").forEach((card) => {
        card.hidden =
          b.dataset.filter !== "All" &&
          card.dataset.category !== b.dataset.filter;
      });
    });
  }

  function setupModal() {
    const modal = $("#modal"),
      img = $("#modal-img");
    let opener = null;
    const close = () => {
      modal.hidden = true;
      img.src = "";
      opener?.focus();
    };
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-preview]");
      if (t) {
        opener = t;
        img.src = t.dataset.preview;
        img.alt = t.dataset.alt + " certificate";
        modal.hidden = false;
        $(".modal-close").focus();
      } else if (e.target === modal || e.target.closest(".modal-close"))
        close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) close();
    });
  }

  function setupNav() {
    const toggle = $(".nav-toggle"),
      links = $("#nav-links");
    toggle.addEventListener("click", () => {
      const o = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!o));
      links.classList.toggle("open", !o);
    });
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    const anchors = $$(".nav-links a"),
      top = $("#to-top");
    const spy = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (en.isIntersecting)
            anchors.forEach((a) => {
              const on = a.getAttribute("href") === "#" + en.target.id;
              a.classList.toggle("active", on);
              on
                ? a.setAttribute("aria-current", "true")
                : a.removeAttribute("aria-current");
            });
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    $$("main section[id]").forEach((s) => spy.observe(s));
    addEventListener(
      "scroll",
      () => {
        top.hidden = scrollY < 600;
      },
      { passive: true },
    );
    top.addEventListener("click", () =>
      scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }),
    );
  }

  function setupReveal() {
    const items = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window))
      return items.forEach((i) => i.classList.add("in"));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    items.forEach((i) => io.observe(i));
  }

  function setupCardLinks() {
    const grid = $("#project-grid");
    if (!grid) return;
    grid.addEventListener("click", (e) => {
      // Ignore clicks on real links/buttons/details
      if (e.target.closest("a, button, summary, details")) return;
      const card = e.target.closest(".card[data-href]");
      if (!card) return;
      const href = card.dataset.href;
      if (/^https?:\/\//i.test(href)) window.open(href, "_blank", "noopener");
      else location.href = href;
    });
    grid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest(".card[data-href]");
      if (!card || e.target.closest("a, button, summary, details")) return;
      e.preventDefault();
      card.click();
    });
    grid.querySelectorAll(".card[data-href]").forEach((c) => {
      c.tabIndex = 0;
      c.style.cursor = "pointer";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const reg = getRegistry();
    render(
      $("#project-grid"),
      reg.projects,
      projectCard,
      "No projects yet. Add images to assets/images/projects/ and run scripts/generate_assets.py.",
    );
    render(
      $("#sample-grid"),
      reg.samples,
      projectCard,
      "No sample projects yet. Add images to assets/images/projects/samples/ and run scripts/generate_assets.py.",
    );
    render(
      $("#certificate-grid"),
      reg.certificates,
      certificateCard,
      "No certificates yet. Add files to assets/documents/certificates/ and run scripts/generate_assets.py.",
    );
    buildFilters(reg.projects);
    setupModal();
    setupNav();
    setupReveal();
    setupCardLinks();
    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  });
})();
