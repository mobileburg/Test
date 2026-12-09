// Конструктор углеродного скелета на сетке: атомы C в узлах, связи только между соседними узлами (и по диагонали).
// Водород дописывается автоматически по валентности 4.
(function () {
  const COLS = 6, ROWS = 4, S = 62, R = 18;
  const NS = "http://www.w3.org/2000/svg";
  const sub = (s) => s.replace(/(\d+)/g, '<tspan font-size="10" dy="3">$1</tspan><tspan dy="-3"></tspan>');
  const cx = (c) => (c + 0.5) * S, cy = (r) => (r + 0.5) * S;

  function labelOf(v) {
    if (v > 4) return "C";
    const h = 4 - v;
    return h === 0 ? "C" : h === 1 ? "CH" : "CH" + h;
  }

  function toMol(st) {
    return { n: st.atoms.length, bonds: st.bonds.map((b) => [b.a, b.b, b.o]) };
  }

  function valences(st) {
    const v = st.atoms.map(() => 0);
    st.bonds.forEach((b) => { v[b.a] += b.o; v[b.b] += b.o; });
    return v;
  }

  function drawBond(x1, y1, x2, y2, o, color) {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, px = -uy, py = ux;
    const a = R + 1, sx = x1 + ux * a, sy = y1 + uy * a, ex = x2 - ux * a, ey = y2 - uy * a;
    const offs = o === 2 ? [-3.2, 3.2] : o === 3 ? [-5, 0, 5] : [0];
    return offs.map((k) => '<line x1="' + (sx + px * k) + '" y1="' + (sy + py * k) + '" x2="' + (ex + px * k) + '" y2="' + (ey + py * k) + '" stroke="' + color + '" stroke-width="2.4" stroke-linecap="round"/>').join("");
  }

  function drawAtom(x, y, v, extra) {
    const bad = v > 4;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="' + (bad ? "#ffe0dc" : "#fff") + '" stroke="' + (bad ? "#c43c3c" : "#2b2b2b") + '" stroke-width="2.6"' + (extra || "") + "/>" +
      '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="' + (labelOf(v).length > 2 ? 13 : 15) + '" font-weight="700" fill="' + (bad ? "#c43c3c" : "#1f2430") + '">' + sub(labelOf(v)) + "</text>";
  }

  function staticSvg(st) {
    if (!st.atoms.length) return "";
    const v = valences(st);
    const xs = st.atoms.map((a) => cx(a.c)), ys = st.atoms.map((a) => cy(a.r));
    const x0 = Math.min(...xs) - R - 4, y0 = Math.min(...ys) - R - 4;
    const w = Math.max(...xs) - x0 + R + 4, h = Math.max(...ys) - y0 + R + 4;
    let g = "";
    st.bonds.forEach((b) => { g += drawBond(xs[b.a], ys[b.a], xs[b.b], ys[b.b], b.o, "#1f2430"); });
    st.atoms.forEach((a, i) => { g += drawAtom(xs[i], ys[i], v[i]); });
    return '<svg viewBox="' + x0 + " " + y0 + " " + w + " " + h + '" width="' + Math.round(w * 0.8) + '" height="' + Math.round(h * 0.8) + '" font-family="system-ui, sans-serif">' + g + "</svg>";
  }

  function MolBuilder(root, opts) {
    opts = opts || {};
    let st = { atoms: [], bonds: [] };
    const hist = [];
    let sel = -1, erase = false, drag = null;

    root.classList.add("mb");
    root.innerHTML =
      '<div class="mb-tools">' +
      '<span class="mb-tray" title="Перетащи атом на поле"><span class="mb-ball">C</span></span>' +
      '<button type="button" data-act="erase">Ластик</button>' +
      '<button type="button" data-act="undo">Отменить</button>' +
      '<button type="button" data-act="clear">Очистить</button>' +
      "</div>" +
      '<svg class="mb-field" viewBox="0 0 ' + COLS * S + " " + ROWS * S + '" font-family="system-ui, sans-serif"></svg>' +
      '<div class="mb-status"></div>';
    const svg = root.querySelector("svg"), status = root.querySelector(".mb-status");
    const bErase = root.querySelector('[data-act="erase"]');

    const atAt = (c, r) => st.atoms.findIndex((a) => a.c === c && a.r === r);
    const near = (i, c, r) => { const a = st.atoms[i]; return Math.max(Math.abs(a.c - c), Math.abs(a.r - r)) === 1; };
    const bondOf = (i, j) => st.bonds.findIndex((b) => (b.a === i && b.b === j) || (b.a === j && b.b === i));
    const save = () => { hist.push(JSON.stringify(st)); if (hist.length > 100) hist.shift(); };
    let note = "";

    function changed() {
      render();
      if (opts.onChange) opts.onChange();
    }

    function removeAtom(i) {
      st.bonds = st.bonds.filter((b) => b.a !== i && b.b !== i).map((b) => ({ a: b.a > i ? b.a - 1 : b.a, b: b.b > i ? b.b - 1 : b.b, o: b.o }));
      st.atoms.splice(i, 1);
    }

    function addAtom(c, r) {
      st.atoms.push({ c, r });
      return st.atoms.length - 1;
    }

    function link(i, j) {
      const k = bondOf(i, j);
      if (k < 0) st.bonds.push({ a: i, b: j, o: 1 });
      else st.bonds[k].o = st.bonds[k].o % 3 + 1;
    }

    function pt(e) {
      const p = svg.createSVGPoint();
      p.x = e.clientX; p.y = e.clientY;
      const q = p.matrixTransform(svg.getScreenCTM().inverse());
      return { x: q.x, y: q.y };
    }

    function nodeAt(p) {
      const c = Math.floor(p.x / S), r = Math.floor(p.y / S);
      if (c < 0 || r < 0 || c >= COLS || r >= ROWS) return null;
      return { c, r };
    }

    function hit(p) {
      const dist = st.atoms.map((a) => Math.hypot(cx(a.c) - p.x, cy(a.r) - p.y));
      for (let i = 0; i < dist.length; i++) if (dist[i] <= R + 2) return { atom: i };
      for (let k = 0; k < st.bonds.length; k++) {
        const A = st.atoms[st.bonds[k].a], B = st.atoms[st.bonds[k].b];
        const x1 = cx(A.c), y1 = cy(A.r), x2 = cx(B.c), y2 = cy(B.r);
        const L2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
        const t = Math.max(0, Math.min(1, ((p.x - x1) * (x2 - x1) + (p.y - y1) * (y2 - y1)) / L2));
        if (Math.hypot(x1 + t * (x2 - x1) - p.x, y1 + t * (y2 - y1) - p.y) <= 11) return { bond: k };
      }
      for (let i = 0; i < dist.length; i++) if (dist[i] <= R + 9) return { atom: i };
      const n = nodeAt(p);
      return n ? { node: n } : {};
    }

    function tap(h) {
      note = "";
      if (h.atom != null) {
        if (erase) { save(); removeAtom(h.atom); sel = -1; return changed(); }
        if (sel < 0 || sel === h.atom) { sel = sel === h.atom ? -1 : h.atom; return render(); }
        const A = st.atoms[h.atom];
        if (!near(sel, A.c, A.r)) { sel = h.atom; note = "Связь можно провести только к соседнему атому."; return render(); }
        save(); link(sel, h.atom); sel = h.atom; return changed();
      }
      if (h.bond != null) {
        save();
        if (erase) st.bonds.splice(h.bond, 1);
        else st.bonds[h.bond].o = st.bonds[h.bond].o % 3 + 1;
        return changed();
      }
      if (h.node) {
        if (erase) return;
        save();
        const j = addAtom(h.node.c, h.node.r);
        if (sel >= 0 && near(sel, h.node.c, h.node.r)) link(sel, j);
        sel = j;
        return changed();
      }
    }

    function render(tmp) {
      const v = valences(st);
      let g = "";
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) g += '<circle cx="' + cx(c) + '" cy="' + cy(r) + '" r="3" fill="#c3cad6"/>';
      if (sel >= 0) {
        const A = st.atoms[sel];
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          const c = A.c + dc, r = A.r + dr;
          if ((dc || dr) && c >= 0 && r >= 0 && c < COLS && r < ROWS && atAt(c, r) < 0) g += '<circle cx="' + cx(c) + '" cy="' + cy(r) + '" r="7" fill="#d6e4ff"/>';
        }
      }
      st.bonds.forEach((b) => {
        const A = st.atoms[b.a], B = st.atoms[b.b];
        g += drawBond(cx(A.c), cy(A.r), cx(B.c), cy(B.r), b.o, "#1f2430");
      });
      if (tmp) g += '<line x1="' + tmp.x1 + '" y1="' + tmp.y1 + '" x2="' + tmp.x2 + '" y2="' + tmp.y2 + '" stroke="#0b57d0" stroke-width="2.4" stroke-dasharray="5 4"/>';
      st.atoms.forEach((a, i) => {
        if (i === sel) g += '<circle cx="' + cx(a.c) + '" cy="' + cy(a.r) + '" r="' + (R + 5) + '" fill="none" stroke="#0b57d0" stroke-width="2" stroke-dasharray="4 3"/>';
        g += drawAtom(cx(a.c), cy(a.r), v[i]);
      });
      svg.innerHTML = g;
      bErase.classList.toggle("on", erase);
      root.classList.toggle("erasing", erase);
      const inf = st.atoms.length && window.Chem ? Chem.info(toMol(st)) : null;
      let s = note;
      if (!s) {
        if (!inf) s = "Нажми на точку — появится атом C. Веди от атома к соседней точке — новый атом со связью. Нажми на связь (или по очереди на два соседних атома) — одинарная → двойная → тройная.";
        else if (inf.over.length) s = "<b class='mb-bad'>У атома углерода больше четырёх связей — так не бывает. Убери лишнюю связь.</b>";
        else if (!inf.conn) s = "Сейчас атомы не соединены в одну молекулу: " + st.atoms.length + " C.";
        else s = "Сейчас: <b>" + inf.formula.replace(/(\d+)/g, "<sub>$1</sub>") + "</b> — " + inf.cls + ". Водород дописан сам.";
      }
      status.innerHTML = s;
    }

    svg.addEventListener("contextmenu", (e) => e.preventDefault());
    svg.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const p = pt(e), h = hit(p);
      drag = { id: e.pointerId, h, x: p.x, y: p.y, moved: false };
      try { svg.setPointerCapture(e.pointerId); } catch (err) {}
    });
    svg.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const p = pt(e);
      if (!drag.moved && Math.hypot(p.x - drag.x, p.y - drag.y) < 12) return;
      drag.moved = true;
      if (drag.h.atom != null && !erase) {
        const A = st.atoms[drag.h.atom];
        render({ x1: cx(A.c), y1: cy(A.r), x2: p.x, y2: p.y });
      }
    });
    function up(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag;
      drag = null;
      if (!d.moved) return tap(d.h);
      if (d.h.atom == null || erase) return render();
      const n = nodeAt(pt(e));
      const i = d.h.atom, A = st.atoms[i];
      note = "";
      if (!n || (n.c === A.c && n.r === A.r)) return render();
      if (!near(i, n.c, n.r)) { note = "Тяни связь только к соседней точке."; return render(); }
      save();
      let j = atAt(n.c, n.r);
      if (j < 0) j = addAtom(n.c, n.r);
      link(i, j);
      sel = j;
      changed();
    }
    svg.addEventListener("pointerup", up);
    svg.addEventListener("pointercancel", () => { drag = null; render(); });

    const tray = root.querySelector(".mb-ball");
    let ghost = null, tid = null;
    tray.addEventListener("pointerdown", (e) => {
      tid = e.pointerId;
      try { tray.setPointerCapture(tid); } catch (err) {}
      e.preventDefault();
    });
    tray.addEventListener("pointermove", (e) => {
      if (e.pointerId !== tid) return;
      if (!ghost) { ghost = document.createElement("span"); ghost.className = "mb-ball mb-ghost"; ghost.textContent = "C"; document.body.appendChild(ghost); }
      ghost.style.left = e.clientX - 20 + "px";
      ghost.style.top = e.clientY - 20 + "px";
    });
    tray.addEventListener("pointerup", (e) => {
      if (e.pointerId !== tid) return;
      tid = null;
      const had = !!ghost;
      if (ghost) { ghost.remove(); ghost = null; }
      if (!had) { note = "Перетащи шарик C на точку поля — или просто нажми на точку."; return render(); }
      const r = svg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      const n = nodeAt(pt(e));
      if (!n || atAt(n.c, n.r) >= 0) return;
      note = "";
      save();
      const j = addAtom(n.c, n.r);
      if (sel >= 0 && near(sel, n.c, n.r)) link(sel, j);
      sel = j;
      changed();
    });
    tray.addEventListener("pointercancel", () => { tid = null; if (ghost) { ghost.remove(); ghost = null; } });

    root.querySelector(".mb-tools").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      note = "";
      if (b.dataset.act === "erase") { erase = !erase; sel = -1; return render(); }
      if (b.dataset.act === "undo") { if (hist.length) { st = JSON.parse(hist.pop()); sel = -1; changed(); } return; }
      if (b.dataset.act === "clear") { if (st.atoms.length) { save(); st = { atoms: [], bonds: [] }; sel = -1; changed(); } }
    });

    render();
    return {
      mol: () => toMol(st),
      state: () => JSON.parse(JSON.stringify(st)),
      empty: () => !st.atoms.length,
      clear() { st = { atoms: [], bonds: [] }; hist.length = 0; sel = -1; note = ""; render(); },
      set(s) { st = JSON.parse(JSON.stringify(s)); sel = -1; note = ""; render(); },
      say(html) { note = html; render(); }
    };
  }

  MolBuilder.svg = staticSvg;
  window.MolBuilder = MolBuilder;
})();
