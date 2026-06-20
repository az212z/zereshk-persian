/* ============================================================
   زرشك · Zereshk — main.js (vanilla, guarded)
   ============================================================ */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia && window.matchMedia("(hover: none)").matches;

  function $(s, c) { return (c || document).querySelector(s); }
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  /* ---------- Preloader (always resolves) ---------- */
  function hidePreloader() {
    var pre = $("#preloader");
    if (!pre) return;
    pre.style.opacity = "0";
    setTimeout(function () { pre.style.display = "none"; }, 600);
    document.documentElement.classList.add("is-loaded");
  }
  window.addEventListener("load", hidePreloader);
  setTimeout(hidePreloader, 1200); // safety fallback

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.add("is-loaded");

    /* ---------- Year ---------- */
    var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

    /* ---------- Header scroll state ---------- */
    var header = $("#header");
    function onScroll() {
      if (!header) return;
      if (window.scrollY > 40) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ---------- Mobile menu ---------- */
    var burger = $("#burger"), menu = $("#mobileMenu"), mmClose = $("#mmClose");
    function openMenu() {
      if (!menu) return;
      menu.classList.add("open");
      document.body.classList.add("menu-open");
      document.body.style.overflow = "hidden";
      if (burger) burger.setAttribute("aria-expanded", "true");
    }
    function closeMenu() {
      if (!menu) return;
      menu.classList.remove("open");
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
      if (burger) burger.setAttribute("aria-expanded", "false");
    }
    if (burger) burger.addEventListener("click", openMenu);
    if (mmClose) mmClose.addEventListener("click", closeMenu);
    $all("[data-mm]").forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

    /* ---------- Scroll reveal (IntersectionObserver + fallback) ---------- */
    var reveals = $all(".reveal");
    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      reveals.forEach(function (el) { io.observe(el); });
      // safety: ensure visible after 2.5s
      setTimeout(function () { reveals.forEach(function (el) { el.classList.add("in"); }); }, 2500);
    }

    /* ---------- Count-up ---------- */
    function countUp(el) {
      var target = parseFloat(el.getAttribute("data-target")) || 0;
      var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduce) { el.textContent = target.toFixed(dec) + suffix; return; }
      var startTime = Date.now(), dur = 1400;
      function step() {
        var p = Math.min((Date.now() - startTime) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = target * eased;
        el.textContent = (dec ? val.toFixed(dec) : Math.round(val)) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(dec) + suffix;
      }
      requestAnimationFrame(step);
      // safety: guarantee final value lands even if rAF is throttled
      setTimeout(function () { el.textContent = target.toFixed(dec) + suffix; }, dur + 200);
    }
    var counters = $all(".countup");
    if (counters.length) {
      if (reduce || !("IntersectionObserver" in window)) {
        counters.forEach(countUp);
      } else {
        var cio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); }
          });
        }, { threshold: 0.6 });
        counters.forEach(function (el) { cio.observe(el); });
      }
    }

    /* ---------- Saffron threads ---------- */
    var field = $("#saffronField");
    if (field && !reduce) {
      var N = 14;
      for (var i = 0; i < N; i++) {
        var t = document.createElement("span");
        t.className = "saffron-thread";
        t.style.left = (Math.random() * 100) + "%";
        t.style.animationDuration = (7 + Math.random() * 7) + "s";
        t.style.animationDelay = (-Math.random() * 10) + "s";
        t.style.height = (10 + Math.random() * 14) + "px";
        t.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
        field.appendChild(t);
      }
    }

    /* ---------- Hero parallax (pointer + scroll, off touch) ---------- */
    if (!reduce && !isTouch) {
      var glow = $(".hero-glow"), arab = $(".hero-arabesque"), plate = $(".hero-plate");
      var hero = $(".hero");
      if (hero) {
        hero.addEventListener("mousemove", function (e) {
          var r = hero.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5;
          var y = (e.clientY - r.top) / r.height - 0.5;
          var cap = 12;
          if (arab) arab.style.transform = "translateY(-50%) translate(" + (x * cap) + "px," + (y * cap) + "px)";
          if (glow) glow.style.transform = "translate(" + (x * -cap) + "px," + (y * -cap) + "px)";
        });
        hero.addEventListener("mouseleave", function () {
          if (arab) arab.style.transform = "translateY(-50%)";
          if (glow) glow.style.transform = "";
        });
      }
      // subtle scroll parallax on plate
      window.addEventListener("scroll", function () {
        var sc = window.scrollY;
        if (sc < window.innerHeight && plate) {
          plate.style.transform = "translateX(-50%) translateY(" + (sc * 0.12) + "px)";
        }
      }, { passive: true });
    }

    /* ---------- Magnetic buttons ---------- */
    if (!reduce && !isTouch) {
      $all(".btn").forEach(function (btn) {
        btn.addEventListener("mousemove", function (e) {
          var r = btn.getBoundingClientRect();
          var x = (e.clientX - r.left - r.width / 2) * 0.18;
          var y = (e.clientY - r.top - r.height / 2) * 0.28;
          btn.style.transform = "translate(" + x + "px," + y + "px)";
        });
        btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
      });
    }

    /* ---------- Lightbox ---------- */
    var lb = $("#lightbox"), lbImg = $("#lbImg"), lbClose = $("#lbClose"),
        lbPrev = $("#lbPrev"), lbNext = $("#lbNext");
    var items = $all(".g-item");
    var imgs = items.map(function (it) {
      return { src: it.getAttribute("data-img"), alt: (it.querySelector("img") || {}).alt || "" };
    });
    var cur = 0;
    function showLB(i) {
      if (!lb || !imgs.length) return;
      cur = (i + imgs.length) % imgs.length;
      lbImg.src = imgs[cur].src;
      lbImg.alt = imgs[cur].alt;
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function closeLB() { if (lb) { lb.classList.remove("open"); document.body.style.overflow = ""; } }
    items.forEach(function (it, i) { it.addEventListener("click", function () { showLB(i); }); });
    if (lbClose) lbClose.addEventListener("click", closeLB);
    if (lbPrev) lbPrev.addEventListener("click", function () { showLB(cur - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { showLB(cur + 1); });
    if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLB(); });
    document.addEventListener("keydown", function (e) {
      if (!lb || !lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLB();
      if (e.key === "ArrowLeft") showLB(cur + 1);   // RTL: left = next
      if (e.key === "ArrowRight") showLB(cur - 1);
    });

    /* ---------- Reservation form ---------- */
    var form = $("#resForm"), toast = $("#toast");
    function showToast() {
      if (!toast) return;
      toast.classList.add("show");
      setTimeout(function () { toast.classList.remove("show"); }, 4500);
    }
    function setErr(field, on) {
      if (!field) return;
      field.classList.toggle("invalid", !!on);
    }
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = $("#r-name"), phone = $("#r-phone"), date = $("#r-date"),
            time = $("#r-time"), guests = $("#r-guests");
        var ok = true;
        function f(el) { return el ? el.closest(".field") : null; }

        if (!name.value.trim()) { setErr(f(name), true); ok = false; } else setErr(f(name), false);
        var phoneClean = phone.value.replace(/\D/g, "");
        if (phoneClean.length < 9 || phoneClean.length > 10) { setErr(f(phone), true); ok = false; } else setErr(f(phone), false);
        if (!date.value) { setErr(f(date), true); ok = false; } else setErr(f(date), false);
        if (!time.value) { setErr(f(time), true); ok = false; } else setErr(f(time), false);
        if (!guests.value) { setErr(f(guests), true); ok = false; } else setErr(f(guests), false);

        if (!ok) {
          var firstInvalid = form.querySelector(".field.invalid input, .field.invalid select");
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        var booking = {
          name: name.value.trim(), phone: phone.value.trim(),
          date: date.value, time: time.value, guests: guests.value, ts: Date.now()
        };
        // localStorage demo
        try {
          var arr = JSON.parse(localStorage.getItem("zereshk_bookings") || "[]");
          arr.push(booking);
          localStorage.setItem("zereshk_bookings", JSON.stringify(arr));
        } catch (err) {}

        var msg = "السلام عليكم، أرغب بحجز طاولة في مطعم زرشك:%0A" +
          "الاسم: " + encodeURIComponent(booking.name) + "%0A" +
          "الجوال: " + encodeURIComponent(booking.phone) + "%0A" +
          "التاريخ: " + encodeURIComponent(booking.date) + "%0A" +
          "الوقت: " + encodeURIComponent(booking.time) + "%0A" +
          "عدد الأشخاص: " + encodeURIComponent(booking.guests);
        var url = "https://wa.me/966502663090?text=" + msg;

        showToast();
        form.reset();
        setTimeout(function () { window.open(url, "_blank"); }, 700);
      });
    }
  });
})();
