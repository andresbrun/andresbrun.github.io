const $ = (s) => document.querySelector(s);
loadMadridTheme();
let glassOpacity = 74;
const linnetIcon =
  '<img class="emblem linnet" alt="" src="assets/linnet-icon.webp">';
const portrait =
  '<img class="portrait" src="assets/andres-brun-portrait.webp" alt="Andrés Brun">';
const paths = [
  "M3 10 12 3l9 7v10H15v-7H9v7H3Z",
  "M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z",
  "M12 3a9 9 0 1 0 .01 0M12 7v6l4 2",
  "M8 3a5 5 0 1 0 .01 0M17.5 9a3.5 3.5 0 1 0 .01 0M10 15a3.5 3.5 0 1 0 .01 0",
  "M12 3a4 4 0 1 0 .01 0M4 21a8 7 0 0 1 16 0Z",
];
const icon = (i) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[i]}"/></svg>`;
const titles = ["Home", "Projects", "Career", "Skills", "Profile"];
const tabBar = $(".tabs");
tabBar.innerHTML = titles
  .map(
    (text, i) =>
      `<button data-tab="${i}">${icon(i)}<span>${text}</span></button>`,
  )
  .join("");
const gh = "https://github.com/andresbrun";
const apps = "https://apps.apple.com/";
const projects = [
  [
    "Linnet",
    "Personal app",
    "I built Linnet to keep track of birthdays and follow up with friends. Its widget and Share Extension use shared SwiftData storage and private CloudKit sync.",
    apps + "app/linnet/id6760221771",
    "View on the App Store",
    "#137565",
  ],
  [
    "Cabify",
    "Ride hailing and urban mobility",
    "I helped migrate iOS builds to Bitrise and integrate it with our self-hosted GitLab. Builds took about 35% less time and more than 95% succeeded. Parallel tests and nightly builds supported weekly releases.",
    "https://tech.cabify.com/blog/engineering/gitlab-bitrise-together-but-not-mixed.html",
    "Read my engineering article",
    "#6542c3",
  ],
  [
    "Super",
    "Sports betting and digital entertainment",
    "I migrated 60% of an iOS codebase of over a million lines to Swift 6. On Core Native, I work on performance, stability and the tools developers use across markets.",
    apps + "ro/app/superbet-sports-betting/id1314878525",
    "View Superbet on the App Store",
    "#b12d42",
  ],
  repository(
    "ABCustomUINavigationController",
    491,
    "Custom navigation transitions for UIKit, including cube, flip and pixel effects.",
    "#2359ac",
  ),
  repository(
    "ABFullScrollViewController",
    366,
    "A UIKit controller that hides the header as you scroll to make more room for content.",
    "#965120",
  ),
  [
    "Fever",
    "Live events and ticketing",
    "I built native features for event discovery and used A/B tests to evaluate changes.",
    apps + "es/app/fever-ocio-y-eventos/id497702817",
    "View on the App Store",
    "#275478",
  ],
  [
    "Job&Talent",
    "Hiring and workforce management",
    "I built iOS features to help job seekers finish the hiring process.",
    apps + "es/app/job-talent/id665060895",
    "View on the App Store",
    "#5850aa",
  ],
  [
    "Aplazame",
    "Consumer financing and payments",
    "I built the first version of the native iOS checkout SDK.",
    "https://aplazame.com/en/docs/api/sdk-ios/",
    "Read the SDK documentation",
    "#256775",
  ],
  repository(
    "ABFillButton",
    48,
    "A UIButton subclass that shows a percentage by filling the button.",
    "#127463",
  ),
  repository(
    "ABMSoundCloudAPI",
    48,
    "An iOS client for OAuth 2.0 authentication and basic SoundCloud API operations.",
    "#a53f22",
  ),
  [
    "Madrid at Night",
    "This portfolio · HTML, CSS & JavaScript",
    "I built this site to bring iOS interactions to the web. Explore the code behind the Career Time Machine, the Dynamic Island and the Skills Playground, where Matter.js handles gravity and collisions.",
    gh + "/madrid-at-night",
    "View on GitHub",
    "#344468",
  ],
  [
    "Live Activities",
    "Cabify · December 2025",
    "Riders had to reopen Cabify to check their ride. Two attempts to keep updates running from the phone had proved unreliable.",
    "#projects/cabify",
    "Explore Cabify CI/CD ›",
  ],
  [
    "AI coding agents",
    "Cabify · Developer tools",
    "Engineers were writing similar instructions for their coding agents independently. Useful fixes often stayed in one person’s editor.",
    "#projects/super",
    "Explore my work at Super ›",
  ],
];
function repository(name, stars, description, color) {
  return [
    name,
    stars + " ★ · Open source",
    description,
    gh + "/" + name,
    "View on GitHub",
    color,
  ];
}
function projectTitle(i) {
  const [name, , , url] = projects[i];
  return url.startsWith(gh + "/")
    ? name.replace(/(Navigation|Scroll|Sound)/, "<wbr>$1")
    : name;
}
const screens = [
  "01_today",
  "02_event_detail",
  "03_people",
  "04_person_suggestions",
  "05_connections",
];
const main = $("main"),
  sheet = $("dialog");
const link = (url, title) =>
  `<a class="out" href="${url}" target="_blank" rel="noopener">${title} ↗</a>`;
const row = (i) =>
  `<button class="row" data-id="${i}">${i === 0 ? linnetIcon : `<b style="background:${projects[i][5]}">${projects[i][3].startsWith(gh + "/") ? "&lt;/&gt;" : projects[i][0][0]}</b>`}<span>${projectTitle(i)}<small>${projects[i][1]}</small></span>›</button>`;
function openSheet() {
  if (!sheet.open) sheet.show();
  main.inert = $(".tabs").inert = $(".island").inert = true;
  $(".phone").classList.add("presented");
  $(".close").focus();
}
async function dismissSheet() {
  if (!sheet.open || sheet.classList.contains("closing")) return;
  if (location.hash.startsWith("#projects/")) {
    if (history.state?.from !== undefined) {
      history.back();
      return;
    }
    history.replaceState(null, "", tabHashes[currentTab]);
  }
  sheet.classList.add("closing");
  if (!reducedMotion.matches) {
    const exit = sheet.animate(
      [
        {
          transform: getComputedStyle(sheet).transform,
          opacity: getComputedStyle(sheet).opacity,
        },
        { transform: "translateY(100%)", opacity: 0.4 },
      ],
      { duration: 230, easing: "cubic-bezier(.4,0,.8,.4)", fill: "forwards" },
    );
    await exit.finished.catch(() => {});
    sheet.close();
    exit.cancel();
  } else sheet.close();
  sheet.classList.remove("closing");
}
sheet.onclose = () => {
  main.inert = $(".tabs").inert = $(".island").inert = false;
  $(".phone").classList.remove("presented");
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") dismissSheet();
});
function projectStory(i, copy, launch) {
  const section = (title, text) => `<h3>${title}</h3><p>${text}</p>`;
  let story;
  if (i === 1 && launch) {
    story =
      section(
        "Five seconds before a rider could start",
        "Cabify took about five seconds to open from a cold start. I profiled each request that blocked the first screen.",
      ) +
      section(
        "What could wait?",
        "I moved nonessential requests off the launch path. The app could use cached feature flags for the first screen and refresh them in the background.",
      ) +
      section(
        "About two seconds faster",
        "On the devices we measured, riders saw the first screen about two seconds sooner.",
      );
  } else if (i === 1) {
    story =
      section(
        "From monthly to weekly releases",
        "We released every three to four weeks. I helped the QA team move manual regression checks into CI with Appium. Parallel tests gave engineers a release decision in 25 minutes.",
      ) +
      section("Faster builds with Bitrise", copy) +
      section(
        "Could we run iOS CI/CD in-house?",
        "I led the investigation, designed the architecture and planned a proof of concept. We tested how to manage our own Mac build machines and confirmed that running the pipeline in-house was technically feasible.",
      );
  } else if (i === 11) {
    story =
      section("Checking a ride at a glance", copy) +
      section(
        "Moving updates to the server",
        "I proposed a dedicated service and defined how it would report each ride state with a backend engineer. I owned the iOS implementation, from registering push tokens to rendering ride updates on screen.",
      ) +
      section(
        "Full rollout",
        "In December 2025 we reached 100% of eligible riders. They could follow their ride on the Lock Screen or Dynamic Island without opening Cabify.",
      );
  } else if (i === 12) {
    story =
      section("One team, different instructions", copy) +
      section(
        "Shared skills",
        "I created a versioned library of reusable agent instructions for our Rider team. I set them up to sync automatically to developers’ editors across iOS, Android and backend engineering.",
      ) +
      section(
        "Applying the approach to Swift 6",
        "I migrated one module by hand and turned the recurring changes into an agent skill. Engineers reviewed architectural decisions as we moved more than 400,000 lines of code to Swift 6.",
      );
  } else if (i === 2) {
    story =
      section("Swift 6 across a million lines", copy) +
      section(
        "AI agents with clear limits",
        "I test coding agents in my daily work and write instructions that distinguish edits they can make from decisions that need an engineer’s review.",
      ) +
      section(
        "Sharing lessons across teams",
        "Our iOS meetings relied on volunteers. I redesigned the format for 36 engineers, giving teams regular slots to share what they had learned.",
      );
  } else if (i === 0) {
    story =
      section(
        "Beyond birthdays",
        "I wanted a reminder to follow up after a conversation, too. I put recurring check-ins and birthdays in one place.",
      ) +
      section(
        "One app, four platforms",
        "I built and shipped Linnet for iPhone, iPad, Mac and Apple Watch. A widget and Share Extension use the same SwiftData store, with private iCloud sync.",
      );
  } else return `<p>${copy}</p>`;
  return `<div class="case-study">${story}</div>`;
}
const tabHashes = titles.map((title) => "#" + title.toLowerCase());
const projectHashes = projects.map(
  ([name]) => "#projects/" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
);
const launchHash = "#projects/cabify/launch";
function detail(i, launch = false) {
  const [, tag, copy, url, label] = projects[i];
  const hash = launch ? launchHash : projectHashes[i];
  if (location.hash !== hash) {
    if (location.hash.startsWith("#projects/"))
      history.replaceState(history.state, "", hash);
    else history.pushState({ from: currentTab }, "", hash);
  }
  const story = projectStory(i, copy, launch);
  const actions = launch
    ? '<button data-id="1" class="out">Explore Cabify CI/CD ›</button>'
    : url.startsWith("#projects/")
      ? `<button class="out" data-id="${projectHashes.indexOf(url)}">${label}</button>`
      : link(url, label);
  sheet.innerHTML =
    `<button class="close" aria-label="Close">×</button>${i === 0 ? linnetIcon : ""}<small>${tag}</small><h2 id="heading">${launch ? "App launch time" : i === 1 ? "Cabify CI/CD" : i === 2 ? "Swift 6 at Super" : projectTitle(i)}</h2>${story}${actions}` +
    (i === 0
      ? `<div class="tour">${screens.map((s) => `<img alt="Linnet ${s.slice(3).replaceAll("_", " ")}" src="assets/${s}.webp">`).join("")}</div>`
      : i === 1 && !launch
        ? link(
            "https://bitrise.io/customer-stories/cabify",
            "Read the Bitrise case study",
          )
        : "");
  const share = document.createElement("button");
  share.className = "copy-url";
  share.setAttribute("aria-live", "polite");
  share.textContent = "Copy project link";
  share.onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      share.textContent = "Link copied";
    } catch {
      share.textContent = location.href;
    }
  };
  sheet.append(share);
  openSheet();
  sheet.scrollTop = 0;
}
const clock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Madrid",
});
// Keep the full header in the layout so collapsing it doesn't change scroll height.
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
function updateHeader() {
  const progress = reducedMotion.matches
    ? Number(main.scrollTop >= 32)
    : Math.min(1, Math.max(0, main.scrollTop / 48));
  const header = main.querySelector("header");
  header.style.setProperty("--collapse", progress);
  header.classList.toggle("condensed", progress > 0.35);
}
// Measure travel since the last change of direction, ignoring elastic overscroll.
let lastY = 0;
let travel = 0;
function setCompact(compact) {
  if (tabBar.classList.contains("compact") === compact) return;
  tabBar.classList.toggle("compact", compact);
  const active = tabBar.querySelector('[aria-current="page"]');
  if (compact)
    active.setAttribute(
      "aria-label",
      titles[currentTab] + ", expand navigation",
    );
  else active.removeAttribute("aria-label");
  travel = 0;
}
function resetNavigation() {
  setCompact(false);
  lastY = main.scrollTop;
  travel = 0;
}
main.addEventListener(
  "scroll",
  () => {
    updateHeader();
    const y = Math.max(
      0,
      Math.min(main.scrollTop, main.scrollHeight - main.clientHeight),
    );
    const delta = y - lastY;
    lastY = y;
    if (delta * travel < 0) travel = 0;
    travel += delta;
    if (y < 12 || travel < -8) setCompact(false);
    else if (y > 36 && travel > 24 && !tabBar.querySelector(":focus-visible"))
      setCompact(true);
  },
  { passive: true },
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Tab") resetNavigation();
});

let disposeSkills;
let currentTab;
const offsets = new Map();
function show(tab, jumpToJob = false) {
  if (tab === currentTab && !jumpToJob) {
    main.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
    return;
  }
  resetNavigation();
  if (currentTab !== undefined) offsets.set(currentTab, main.scrollTop);
  disposeSkills?.();
  disposeSkills = null;
  main.classList.toggle("playground", tab === 3);
  currentTab = tab;
  if (tab === 2 && jumpToJob) allRoles = true;
  document
    .querySelectorAll(".tabs button")
    .forEach((el, i) =>
      el.setAttribute("aria-current", tab === i ? "page" : "false"),
    );

  const heading = !tab
    ? '<div class="time">Madrid, Spain · <strong>' +
      clock.format(new Date()) +
      "</strong></div><h1>Andrés Brun</h1>"
    : `<small>Andrés Brun</small><h1>${titles[tab]}</h1>`;
  main.innerHTML =
    `<header><div class="nav-title">${heading}</div><div class="nav-actions">${tab === 2 || tab === 3 ? '<button id="layout" class="glass"></button>' : ""}<button class="glass" aria-label="Portfolio settings" id="settings">•••</button></div></header>` +
    [madridHome, madridProjects, madridCareer, skillsView, madridProfile][
      tab
    ]();
  if (tab === 2) {
    mountCareer();
  }
  if (tab === 3) disposeSkills = mountSkills(main);
  main.scrollTop = offsets.get(tab) || 0;
  lastY = main.scrollTop;
  updateHeader();
}
document.onclick = (e) => {
  const b = e.target.closest("button");
  if (e.target === $(".phone") || b?.classList.contains("close"))
    return dismissSheet();
  if (!b) return;
  if (tabBar.contains(b) && tabBar.classList.contains("compact")) {
    resetNavigation();
    return;
  }
  if (b.dataset.tab) {
    const tab = Number(b.dataset.tab);
    if (tab !== currentTab) history.pushState(null, "", tabHashes[tab]);
    show(tab, !!b.dataset.employer);
  }
  if (b.dataset.employer) {
    const job = document.getElementById("role-" + b.dataset.employer);
    job.focus({ preventScroll: true });
    job.scrollIntoView({ block: "start" });
    resetNavigation();
  }
  if (b.dataset.id) detail(+b.dataset.id, b.hasAttribute("data-launch"));
  if (b.id === "quick-contact") {
    contact.focus({ preventScroll: true });
    setContact(true);
  }
  if (b.id === "settings") {
    sheet.innerHTML = `<button class="close" aria-label="Close">×</button><h2 id="heading">Appearance</h2>${madridThemeControls()}<label>Glass opacity <input type="range" min="38" max="100" value="${glassOpacity}"></label>`;
    const range = $('dialog input[type="range"]');
    sheet.scrollTop = 0;
    range.oninput = () => {
      glassOpacity = range.value;
      document.body.style.setProperty("--opacity", glassOpacity + "%");
    };
    openSheet();
  }
};
// Madrid at Night only. Roles within a company can overlap.
const employers = [
  [
    "super",
    "Super",
    "Sports betting and digital entertainment",
    [
      [
        "Senior Software Engineer (iOS Specialist)",
        "Jun 2026 – Present",
        "On Core Native, I improve app performance, stability and developer tools across markets. I migrated 60% of a codebase of over a million lines to Swift 6 and redesigned our guild meetings for 36 iOS developers.",
      ],
    ],
  ],
  [
    "cabify",
    "Cabify",
    "Ride hailing and urban mobility",
    [
      [
        "Staff iOS Developer",
        "Jul 2022 – Jun 2026",
        "I led the move to Swift 6 across the entire iOS codebase and the migration of 80% of views from UIKit to SwiftUI. I also helped teams adopt reusable AI coding workflows.",
      ],
      [
        "Engineering Manager",
        "Mar 2019 – Jan 2024",
        "I managed two teams, coached engineers on career development and set delivery priorities with product managers.",
      ],
      [
        "Senior iOS Developer",
        "Jul 2018 – Mar 2019",
        "I joined the iOS team to build native features for Cabify.",
      ],
    ],
  ],
  [
    "feverup",
    "Fever",
    "Live events and ticketing",
    [
      [
        "Senior iOS Developer",
        "Jan 2017 – Jun 2018",
        "I built iOS features and ran A/B tests to see how changes affected the experience of finding events.",
      ],
    ],
  ],
  [
    "job",
    "Job&Talent",
    "Hiring and workforce management",
    [
      [
        "Senior iOS Developer",
        "Sep 2016 – Dec 2016",
        "I worked on an 11-person iOS team to help more job seekers complete the hiring process.",
      ],
    ],
  ],
  [
    "wimdu",
    "Wimdu",
    "Vacation rentals",
    [
      [
        "iOS Team Lead",
        "Jul 2015 – Aug 2016",
        "I led development of the guest app, maintained the host app and helped shape the design of both.",
      ],
      [
        "Experienced iOS Developer",
        "Jan 2015 – Jun 2015",
        "I built the guest and host apps with a three-person international team.",
      ],
    ],
  ],
  [
    "quandoo",
    "Quandoo",
    "Restaurant reservations",
    [
      [
        "iOS Developer",
        "Mar 2014 – Jan 2015",
        "I took ownership of the iOS booking app and used product analytics to decide what to improve.",
      ],
    ],
  ],
  [
    "uspeak",
    "uSpeak Ltd.",
    "Language learning",
    [
      [
        "iOS Developer",
        "Apr 2013 – Mar 2014",
        "I developed a language-learning app with the Android and backend teams, using unit tests and learner feedback to guide changes.",
      ],
    ],
  ],
  [
    "mobivery",
    "Mobivery",
    "Mobile app development",
    [
      [
        "iOS/Android Developer",
        "Dec 2011 – Apr 2013",
        "I contributed to more than ten apps across iOS, Android and backend development.",
      ],
    ],
  ],
  [
    "vass",
    "VASS",
    "Technology consulting",
    [
      [
        "Software Developer",
        "Oct 2011 – Nov 2011",
        "I maintained the Movistar website using Spring.",
      ],
    ],
  ],
  [
    "ugr",
    "University of Granada",
    "Higher education and research",
    [
      [
        "Internship",
        "Mar 2011 – Dec 2011",
        "I designed and built a database for the Faculty of Fine Arts using MySQL and Joomla.",
      ],
    ],
  ],
];
const locations = {
  super: "Madrid, Spain",
  cabify: "Madrid, Spain",
  feverup: "Madrid, Spain",
  job: "Madrid, Spain",
  wimdu: "Berlin, Germany",
  quandoo: "Berlin, Germany",
  uspeak: "Madrid, Spain",
  mobivery: "Madrid, Spain",
  vass: "San Sebastián de los Reyes, Spain",
  ugr: "Granada, Spain",
};
function roleLocation(id) {
  return `<span class="role-location"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>${locations[id]}</span>`;
}
function employerIcon(id) {
  return id === "uspeak"
    ? '<b class="speech" aria-hidden="true">uS</b>'
    : `<img class="emblem" alt="" src="assets/employers/${id}.png">`;
}
const cvLink =
  '<a class="download" href="assets/Andres-Brun-CV.pdf" download>Download CV ↓</a>';
const selectedWork = [
  {
    id: 2,
    skill: "Platform engineering",
    subtitle: "Swift 6 migration · 2026",
    question: "How do you modernize a million lines of code?",
    answer:
      "At Super I’m leading the adoption of Swift 6. I migrated 60% of a codebase shared by apps across markets.",
  },
  {
    id: 12,
    skill: "AI & developer tools",
    subtitle: "AI coding agents · 2025",
    question: "How can teams share what works with AI?",
    answer:
      "I built a versioned library of coding agent skills for iOS, Android and backend engineers. Updates synced to their editors so a fix could reach the whole team.",
  },
  {
    id: 1,
    skill: "CI/CD",
    subtitle: "Weekly releases · 2019–2025",
    question: "How did we move from monthly to weekly releases?",
    answer:
      "I worked with QA to automate regression tests and helped move iOS builds to Bitrise. Parallel tests gave us a release decision in 25 minutes. I also planned and led a proof of concept that confirmed we could run iOS CI/CD in-house.",
  },
  {
    id: 11,
    skill: "Native iOS experiences",
    subtitle: "Live Activities · 2025",
    question: "Can riders follow a trip without opening the app?",
    answer:
      "After two attempts that relied on the phone for updates, I proposed a dedicated service and built the iOS experience for the Lock Screen and Dynamic Island.",
  },
  {
    id: 0,
    skill: "Product ownership",
    subtitle: "Linnet · Independent · 2026",
    question: "How do you take an idea to the App Store?",
    answer:
      "I built Linnet to remember birthdays and everyday follow-ups. I shipped it on iPhone, iPad, Mac and Apple Watch with private iCloud sync.",
  },
];
const projectIcons = {
  1: "cabify",
  2: "super",
  5: "feverup",
  6: "job",
  7: "aplazame",
  11: "cabify",
  12: "cabify",
};
function madridHome() {
  return `<section class="selected">
    <button class="byline glass" data-tab="4">
      ${portrait}<span>iOS &amp; Mobile Product Engineer<small>Madrid &amp; Berlin · iOS since 2011</small></span>›
      <span class="byline-summary">I test product ideas with real users and help mobile teams ship faster with AI agents and automated tests.</span>
    </button>
    <div class="work-heading"><h2>Work by skill</h2><button data-tab="1">All projects ›</button></div>
    <div class="expertise glass">${selectedWork
      .map(
        ({ id, skill, subtitle, question, answer }, i) => `
      <details name="strength" ${i === 0 ? "open" : ""}>
        <summary>${id === 0 ? linnetIcon : employerIcon(projectIcons[id])}<span><strong>${skill}</strong><small>${subtitle}</small></span></summary>
        <section><h3>${question}</h3><p>${answer}</p><button data-id="${id}">Read case study ›</button></section>
      </details>`,
      )
      .join("")}</div>
    <div class="home-actions">${cvLink}<button class="glass" id="quick-contact">Get in touch</button></div>
  </section>`;
}
function madridProjects() {
  return [
    ["Apps & features", [0, 11, 5, 6]],
    ["Platforms & tools", [2, 12, 1, "launch", 7]],
    ["Open projects", [3, 4, 10, 8, 9]],
  ]
    .map(
      ([title, items]) => `
    <h2 class="section">${title}</h2><div class="group glass">${items
      .map((key) => {
        const launch = key === "launch";
        const i = launch ? 1 : key;
        if (!projectIcons[i]) return row(i);
        const [name, subtitle] = launch
          ? ["App launch time", "Cabify · iOS performance"]
          : {
              1: ["Weekly releases", "Cabify · CI/CD"],
              2: ["Swift 6 migration", "Super · Mobile platform"],
              7: ["Aplazame", "iOS checkout SDK"],
            }[i] || projects[i];
        return `<button class="row" data-id="${i}" ${launch ? "data-launch" : ""}>${employerIcon(projectIcons[i])}<span>${name}<small>${subtitle}</small></span>›</button>`;
      })
      .join("")}</div>`,
    )
    .join("");
}
const milestones = employers
  .flatMap(([id, name, sector, roles]) =>
    roles.map(([role, dates, text]) => ({
      id,
      name,
      sector,
      role,
      dates,
      text,
    })),
  )
  .reverse();
let position = milestones.length - 1;
let allRoles = true;
function madridCareer() {
  return '<div id="career-content"></div>';
}
function mountCareer() {
  const toggle = $("#layout");
  toggle.title = allRoles ? "Show Time Machine" : "Show all roles";
  toggle.setAttribute("aria-label", toggle.title);
  toggle.innerHTML = allRoles
    ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 5v5h5M3 10a9 9 0 1 1 1 7M12 7v5l3 2"/></svg>'
    : '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h.5M4 12h.5M4 18h.5M9 6h11M9 12h11M9 18h11"/></svg>';
  toggle.classList.toggle("time-toggle", allRoles);
  if (allRoles)
    toggle.insertAdjacentHTML("beforeend", "<span>Time Machine</span>");
  toggle.onclick = () => {
    allRoles = !allRoles;
    mountCareer();
    main.scrollTop = 0;
    resetNavigation();
    updateHeader();
  };
  const content = $("#career-content");
  if (allRoles) {
    content.innerHTML = careerList();
    return;
  }
  const last = milestones.length - 1;
  content.innerHTML = `<div class="dial glass">
    <div class="dial-top">
      <button aria-label="Previous role" id="earlier">‹</button>
      <div><strong id="year"></strong><small id="counter" aria-live="polite"></small></div>
      <button aria-label="Next role" id="later">›</button>
    </div>
    <div class="ruler">
      ${milestones.map(() => "<i></i>").join("")}
      <input id="scrub" aria-label="Career milestone" type="range" min="0" max="${last}" value="${position}">
    </div>
    <div class="ends"><span>2011</span><span>Drag to explore</span><span>Now</span></div>
  </div>
  <div class="deck">${milestones
    .map(
      ({ id, name, role, dates, text }) => `
    <article class="job glass" inert>
      <div class="past-title" aria-hidden="true">${dates.slice(0, 8)} · ${name}</div>
      <div class="employer">${employerIcon(id)}<div><h2>${name}</h2><small>${dates}</small></div></div>
      <section><h3>${role}</h3>${roleLocation(id)}<p>${text}</p></section>
      <button class="more" data-tab="2" data-employer="${id}">View in full career ›</button>
    </article>`,
    )
    .join("")}</div>`;
  const deck = $(".deck"),
    scrub = $("#scrub");
  function select(index) {
    position = Math.min(last, Math.max(0, index));
    const { name, role, dates } = milestones[position];
    $("#year").textContent = dates.slice(4, 8);
    $("#counter").textContent =
      "Role " + (position + 1) + " of " + milestones.length;
    $("#earlier").disabled = position === 0;
    $("#later").disabled = position === last;
    scrub.value = position;
    scrub.setAttribute("aria-valuetext", name + ", " + role + ", " + dates);
    content
      .querySelectorAll(".ruler i")
      .forEach((tick, i) => tick.classList.toggle("selected", i === position));
    // Keep each role in the same layer as the camera moves through the stack.
    Array.from(deck.children).forEach((card, i) => {
      const depth = position - i;
      const plane = Math.max(-1, Math.min(4, depth));
      card.inert = depth !== 0;
      card.style.setProperty("--plane", plane);
      card.classList.toggle("ahead", depth < 0);
      card.classList.toggle("beyond", depth > 3);
    });
  }
  select(position);
  scrub.oninput = () => select(scrub.valueAsNumber);
  $("#earlier").onclick = () => select(position - 1);
  $("#later").onclick = () => select(position + 1);
  let start;
  deck.onpointerdown = (e) => {
    if (!e.isPrimary || e.target.closest("button")) return;
    start = e.clientX;
    deck.setPointerCapture(e.pointerId);
  };
  deck.onpointercancel = () => (start = undefined);
  deck.onpointerup = (e) => {
    if (start === undefined || !e.isPrimary) return;
    const distance = start - e.clientX;
    start = undefined;
    if (Math.abs(distance) > 45) select(position + Math.sign(distance));
  };
}
function careerList() {
  return employers
    .map(
      ([
        id,
        name,
        sector,
        roles,
      ]) => `<article class="job glass" id="role-${id}" tabindex="-1">
    <div class="employer">${employerIcon(id)}<div><h2>${name}</h2><small>${sector}</small></div></div>
    ${roles.map(([role, dates, text]) => `<section><h3>${role}</h3><small>${dates}</small>${roleLocation(id)}<p>${text}</p></section>`).join("")}
    ${id === "cabify" ? '<button class="more" data-id="1">Explore the CI/CD work ›</button>' : ""}
    </article>`,
    )
    .join("");
}
function madridProfile() {
  return `<section class="bio glass">${portrait}<h2>Andrés Brun Moreno</h2>iOS &amp; Mobile Product Engineer<p>Based in Madrid · Previously in Berlin</p>${cvLink}</section>
 <article class="about glass"><h2>What I enjoy</h2><p>I love figuring out where people get stuck and designing interactions that make the next step feel obvious. I get just as much joy from helping other teams build interfaces that delight their users.</p>
 <h2>Apple platforms</h2><p>Since 2011, I’ve shipped many iOS apps and maintained apps on a weekly release schedule. I specialize in SwiftUI, UIKit and Swift 6 Concurrency, and I’ve built apps for iPhone, iPad, Mac and Apple Watch.</p>
 <h2>Engineering teams</h2><p>I mentor engineers, help teams migrate from UIKit to SwiftUI and make builds faster. I also write reusable instructions for AI coding agents and define what they can do safely.</p></article>
 ${link("https://www.linkedin.com/in/abrunm/", "Get in touch on LinkedIn")}${link(gh, "Browse my GitHub")}`;
}

function loadMadridTheme() {
  let theme = "dark";
  try {
    if (localStorage.getItem("portfolio-appearance") === "light")
      theme = "light";
  } catch {
    /* Keep dark mode when storage is disabled. */
  }
  applyTheme(theme);
  $("dialog").addEventListener("change", (event) => {
    const control = event.target;
    if (control.name !== "madrid-theme") return;
    applyTheme(control.value);
    try {
      localStorage.setItem("portfolio-appearance", control.value);
    } catch {
      /* The choice still applies on this page. */
    }
  });
}

function madridThemeControls() {
  return `<fieldset class="modes"><legend>Madrid theme</legend>
    ${["light", "dark"]
      .map(
        (mode) => `<label>
    <input type="radio" name="madrid-theme" value="${mode}" ${document.body.dataset.appearance === mode ? "checked" : ""}>
    <span>${mode === "light" ? "Light" : "Dark"}</span></label>`,
      )
      .join("")}
  </fieldset>`;
}

function applyTheme(mode) {
  document.body.dataset.appearance = mode;
  $('meta[name="theme-color"]').content =
    mode === "dark" ? "#12161e" : "#eeeef6";
}
function readRoute() {
  const hash = location.hash;
  const launch = hash === launchHash;
  const project = launch ? 1 : projectHashes.indexOf(hash);
  const tab =
    project >= 0
      ? (history.state?.from ?? 1)
      : Math.max(0, tabHashes.indexOf(hash));
  if (tab !== currentTab) show(tab);
  if (project >= 0) detail(project, launch);
  else if (sheet.open) dismissSheet();
}
window.addEventListener("popstate", readRoute);
readRoute();
function updateMadridTime() {
  $(".island time").textContent = clock.format(new Date());
  if ($(".time strong"))
    $(".time strong").textContent = clock.format(new Date());
}
updateMadridTime();
setInterval(updateMadridTime, 10000);

const island = $(".island");
const contact = $("#contact");
function setContact(open) {
  island.classList.toggle("expanded", open);
  contact.setAttribute("aria-expanded", String(open));
  $("#contact-links").inert = !open;
}
contact.onclick = () => setContact(!island.classList.contains("expanded"));
document.addEventListener("pointerdown", (event) => {
  if (!island.contains(event.target)) setContact(false);
});
island.addEventListener("focusout", (event) => {
  if (!island.contains(event.relatedTarget)) setContact(false);
});
island.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setContact(false);
    contact.focus();
  }
});
$("#contact-links").onclick = (event) => {
  if (event.target.closest("button")) main.focus({ preventScroll: true });
  setContact(false);
};
