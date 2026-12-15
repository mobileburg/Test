(function () {
  const P = () => window.GENEA.people;

  function card(id, opts) {
    const p = P()[id];
    if (!p) return "";
    const cls = [
      "card",
      p.gender === "f" ? "f" : "m",
      opts && opts.focus ? "focus" : "",
      id === "egor" ? "ends" : ""
    ].filter(Boolean).join(" ");
    const maiden = p.maiden ? ` <span class="maiden">(${p.maiden})</span>` : "";
    const lines = [];
    if (p.born) lines.push(p.born + (p.died ? " — †" : ""));
    else if (p.died) lines.push("† умер(ла)");
    if (p.place) lines.push(p.place);
    const meta = lines.length ? `<p class="meta">${lines.join("<br>")}</p>` : "";
    const note = p.note ? `<p class="note">${p.note}</p>` : "";
    const need = p.need && p.need.length
      ? `<div class="need">Нужно: ${p.need.join("; ")}</div>`
      : "";
    return `<article class="${cls}" data-id="${id}"><div class="name">${p.name}${maiden}</div>${meta}${note}${need}</article>`;
  }

  function couple(a, b, focus) {
    return `<div class="couple">${card(a, { focus: focus === a })}${card(b, { focus: focus === b })}</div>`;
  }

  function renderDirect() {
    return `
      <div class="gen-label">Дед по отцу</div>
      <div class="gen-row">${card("ivan_g")}</div>
      <div class="gen-label">Родители Дениса</div>
      <div class="gen-row">${couple("yuriy", "valentina")}</div>
      <div class="gen-label">Поколение Дениса</div>
      <div class="gen-row">
        ${couple("andrey", "elena_s")}
        ${couple("denis", "tatyana", "denis")}
      </div>
      <div class="gen-label">Дети</div>
      <div class="gen-row">
        ${card("artem_a")}
        ${card("stas")}
        ${card("misha")}
        ${card("dima")}
      </div>`;
  }

  function renderGorsh() {
    return `
      <div class="gen-label">Иван Горшечников</div>
      <div class="gen-row">${card("ivan_g")}</div>
      <div class="gen-label">Сыновья Ивана</div>
      <div class="gen-row">
        ${couple("valeriy", "vera")}
        ${card("egor")}
        ${couple("yuriy", "valentina")}
      </div>
      <div class="gen-label">Внуки / правнуки (ветка Валерия и Юрия)</div>
      <div class="gen-row">
        ${card("oleg_v")}
        ${card("sergey_v")}
        ${card("maria_g")}
        ${couple("andrey", "elena_s")}
        ${couple("denis", "tatyana", "denis")}
      </div>
      <div class="gen-row">
        ${card("artem_a")}
        ${card("stas")}
        ${card("misha")}
        ${card("dima")}
      </div>`;
  }

  function renderGolub() {
    const sibs = window.GENEA.golubtsovSiblings
      .map((id) => card(id))
      .join("");
    return `
      <div class="gen-label">Прадед / прабабка</div>
      <div class="gen-row">${card("pavel_g")}${card("christina")}</div>
      <div class="gen-label">Дед и бабка</div>
      <div class="gen-row">${couple("alexey_p", "maria_f")}</div>
      <div class="gen-label">Дети Алексея Павловича и Марии Фёдоровны</div>
      <div class="sib-grid" style="margin-top:8px">${sibs}</div>
      <div class="gen-label" style="margin-top:18px">Ветка Нины → Хромыхины</div>
      <div class="gen-row">
        ${couple("vasiliy_l", "nina")}
        ${couple("oleg_b", "natalya_b")}
        ${couple("alexandr_kh", "lyudmila_kh")}
      </div>`;
  }

  function renderGaps() {
    const items = Object.values(P())
      .filter((p) => p.need && p.need.length)
      .map((p) => {
        const tag = p.maiden ? ` (${p.maiden})` : "";
        return `<li><b>${p.name}${tag}</b> — ${p.need.join("; ")}</li>`;
      });
    return `<ul class="gap-list">${items.join("")}</ul>`;
  }

  function show(name) {
    document.querySelectorAll(".genea-panel").forEach((el) => {
      el.hidden = el.dataset.panel !== name;
    });
    document.querySelectorAll(".genea-tabs button").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.dataset.panel === name ? "true" : "false");
    });
  }

  function wireForm() {
    const form = document.getElementById("genea-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const who = (fd.get("who") || "").toString().trim();
      const about = (fd.get("about") || "").toString().trim();
      const facts = (fd.get("facts") || "").toString().trim();
      const contact = (fd.get("contact") || "").toString().trim();
      const body = [
        "Здравствуйте, Денис!",
        "",
        `Кто пишет: ${who || "—"}`,
        `О ком сведения: ${about || "—"}`,
        "",
        "Что известно:",
        facts || "—",
        "",
        `Как связаться: ${contact || "—"}`
      ].join("\n");
      const subject = encodeURIComponent("Родословная: дополнение от родственника");
      const mailto = `mailto:${window.GENEA.contactEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    });
  }

  document.getElementById("panel-direct").innerHTML = renderDirect();
  document.getElementById("panel-gorsh").innerHTML = renderGorsh();
  document.getElementById("panel-golub").innerHTML = renderGolub();
  document.getElementById("panel-gaps").innerHTML = renderGaps();
  document.getElementById("genea-updated").textContent = window.GENEA.updated;

  document.querySelectorAll(".genea-tabs button").forEach((btn) => {
    btn.addEventListener("click", () => show(btn.dataset.panel));
  });
  show("direct");
  wireForm();
})();
