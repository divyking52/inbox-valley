const SITE = {
      signupUrl: "",
      mailinfraUrl: "",
      cleanUrls: false
    };

    const META = {
      "/": {
        title: "Cold Email Inboxes, First Month Free – Inbox Valley",
        description: "Google Workspace inboxes for cold email, set up for you. Use them free for 30 days, pay only if you stay."
      },
      "/pricing": {
        title: "How the Free Month Works – Inbox Valley",
        description: "Setup, warm-up, first sends and your first bill after day 30, explained step by step."
      },
      "/features": {
        title: "What's Included – Inbox Valley",
        description: "Gmail inboxes on your own domain, technical setup, warm-up and real help, explained simply."
      },
      "/compare": {
        title: "Inbox Valley vs Puzzle Inbox, Zapmail, Premium Inboxes",
        description: "Who lets you try before paying, and what each cold email inbox provider costs."
      },
      "/vs/puzzle-inbox": {
        title: "Inbox Valley vs Puzzle Inbox – Inbox Valley",
        description: "Both set up Google Workspace inboxes at $3. The difference is when you pay."
      },
      "/vs/zapmail-starter": {
        title: "Inbox Valley vs Zapmail Starter – Inbox Valley",
        description: "Ten inboxes: a free first month, then $30, compared with $39 from day one."
      },
      "/vs/google-workspace": {
        title: "Inbox Valley vs buying Google Workspace yourself – Inbox Valley",
        description: "What you set up yourself with Google Workspace, and what Inbox Valley sets up for you."
      },
      "/vs/maildoso": {
        title: "Inbox Valley vs Maildoso – Inbox Valley",
        description: "Google Workspace inboxes with a free month, compared with SMTP at higher volume."
      },
      "/faq": {
        title: "Beginner questions – Inbox Valley",
        description: "The free month, cards, how many inboxes to start with, domains, tools, canceling, and growing past 50."
      },
      "/blog": {
        title: "Beginner guides – Inbox Valley",
        description: "Beginner guides: inboxes needed, daily limits, and sending domains."
      },
      "/blog/how-many-inboxes": {
        title: "How many cold email inboxes do you need? – Inbox Valley",
        description: "Plan from the emails you want to send in a day. Five inboxes is about 150–250 a day once warmed."
      },
      "/blog/daily-sending-limits": {
        title: "Daily cold email sending limits – Inbox Valley",
        description: "Platform limits and the lower cold-email range Inbox Valley plans around, from 10–20 up to 30–50."
      },
      "/blog/what-is-warmup": {
        title: "What is email warm-up? – Inbox Valley",
        description: "Why a new inbox starts small, and how warm-up runs from day one on Inbox Valley."
      },
      "/blog/separate-sending-domains": {
        title: "Why separate sending domains matter – Inbox Valley",
        description: "Keep cold email off your main company domain so a flagged campaign stays on the sending domain."
      },
      "/blog/spf-dkim-dmarc": {
        title: "SPF, DKIM and DMARC explained – Inbox Valley",
        description: "The three records that prove your email is really from you, in plain language."
      },
      "/start": {
        title: "Start my free month – Inbox Valley",
        description: "Signup destination placeholder until the live signup link is connected."
      },
      "/mailinfra": {
        title: "MailInfra – Inbox Valley",
        description: "Past about 50 inboxes, MailInfra is $2 an account and built for agencies."
      },
      "/404": {
        title: "Can't find that page. – Inbox Valley",
        description: "That page isn't on Inbox Valley. Head back home."
      }
    };

    const HOME_ANCHORS = new Set(["top", "journey", "problem", "who", "get", "how", "calculator", "compare-home", "pricing-home", "why", "cta"]);
    const reduce = document.documentElement.classList.contains("reduce");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis = null;
    let pageMM = null;
    let introTl = null;
    let introPlayed = false;
    let heroMove = null;
    let currentShown = null;
    let booted = false;

    document.documentElement.classList.add("has-js");

    function findPage(path) {
      return document.querySelector('.page[data-route="' + path + '"]');
    }

    function readRoute() {
      let raw = "#/";
      if (!SITE.cleanUrls || location.protocol === "file:") {
        raw = decodeURIComponent(location.hash || "#/");
      } else {
        raw = location.pathname || "/";
      }
      raw = raw.replace(/^#/, "");
      if (!raw.startsWith("/")) raw = "/" + raw;
      if (raw.length > 1 && raw.endsWith("/")) raw = raw.slice(0, -1);
      if (raw === "/index.html") raw = "/";
      const seg = raw.slice(1);
      if (HOME_ANCHORS.has(seg)) return { path: "/", anchor: seg };
      return { path: raw === "" ? "/" : raw, anchor: "" };
    }

    function applyMeta(path) {
      const meta = META[path] || META["/404"];
      document.title = meta.title;
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", meta.description);
      const ogt = document.querySelector('meta[property="og:title"]');
      const ogd = document.querySelector('meta[property="og:description"]');
      const ogu = document.querySelector('meta[property="og:url"]');
      if (ogt) ogt.setAttribute("content", meta.title);
      if (ogd) ogd.setAttribute("content", meta.description);
      const twt = document.querySelector('meta[name="twitter:title"]');
      const twd = document.querySelector('meta[name="twitter:description"]');
      if (twt) twt.setAttribute("content", meta.title);
      if (twd) twd.setAttribute("content", meta.description);
      const href = location.href;
      if (ogu) ogu.setAttribute("content", href);
      const canon = document.getElementById("canonical");
      if (canon) canon.setAttribute("href", href);
      const live = document.getElementById("route-announcer");
      if (live) live.textContent = meta.title;
    }

    function markNav(path) {
      document.querySelectorAll(".nav-links a, .footer nav a, .nav-screen a.xl").forEach((a) => {
        const dest = (a.getAttribute("href") || "").replace(/^#/, "");
        if (dest === path) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
    }

    function scrollToTop() {
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    }

    function scrollToEl(el) {
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -88, immediate: reduce });
      else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }

    function navigate(path) {
      closeMenu();
      if (SITE.cleanUrls && location.protocol !== "file:") {
        if (location.pathname !== path) history.pushState(null, "", path);
        route();
        return;
      }
      if (location.hash === "#" + path) route();
      else location.hash = path;
    }

    function goSignup() {
      closeMenu();
      if (SITE.signupUrl) { location.href = SITE.signupUrl; return; }
      location.href = "/start/";
    }

    function goMail() {
      closeMenu();
      if (SITE.mailinfraUrl) { location.href = SITE.mailinfraUrl; return; }
      location.href = "/mailinfra/";
    }

    const screen = document.getElementById("nav-screen");
    const burger = document.querySelector(".burger");
    const nav = document.getElementById("nav");

    function openMenu() {
      screen.hidden = false;
      requestAnimationFrame(() => {
        screen.classList.add("is-open");
        nav.classList.add("is-menu");
      });
      burger.setAttribute("aria-expanded", "true");
      burger.setAttribute("aria-label", "Close menu");
      if (lenis) lenis.stop();
      document.body.style.overflow = "hidden";
    }

    function closeMenu() {
      if (screen.hidden && !screen.classList.contains("is-open")) return;
      screen.classList.remove("is-open");
      nav.classList.remove("is-menu");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
      if (lenis) lenis.start();
      document.body.style.overflow = "";
      window.setTimeout(() => {
        if (!screen.classList.contains("is-open")) screen.hidden = true;
      }, 480);
    }

    burger.addEventListener("click", () => {
      if (burger.getAttribute("aria-expanded") === "true") closeMenu();
      else openMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    function onScrollProgress(y, progress) {
      nav.classList.toggle("is-solid", y > 24 || (currentShown && currentShown !== "/"));
      const bar = document.getElementById("progress");
      if (bar) bar.style.transform = "scaleX(" + Math.max(0, Math.min(1, progress || 0)) + ")";
    }

    function cleanupMotion() {
      introPlayed = false;
      if (introTl) {
        introTl.kill();
        introTl = null;
      }
      if (heroMove) {
        const hero = document.querySelector(".hero");
        if (hero) hero.removeEventListener("mousemove", heroMove);
        heroMove = null;
      }
      if (pageMM) {
        pageMM.revert();
        pageMM = null;
      }
    }

    function splitLines(scope) {
      scope.querySelectorAll(".js-split .line").forEach((line) => {
        if (line.dataset.split) return;
        const words = line.textContent.trim().split(/\s+/);
        line.dataset.split = "1";
        line.textContent = "";
        words.forEach((word) => {
          const outer = document.createElement("span");
          outer.className = "word";
          outer.setAttribute("aria-hidden", "true");
          const inner = document.createElement("span");
          inner.textContent = word;
          outer.appendChild(inner);
          line.appendChild(outer);
        });
      });
    }

    function orbitHero(scene) {
      if (!scene || scene.dataset.orbit === "1" || reduce) return;
      const canvas = scene.querySelector(".hero-particles");
      if (!canvas) return;
      scene.dataset.orbit = "1";
      scene.classList.add("is-orbit");
      const ctx = canvas.getContext("2d");
      const count = window.matchMedia("(max-width: 899px)").matches ? 420 : 900;
      const pts = [];
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = 0.92 + Math.random() * 0.12;
        pts.push({
          x: radius * Math.sin(phi) * Math.cos(theta),
          y: radius * Math.cos(phi) * 0.78,
          z: radius * Math.sin(phi) * Math.sin(theta)
        });
      }
      const cards = Array.from(scene.querySelectorAll(".float-card"));
      const envs = Array.from(scene.querySelectorAll(".env"));
      let rot = 0;
      let born = 0;
      const frame = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        rot += 0.005;
        const cx = w / 2;
        const cy = h / 2;
        const scale = Math.min(w, h) * 0.46;
        const cos = Math.cos(rot);
        const sin = Math.sin(rot);
        const dots = pts.map((p) => {
          const x = p.x * cos - p.z * sin;
          const z = p.x * sin + p.z * cos;
          const depth = 1.6 / (2.4 - z);
          return { x: cx + x * scale * depth, y: cy + p.y * scale * depth, z, s: (z + 1.2) * 1.15 };
        });
        dots.sort((a, b) => a.z - b.z);
        dots.forEach((d) => {
          const front = d.z > 0.15;
          ctx.fillStyle = front ? "rgba(244,163,64," + (0.35 + d.z * 0.45) + ")" : "rgba(31,122,85," + (0.18 + (d.z + 1) * 0.22) + ")";
          ctx.beginPath();
          ctx.arc(d.x, d.y, Math.max(0.8, d.s), 0, Math.PI * 2);
          ctx.fill();
        });
        born = Math.min(1, born + 0.02);
        const rx = scene.clientWidth * 0.3;
        const ry = scene.clientHeight * 0.26;
        cards.forEach((card, i) => {
          const angle = rot * 0.72 + (i * Math.PI * 2) / cards.length;
          const depth = (Math.sin(angle) + 1) / 2;
          const x = Math.cos(angle) * rx;
          const y = Math.sin(angle) * ry;
          card.style.transform = "translate(calc(-50% + " + x + "px), calc(-50% + " + y + "px)) scale(" + (0.88 + depth * 0.16) + ")";
          card.style.zIndex = String(4 + Math.round(depth * 5));
          card.style.opacity = String(born * (0.78 + depth * 0.22));
        });
        envs.forEach((env, i) => {
          const angle = rot * 1.15 + 0.8 + (i * Math.PI * 2) / envs.length;
          const x = Math.cos(angle) * rx * 0.72;
          const y = Math.sin(angle) * ry * 0.62;
          env.style.transform = "translate(calc(-50% + " + x + "px), calc(-50% + " + y + "px))";
          env.style.opacity = String(born);
        });
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }

    function playHero(page) {
      if (!window.gsap || introPlayed) return;
      introPlayed = true;
      splitLines(page);
      const paths = page.querySelectorAll(".topo path");
      paths.forEach(armDraw);
      introTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (paths.length) {
        introTl.to(paths, { attr: { "stroke-dashoffset": 0 }, duration: 1.7, stagger: 0.1, ease: "power2.inOut" }, 0);
      }
      orbitHero(page.querySelector(".hero-scene"));
      introTl.from(page.querySelectorAll(".hero .word > span"), { yPercent: 110, stagger: 0.028, duration: 0.72 }, 0.12);
      introTl.from(page.querySelectorAll(".hero-actions .btn, .hero .fine, .strip"), { y: 14, autoAlpha: 0, stagger: 0.05, duration: 0.45 }, 0.4);
      const hand = page.querySelector(".hero-hand");
      if (hand) {
        introTl.from(hand, { y: 26, autoAlpha: 0, duration: 0.85, ease: "power3.out" }, 0.2);
      }
      if (finePointer) {
        const hero = page.querySelector(".hero");
        const scene = page.querySelector(".hero-scene");
        const topo = page.querySelector(".topo");
        if (hero && (scene || topo || hand)) {
          const xTo = scene ? gsap.quickTo(scene, "x", { duration: 0.6, ease: "power3" }) : null;
          const topoX = topo ? gsap.quickTo(topo, "x", { duration: 0.8, ease: "power3" }) : null;
          const handX = hand ? gsap.quickTo(hand, "x", { duration: 0.7, ease: "power3" }) : null;
          heroMove = (e) => {
            const r = hero.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            if (xTo) xTo(px * 16);
            if (topoX) topoX(px * -18);
            if (handX) handX(px * 10);
          };
          hero.addEventListener("mousemove", heroMove);
        }
      }
    }

    function stackProblem(page) {
      const how = page.querySelector("#how");
      const problem = page.querySelector("#problem");
      const sticky = how && how.querySelector(".journey-sticky");
      if (!how || !problem || !sticky || reduce) return;
      gsap.fromTo(sticky, { scale: 1, y: 0, autoAlpha: 1, borderRadius: "0px" }, {
        scale: 0.88,
        y: -64,
        autoAlpha: 0.42,
        borderRadius: "32px",
        ease: "none",
        scrollTrigger: {
          trigger: problem,
          start: "top bottom",
          end: "top 14%",
          scrub: true
        }
      });
      gsap.fromTo(problem, { y: 145, borderRadius: "56px 56px 0 0" }, {
        y: 0,
        borderRadius: "28px 28px 0 0",
        ease: "none",
        scrollTrigger: {
          trigger: problem,
          start: "top bottom",
          end: "top top",
          scrub: true
        }
      });
    }

    function slideIn(el, index) {
      if (!el || reduce || !window.gsap || !window.ScrollTrigger) return;
      const fromLeft = index % 2 === 0;
      gsap.from(el, {
        x: fromLeft ? -84 : 84,
        y: 56,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.88,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    }

    function maskReveal(el, extra) {
      if (!el || reduce || !window.gsap || !window.ScrollTrigger) return;
      const opts = Object.assign({
        clipPath: "inset(0 0 100% 0)",
        y: 68,
        autoAlpha: 0,
        duration: 0.92,
        ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onComplete() { gsap.set(el, { clearProps: "clipPath" }); }
      }, extra || {});
      gsap.from(el, opts);
    }

    function initSlideReveal() {
      if (reduce || !window.gsap || !window.ScrollTrigger) return;
      const nodes = document.querySelectorAll([
        ".problem-copy",
        ".who h2",
        ".eco-list li",
        ".method",
        ".feature-block",
        ".day-list li",
        ".price-card",
        ".picks article",
        ".feature-post",
        ".post-card",
        ".faq-btn",
        ".article h2",
        ".article > p"
      ].join(","));
      let index = 0;
      nodes.forEach((el) => {
        if (el.dataset.slide === "1") return;
        el.dataset.slide = "1";
        slideIn(el, index);
        index += 1;
      });
    }

    function armDraw(path) {
      const len = path.getTotalLength() || 1;
      gsap.set(path, { attr: { "stroke-dasharray": len, "stroke-dashoffset": len } });
      return len;
    }

    function followPath(path, traveler, progress) {
      const len = path.getTotalLength();
      if (!len) return;
      const pt = path.getPointAtLength(Math.max(0.001, Math.min(0.999, progress)) * len);
      gsap.set(traveler, { attr: { cx: pt.x, cy: pt.y } });
    }

    function syncMilestones(page, p) {
      const starts = [0, 0.36, 0.7];
      page.querySelectorAll(".milestone").forEach((el, i) => {
        const local = i === 0 ? 1 : Math.max(0, Math.min(1, (p - starts[i]) / 0.16));
        gsap.set(el, {
          autoAlpha: local,
          y: (1 - local) * 24,
          rotationY: (1 - local) * 32,
          transformPerspective: 800,
          scale: 0.96 + local * 0.04
        });
      });
    }

    function initHomeMotion(page) {
      playHero(page);
      pageMM = gsap.matchMedia();
      pageMM.add("(min-width: 900px)", () => {
        const section = page.querySelector(".journey");
        const path = page.querySelector("#riverPath");
        const traveler = page.querySelector("#traveler");
        if (path && traveler) {
        armDraw(path);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=1700",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1
          },
          onUpdate() { /* set below */ }
        });
        tl.to(path, { attr: { "stroke-dashoffset": 0 }, ease: "none", duration: 1 }, 0);
        tl.eventCallback("onUpdate", () => {
          const p = tl.progress();
          followPath(path, traveler, p);
          syncMilestones(page, p);
        });
        syncMilestones(page, 0);
        followPath(path, traveler, 0);
        }
        stackProblem(page);

        const who = page.querySelector("#who");
        const orbit = who && page.querySelector("#orbit");
        if (who && orbit) {
        const cards = gsap.utils.toArray(orbit.querySelectorAll(".orbit-card"));
        const marks = gsap.utils.toArray(who.querySelectorAll("[data-who]"));
        const core = orbit.querySelector(".orbit-core");
        who.classList.add("motion-who");
        const placeWho = (progress) => {
          const cursor = progress * (cards.length - 1);
          const step = (cards[0].offsetWidth || 320) + 86;
          cards.forEach((card, i) => {
            const delta = i - cursor;
            const abs = Math.abs(delta);
            gsap.set(card, {
              xPercent: -50,
              yPercent: -50,
              x: delta * step,
              y: abs * 54,
              rotation: delta * -8,
              scale: 1 - Math.min(abs, 1) * 0.16,
              autoAlpha: abs > 1.45 ? 0 : 1 - Math.min(abs, 1) * 0.32,
              zIndex: Math.round(20 - abs * 5)
            });
          });
          const active = Math.round(cursor);
          marks.forEach((mark, i) => mark.classList.toggle("is-on", i === active));
          gsap.set(core, { xPercent: -50, yPercent: -50, rotation: -18 + progress * 64, scale: 0.85 + progress * 0.35 });
        };
        ScrollTrigger.create({
          trigger: who.querySelector(".who-stage"),
          start: "top top",
          end: "+=1100",
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          onUpdate(self) { placeWho(self.progress); },
          onRefresh(self) { placeWho(self.progress); }
        });
        placeWho(0);
        }

        const eco = page.querySelector(".ecosystem");
        if (eco && eco.querySelector(".eco-pin")) {
        eco.classList.add("motion-eco");
        const items = eco.querySelectorAll(".eco-list li");
        const draws = eco.querySelectorAll(".eco-draw");
        let ecoShown = -1;
        const trace = (group) => {
          group.querySelectorAll("path, rect, circle, line").forEach((shape) => {
            if (!shape.getTotalLength) return;
            const len = shape.getTotalLength();
            if (!len) return;
            gsap.fromTo(shape, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.85, ease: "power2.out", overwrite: true });
          });
        };
        const placeEco = (progress) => {
          const phone = eco.querySelector(".eco-phone .month-device");
          if (phone && !reduce) {
            gsap.set(phone, {
              rotationY: -32 + progress * 46,
              rotationX: 12 - progress * 10,
              y: (0.5 - progress) * 28,
              transformPerspective: 1100
            });
          }
          const index = Math.min(items.length - 1, Math.floor(progress * items.length));
          items.forEach((item, i) => item.classList.toggle("is-on", i === index));
          if (index === ecoShown) return;
          ecoShown = index;
          draws.forEach((group, i) => {
            const on = i === index;
            group.classList.toggle("is-on", on);
            if (on) trace(group);
          });
          if (phone && !reduce) {
            gsap.fromTo(phone, { scale: 0.91 }, { scale: 1, duration: 0.45, ease: "back.out(1.6)", overwrite: "auto" });
          }
        };
        ScrollTrigger.create({
          trigger: eco.querySelector(".eco-pin"),
          start: "top top",
          end: "+=1200",
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          onUpdate(self) { placeEco(self.progress); },
          onRefresh(self) { placeEco(self.progress); }
        });
        placeEco(0);
        }
      });

      pageMM.add("(max-width: 899px)", () => {
        const miles = page.querySelectorAll(".milestone");
        miles.forEach((card, index) => {
          slideIn(card, index);
          ScrollTrigger.create({
            trigger: card,
            start: "top 62%",
            end: "bottom 38%",
            onToggle(self) { card.classList.toggle("is-now", self.isActive); }
          });
        });

        const supportsNativeSDA = !!(window.CSS && CSS.supports && CSS.supports("(animation-timeline: view()) and (animation-range: entry)"));
        const who = page.querySelector("#who");
        const orbit = who && page.querySelector("#orbit");
        if (who && orbit) {
          const cards = orbit.querySelectorAll(".orbit-card");
          const marks = who.querySelectorAll("[data-who]");
          cards.forEach((card, i) => {
            if (!supportsNativeSDA) slideIn(card, i);
            ScrollTrigger.create({
              trigger: card,
              start: "top 58%",
              end: "bottom 42%",
              onToggle(self) {
                if (!self.isActive) return;
                marks.forEach((mark, n) => mark.classList.toggle("is-on", n === i));
              }
            });
          });
        }

        const eco = page.querySelector(".ecosystem");
        if (eco && eco.querySelector(".eco-list")) {
          const items = eco.querySelectorAll(".eco-list li");
          const draws = eco.querySelectorAll(".eco-draw");
          let ecoShown = -1;
          const trace = (group) => {
            group.querySelectorAll("path, rect, circle, line").forEach((shape) => {
              if (!shape.getTotalLength) return;
              const len = shape.getTotalLength();
              if (!len) return;
              gsap.fromTo(shape, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.out", overwrite: true });
            });
          };
          const showEco = (index) => {
            items.forEach((item, i) => item.classList.toggle("is-on", i === index));
            if (index === ecoShown) return;
            ecoShown = index;
            draws.forEach((group, i) => {
              const on = i === index;
              group.classList.toggle("is-on", on);
              if (on) trace(group);
            });
            const phone = eco.querySelector(".eco-phone .month-device");
            if (phone && !reduce) {
              phone.classList.remove("is-flip");
              void phone.offsetWidth;
              phone.classList.add("is-flip");
              phone.addEventListener("animationend", () => phone.classList.remove("is-flip"), { once: true });
            }
          };
          ScrollTrigger.create({
            trigger: eco,
            start: "top 55%",
            end: "bottom 45%",
            scrub: true,
            onUpdate(self) {
              showEco(Math.min(items.length - 1, Math.floor(self.progress * items.length)));
            }
          });
        }

        const portal = page.querySelector(".why-portal");
        if (portal && !supportsNativeSDA) {
          gsap.fromTo(portal, { scale: 0.82, y: 52 }, {
            scale: 1.03,
            y: -12,
            ease: "none",
            scrollTrigger: { trigger: portal, start: "top bottom", end: "bottom top", scrub: true }
          });
        }
        stackProblem(page);
      });

      pageMM.add("(min-width: 1px)", () => {
        const supportsNativeSDA = !!(window.CSS && CSS.supports && CSS.supports("(animation-timeline: view()) and (animation-range: entry)"));
        const heroEl = page.querySelector(".hero");
        const heroCopy = page.querySelector(".hero-copy");
        const heroScene = page.querySelector(".hero-scene");
        const heroTopo = page.querySelector(".topo");
        const heroHand = page.querySelector(".hero-hand");
        const mailFlight = page.querySelector(".mail-flight");
        if (heroEl && heroCopy) {
          gsap.to(heroCopy, {
            y: -145,
            scale: 0.92,
            autoAlpha: 0.2,
            ease: "none",
            scrollTrigger: { trigger: heroEl, start: "top top", end: "bottom top", scrub: true }
          });
        }
        if (heroEl && heroScene) {
          gsap.to(heroScene, {
            y: 64,
            rotationX: 7,
            transformPerspective: 1000,
            scrollTrigger: { trigger: heroEl, start: "top top", end: "bottom top", scrub: true }
          });
        }
        if (heroEl && heroTopo) {
          gsap.to(heroTopo, {
            scale: 1.08,
            y: 24,
            scrollTrigger: { trigger: heroEl, start: "top top", end: "bottom top", scrub: true }
          });
        }
        if (heroEl && heroHand) {
          gsap.to(heroHand, {
            y: 56,
            scale: 1.12,
            rotation: -3.2,
            transformOrigin: "70% 100%",
            ease: "none",
            scrollTrigger: { trigger: heroEl, start: "top top", end: "bottom top", scrub: true }
          });
        }
        if (heroEl && mailFlight) {
          gsap.to(mailFlight, {
            y: -160,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: heroEl, start: "top top", end: "bottom top", scrub: true }
          });
        }

        const stripItems = page.querySelectorAll(".strip li");
        if (stripItems.length) {
          gsap.from(stripItems, {
            y: 52,
            scale: 0.88,
            autoAlpha: 0,
            stagger: 0.12,
            duration: 0.78,
            ease: "back.out(1.4)",
            scrollTrigger: { trigger: page.querySelector(".strip"), start: "top 92%", once: true }
          });
        }

        const howHead = page.querySelector("#how h2");
        if (howHead) maskReveal(howHead);
        const monthDial = page.querySelector("#how .month-dial");
        if (monthDial) {
          gsap.from(monthDial, {
            y: 48,
            scaleX: 0.78,
            autoAlpha: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: monthDial, start: "top 90%", once: true }
          });
        }

        const problemHead = page.querySelector("#problem h2");
        if (problemHead) maskReveal(problemHead, { y: 74 });

        const rail = page.querySelector(".order-rail span");
        if (rail) {
          gsap.fromTo(rail, { scaleY: 0 }, {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: page.querySelector(".order-rows"),
              start: "top 75%",
              end: "bottom 55%",
              scrub: true
            }
          });
        }
        page.querySelectorAll(".order-row").forEach((row) => {
          const oldEl = row.querySelector(".order-old");
          const newEl = row.querySelector(".order-new");
          const numEl = row.querySelector(".order-n");
          if (oldEl) {
            gsap.from(oldEl, {
              x: -115,
              autoAlpha: 0,
              duration: 0.82,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 96%", once: true }
            });
          }
          if (newEl) {
            gsap.from(newEl, {
              x: 115,
              autoAlpha: 0,
              duration: 0.82,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 96%", once: true }
            });
          }
          if (numEl) {
            gsap.from(numEl, {
              scale: 0.35,
              autoAlpha: 0,
              duration: 0.68,
              ease: "back.out(1.8)",
              scrollTrigger: { trigger: row, start: "top 96%", once: true }
            });
          }
          ScrollTrigger.create({
            trigger: row,
            start: "top 62%",
            end: "bottom 48%",
            onToggle(self) { row.classList.toggle("is-now", self.isActive); }
          });
        });

        const ecoStage = page.querySelector(".eco-stage");
        if (ecoStage) {
          gsap.from(ecoStage, {
            scale: 0.88,
            y: 80,
            autoAlpha: 0,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: ecoStage, start: "top 86%", once: true }
          });
        }

        const calcHead = page.querySelector("#calculator h2");
        if (calcHead) maskReveal(calcHead);
        const calcBoard = page.querySelector(".calc-board");
        if (calcBoard) {
          const calcControl = calcBoard.querySelector(".calc-control");
          const calcResults = calcBoard.querySelector(".calc-results");
          const calcNum = calcBoard.querySelector(".big-num");
          const calcPlans = calcBoard.querySelector(".calc-plans");
          if (calcControl) {
            gsap.from(calcControl, {
              x: -60,
              y: 90,
              rotationY: 10,
              scale: 0.9,
              transformPerspective: 1100,
              autoAlpha: 0,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: { trigger: calcBoard, start: "top 84%", once: true }
            });
          }
          if (calcResults) {
            gsap.from(calcResults, {
              x: 60,
              y: 90,
              rotationY: -10,
              scale: 0.9,
              transformPerspective: 1100,
              autoAlpha: 0,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: { trigger: calcBoard, start: "top 84%", once: true }
            });
          }
          if (calcNum) {
            gsap.from(calcNum, {
              scale: 0.55,
              autoAlpha: 0,
              duration: 0.85,
              delay: 0.14,
              ease: "back.out(1.7)",
              scrollTrigger: { trigger: calcBoard, start: "top 84%", once: true }
            });
          }
          if (calcPlans) {
            gsap.from(calcPlans, {
              y: 56,
              autoAlpha: 0,
              duration: 0.8,
              delay: 0.1,
              ease: "power3.out",
              scrollTrigger: { trigger: calcBoard, start: "top 86%", once: true }
            });
            const planLines = calcPlans.querySelectorAll(".price-line");
            if (planLines.length) {
              gsap.from(planLines, {
                y: 32,
                scale: 0.94,
                autoAlpha: 0,
                stagger: 0.1,
                duration: 0.72,
                delay: 0.18,
                ease: "power3.out",
                scrollTrigger: { trigger: calcBoard, start: "top 86%", once: true }
              });
            }
          }
        }

        const howSteps = page.querySelectorAll(".steps li");
        const stepFill = page.querySelector(".step-fill");
        const stepTrack = page.querySelector(".step-track");
        if (stepTrack && stepFill) {
        ScrollTrigger.create({
          trigger: stepTrack,
          start: "top 78%",
          end: "bottom 60%",
          scrub: true,
          onUpdate(self) {
            const wide = window.matchMedia("(min-width: 900px)").matches;
            if (wide) gsap.set(stepFill, { scaleX: self.progress, scaleY: 1, transformOrigin: "left center" });
            else gsap.set(stepFill, { scaleY: self.progress, scaleX: 1, transformOrigin: "center top" });
            const active = Math.min(howSteps.length - 1, Math.floor(self.progress * howSteps.length));
            howSteps.forEach((li, i) => li.classList.toggle("is-on", i <= active));
          }
        });
        }
        const whyLeadHead = page.querySelector(".why-lead h2");
        if (whyLeadHead) maskReveal(whyLeadHead);
        const whyCloseCopy = page.querySelector(".why-close p");
        if (whyCloseCopy) {
          gsap.from(whyCloseCopy, {
            x: 72,
            y: 36,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: whyCloseCopy, start: "top 88%", once: true }
          });
        }
        const whyPath = page.querySelector("#whyPath");
        const whyDot = page.querySelector("#whyDot");
        if (whyPath && whyDot) {
          const whyLen = armDraw(whyPath);
          page.querySelectorAll(".why-stroke").forEach((shape) => armDraw(shape));
          ScrollTrigger.create({
            trigger: page.querySelector("#why"),
            start: "top 70%",
            endTrigger: page.querySelector(".why-portal"),
            end: "top 88%",
            scrub: true,
            onUpdate(self) {
              gsap.set(whyPath, { attr: { "stroke-dashoffset": whyLen * (1 - self.progress) } });
              followPath(whyPath, whyDot, self.progress);
              page.querySelectorAll(".why-stroke").forEach((shape) => {
                const len = shape.getTotalLength();
                gsap.set(shape, { attr: { "stroke-dashoffset": len * (1 - self.progress) } });
              });
            }
          });
        }
        const portal = page.querySelector(".why-portal");
        const valley = page.querySelector(".why-valley");
        if (window.matchMedia("(min-width: 900px)").matches && portal) {
          gsap.fromTo(portal, { scale: 0.78, borderRadius: 52 }, {
            scale: 4.6,
            borderRadius: 0,
            ease: "none",
            scrollTrigger: {
              trigger: valley,
              start: "top top",
              end: "+=1400",
              pin: true,
              scrub: 0.65,
              anticipatePin: 1
            }
          });
          gsap.fromTo(portal.querySelector("p"), { autoAlpha: 1, scale: 1 }, {
            autoAlpha: 0,
            scale: 1.25,
            ease: "none",
            scrollTrigger: {
              trigger: valley,
              start: "top top",
              end: "+=1400",
              scrub: 0.65
            }
          });
        }
        const priceGrid = page.querySelector(".price-grid");
        if (priceGrid) {
        gsap.from(priceGrid.querySelectorAll(".price-card"), {
          rotationY: (i) => (i === 0 ? -14 : 14),
          transformOrigin: "center center",
          transformPerspective: 900,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: priceGrid, start: "top 78%", once: true }
        });
        }
        const scenePath = page.querySelector("#finalePath");
        const sceneDot = page.querySelector("#finaleDot");
        const notes = page.querySelectorAll(".finale-notes li");
        if (scenePath && sceneDot) {
          const sceneLen = armDraw(scenePath);
          const wideFinale = window.matchMedia("(min-width: 900px)").matches;
          ScrollTrigger.create({
            trigger: page.querySelector(".finale"),
            start: wideFinale ? "top top" : "top 70%",
            end: wideFinale ? "+=1300" : "bottom 30%",
            pin: wideFinale,
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate(self) {
              gsap.set(scenePath, { attr: { "stroke-dashoffset": sceneLen * (1 - self.progress) } });
              followPath(scenePath, sceneDot, self.progress);
              const step = Math.min(notes.length - 1, Math.floor(self.progress * notes.length));
              notes.forEach((note, i) => note.classList.toggle("is-on", i === step));
            }
          });
        }
        const finaleEl = page.querySelector(".finale");
        if (finaleEl) {
          const finaleWords = finaleEl.querySelectorAll("h2 .word > span");
          if (finaleWords.length) {
            gsap.from(finaleWords, {
              yPercent: 120,
              stagger: 0.055,
              duration: 0.85,
              ease: "power4.out",
              scrollTrigger: { trigger: finaleEl, start: "top 80%", once: true }
            });
          }
          const finaleBtn = finaleEl.querySelector(".btn-sun");
          if (finaleBtn) {
            gsap.from(finaleBtn, {
              scale: 0.78,
              y: 36,
              autoAlpha: 0,
              duration: 0.8,
              delay: 0.22,
              ease: "back.out(1.7)",
              scrollTrigger: { trigger: finaleEl, start: "top 78%", once: true }
            });
          }
        }
        const draws = page.querySelectorAll(".fdraw");
        draws.forEach(armDraw);
        gsap.to(draws, {
          attr: { "stroke-dashoffset": 0 },
          duration: 1.5,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: page.querySelector(".finale"), start: "top 70%", once: true }
        });
        const compareHome = page.querySelector("#compare-home");
        if (compareHome) {
          const compareHead = compareHome.querySelector("h2");
          if (compareHead) maskReveal(compareHead);
          const compareBoard = compareHome.querySelector(".compare-board");
          if (compareBoard) {
            gsap.from(compareBoard, {
              clipPath: "inset(14% 0 14% 0 round 28px)",
              y: 84,
              scale: 0.92,
              autoAlpha: 0,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: { trigger: compareBoard, start: "top 86%", once: true },
              onComplete() { gsap.set(compareBoard, { clearProps: "clipPath" }); }
            });
          }
          gsap.from(compareHome.querySelectorAll("tbody tr"), {
            x: -48,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: compareHome, start: "top 76%", once: true }
          });
        }

        if (!supportsNativeSDA) {
          const fallbackScrubs = [
            [".why-photo-frame", { clipPath: "inset(100% 0 0 0 round 22px)", autoAlpha: 0.2 }, { clipPath: "inset(0% 0 0 0 round 22px)", autoAlpha: 1 }, "top 96%", "top 35%"],
            [".why-photo-frame .why-photo", { yPercent: 16, scale: 1.28 }, { yPercent: -10, scale: 1.04 }, "top bottom", "bottom top"],
            [".finale-art", { clipPath: "inset(100% 0 0 0)", autoAlpha: 0.2 }, { clipPath: "inset(0% 0 0 0)", autoAlpha: 1 }, "top 95%", "top 40%"],
            [".finale-art img", { yPercent: 16, scale: 1.28 }, { yPercent: -10, scale: 1.04 }, "top bottom", "bottom top"],
            [".month-phone:not(.eco-phone)", { y: 115, scale: 0.92 }, { y: -55, scale: 1.04 }, "top bottom", "bottom top"],
            [".why-scroll", { y: -95, scale: 1.06 }, { y: 115, scale: 1 }, "top bottom", "bottom top"],
            [".finale-topo", { y: -90, scale: 1.1 }, { y: 90, scale: 1 }, "top bottom", "bottom top"],
            [".footer-map", { y: 72, scaleY: 1.18, autoAlpha: 0.15 }, { y: 0, scaleY: 1, autoAlpha: 1 }, "top bottom", "top 55%"],
            [".footer-inner", { y: 64, autoAlpha: 0.15 }, { y: 0, autoAlpha: 1 }, "top bottom", "top 60%"]
          ];
          fallbackScrubs.forEach(([sel, fromVars, toVars, start, end]) => {
            const el = page.querySelector(sel);
            if (!el) return;
            gsap.fromTo(el, fromVars, Object.assign({}, toVars, {
              ease: "none",
              scrollTrigger: { trigger: el, start, end, scrub: true }
            }));
          });
          page.querySelectorAll(".card-photo-frame .card-photo").forEach((img) => {
            gsap.fromTo(img, { yPercent: 15, scale: 1.24 }, {
              yPercent: -15,
              scale: 1.06,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true }
            });
          });
        }
      });
    }

    function initPricingMotion(page) {
      pageMM = gsap.matchMedia();
      pageMM.add("(min-width: 1px)", () => {
        const rail = page.querySelector(".day-rail span");
        gsap.set(rail, { scaleY: 0, transformOrigin: "top center" });
        gsap.to(rail, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: page.querySelector(".day-list"),
            start: "top 70%",
            end: "bottom 60%",
            scrub: true
          }
        });
        const days = page.querySelectorAll(".day-list li");
        ScrollTrigger.create({
          trigger: page.querySelector(".day-list"),
          start: "top 62%",
          end: "bottom 48%",
          onUpdate(self) {
            const index = Math.min(days.length - 1, Math.floor(self.progress * days.length));
            days.forEach((li, i) => li.classList.toggle("is-now", i === index));
          }
        });
      });
    }

    function initFeaturesMotion(page) {
      pageMM = gsap.matchMedia();
      pageMM.add("(min-width: 1px)", () => {
        const send = page.querySelector(".dom-send");
        if (send) {
          gsap.from(send, {
            x: 36,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: send, start: "top 80%", once: true }
          });
        }
        gsap.from(page.querySelectorAll(".stamp"), {
          y: 22,
          rotation: -6,
          stagger: 0.08,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: { trigger: page.querySelector(".stamps"), start: "top 80%", once: true }
        });
        const warm = page.querySelector("#warmPath");
        if (warm) {
          armDraw(warm);
          gsap.to(warm, {
            attr: { "stroke-dashoffset": 0 },
            ease: "none",
            scrollTrigger: { trigger: warm, start: "top 80%", end: "bottom 55%", scrub: true }
          });
        }
        gsap.from(page.querySelectorAll(".tools span"), {
          y: 12,
          autoAlpha: 0,
          stagger: 0.06,
          duration: 0.4,
          scrollTrigger: { trigger: page.querySelector(".tools"), start: "top 82%", once: true }
        });
      });
    }

    function initCompareMotion(page) {
      pageMM = gsap.matchMedia();
      pageMM.add("(min-width: 1px)", () => {
        gsap.from(page.querySelectorAll("tbody tr"), {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.45,
          stagger: 0.04,
          ease: "power2.out",
          scrollTrigger: { trigger: page.querySelector("table"), start: "top 80%", once: true }
        });
      });
    }

    function initMotion(page) {
      if (!window.gsap || !window.ScrollTrigger || reduce) return;
      const route = page.dataset.route;
      if (route === "/") initHomeMotion(page);
      else if (route === "/pricing") initPricingMotion(page);
      else if (route === "/features") initFeaturesMotion(page);
      else if (route === "/compare" || route.indexOf("/vs/") === 0) initCompareMotion(page);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    function route() {
      const next = readRoute();
      const page = findPage(next.path) || findPage("/404");
      if (page.dataset.route === currentShown && next.path !== "/404") {
        if (next.anchor) scrollToEl(document.getElementById(next.anchor));
        else scrollToTop();
        return;
      }
      cleanupMotion();
      document.querySelectorAll(".page").forEach((p) => p.classList.toggle("is-active", p === page));
      currentShown = page.dataset.route;
      applyMeta(META[page.dataset.route] ? page.dataset.route : "/404");
      markNav(page.dataset.route === "/404" ? "" : page.dataset.route);
      closeMenu();
      scrollToTop();
      if (page.dataset.route === "/start") paintStart();
      initMotion(page);
      if (next.anchor && page.dataset.route === "/") {
        window.setTimeout(() => scrollToEl(document.getElementById(next.anchor)), 60);
      }
      if (booted) {
        const main = document.getElementById("main");
        if (main) main.focus({ preventScroll: true });
      }
      booted = true;
      if (window.ScrollTrigger) window.setTimeout(() => ScrollTrigger.refresh(), 80);
    }

    function paintStart() {
      if (!SITE.signupUrl) return;
      const title = document.getElementById("start-title");
      const copy = document.getElementById("start-copy");
      if (title) title.textContent = "Start my free month";
      if (copy) copy.textContent = "The signup link is connected. Continue when you're ready. After signup, you should see: you're in, and logins usually arrive by email within two days.";
    }

    function bindMonthDial() {
      const root = document.getElementById("monthPlay");
      if (!root) return;
      const dial = root.querySelector("#monthDial");
      const fill = root.querySelector(".month-fill");
      const panes = root.querySelectorAll(".month-pane");
      const stops = root.querySelectorAll("[data-stop]");
      const show = (day) => {
        const n = Math.max(1, Math.min(30, Number(day) || 1));
        const stop = n < 6 ? 1 : n < 20 ? 10 : 30;
        if (fill) fill.style.width = ((n - 1) / 29 * 100) + "%";
        dial.value = String(n);
        dial.setAttribute("aria-valuenow", String(n));
        dial.setAttribute("aria-valuetext", "Day " + n);
        panes.forEach((pane) => {
          const on = Number(pane.dataset.stop) === stop;
          pane.hidden = !on;
          pane.classList.toggle("is-on", on);
        });
        root.querySelectorAll(".device-pane").forEach((face) => {
          face.hidden = Number(face.dataset.face) !== stop;
        });
        root.querySelectorAll(".month-stops [data-stop]").forEach((btn) => {
          btn.setAttribute("aria-pressed", Number(btn.dataset.stop) === stop ? "true" : "false");
        });
      };
      dial.addEventListener("input", () => show(dial.value));
      stops.forEach((btn) => {
        if (btn.tagName !== "BUTTON") return;
        btn.addEventListener("click", () => show(btn.dataset.stop));
      });
      show(1);
    }

    function bindCalcs() {
      document.querySelectorAll(".js-calc").forEach((root) => {
        const range = root.querySelector(".js-volume");
        const out = root.querySelector(".js-volume-out");
        const inboxEl = root.querySelector(".js-inboxes");
        const capEl = root.querySelector(".js-capacity");
        const valleyEl = root.querySelector(".js-valley");
        const ownEl = root.querySelector(".js-own");
        const diffEl = root.querySelector(".js-diff");
        const spanEl = root.querySelector(".js-span");
        const chosenEl = root.querySelector(".js-chosen");
        const mailEl = root.querySelector(".js-mailinfra");
        let shown = Number(inboxEl.textContent) || 5;
        const render = () => {
          const volume = Number(range.value);
          const n = Math.max(1, Math.ceil(volume / 40));
          const lean = Math.max(1, Math.ceil(volume / 50));
          const room = Math.max(1, Math.ceil(volume / 30));
          const valley = n * 3;
          const own = n * 2;
          const diff = valley - own;
          const picked = root.querySelector('input[type="radio"]:checked');
          const ownPlan = picked && picked.value === "own";
          out.textContent = String(volume);
          range.setAttribute("aria-valuenow", String(volume));
          range.setAttribute("aria-valuetext", volume + " emails a day");
          capEl.textContent = "About " + (n * 30) + "–" + (n * 50) + " emails a day once warmed.";
          valleyEl.textContent = "$" + valley + "/mo";
          ownEl.textContent = "$" + own + "/mo";
          diffEl.textContent = "$" + diff + "/mo";
          if (chosenEl) {
            chosenEl.textContent = (ownPlan ? "Own domain" : "Valley plan") + " for this count is $" + (ownPlan ? own : valley) + "/mo. Own domain is $" + diff + " a month less than the Valley plan.";
          }
          if (spanEl) {
            spanEl.textContent = "If each inbox sends near 50 a day, " + lean + " might be enough. If you stay near 30, plan on " + room + ".";
          }
          if (mailEl) {
            const show = n >= 50 || room >= 50;
            mailEl.hidden = !show;
            mailEl.textContent = show ? "Past about 50 inboxes, MailInfra is a better fit." : "";
          }
          if (window.gsap && !reduce) {
            const proxy = { v: shown };
            gsap.to(proxy, {
              v: n,
              duration: 0.4,
              ease: "power2.out",
              overwrite: true,
              onUpdate() { inboxEl.textContent = String(Math.round(proxy.v)); }
            });
          } else inboxEl.textContent = String(n);
          shown = n;
        };
        range.addEventListener("input", render);
        root.querySelectorAll('input[type="radio"]').forEach((radio) => radio.addEventListener("change", render));
        render();
      });
    }

    function bindFaq() {
      const buttons = Array.from(document.querySelectorAll(".faq-btn"));
      function show(btn) {
        buttons.forEach((other) => {
          const on = other === btn;
          other.setAttribute("aria-selected", on ? "true" : "false");
          other.tabIndex = on ? 0 : -1;
          const panel = document.getElementById(other.getAttribute("aria-controls"));
          if (!panel) return;
          if (!on) {
            panel.hidden = true;
            return;
          }
          panel.hidden = false;
          if (window.gsap && !reduce) {
            gsap.fromTo(panel, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" });
          }
        });
      }
      buttons.forEach((btn, index) => {
        btn.addEventListener("click", () => show(btn));
        btn.addEventListener("keydown", (e) => {
          const next = e.key === "ArrowDown" || e.key === "ArrowRight";
          const prev = e.key === "ArrowUp" || e.key === "ArrowLeft";
          if (!next && !prev && e.key !== "Home" && e.key !== "End") return;
          e.preventDefault();
          const target = e.key === "Home" ? buttons[0] : e.key === "End" ? buttons[buttons.length - 1] : buttons[(index + (next ? 1 : -1) + buttons.length) % buttons.length];
          target.focus();
          show(target);
        });
      });
    }

    let blogFilter = "all";
    let blogQuery = "";
    function applyBlogFilter() {
      const cards = Array.from(document.querySelectorAll("#blog-index .feature-post, #blog-index .post-card"));
      const state = window.Flip && window.gsap && !reduce ? Flip.getState(cards) : null;
      let shown = 0;
      const q = blogQuery.trim().toLowerCase();
      cards.forEach((card) => {
        const ok = (blogFilter === "all" || card.dataset.cat === blogFilter) && (!q || (card.dataset.title || "").indexOf(q) !== -1);
        card.hidden = !ok;
        if (ok) shown += 1;
      });
      const empty = document.querySelector(".js-empty");
      if (empty) empty.hidden = shown !== 0;
      if (state) Flip.from(state, { duration: 0.4, ease: "power2.inOut", absolute: true, prune: true });
    }

    function bindBlog() {
      document.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          blogFilter = btn.dataset.filter;
          document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("is-on", b === btn));
          applyBlogFilter();
        });
      });
      const search = document.getElementById("blog-search");
      if (search) search.addEventListener("input", () => {
        blogQuery = search.value;
        applyBlogFilter();
      });
    }

    function bindCursor() {
      if (!window.gsap || reduce || !finePointer) return;
      const cursor = document.querySelector(".cursor");
      const xTo = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
      const yTo = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
      window.addEventListener("mousemove", (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
      });
      document.addEventListener("mouseover", (e) => {
        cursor.classList.toggle("is-hot", !!e.target.closest("a, button"));
      });
      document.querySelectorAll(".magnetic").forEach((btn) => {
        const mx = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3" });
        const my = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3" });
        btn.addEventListener("mousemove", (e) => {
          const r = btn.getBoundingClientRect();
          mx((e.clientX - r.left - r.width / 2) * 0.28);
          my((e.clientY - r.top - r.height / 2) * 0.35);
        });
        btn.addEventListener("mouseleave", () => {
          mx(0);
          my(0);
        });
      });
    }


    function scrollToHash() {
      const id = decodeURIComponent((location.hash || "").replace(/^#/, ""));
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 100);
      if (lenis) lenis.scrollTo(y, { immediate: true });
      else window.scrollTo(0, y);
    }

    function markNav() {
      let current = location.pathname.replace(/\/index\.html$/, "");
      if (current.length > 1 && current.endsWith("/")) current = current.slice(0, -1);
      if (!current) current = "/";
      document.querySelectorAll(".nav-links a, .footer nav a, .nav-screen a.xl").forEach((a) => {
        const href = a.getAttribute("href") || "";
        if (href === "/" || href.startsWith("/#")) {
          if (current === "/" && href === "/") a.setAttribute("aria-current", "page");
          else a.removeAttribute("aria-current");
          return;
        }
        const dest = href.replace(/\/$/, "");
        if (dest === current) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
    }

    function initPageMotion() {
      if (!window.gsap || !window.ScrollTrigger || reduce) return;
      pageMM = gsap.matchMedia();
      const here = location.pathname;
      if (document.querySelector(".hero")) initHomeMotion(document);
      else if (document.querySelector(".day-rail")) initPricingMotion(document);
      else if (document.querySelector("#warmPath")) initFeaturesMotion(document);
      else if (/\/(compare|vs)(\/|$)/.test(here)) initCompareMotion(document);
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        scrollToHash();
      });
    }

    document.addEventListener("click", (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest("a[href]");
      if (!link || link.hasAttribute("data-signup") || link.hasAttribute("data-mailinfra")) return;
      if (link.target && link.target !== "_self") return;
      const href = link.getAttribute("href") || "";
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      e.preventDefault();
      if (link.href === location.href) {
        scrollToHash();
        return;
      }
      location.assign(link.href);
    }, true);

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-signup]")) {
        e.preventDefault();
        goSignup();
        return;
      }
      if (e.target.closest("[data-mailinfra]")) {
        e.preventDefault();
        goMail();
      }
    });

    function boot() {
      if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        if (window.Flip) gsap.registerPlugin(Flip);
        gsap.defaults({ ease: "power2.out" });
      }
      if (!reduce && window.Lenis && window.gsap && window.ScrollTrigger) {
        lenis = new Lenis({ duration: 1.05, smoothWheel: true });
        lenis.on("scroll", (e) => {
          ScrollTrigger.update();
          const y = e && typeof e.scroll === "number" ? e.scroll : window.scrollY;
          const p = e && typeof e.progress === "number" ? e.progress : 0;
          onScrollProgress(y, p);
        });
        gsap.ticker.add((time) => { lenis.raf(time * 1000); });
        gsap.ticker.lagSmoothing(0);
      } else {
        window.addEventListener("scroll", () => {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const y = window.scrollY;
          onScrollProgress(y, max > 0 ? y / max : 0);
        }, { passive: true });
        onScrollProgress(window.scrollY, 0);
      }
      bindCalcs();
      bindMonthDial();
      if (document.querySelector(".faq-btn")) bindFaq();
      if (document.getElementById("blog-index")) bindBlog();
      bindCursor();
      markNav();
      initPageMotion();
      initSlideReveal();
      window.addEventListener("hashchange", scrollToHash);
      if (document.fonts && document.fonts.ready && window.ScrollTrigger) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
          scrollToHash();
        });
      }
    }

    boot();
