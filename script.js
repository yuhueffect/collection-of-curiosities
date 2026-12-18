/* =====================================================================
   A COLLECTION OF CURIOSITIES · behaviour
   - hangs every object from projects.js on its thread
   - pendulum swing, cursor "air" reaction, depth parallax
   - scroll reveal, labels, project index, return-to-position
   Feel settings are grouped in FEEL below.
   ===================================================================== */
(() => {
  "use strict";
  const T = window.T || (s => s);

  /* ---- Feel: tweak these to make the whole room calmer or livelier ---- */
  const FEEL = {
    swing: 1,          // overall swing amplitude (0 = still, 1 = default, 2 = double)
    cursorPush: 1,     // how strongly objects react to the cursor
    cursorRadius: 1,   // how far away the cursor is "felt" (1 = default)
    scrollParallax: 1, // depth movement while scrolling
    mouseParallax: 1,  // depth movement following the cursor
    mobileBreakpoint: 720
  };

  const all = (window.PROJECTS || []).slice();
  const data = all.filter(p => p.hang !== false && p.image); // hung in the room
  const stage = document.getElementById("stage");
  const roomImg = document.querySelector(".room__img");
  const intro = document.querySelector(".intro");
  const closing = document.getElementById("closing");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const ROOM_RATIO = 1520 / 800; // height / width of the background image
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  let vw = 0, vh = 0, mobile = false, pageH = 0;
  let mouse = { x: -9999, y: -9999, vx: 0, nx: 0.5, ny: 0.5, sx: 0.5, sy: 0.5, t: 0 };
  const items = [];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const draft = p => (window.SHOW_DRAFT_MARKERS && !p.confirmed) ? '<span class="label__draft">draft</span>' : "";

  /* ---------- build the DOM once ---------- */
  data.forEach((p, i) => {
    const li = document.createElement("li");
    li.className = "hang " + (p.depth < 0.45 ? "is-far" : p.depth > 0.75 ? "is-near" : "is-mid");
    li.id = "obj-" + p.id;
    li.innerHTML =
      '<span class="upline" aria-hidden="true"></span>' +
      '<div class="drop">' +
        '<span class="thread" aria-hidden="true"></span>' +
        '<a class="obj" href="' + esc(p.url) + '" aria-label="' + esc(p.title + " — " + p.category + ". " + T("Open project")) + '">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.alt || p.title) + '" ' +
          (i < 3 ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async" draggable="false">' +
        "</a>" +
        '<span class="label" aria-hidden="true">' +
          '<span class="label__no">' + T("No.") + ' ' + pad(i + 1) + draft(p) + "</span>" +
          '<span class="label__title">' + esc(p.title) + "</span>" +
          (p.badge ? '<span class="badge">' + esc(p.badge) + "</span>" : "") +
          '<span class="label__cat">' + esc(p.category) + "</span>" +
          '<span class="label__go"><span>' + T("View project") + '</span><span>→</span></span>' +
        "</span>" +
      "</div>";
    stage.appendChild(li);
    const it = {
      p, i, el: li,
      thread: li.querySelector(".thread"),
      up: li.querySelector(".upline"),
      drop: li.querySelector(".drop"),
      obj: li.querySelector(".obj"),
      img: li.querySelector("img"),
      label: li.querySelector(".label"),
      ratio: 1, // filled when image dims are known
      th: 0, om: 0, tw: 0, twv: 0, // pendulum angle, angular velocity, twist
      phase: (i * 2.399) % (Math.PI * 2),
      visible: i < 4, cx: 0, cy: 0
    };
    it.img.addEventListener("load", () => { it.ratio = it.img.naturalWidth / it.img.naturalHeight; layout(); }, { once: true });
    if (it.img.complete && it.img.naturalWidth) it.ratio = it.img.naturalWidth / it.img.naturalHeight;
    items.push(it);
  });

  /* ---------- project index ---------- */
  const list = document.getElementById("index-list");
  list.innerHTML = all.map((p, i) =>
    '<li class="index__row"><a href="' + esc(p.url) + '">' +
      '<span class="index__no">' + pad(i + 1) + "</span>" +
      '<span class="index__thumb">' + (p.image ? '<img src="' + esc(p.image) + '" alt="" loading="lazy">' : "") + "</span>" +
      '<span class="index__name">' + esc(p.title) + draft(p) + (p.badge ? ' <span class="badge">' + esc(p.badge) + "</span>" : "") + "</span>" +
      '<span class="index__cat">' + esc(p.category) + "</span>" +
      '<span class="index__arrow" aria-hidden="true">→</span>' +
    "</a></li>").join("");

  /* ---------- layout: turns the data values into pixels ---------- */
  // Phones: an asymmetric single column, ~2 objects per screen.
  const MOBILE_X = [30, 68, 38, 72, 26, 62, 44, 70, 32, 66, 40, 74];
  function mobilePlacement(it, k) {
    const p = it.p;
    if (p.mobile) return p.mobile;
    if (k === 0) return { x: 78, y: 0.74, size: 22 }; // beside the scroll hint, under the title
    if (k === 1) return { x: 30, y: 1.02, size: 40 };
    return null; // filled in sequence below
  }

  function layout() {
    vw = document.documentElement.clientWidth;
    vh = window.innerHeight;
    mobile = vw < FEEL.mobileBreakpoint;
    let cursorY = 1.5; // mobile running position, in screens
    let lastBottom = 0;
    let k = 0;

    items.forEach((it) => {
      const p = it.p;
      const hidden = mobile && p.hideOnMobile;
      it.el.hidden = hidden;
      if (hidden) return;
      let x, y, size, thread = p.thread;
      if (mobile) {
        const m = mobilePlacement(it, k);
        if (m) { x = m.x; y = m.y; size = m.size; }
        else {
          // keep similar visual weight: tall objects get narrower
          const area = 0.17 + 0.25 * Math.min(1, p.size / 22);
          size = Math.min(52, Math.max(16, 100 * Math.sqrt(area * area * Math.min(it.ratio, 1.7) / 1.2)));
          x = MOBILE_X[k % MOBILE_X.length];
          y = cursorY;
        }
        thread = Math.min(p.thread, 0.45);
        k++;
      } else { x = p.x; y = p.y; size = p.size; }

      const w = Math.max(64, (size / 100) * vw);
      const h = w / (it.ratio || 1);
      const hx = p.hook ? p.hook.x : 0.5, hy = p.hook ? p.hook.y : 0;
      const tLen = thread * vh;
      const hookTop = y * vh;
      let left = (x / 100) * vw - hx * w;
      left = Math.max(-w * 0.15, Math.min(vw - w * 0.85, left)); // keep on screen

      if (mobile && k > 1) cursorY = y + h / vh + 0.34; // next object starts below this one

      Object.assign(it, { w, h, hx, hy, left, top: hookTop - tLen, tLen, hookTop, size, depth: p.depth });
      it.el.style.cssText = "left:" + left + "px;top:" + (hookTop - tLen) + "px;width:" + w + "px;height:" + (tLen + (1 - hy) * h) + "px";
      it.drop.style.transformOrigin = (hx * w) + "px 0px";
      // the thread always carries on upwards, out of view (or to the ceiling),
      // so the object never looks like it floats
      const up = Math.max(0, hookTop - tLen); // all the way to the ceiling; shown only while its object is near the view
      it.up.style.cssText = "left:" + (hx * w) + "px;top:" + (-up) + "px;height:" + (up + 2) + "px";
      it.thread.style.cssText = "left:" + (hx * w) + "px;height:" + (tLen + 2) + "px";
      it.obj.style.cssText = "top:" + (tLen - hy * h) + "px;width:" + w + "px;height:" + h + "px";
      it.img.style.setProperty("--hx", hx * 100 + "%");
      it.img.style.setProperty("--hy", hy * 100 + "%");

      // label beside the object, on the side with more room
      const lw = mobile ? 176 : 210;
      const right = (left + w + lw + 24 < vw) && (x < 62 || left - lw - 16 < 0);
      it.label.style.right = "auto";
      it.label.style.left = right ? (w + 12) + "px" : (-lw - 12) + "px";
      it.label.style.top = (tLen + h * 0.32) + "px";
      if (!finePointer.matches) { // touch: a small caption under the object
        if (left + w / 2 > vw * 0.55) { // object on the right: align caption to its right edge
          it.label.style.left = "auto";
          it.label.style.right = Math.max(0, left + w - vw + 12) + "px";
        } else {
          it.label.style.right = "auto";
          it.label.style.left = Math.max(-left + 12, w * 0.08) + "px";
        }
        it.label.style.top = (tLen - hy * h + h + 6) + "px";
      }
      lastBottom = Math.max(lastBottom, hookTop + h);
    });

    // the page ends with the floor of the room + closing text
    const closingH = closing.offsetHeight;
    pageH = Math.max(lastBottom + closingH + vh * 0.35, vh * 2);
    stage.style.height = pageH + "px";
    document.querySelector(".exhibition").style.height = pageH + "px";

    // background: scale the painted room to cover the width, never stretched
    const bw = Math.max(vw, (vh * 1.5) / ROOM_RATIO);
    const bh = bw * ROOM_RATIO;
    roomImg.style.width = bw + "px";
    roomImg.style.height = bh + "px";
    roomImg.style.marginLeft = (-bw / 2) + "px";
    roomImg._travel = Math.max(0, bh - vh);
    frame(performance.now(), true);
  }

  /* ---------- reveal when objects enter the view ---------- */
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const it = items.find(x => x.el === e.target);
      if (!it) return;
      it.visible = e.isIntersecting;
      e.target.classList.toggle("is-near", e.isIntersecting);
      if (e.isIntersecting) it.el.classList.add("is-in");
    });
  }, { rootMargin: "25% 0px 25% 0px" });
  items.forEach(it => seen.observe(it.el));

  /* ---------- motion loop ---------- */
  let last = performance.now();
  function frame(now, force) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    const still = reduce.matches;
    const sy = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    // room drifts from ceiling (top) to floor (bottom) across the whole scroll
    if (roomImg._travel !== undefined) {
      const prog = Math.min(1, Math.max(0, sy / maxScroll));
      roomImg.style.transform = "translate3d(0," + (-prog * roomImg._travel).toFixed(1) + "px,0)";
    }

    // smooth the cursor for parallax
    mouse.sx += (mouse.nx - mouse.sx) * 0.06;
    mouse.sy += (mouse.ny - mouse.sy) * 0.06;
    mouse.vx *= 0.88;

    const t = now / 1000;
    const swingScale = FEEL.swing * (mobile ? 0.6 : 1);

    for (const it of items) {
      if (it.el.hidden || it.w === undefined) continue;
      if (!it.visible && !force) continue;
      const p = it.p, d = it.depth;

      // depth parallax (near objects move more)
      const centerDoc = it.hookTop + it.h * (0.5 - it.hy);
      const par = still || mobile ? 0 : (sy + vh / 2 - centerDoc) * (d - 0.55) * 0.14 * FEEL.scrollParallax;
      const mx = still || !finePointer.matches ? 0 : (mouse.sx - 0.5) * -22 * d * FEEL.mouseParallax;
      const my = still || !finePointer.matches ? 0 : (mouse.sy - 0.5) * -10 * d * FEEL.mouseParallax;

      if (!still) {
        // pendulum: heavier/larger objects swing slower and less
        const period = (5.2 + p.thread * 3 + it.size * 0.06) / (p.speed || 1);
        const amp = 1.25 * Math.pow(12 / it.size, 0.35) * swingScale;
        const rest = amp * Math.sin((t * Math.PI * 2) / period + it.phase);
        const k = 6 * Math.pow(10 / it.size, 0.4) * (p.speed || 1);
        let force = -k * (it.th - rest) - 1.6 * it.om;
        let twistForce = -5 * it.tw - 1.4 * it.twv;

        // the visitor's presence moves the air: proximity + cursor movement
        if (finePointer.matches && mouse.x > -9000) {
          const dx = it.cx - mouse.x, dy = it.cy - mouse.y;
          const R = Math.max(170, Math.max(it.w, it.h) * 0.95) * FEEL.cursorRadius;
          const dist = Math.hypot(dx, dy);
          if (dist < R) {
            const f = (1 - dist / R) ** 2;
            const pushK = FEEL.cursorPush * (0.55 + d) / Math.pow(it.size / 12, 0.4);
            force += Math.sign(dx) * f * 9 * pushK;           // lean away
            force += -mouse.vx * f * 0.045 * pushK;           // follow the draft
            twistForce += -mouse.vx * f * 0.06 * pushK + Math.sign(dx) * f * 2.5 * pushK;
          }
        }
        it.om += force * dt;
        it.th += it.om * dt;
        it.twv += twistForce * dt;
        it.tw += it.twv * dt;
        it.th = Math.max(-9, Math.min(9, it.th));
        it.tw = Math.max(-8, Math.min(8, it.tw));
      } else { it.th = 0; it.tw = 0; }

      const rot = it.th;
      it.el.style.transform = "translate3d(" + mx.toFixed(2) + "px," + (par + my).toFixed(2) + "px,0)";
      it.drop.style.transform = "rotate(" + rot.toFixed(3) + "deg)";
      if (!it.el.classList.contains("is-entering")) {
        it.img.style.transform = "rotate(" + ((p.rotation || 0) + it.tw * 0.6).toFixed(3) + "deg) scaleX(" + (1 - Math.abs(it.tw) * 0.004).toFixed(4) + ")";
      }
      it.label.style.transform = "rotate(" + (-rot).toFixed(3) + "deg)";

      // screen position of the object's centre (used for cursor proximity)
      it.cx = it.left + it.w / 2 + mx + Math.sin(rot * Math.PI / 180) * (it.tLen + it.h / 2);
      it.cy = centerDoc + par + my - sy;
    }
  }
  function loop(now) { frame(now); requestAnimationFrame(loop); }

  /* ---------- pointer ---------- */
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const now = performance.now();
    const dtm = Math.max(8, now - mouse.t);
    if (mouse.x > -9000) mouse.vx = mouse.vx * 0.5 + ((e.clientX - mouse.x) / dtm) * 16 * 0.5;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.t = now;
    mouse.nx = e.clientX / vw; mouse.ny = e.clientY / vh;
  }, { passive: true });
  document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });

  /* ---------- entering a project (and coming back) ---------- */
  stage.addEventListener("click", (e) => {
    const a = e.target.closest("a.obj");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    store.set("cc-scroll", String(window.scrollY));
    if (reduce.matches) return; // go straight there
    e.preventDefault();
    const li = a.closest(".hang");
    li.classList.add("is-entering");
    document.body.classList.add("leaving");
    setTimeout(() => { location.href = a.href; }, 520);
  });
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("leaving");
    items.forEach(it => it.el.classList.remove("is-entering"));
  });

  /* ---------- views: exhibition <-> index ---------- */
  const indexEl = document.getElementById("project-index");
  const main = document.querySelector(".exhibition");
  const navLinks = document.querySelectorAll(".nav a[data-view]");
  let savedY = 0;
  function route() {
    const h = location.hash.slice(1);
    const showIndex = h === "index";
    if (showIndex && indexEl.hidden) {
      savedY = window.scrollY;
      indexEl.hidden = false;
      document.body.classList.add("index-open");
      main.setAttribute("inert", "");
      indexEl.querySelector("h2").setAttribute("tabindex", "-1");
      indexEl.querySelector("h2").focus({ preventScroll: true });
    } else if (!showIndex && !indexEl.hidden) {
      indexEl.hidden = true;
      document.body.classList.remove("index-open");
      main.removeAttribute("inert");
      if (h === "top" || h === "") window.scrollTo(0, savedY);
    }
    navLinks.forEach(a => { if ((a.dataset.view === "index") === showIndex) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    // coming back from a project page via a link like index.html#obj-hat
    if (h.startsWith("obj-")) {
      const it = items.find(x => x.el.id === h);
      if (it) window.scrollTo(0, Math.max(0, it.hookTop - vh * 0.35));
    }
  }
  // "Exhibition" link keeps your place instead of jumping to the top
  navLinks[0].addEventListener("click", (e) => {
    if (!indexEl.hidden) { e.preventDefault(); history.pushState(null, "", location.pathname + location.search); route(); }
  });
  window.addEventListener("hashchange", route);

  /* ---------- keyboard: show the label of the focused object ---------- */
  stage.addEventListener("focusin", (e) => { const li = e.target.closest(".hang"); if (li) li.classList.add("show-label"); });
  stage.addEventListener("focusout", (e) => { const li = e.target.closest(".hang"); if (li) li.classList.remove("show-label"); });

  /* ---------- start ---------- */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  let lastW = 0, lastH = 0;
  function onResize() {
    const w = document.documentElement.clientWidth, h = window.innerHeight;
    // ignore small height changes from mobile browser bars
    if (w !== lastW || Math.abs(h - lastH) > 140) { lastW = w; lastH = h; layout(); }
  }
  window.addEventListener("resize", onResize);
  onResize();
  route();
  const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  const back = nav && nav.type === "back_forward";
  const y0 = Number(store.get("cc-scroll"));
  if (back && y0) requestAnimationFrame(() => window.scrollTo(0, y0));
  if (document.fonts) document.fonts.ready.then(layout);
  requestAnimationFrame(loop);
})();
