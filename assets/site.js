/* Plinth, русская версия. Только готовые примеры, ничего не отправляется. */
(function () {
  "use strict";
  var Q = function (s, r) { return (r || document).querySelector(s); };
  var QA = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var qs = new URLSearchParams(location.search);
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || qs.has("static");
  if (qs.has("static")) document.documentElement.classList.add("static");
  /* неразрывный пробел после коротких слов в строках, которые рисует скрипт */
  var NB = "\u00a0";
  var nb = function (t) { return String(t).replace(/(^|[\s(«„])(а|в|во|и|к|ко|о|об|с|со|у|я|не|ни|но|на|по|за|из|от|до|для|при|без|под|над|или|да|же|как|что|это) (?=\S)/giu, "$1$2" + NB).replace(/(\d) (?=[₽%]|px|фото|мес)/g, "$1" + NB); };
  var hasG = function () { return typeof window.gsap !== "undefined" && !reduce; };

  /* reveal */
  var rv = QA(".rv");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add("is-in"); });

  /* menu sheet */
  var sheet = Q("#sheet"), lastBtn = null;
  function openMenu(b) { if (!sheet) return; lastBtn = b; sheet.classList.add("is-open"); sheet.setAttribute("aria-hidden", "false"); QA("[data-menu]").forEach(function (x) { x.setAttribute("aria-expanded", "true"); }); void sheet.offsetWidth; var c = Q(".x", sheet); if (c) { c.focus(); setTimeout(function () { c.focus(); }, 60); } document.documentElement.style.overflow = "hidden"; }
  function closeMenu() { if (!sheet || !sheet.classList.contains("is-open")) return; sheet.classList.remove("is-open"); sheet.setAttribute("aria-hidden", "true"); QA("[data-menu]").forEach(function (x) { x.setAttribute("aria-expanded", "false"); }); document.documentElement.style.overflow = ""; if (lastBtn) lastBtn.focus(); }
  QA("[data-menu]").forEach(function (b) { b.addEventListener("click", function () { openMenu(b); }); });
  QA("[data-close]").forEach(function (b) { b.addEventListener("click", closeMenu); });
  QA(".sheet__l,.sheet .btn").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
    if (e.key === "Tab" && sheet && sheet.classList.contains("is-open")) {
      var f = QA("a,button", sheet).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  var mq = matchMedia("(min-width:1000px)"); mq.addEventListener && mq.addEventListener("change", function () { if (mq.matches) closeMenu(); });

  /* hero: crossfade of four scenes of the same product (replaces the card's background video) */
  var hero = Q("[data-hero]");
  if (hero) {
    var imgs = QA("img", hero);
    imgs.forEach(function (i) { i.loading = "eager"; });
    if (hasG() && imgs.length > 1) {
      var hold = 5.2, fade = 1.4, n = imgs.length, tl = window.gsap.timeline({ repeat: -1 });
      window.gsap.set(imgs, { opacity: 0, scale: 1 }); window.gsap.set(imgs[0], { opacity: 1 });
      imgs.forEach(function (im, i) {
        var t = i * hold, nx = imgs[(i + 1) % n];
        tl.fromTo(im, { scale: 1 }, { scale: 1.05, duration: hold + fade, ease: "none" }, t);
        tl.to(nx, { opacity: 1, duration: fade, ease: "power1.inOut" }, t + hold);
        tl.to(im, { opacity: 0, duration: fade, ease: "power1.inOut" }, t + hold);
      });
      document.addEventListener("visibilitychange", function () { document.hidden ? tl.pause() : tl.play(); });
    }
    var fl = Q("[data-float]");
    if (fl && "IntersectionObserver" in window) {
      var heroEl = Q(".hero");
      new IntersectionObserver(function (es) { es.forEach(function (e) { fl.classList.toggle("is-on", !e.isIntersecting); }); }, { threshold: 0, rootMargin: "-14% 0px 0px 0px" }).observe(heroEl);
    }
  }

  /* demo (typing prompt + developing frame, prepared examples) */
  var SC = {
    studio: { img: "scene-studio", name: "Студия", p: "Зелёная матовая бутылка для\u00a0воды на\u00a0круглом бетонном подиуме, гладкий серо-зелёный фон, мягкий свет слева, чёткая тень справа. Фото для карточки товара 1:1." },
    marble: { img: "scene-marble", name: "Мрамор", p: "Зелёная матовая бутылка для\u00a0воды на\u00a0белой мраморной столешнице у\u00a0высокого матового окна, холодная серая стена, мягкий боковой свет, едва заметное отражение. Фото для карточки товара 1:1." },
    concrete: { img: "scene-concrete", name: "Бетон", p: "Зелёная матовая бутылка для\u00a0воды на\u00a0светлой бетонной ступени, рассеянный дневной свет, мягкая тень листьев на\u00a0стене. Фото для карточки товара 1:1." },
    colour: { img: "scene-colour", name: "Цветной фон", p: "Зелёная матовая бутылка для\u00a0воды на\u00a0белом подиуме, гладкий тёмно-бирюзовый фон, мягкий контровой свет слева. Фото для карточки товара 1:1." },
    outdoor: { img: "scene-outdoor", name: "Природа", p: "Зелёная матовая бутылка для\u00a0воды на\u00a0серой каменной плите, позади размытые зелёные холмы в\u00a0дымке, холодный свет пасмурного дня. Фото для карточки товара 1:1." }
  };
  var TN = { soft: "contrast(.94) brightness(1.04) saturate(.92)", natural: "none", crisp: "contrast(1.1) saturate(1.06)" };
  QA("[data-demo]").forEach(function (root) {
    var out = Q("[data-out]", root), res = Q(".res", out), raw = Q(".raw", out), tag = Q("[data-tag]", out), msg = Q("[data-msg]", out), bar = Q(".bar i", out),
      pr = Q("[data-prompt]", root), go = Q("[data-go]", root), vb = QA("[data-v]", out), id = root.getAttribute("data-demo");
    var scene = "studio", tone = "natural", busy = false, made = null, tm = null;
    function view(v) { vb.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-v") === v)); }); if (v === "raw") { res.style.clipPath = "inset(0 100% 0 0)"; tag.textContent = "До"; } else { res.style.clipPath = "inset(0 0% 0 0)"; res.style.filter = TN[tone]; tag.textContent = nb("После · " + SC[made || scene].name); } }
    function setPrompt(t, caret) { pr.innerHTML = ""; var s = document.createElement("span"); s.textContent = nb(t); pr.appendChild(s); if (caret) { var c = document.createElement("span"); c.className = "caret"; c.setAttribute("aria-hidden", "true"); pr.appendChild(c); } }
    setPrompt(SC[scene].p);
    QA('input[name="sc-' + id + '"]', root).forEach(function (r) { r.addEventListener("change", function () { if (r.checked) { scene = r.value; if (!busy) { setPrompt(SC[scene].p); msg.textContent = nb(made ? "Выбран другой фон" : "Исходный снимок"); } } }); });
    QA('input[name="tn-' + id + '"]', root).forEach(function (r) { r.addEventListener("change", function () { if (r.checked) { tone = r.value; if (made) res.style.filter = TN[tone]; } }); });
    vb.forEach(function (b) { b.addEventListener("click", function () { if (!b.disabled && !busy) view(b.getAttribute("data-v")); }); });
    function lock(on) { QA('input[type="radio"]', root).forEach(function (r) { r.disabled = on; }); }
    function finish(run) {
      busy = false; go.removeAttribute("aria-disabled"); lock(false); made = run; bar.style.width = "100%"; setPrompt(SC[run].p);
      msg.textContent = nb("Готово. Это пример, размер фото 2048\u00a0×\u00a02048\u00a0px"); vb[1].disabled = false; view("res");
    }
    go.addEventListener("click", function () {
      if (busy) return; busy = true; go.setAttribute("aria-disabled", "true"); lock(true); var run = scene, text = SC[run].p, total = 2800;
      if (!reduce) { var rc = out.getBoundingClientRect(); if (rc.top > innerHeight * 0.55 || rc.bottom < 0) out.scrollIntoView({ block: "center", behavior: "smooth" }); }
      var im = new Image(); im.src = "assets/img/" + SC[run].img + ".webp";
      res.src = im.src; res.alt = "Готовое фото, фон: " + SC[run].name; vb[1].disabled = true; vb[0].setAttribute("aria-pressed", "true"); vb[1].setAttribute("aria-pressed", "false");
      res.style.clipPath = "inset(0 100% 0 0)"; tag.textContent = "До"; res.style.filter = TN[tone];
      if (reduce) { finish(run); return; }
      var t0 = performance.now(), stage = -1, stages = ["Находим товар на\u00a0снимке…", "Ставим бутылку на\u00a0новый фон…", "Подбираем свет и\u00a0тени…", "Дорабатываем контуры…"];
      function frame(now) {
        var k = Math.min(1, (now - t0) / total), n = Math.ceil(text.length * Math.min(1, k / 0.8)), s = Math.min(3, Math.floor(k * 4));
        setPrompt(text.slice(0, n), k < 0.8); bar.style.width = Math.round(k * 100) + "%";
        if (s !== stage) { stage = s; msg.textContent = nb(stages[s]); }
        if (k > 0.35) { var r = Math.min(1, (k - 0.35) / 0.65), e = 1 - Math.pow(1 - r, 3); res.style.clipPath = "inset(0 " + (100 - e * 100).toFixed(1) + "% 0 0)"; res.style.filter = TN[tone] === "none" ? "blur(" + ((1 - e) * 14).toFixed(1) + "px)" : TN[tone] + " blur(" + ((1 - e) * 14).toFixed(1) + "px)"; tag.textContent = "Обрабатываем…"; }
        if (k < 1) tm = requestAnimationFrame(frame); else finish(run);
      }
      tm = requestAnimationFrame(frame);
    });
  });

  /* compare slider */
  QA("[data-cmp]").forEach(function (c) { var r = Q("input", c); function s() { c.style.setProperty("--p", r.value + "%"); } r.addEventListener("input", s); s(); });

  /* gallery */
  var gal = Q("[data-gal]");
  if (gal) {
    var items = QA(".gi", gal), note = Q("#gal-n");
    QA('input[name="gf"]').forEach(function (r) { r.addEventListener("change", function () { var v = r.value, k = 0; items.forEach(function (i) { var show = v === "Все" || i.getAttribute("data-cat") === v; i.hidden = !show; if (show) k++; }); note.textContent = "Показано фото: " + k + " из " + items.length + "."; }); });
    var lb = Q("[data-lb]"), li = Q("[data-lbi]"), lc = Q("[data-lbc]"), cur = null, last = null;
    function lv(v) { li.src = cur.getAttribute("data-" + v); li.alt = cur.getAttribute("data-cap") + (v === "after" ? ": студийное фото" : ": исходный снимок с\u00a0телефона"); QA("[data-lv]", lb).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lv") === v)); }); }
    items.forEach(function (i) { i.addEventListener("click", function () { cur = i; last = i; lc.textContent = i.getAttribute("data-cap"); lv("after"); if (lb.showModal) lb.showModal(); else lb.setAttribute("open", ""); document.documentElement.style.overflow = "hidden"; }); });
    QA("[data-lv]", lb).forEach(function (b) { b.addEventListener("click", function () { lv(b.getAttribute("data-lv")); }); });
    Q("[data-lbx]", lb).addEventListener("click", function () { lb.close ? lb.close() : lb.removeAttribute("open"); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("close", function () { document.documentElement.style.overflow = ""; if (last) last.focus(); });
  }

  /* pricing */
  var plans = Q("[data-plans]");
  if (plans) {
    var sw = Q("[data-sw]"), yearly = false;
    var money = function (n) { return n.toLocaleString("ru-RU").replace(/\s/g, NB) + NB + "₽"; };
    function paint() {
      QA(".pr", plans).forEach(function (p) { var m = +p.getAttribute("data-m"), y = +p.getAttribute("data-y"), v = yearly ? y : m; p.innerHTML = money(v) + "<small> / мес.</small>"; var nn = p.parentNode.querySelector("[data-bn]"); nn.textContent = nb(m === 0 ? "Бесплатно, карта не\u00a0нужна" : (yearly ? "Оплата за год: " + money(y * 12) : "Оплата помесячно")); });
      Q("#b-m").style.fontWeight = yearly ? 400 : 700; Q("#b-y").style.fontWeight = yearly ? 700 : 400; calc();
    }
    sw.addEventListener("click", function () { yearly = !yearly; sw.setAttribute("aria-checked", String(yearly)); paint(); });
    var rng = Q("[data-calc]");
    var TB = [["Starter", 10, 0, 0], ["Seller", 150, 1690, 1350], ["Studio", 600, 5290, 4190], ["Scale", 2500, 12900, 10290]];
    function calc() { var n = +rng.value, p = null; for (var i = 0; i < TB.length; i++) { if (n <= TB[i][1]) { p = TB[i]; break; } } Q("[data-n]").textContent = n.toLocaleString("ru-RU"); if (!p) { Q("[data-plan]").textContent = "По\u00a0запросу"; Q("[data-cost]").textContent = nb("Больше 2\u00a0500\u00a0фото в\u00a0месяц: подберём индивидуальный тариф."); return; } Q("[data-plan]").textContent = p[0]; var c = yearly ? p[3] : p[2]; Q("[data-cost]").textContent = nb(p[1].toLocaleString("ru-RU") + " фото в месяц " + (c === 0 ? "бесплатно" : "за " + money(c) + (yearly ? " при оплате за год" : ""))); }
    rng.addEventListener("input", calc); paint();
  }

  /* forms */
  var EM = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function bad(f, on) { f.classList.toggle("bad", !!on); var i = Q("input,select,textarea", f); if (i) i.setAttribute("aria-invalid", on ? "true" : "false"); var e = Q(".err", f); if (i && e) { if (!e.id) e.id = "e" + Math.random().toString(36).slice(2, 7); i.setAttribute("aria-describedby", e.id); } }
  var wiz = Q("[data-wiz]");
  if (wiz) {
    var step = 1, done = Q("[data-done]"), bars = QA(".steps i", wiz), nextB = Q("[data-next]", wiz), backB = Q("[data-back]", wiz), sl = Q("[data-stepl]", wiz);
    function show() { QA("[data-step]", wiz).forEach(function (s) { s.hidden = +s.getAttribute("data-step") !== step; }); bars.forEach(function (b, i) { b.classList.toggle("on", i < step); }); sl.textContent = "Шаг " + step + " из 3"; backB.hidden = step === 1; nextB.firstChild.textContent = step === 3 ? "Записаться" : "Продолжить"; }
    function valid() {
      var ok = true;
      if (step === 1) { var f = Q('[data-f="type"]', wiz), c = Q('input[name="type"]:checked', wiz); bad(f, !c); ok = !!c; var rg = Q('[role="radiogroup"]', wiz); if (rg) rg.setAttribute("aria-invalid", c ? "false" : "true"); }
      if (step === 2) { ["vol", "plat"].forEach(function (k) { var f = Q('[data-f="' + k + '"]', wiz), v = Q("select", f).value; bad(f, !v); if (!v) ok = false; }); }
      if (step === 3) { var fe = Q('[data-f="email"]', wiz), em = Q("input", fe).value.trim(); bad(fe, !EM.test(em)); if (!EM.test(em)) ok = false; var fa = Q('[data-f="agree"]', wiz), ck = Q("input", fa).checked; bad(fa, !ck); if (!ck) ok = false; }
      if (!ok) { var first = Q(".bad input,.bad select,.bad textarea", wiz); if (first) first.focus(); else { var g = Q(".bad", wiz); if (g) g.scrollIntoView({ block: "center" }); } }
      return ok;
    }
    wiz.addEventListener("submit", function (e) {
      e.preventDefault(); if (!valid()) return;
      if (step < 3) { step++; show(); var n = Q('[data-step="' + step + '"] input,[data-step="' + step + '"] select', wiz); if (n) n.focus(); return; }
      var ty = Q('input[name="type"]:checked', wiz), lab = ty.parentNode.querySelector("b").textContent;
      Q("[data-eo]", done).textContent = Q("#email").value.trim();
      Q("[data-sum]", done).innerHTML = ""; [["Что продаёте", lab], ["Фото в\u00a0месяц", Q("#vol").value], ["Где продаёте", Q("#plat").value]].forEach(function (r) { var d = document.createElement("div"), a = document.createElement("span"), b = document.createElement("b"); a.textContent = r[0]; b.textContent = r[1]; d.appendChild(a); d.appendChild(b); Q("[data-sum]", done).appendChild(d); });
      wiz.hidden = true; done.classList.add("show"); done.focus();
    });
    backB.addEventListener("click", function () { if (step > 1) { step--; show(); } });
    QA("input,select", wiz).forEach(function (i) { i.addEventListener("input", function () { var f = i.closest(".fld"); if (f && f.classList.contains("bad")) bad(f, false); }); i.addEventListener("change", function () { var f = i.closest(".fld"); if (f && f.classList.contains("bad")) bad(f, false); }); });
    Q("[data-edit]", done).addEventListener("click", function () { done.classList.remove("show"); wiz.hidden = false; step = 1; show(); });
    show();
  }
  var ct = Q("[data-contact]");
  if (ct) {
    var cd = Q("[data-cdone]");
    ct.addEventListener("submit", function (e) {
      e.preventDefault(); var ok = true;
      var chk = [["name", function (v) { return v.trim().length >= 2; }], ["email", function (v) { return EM.test(v.trim()); }], ["msg", function (v) { return v.trim().length >= 10; }]];
      chk.forEach(function (c) { var f = Q('[data-f="' + c[0] + '"]', ct), v = Q("input,textarea", f).value, good = c[1](v); bad(f, !good); if (!good) ok = false; });
      if (!ok) { Q(".bad input,.bad textarea", ct).focus(); return; }
      ct.hidden = true; cd.classList.add("show"); cd.focus();
    });
    QA("input,textarea", ct).forEach(function (i) { i.addEventListener("input", function () { var f = i.closest(".fld"); if (f.classList.contains("bad")) bad(f, false); }); });
    Q("[data-cedit]", cd).addEventListener("click", function () { cd.classList.remove("show"); ct.hidden = false; Q("input", ct).focus(); });
  }
})();

/* Окно открыто: страница под ним заблокирована (html/body {overflow:hidden}), полоса прокрутки исчезает, вёрстка не должна ехать.
   Пока блокировка включена, вместо полосы ставим отступ справа такой же ширины. Следит за class/style у html и body,
   поэтому работает с любым способом блокировки (стиль, класс). Источник: tools/site/scroll-lock-pad.snippet.js (2026-12-14). */
(function () {
  var h = document.documentElement, b, sw = 0, on = false;
  function locked() { return /hidden|clip/.test(getComputedStyle(h).overflowY) || /hidden|clip/.test(getComputedStyle(b).overflowY); }
  function measure() { if (!on) sw = Math.max(0, innerWidth - h.clientWidth); }
  function sync() {
    var l = locked();
    if (l && !on) { on = true; h.style.paddingRight = sw ? sw + 'px' : ''; }
    else if (!l && on) { on = false; h.style.paddingRight = ''; measure(); }
  }
  function start() {
    b = document.body; measure();
    var mo = new MutationObserver(sync), cfg = { attributes: true, attributeFilter: ['class', 'style'] };
    mo.observe(h, cfg); mo.observe(b, cfg);
    addEventListener('resize', measure);
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
