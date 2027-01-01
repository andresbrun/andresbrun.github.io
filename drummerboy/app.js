const wave = document.querySelector(".waves g");
for (let i = 0; i < 32; i++) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute(
    "d",
    `M0 ${330 + i * 3} C180 ${330 + i * 7} 170 ${60 + i * 15} 340 ${270 + i * 5} S580 ${560 - i * 12} 735 ${290 + i * 4} S900 ${90 + i * 14} 1100 ${305 + i * 4}`,
  );
  path.setAttribute("opacity", 0.68 - i * 0.011);
  wave.append(path);
}
const band = document.querySelector(".band div");
const repeat = document.createElement("span");
repeat.setAttribute("aria-hidden", "true");
repeat.style.display = "contents";
for (const node of [...band.childNodes]) repeat.append(node.cloneNode(true));
band.append(repeat);

const { genres } = JSON.parse(document.querySelector("#messages").textContent);
const tracks = [
  ["Rally", "Electronic", 128],
  ["Keyshift", "Keyboard funk", 100],
  ["Indie Drive", "Rock drums", 122],
  ["Neo Soul Swing", "Neo-soul drums", 86],
  ["Funk Pocket", "Funk drums", 108],
  ["Afrobeat", "Syncopated drums", 124],
  ["Motown Beat", "Soul drums", 118],
  ["Sidekick", "Indie rock", 110],
  ["Flashpoint", "Guitar rock", 104],
  ["Daylight", "Indie rock", 116],
  ["Snap Back", "Guitar funk", 100],
  ["Wah Street", "Wah funk", 108],
  ["Redline", "Guitar rock", 104],
  ["Overdrive", "Garage rock", 104],
  ["Coast Run", "Indie rock", 110],
  ["High Beam", "Guitar rock", 110],
  ["Brasswork", "Brass funk", 108],
  ["Turbo", "Guitar rock", 104],
];
for (const [title, genre, tempo] of tracks) {
  const row = document.createElement("li");
  row.innerHTML = `${title}<span>${genres[genre]}</span><em>${tempo} BPM</em>`;
  document.querySelector("ol").append(row);
}

const trailer = document.querySelector("video");
const kit = document.querySelector("#kit");
for (const button of document.querySelectorAll("[data-open]")) {
  button.onclick = () => {
    const modal = document.getElementById(button.dataset.open);
    modal.showModal();
    if (modal.contains(trailer)) trailer.play().catch(() => {});
  };
}
for (const modal of document.querySelectorAll("dialog")) {
  modal.querySelector(".close").onclick = () => modal.close();
  modal.onclick = (event) => {
    const rect = modal.getBoundingClientRect();
    if (
      event.target === modal &&
      (event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom)
    )
      modal.close();
  };
}
document.querySelector("#film").onclose = () => {
  trailer.pause();
  trailer.currentTime = 0;
};

const assets = new URL("assets/", document.currentScript.src);
const samples = ["Kick", "Snare"].map((name) =>
  Array.from(
    { length: 4 },
    () => new Audio(new URL(`OverworldTrail${name}.wav`, assets)),
  ),
);
function hit(index) {
  if (kit.open && Number(index) === beat % 2)
    cueBeat((beat + 1) % counts.length);
  const pool = samples[index];
  const sound = pool.shift();
  pool.push(sound);
  sound.currentTime = 0;
  sound.play().catch(() => {});
  for (const pad of document.querySelectorAll(`[data-hit="${index}"]`)) {
    pad.classList.add("on");
    clearTimeout(pad.timer);
    pad.timer = setTimeout(() => pad.classList.remove("on"), 135);
  }
}
for (const pad of document.querySelectorAll("[data-hit]")) {
  pad.onpointerdown = (event) => {
    if (!event.button) hit(pad.dataset.hit);
  };
  pad.onclick = (event) => {
    if (!event.detail) hit(pad.dataset.hit);
  };
}
document.addEventListener("keydown", (event) => {
  if (
    !kit.open ||
    event.repeat ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey
  )
    return;
  const index = ["f", "j"].indexOf(event.key.toLowerCase());
  if (index >= 0) hit(index);
});

// Follow the player's pace. An extra tap leaves the next cue in place.
const counts = kit.querySelectorAll(".count span");
let beat = 0;
function cueBeat(next) {
  counts[beat].removeAttribute("aria-current");
  beat = next;
  counts[beat].setAttribute("aria-current", "step");
}
kit.addEventListener("close", () => cueBeat(0));
