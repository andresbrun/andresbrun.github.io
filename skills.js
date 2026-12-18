// Each entry pairs a relative size and tint with its detail sheet.
const skills = [
  [
    "Swift",
    2,
    17,
    "I lead Swift migrations in large, actively maintained iOS apps.",
    [
      [
        "Cabify",
        "I set the migration strategy and engineering guidelines. We moved the entire iOS codebase to Swift 6.",
      ],
      [
        "Super",
        "I migrated 60% of a codebase with over a million lines to Swift 6 as part of the Core Native team.",
      ],
    ],
    2,
    ["Swift 6 Concurrency", "Architecture"],
  ],
  [
    "CI/CD",
    1,
    200,
    "I helped keep Cabify’s iOS releases on a weekly schedule.",
    [
      [
        "Build pipeline",
        "I co-developed the connection between self-hosted GitLab and Bitrise using short-lived credentials and parallel tests.",
      ],
      [
        "Release feedback",
        "Builds became about 35% shorter, with a success rate above 95%. The pipeline took 25 minutes from merge request to deployment decision.",
      ],
    ],
    1,
    ["Team Management", "Architecture"],
  ],
  [
    "Combine",
    0,
    224,
    "I use Combine to connect streams of changing values to the interface.",
    [
      [
        "A search field",
        "A publisher can emit a value for every keystroke. Removing duplicate values and waiting for a pause avoids sending a request for every edit.",
      ],
      [
        "Managing subscriptions",
        "I keep the subscription with the object that owns it and deliver UI changes on the main thread.",
      ],
    ],
    null,
    ["RxSwift", "async/await"],
  ],
  [
    "AI Workflows",
    1,
    269,
    "I build reusable coding workflows so engineers can share the approaches that work for them.",
    [
      [
        "Team adoption",
        "At Cabify, I led initiatives to share agent skills across engineering teams.",
      ],
      [
        "Daily development",
        "At Super, I experiment with coding agents and write instructions that set boundaries for what they can do.",
      ],
    ],
    null,
    ["Team Management", "CI/CD"],
  ],
  [
    "SwiftUI",
    2,
    197,
    "I led the migration of 80% of Cabify’s iOS views from UIKit to SwiftUI.",
    [
      [
        "Migration strategy",
        "I defined how the team would move screens across and set guidelines for engineers working with both frameworks.",
      ],
      [
        "Ongoing delivery",
        "We continued to ship weekly. I managed the release pipeline and test automation that supported that cadence.",
      ],
    ],
    1,
    ["UIKit", "Architecture"],
  ],
  [
    "Tuist",
    0,
    302,
    "I use Tuist to describe Linnet’s Apple platform targets in Swift.",
    [
      [
        "Project setup",
        "The project manifest defines the app and its companion targets, including the widget and Share Extension.",
      ],
      [
        "Platform support",
        "Linnet ships on iPhone, iPad, Mac through Mac Catalyst, and Apple Watch.",
      ],
    ],
    0,
    ["Swift", "Architecture"],
  ],
  [
    "RxSwift",
    0,
    165,
    "I use RxSwift to express how an interface reacts to multiple sources of change.",
    [
      [
        "A form example",
        "Combining the latest values from several fields lets a form decide when to enable its Save button.",
      ],
      [
        "View lifecycle",
        "A dispose bag ties subscriptions to the lifetime of the screen. For reusable cells, I reset it when a cell gets new content.",
      ],
    ],
    null,
    ["Combine", "UIKit"],
  ],
  [
    "Team Management",
    1,
    35,
    "I work with engineers on technical decisions and career development.",
    [
      [
        "Managing two teams",
        "At Cabify, I coached engineers and worked with product managers to set delivery priorities.",
      ],
      [
        "An iOS community",
        "At Super, I redesigned the guild meetings for 36 iOS developers. I also share reusable workflows for AI coding agents.",
      ],
    ],
    null,
    ["Architecture", "AI Workflows"],
  ],
  [
    "UIKit",
    2,
    248,
    "I’ve published two open-source libraries for navigation and scrolling in UIKit apps.",
    [
      [
        "Navigation transitions",
        "ABCustomUINavigationController adds cube, flip and pixel effects to screen transitions.",
      ],
      [
        "Scroll behavior",
        "ABFullScrollViewController hides the header as the user scrolls, leaving more room for content.",
      ],
    ],
    3,
    ["SwiftUI", "Swift"],
  ],
  [
    "Architecture",
    2,
    167,
    "I’ve shaped how teams build and maintain apps that change over years of releases.",
    [
      [
        "Technical direction",
        "As Staff iOS Developer at Cabify, I maintained the app architecture through the Swift 6 and SwiftUI migrations.",
      ],
      [
        "Shared foundations",
        "On Super’s Core Native team, I work on performance, stability and developer tools for apps across multiple markets.",
      ],
    ],
    2,
    ["Swift", "Team Management"],
  ],
  [
    "TCA",
    0,
    339,
    "I’m interested in how The Composable Architecture makes feature behavior easier to test.",
    [
      [
        "State and actions",
        "In a reminder editor, typing a date and tapping Save are separate actions. The reducer describes how each one changes the screen’s state.",
      ],
      [
        "A test I’d write",
        "If saving fails, the user should see an error and keep the date they entered. A test can check both outcomes without contacting a server.",
      ],
    ],
    null,
    ["Architecture", "SwiftUI"],
  ],
  [
    "Swift 6 Concurrency",
    1,
    214,
    "During a Swift 6 migration, I look at which parts of an app share mutable state and how to keep that access safe.",
    [
      [
        "Isolation",
        "I use the main actor for UI state. An actor can protect shared mutable data, such as a cache, when several tasks need it.",
      ],
      [
        "Migration experience",
        "I led Cabify’s move to Swift 6 and migrated 60% of Super’s iOS codebase. Concurrency checks help identify data races during that work.",
      ],
    ],
    null,
    ["Swift", "async/await"],
  ],
  [
    "async/await",
    1,
    189,
    "I use async/await to make asynchronous code easier to follow and keep interfaces responsive.",
    [
      [
        "A UI example",
        "When a search changes, I want the newest query to own the results. A slower response to an earlier query shouldn’t replace them.",
      ],
      [
        "How I’d handle it",
        "Cancel the previous task, check for cancellation before showing results and update the interface on the main actor.",
      ],
    ],
    null,
    ["Swift 6 Concurrency", "Combine"],
  ],
  [
    "Product Thinking",
    2,
    203,
    "I start with the moment someone gets stuck and work back to the smallest useful change.",
    [
      [
        "The problem",
        "Remembering a birthday is one thing. Remembering to follow up on a conversation a week later is harder.",
      ],
      [
        "A product decision",
        "I built recurring check-ins into Linnet alongside birthdays, so both kinds of reminders live in one place.",
      ],
    ],
    0,
    ["UX Engineering", "Product Ownership"],
  ],
  [
    "UX Engineering",
    2,
    171,
    "I look for ways to make an interaction feel simpler without hiding what people need.",
    [
      [
        "More space for content",
        "I built a reusable UIKit component that moves the header out of the way as someone reads.",
      ],
      [
        "Keeping navigation close",
        "In this portfolio, the active tab stays visible while you scroll. A tap brings the other tabs back without losing your place.",
      ],
    ],
    4,
    ["UIKit", "Product Thinking"],
  ],
  [
    "A/B Testing",
    2,
    25,
    "I help teams turn a design question into a test they can learn from.",
    [
      [
        "Testing the experience",
        "At Fever, I used A/B tests to evaluate changes to the iOS app.",
      ],
      [
        "Making experiments repeatable",
        "I’ve helped teams adopt mobile experimentation tools and worked with analysts to define how to evaluate a change.",
      ],
    ],
    5,
    ["Product Analytics", "Stakeholder Alignment"],
  ],
  [
    "Product Analytics",
    1,
    275,
    "I use data to decide where a product needs attention and whether a change helped.",
    [
      [
        "Finding friction",
        "At Quandoo, I used product analytics to guide iterations on the restaurant booking app.",
      ],
      [
        "Choosing a measure",
        "For a booking flow, I’d look at completed reservations and where people leave the process. A higher tap rate alone could be misleading.",
      ],
    ],
    null,
    ["A/B Testing", "Product Thinking"],
  ],
  [
    "Product Ownership",
    2,
    220,
    "I took Linnet from a personal need to a shipped product across four Apple platforms.",
    [
      [
        "Choosing the scope",
        "I focused on birthdays, recurring check-ins and follow-ups, with reminders people can reach from their Home Screen.",
      ],
      [
        "Shipping the app",
        "I built and released the app for iPhone, iPad, Mac and Apple Watch, including private iCloud sync.",
      ],
    ],
    0,
    ["Product Thinking", "Architecture"],
  ],
  [
    "AI-assisted Prototyping",
    1,
    330,
    "I’m interested in using coding agents to explore an interaction before committing to a design.",
    [
      [
        "A working example",
        "I used AI assistance to prototype this playground and compare different ways to explore my skills.",
      ],
      [
        "What I tested",
        "I tried different bubble sizes, glass treatments and navigation controls. The list gives people a way to explore the same material without motion.",
      ],
    ],
    null,
    ["AI Workflows", "UX Engineering"],
  ],
  [
    "Technical Strategy",
    2,
    204,
    "I help teams plan changes that take more than one release.",
    [
      [
        "Setting direction",
        "At Cabify, I set the technical direction for iOS as we moved to Swift 6 and SwiftUI.",
      ],
      [
        "Keeping delivery moving",
        "I defined migration guidelines while maintaining the build and testing systems behind weekly releases.",
      ],
    ],
    1,
    ["Architecture", "Developer Experience"],
  ],
  [
    "Mentoring",
    2,
    163,
    "I’ve supported engineers through individual coaching and shared learning.",
    [
      [
        "One to one",
        "As an engineering manager at Cabify, I worked with engineers on their career development.",
      ],
      [
        "Across teams",
        "At Super, I redesigned the guild meetings for 36 iOS developers to share engineering practices.",
      ],
    ],
    null,
    ["Team Management", "AI Workflows"],
  ],
  [
    "Stakeholder Alignment",
    1,
    36,
    "I work with product managers, engineers and analysts to agree on a decision and how to measure it.",
    [
      [
        "A recurring question",
        "When planning an experiment, the audience we choose influences what the results can tell us.",
      ],
      [
        "Reaching agreement",
        "I brought different perspectives together and documented the agreed approach so teams could reuse it for future decisions.",
      ],
    ],
    null,
    ["A/B Testing", "Technical Strategy"],
  ],
  [
    "Developer Experience",
    2,
    258,
    "I work on the tools and feedback loops that mobile engineers use every day.",
    [
      [
        "Faster feedback",
        "I helped migrate Cabify’s iOS builds to Bitrise. Builds became about 35% shorter during the migration.",
      ],
      [
        "Shared foundations",
        "On Super’s Core Native team I work on developer tools, performance and stability across markets.",
      ],
    ],
    1,
    ["CI/CD", "AI Workflows"],
  ],
];
const categories = {
  Engineering: [
    "Swift",
    "Swift 6 Concurrency",
    "async/await",
    "SwiftUI",
    "UIKit",
    "Architecture",
    "Combine",
    "RxSwift",
    "TCA",
    "CI/CD",
    "Tuist",
  ],
  Product: [
    "Product Thinking",
    "UX Engineering",
    "A/B Testing",
    "Product Analytics",
    "Product Ownership",
    "AI-assisted Prototyping",
  ],
  Leadership: [
    "Technical Strategy",
    "Mentoring",
    "Stakeholder Alignment",
    "Team Management",
    "Developer Experience",
    "AI Workflows",
  ],
};
let selectedCategory = "Engineering";
let preferredSkillList;
function skillsView() {
  return `<div class="segments glass" role="radiogroup" aria-label="Skill category">
    ${Object.keys(categories)
      .map(
        (category) =>
          `<label><input type="radio" name="category" value="${category}" ${selectedCategory === category ? "checked" : ""}><span>${category}</span></label>`,
      )
      .join("")}
    </div><section class="skill-tools">
    <p id="skill-hint" aria-live="polite"></p>
    <button id="tilt" aria-pressed="false" hidden>Tilt</button>
    </section><div class="arena" role="group" aria-label="Skills" aria-describedby="skill-hint"></div>`;
}
function mountSkills(root) {
  const arena = root.querySelector(".arena"),
    hint = $("#skill-hint"),
    toggle = $("#layout"),
    tilt = $("#tilt");
  const levels = ["Supporting skill", "Experienced", "Core skill"];
  let list =
    !window.Matter ||
    (preferredSkillList ?? (reducedMotion.matches || root.clientHeight < 530));
  let simulation,
    tilting = false,
    active = true;
  const gravity = { x: 0, y: 1 };
  function showSkill(index, history = []) {
    const [name, level, hue, summary, sections, project, related] =
      skills[index];
    const back = history.at(-1);
    sheet.innerHTML = `<div class="skill-detail" style="--hue:${hue}">
      <div class="skill-bar">
        ${back === undefined ? "<small>Skills</small>" : `<button class="skill-back">‹ ${skills[back][0]}</button>`}
        <button class="close" aria-label="Close">×</button>
      </div>
      <h2 id="heading">${name}</h2>
      <div class="skill-level">${levels[level]}</div>
      <p class="summary">${summary}</p>
      <div class="evidence">${sections.map(([title, text]) => `<section><h3>${title}</h3><p>${text}</p></section>`).join("")}</div>
      ${project === null ? "" : `<button class="out">Explore ${projects[project][0]} ›</button>`}
      <h3>Related skills</h3>
      <div class="related">${related.map((skill) => `<button>${skill} ›</button>`).join("")}</div>
    </div>`;
    if (back !== undefined)
      sheet.querySelector(".skill-back").onclick = () =>
        showSkill(back, history.slice(0, -1));
    sheet.querySelectorAll(".related button").forEach((button, j) => {
      button.onclick = () =>
        showSkill(
          skills.findIndex((skill) => skill[0] === related[j]),
          [...history, index],
        );
    });
    if (project !== null)
      sheet.querySelector(".out").onclick = () => {
        detail(project);
        const backButton = document.createElement("button");
        backButton.className = "skill-back";
        backButton.textContent = "‹ " + name;
        backButton.onclick = () => showSkill(index, history);
        sheet.querySelector(".close").after(backButton);
      };
    if (!sheet.open) openSheet();
    else sheet.querySelector(".close").focus({ preventScroll: true });
    sheet.scrollTop = 0;
  }
  const items = skills.map(([name, level, hue], i) => {
    const btn = document.createElement("button");
    btn.style.setProperty("--hue", hue);
    btn.innerHTML = `<span>${name}</span><small>${levels[level]}</small>`;
    btn.setAttribute("aria-label", name + ", " + levels[level]);
    btn.onclick = () => {
      showSkill(i);
      sheet.addEventListener(
        "close",
        () => btn.focus({ preventScroll: true }),
        { once: true },
      );
    };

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
      hint.textContent = "Tilt unavailable. Drag the bubbles instead.";
    }
  };
  const segments = root.querySelector(".segments");
  let switching = false;
  function selectSegment() {
    segments.style.setProperty(
      "--segment",
      Object.keys(categories).indexOf(selectedCategory),
    );
  }
  segments.onchange = (event) => {
    selectedCategory = event.target.value;
    selectSegment();
    resetNavigation();
    root.scrollTop = 0;
    if (switching) return;
    if (list || reducedMotion.matches || !simulation) {
      render();
      return;
    }
    switching = true;
    arena.inert = true;
    simulation.release(render);
  };
  selectSegment();
  function render() {
    simulation?.stop();
    simulation = null;
    switching = false;
    arena.inert = false;
    if (list) disableTilt();
    const indices = categories[selectedCategory].map((name) =>
      skills.findIndex((skill) => skill[0] === name),
    );
    const visible = indices.map((i) => items[i]);
    arena.replaceChildren(...visible);
    arena.setAttribute("aria-label", selectedCategory + " skills");
    root.classList.toggle("skill-list", list);
    arena.classList.toggle("glass", list);
    toggle.title = list ? "Show bubbles" : "Show list";
    toggle.setAttribute("aria-label", toggle.title);
    toggle.innerHTML = list
      ? icon(3)
      : `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h.5M4 12h.5M4 18h.5M9 6h11M9 12h11M9 18h11"/></svg>`;
    toggle.hidden = !window.Matter;
    tilt.hidden =
      list ||
      !window.isSecureContext ||
      !window.DeviceOrientationEvent ||
      !navigator.maxTouchPoints;

    hint.textContent = list
      ? "Select a skill to explore my experience."
      : "Drag or tap a bubble. Size reflects experience.";
    if (!list)
      simulation = simulateSkills(
        arena,
        visible,
        indices.map((i) => skills[i]),
        gravity,
      );
  }
  toggle.onclick = () => {
    preferredSkillList = list = !list;
    resetNavigation();
    root.scrollTop = 0;
    render();
  };
  render();
  return () => {
    active = false;
    simulation?.stop();
    disableTilt();
  };
}
function simulateSkills(arena, items, entries, gravity) {
  const { Engine, Bodies, Body, Composite, Sleeping } = Matter;
  const engine = Engine.create({
    enableSleeping: true,
    positionIterations: 10,
  });
  let floor,
    ceiling,
    exiting,
    entering = !reducedMotion.matches;
  let balls = [],
    frame = 0,
    last = 0,
    drag = null,
    previousGravity = {};
  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
  function reset() {
    if (exiting) return;
    items.forEach((btn) => btn.classList.remove("held"));
    drag = null;
    Composite.clear(engine.world, false);
    Engine.clear(engine);
    const w = arena.clientWidth,
      h = arena.clientHeight;
    if (!w || !h) return;
    // Pack by diameter so adding a skill never needs a hand-edited layout.
    const radii = entries.map(([, level]) => [39, 50, 62][level]);
    const rows = Array.from(
      { length: Math.ceil(radii.length / (radii.length <= 6 ? 2 : 3)) },
      () => [],
    );
    const loads = rows.map(() => 0);
    for (const [i, r] of Array.from(radii.entries()).sort(
      (a, b) => b[1] - a[1],
    )) {
      const j = loads.indexOf(Math.min(...loads));
      rows[j].push(i);
      loads[j] += 2 * r;
    }
    rows.forEach((row, i) => {
      if (i % 2) row.reverse();
    });
    const widths = loads;
    const heights = rows.map(
      (row) => 2 * Math.max(...row.map((i) => radii[i])),
    );
    const scale = Math.min(
      1.24, // Leave space for throwing bubbles in smaller categories.
      w / (Math.max(...widths) + 8),
      h / (heights.reduce((a, b) => a + b) + 6),
    );
    const centers = [];
    let top = 2;
    rows.forEach((row, j) => {
      let left = (w - widths[j] * scale) / 2;
      for (const i of row) {
        const r = radii[i] * scale;
        centers[i] = [left + r, top + (heights[j] * scale) / 2, r];
        left += 2 * r;
      }
      top += heights[j] * scale;
    });
    const dropHeight = entering ? top : 0;
    balls = items.map((btn, i) => {
      const [x, y, r] = centers[i];
      const ball = Bodies.circle(
        x,
        y - dropHeight,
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
              ...entries[i][0]
                .split(" ")
                .map((word) => word.length * (word.includes("M") ? 0.7 : 0.61)),
            ),
        ) + "px",
      );
      return ball;
    });
    const wall = (x, y, w, h) =>
      Bodies.rectangle(x, y, w, h, { isStatic: true, friction: 0.18 });
    floor = wall(w / 2, h + 50, w, 100);
    ceiling = wall(w / 2, -50, w, 100);
    Composite.add(engine.world, [
      ...balls,
      wall(-50, 0, 100, 4 * h),
      wall(w + 50, 0, 100, 4 * h),
      ...(entering ? [] : [ceiling]),
      floor,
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
    if (
      exiting &&
      (!balls.length ||
        balls.every((b) => b.position.y - b.circleRadius > arena.clientHeight))
    ) {
      exiting();
      return;
    }
    if ((sheet.open && !exiting) || !balls.length) {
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
    if (entering && balls.every((b) => b.position.y >= b.circleRadius - 1)) {
      entering = false;
      Composite.add(engine.world, ceiling);
    }
    Object.assign(
      engine.gravity,
      exiting ? { x: 0, y: 4 } : entering ? { x: 0, y: 1.75 } : gravity,
    );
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
  let size;
  const resize = () => {
    const bounds = arena.clientWidth + "x" + arena.clientHeight;
    if (bounds === size) return;
    size = bounds;
    reset();
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(arena);
  frame = requestAnimationFrame(tick);
  return {
    release(done) {
      exiting = done;
      drag = null;
      if (floor) Composite.remove(engine.world, floor);
      balls.forEach((ball) => {
        Sleeping.set(ball, false);
        Body.setVelocity(ball, {
          x: ball.velocity.x * 0.25,
          y: 5 + Math.random() * 4,
        });
      });
    },
    stop() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      Engine.clear(engine);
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
    },
  };
}
