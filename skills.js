// Three relative sizes reflect experience, not a numerical proficiency score.
const skills = [
  [
    "Swift",
    2,
    17,
    "Moving to Swift 6",
    "I led Cabify’s migration to Swift 6 across its entire iOS codebase. At Super, I migrated 60% of a codebase with more than a million lines.",
    2,
  ],
  [
    "CI/CD",
    1,
    200,
    "Shipping every week",
    "I connected self-hosted GitLab to Bitrise and helped parallelize iOS tests. Builds became about 35% shorter during the migration.",
    1,
  ],
  [
    "CloudKit",
    0,
    224,
    "Keeping reminders in sync",
    "I used CloudKit to sync Linnet’s reminders privately through iCloud.",
    0,
  ],
  [
    "AI agents",
    1,
    269,
    "Sharing coding workflows",
    "I write reusable instructions for coding agents and set limits on what they can do. At Cabify, I helped engineering teams adopt these workflows.",
  ],
  [
    "SwiftUI",
    2,
    197,
    "From UIKit to SwiftUI",
    "I led the migration of 80% of Cabify’s iOS views to SwiftUI. I defined the migration approach and set guidelines for the team.",
  ],
  [
    "Tuist",
    0,
    302,
    "Managing Apple targets",
    "I use Tuist to define Linnet’s Apple platform targets and keep the project configuration in code.",
    0,
  ],
  [
    "WidgetKit",
    0,
    165,
    "Beyond the app",
    "I built a Home Screen widget for Linnet that reads the same SwiftData store as the app and its Share Extension.",
    0,
  ],
  [
    "Leadership",
    1,
    35,
    "Growing engineering teams",
    "I managed two teams at Cabify and coached engineers on career development. At Super I redesigned guild meetings for 36 iOS developers.",
  ],
  [
    "UIKit",
    2,
    248,
    "Custom navigation",
    "I built a reusable navigation controller with cube, flip and pixel effects. My second UIKit library hides the header as you scroll.",
    3,
  ],
  [
    "Architecture",
    2,
    167,
    "Evolving a large app",
    "As Staff iOS Developer at Cabify, I set the technical direction for the app and maintained its architecture through major UI and language migrations.",
  ],
  [
    "TCA",
    0,
    339,
    "The Composable Architecture",
    "I’m interested in how explicit state, actions and effects make complex features easier to test and reason about.",
  ],
  [
    "Swift Concurrency",
    1,
    214,
    "Asynchronous work",
    "I use async/await to make asynchronous Swift code easier to follow. I’m particularly interested in keeping UI work responsive while data loads.",
  ],
];
function skillsView() {
  return `<section class="skill-tools glass">
    <div><button id="shuffle" aria-label="Toss bubbles"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-6q1-2 4-2h3m-3-3 3 3-3 3"/></svg>Toss</button>
    <button id="tilt" aria-pressed="false" hidden>Tilt</button>
    <button id="layout">List view</button></div>
    <p id="skill-hint" aria-live="polite"></p>
    </section><div class="arena" role="group" aria-label="Skills" aria-describedby="skill-hint"></div>`;
}
function mountSkills(root) {
  const arena = root.querySelector(".arena"),
    hint = $("#skill-hint"),
    toggle = $("#layout"),
    toss = $("#shuffle"),
    tilt = $("#tilt");
  const levels = ["Supporting skill", "Experienced", "Core skill"];
  let list = reducedMotion.matches || !window.Matter || root.clientHeight < 530;
  let stop,
    tilting = false,
    active = true;
  const gravity = { x: 0, y: 1 };
  const items = skills.map(([name, level, hue], i) => {
    const btn = document.createElement("button");
    btn.style.setProperty("--hue", hue);
    btn.innerHTML = `<span>${name}</span><small>${levels[level]}</small>`;
    btn.setAttribute("aria-label", name + ", " + levels[level]);
    btn.onclick = () => {
      const [name, level, , title, text, project] = skills[i];
      sheet.innerHTML = `<button class="close" aria-label="Close">×</button><small>${levels[level]} · ${name}</small><h2 id="heading">${title}</h2><p>${text}</p>${project === undefined ? "" : `<button class="out" data-id="${project}">Explore ${projects[project][0]} ›</button>`}`;
      openSheet();
      sheet.scrollTop = 0;
      sheet.addEventListener(
        "close",
        () => btn.focus({ preventScroll: true }),
        { once: true },
      );
    };
    arena.append(btn);
    return btn;
  });
  function orient(e) {
    if (e.beta == null || e.gamma == null) return;
    const angle = ((screen.orientation?.angle || 0) * Math.PI) / 180;
    const x = Math.sin((e.gamma * Math.PI) / 180),
      y = Math.sin((e.beta * Math.PI) / 180);
    gravity.x = x * Math.cos(angle) + y * Math.sin(angle);
    gravity.y = y * Math.cos(angle) - x * Math.sin(angle);
  }
  function disableTilt() {
    window.removeEventListener("deviceorientation", orient);
    gravity.x = 0;
    gravity.y = 1;
    tilting = false;
    tilt.setAttribute("aria-pressed", "false");
  }
  tilt.onclick = async () => {
    if (tilting) {
      disableTilt();
      return;
    }
    try {
      if (
        DeviceOrientationEvent.requestPermission &&
        (await DeviceOrientationEvent.requestPermission()) !== "granted"
      )
        throw Error();
      if (!active || list) return;
      window.addEventListener("deviceorientation", orient);
      tilt.setAttribute("aria-pressed", "true");
      tilting = true;
    } catch {
      hint.textContent = "Tilt unavailable. Drag or toss the bubbles instead.";
    }
  };
  function render() {
    stop?.();
    disableTilt();
    root.classList.toggle("skill-list", list);
    toggle.hidden = !window.Matter;
    toggle.textContent = list ? "Bubbles" : "List view";
    tilt.hidden =
      list ||
      !window.isSecureContext ||
      !window.DeviceOrientationEvent ||
      !navigator.maxTouchPoints;
    toss.hidden = list;
    hint.textContent = list
      ? "Select a skill to explore my experience."
      : "Drag or tap a bubble. Size reflects experience.";
    if (!list) stop = simulateSkills(arena, items, toss, gravity);
  }
  toggle.onclick = () => {
    list = !list;
    root.scrollTop = 0;
    render();
  };
  render();
  return () => {
    active = false;
    stop?.();
    disableTilt();
  };
}
function simulateSkills(arena, items, toss, gravity) {
  const { Engine, Bodies, Body, Composite, Sleeping } = Matter;
  const engine = Engine.create({
    enableSleeping: true,
    positionIterations: 10,
  });
  let balls = [],
    frame = 0,
    last = 0,
    drag = null,
    previousGravity = {};
  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
  function reset() {
    items.forEach((btn) => btn.classList.remove("held"));
    drag = null;
    Composite.clear(engine.world, false);
    Engine.clear(engine);
    const w = arena.clientWidth,
      h = arena.clientHeight;
    if (!w || !h) return;
    const scale = Math.min(w / 332, h / 456);
    const radii = skills.map(([, level]) => [39, 50, 62][level] * scale);
    balls = items.map((btn, i) => {
      const r = radii[i],
        row = i - (i % 3);
      const before = radii.slice(row, i).reduce((sum, n) => sum + 2 * n, 0);
      const x = (w - 302 * scale) / 2 + before + r;
      // Stagger the large circles so adjacent rows don't initially intersect.
      const y = scale * (64 + Math.floor(i / 3) * 109);
      const ball = Bodies.circle(
        x,
        y,
        r,
        {
          restitution: 0.58,
          friction: 0.15,
          frictionAir: 0.012,
          sleepThreshold: 48,
        },
        40,
      );
      Body.setVelocity(ball, { x: Math.random() * 1.8 - 0.9, y: 0 });
      btn.style.setProperty("--diameter", 2 * r - 2 + "px");
      btn.style.setProperty(
        "--font",
        Math.min(
          20,
          (2 * r - 5) /
            Math.max(
              5.3,
              ...skills[i][0].split(" ").map((word) => word.length * 0.59),
            ),
        ) + "px",
      );
      return ball;
    });
    const wall = (x, y, w, h) =>
      Bodies.rectangle(x, y, w, h, { isStatic: true, friction: 0.18 });
    Composite.add(engine.world, [
      ...balls,
      wall(-50, h / 2, 100, h),
      wall(w + 50, h / 2, 100, h),
      wall(w / 2, -50, w, 100),
      wall(w / 2, h + 50, w, 100),
    ]);
    draw();
  }
  function draw() {
    balls.forEach(
      ({ position: { x, y } }, i) =>
        (items[i].style.transform =
          `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`),
    );
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (sheet.open || !balls.length) {
      last = now;
      return;
    }
    if (
      Math.hypot(
        gravity.x - (previousGravity.x ?? 0),
        gravity.y - (previousGravity.y ?? 1),
      ) > 0.04
    ) {
      previousGravity = { ...gravity };
      balls.forEach((b) => Sleeping.set(b, false));
    }
    Object.assign(engine.gravity, gravity);
    if (!drag && balls.every((b) => b.isSleeping)) {
      last = now;
      return;
    }
    const dt = Math.min(32, now - last);
    last = now;
    if (dt <= 0) return;
    const steps = Math.max(1, Math.ceil(dt / 9));
    for (let i = 0; i < steps; i++) {
      if (drag?.moving) {
        const { ball, x, y } = drag;
        Body.setVelocity(ball, {
          x: clamp((x - ball.position.x) * 0.42, -27, 27),
          y: clamp((y - ball.position.y) * 0.42, -27, 27),
        });
      }
      Engine.update(engine, dt / steps);
    }
    draw();
  }
  items.forEach((btn, i) => {
    btn.onpointerdown = (e) => {
      if (drag || e.button !== 0) return;
      btn.removeEventListener("click", cancelClick, true);
      btn.setPointerCapture(e.pointerId);
      drag = {
        ball: balls[i],
        id: e.pointerId,
        x0: e.clientX,
        y0: e.clientY,
        time: e.timeStamp,
      };
    };
    btn.onpointermove = (e) => {
      if (drag?.id !== e.pointerId) return;
      if (
        !drag.moving &&
        Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6
      )
        return;
      drag.moving = true;
      btn.classList.add("held");
      Sleeping.set(drag.ball, false);
      const rect = arena.getBoundingClientRect();
      const elapsed = Math.max(8, e.timeStamp - drag.time);
      const x = e.clientX - rect.left,
        y = e.clientY - rect.top;
      drag.velocity = {
        x: clamp(((x - (drag.x ?? x)) * 16) / elapsed, -22, 22),
        y: clamp(((y - (drag.y ?? y)) * 16) / elapsed, -22, 22),
      };
      Object.assign(drag, { x, y, time: e.timeStamp });
    };
    btn.onpointerup =
      btn.onpointercancel =
      btn.onlostpointercapture =
        (e) => {
          if (drag?.id !== e.pointerId) return;
          if (drag.moving) {
            btn.classList.remove("held");
            if (e.timeStamp - drag.time < 80)
              Body.setVelocity(drag.ball, drag.velocity);
            btn.addEventListener("click", cancelClick, {
              capture: true,
              once: true,
            });
            setTimeout(
              () => btn.removeEventListener("click", cancelClick, true),
              350,
            );
          }
          drag = null;
        };
  });
  function cancelClick(e) {
    e.stopImmediatePropagation();
  }
  toss.onclick = () =>
    balls.forEach((b) => {
      Sleeping.set(b, false);
      Body.setVelocity(b, {
        x: Math.random() * 16 - 8,
        y: -10 - Math.random() * 10,
      });
    });
  const observer = new ResizeObserver(reset);
  observer.observe(arena);
  frame = requestAnimationFrame(tick);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    Engine.clear(engine);
    toss.onclick = null;
    items.forEach((btn) => {
      btn.onpointerdown =
        btn.onpointermove =
        btn.onpointerup =
        btn.onpointercancel =
        btn.onlostpointercapture =
          null;
      btn.style.removeProperty("transform");
      btn.classList.remove("held");
    });
  };
}
