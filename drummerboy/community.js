const base = "https://ufzhdmqzaqdzcydpdstt.supabase.co";
const apikey = "sb_publishable_gfZoO2yoMpn7KNHoQ24R9w_16fX4OfU";

async function read(name, body) {
  const headers = { apikey, "Content-Type": "application/json" };
  const response = await fetch(base + "/rest/v1/rpc/website_" + name, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
    credentials: "omit",
    referrerPolicy: "no-referrer",
  });
  if (!response.ok)
    throw Object.assign(new Error("Catalog request failed"), {
      status: response.status,
    });
  return response.json();
}

const $ = (selector) => document.querySelector(selector);
const form = $("#filters"),
  songs = $("#songs"),
  more = $("#more"),
  board = $("#board"),
  next = $("#next");
const [search, level, sort] = form.elements;
const words = JSON.parse($("#messages").textContent);
const locale = document.documentElement.lang;
const format = new Intl.NumberFormat(locale);
const decimal = new Intl.NumberFormat(locale, {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const plurals = new Intl.PluralRules(locale);
function quantity(n, forms) {
  return (
    format.format(n) +
    " " +
    forms.split("/")[plurals.select(n) === "one" ? 0 : 1]
  );
}
function element(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  return el;
}
function failure(container, error, retry) {
  container.textContent =
    error.status === 429 ? words.rateLimit : words.failure;
  const button = element("button", words.retry, "practice");
  button.onclick = retry;
  container.append(button);
}

function songRow(chart) {
  const row = element("button", "", "song");
  const title = element("span", "");
  title.append(element("strong", chart.title), element("span", chart.artist));
  const info = element("span", "");
  info.append(
    element("strong", words[chart.level]),
    element("span", quantity(chart.hits, words.hits)),
  );
  const rating = chart.votes
    ? "★ " + decimal.format(chart.average) + " (" + chart.votes + ")"
    : words.unrated;
  const meta = element("span", "");
  meta.append(
    element("strong", rating),
    element("span", quantity(chart.rounds, words.rounds)),
  );
  const ranking = element("span", "", "ranking");
  if (chart.top_score != null)
    ranking.append(
      element(
        "strong",
        "#1 · " + format.format(chart.top_score) + " " + words.points,
      ),
    );
  ranking.append(element("span", words.leaderboard + " →"));
  row.append(title, info, meta, ranking);
  row.onclick = () => {
    $("#board-title").textContent = chart.title;
    const average =
      chart.mean_points == null
        ? ""
        : " · " + words.avg.replace("{n}", format.format(chart.mean_points));
    $("#chart-info").textContent =
      chart.artist + " · " + words[chart.level] + average;
    $("#places").replaceChildren();
    board.showModal();
    loadBoard(chart, 0);
  };
  return row;
}

let boardVersion = 0;
board.addEventListener("close", () => boardVersion++);
async function loadBoard(chart, offset) {
  const version = ++boardVersion;
  const status = $("#board-status");
  status.textContent = words.loadingBoard;
  next.hidden = true;
  try {
    const data = await read("rankings", {
      chart_id: chart.id,
      start_at: offset,
    });
    if (version !== boardVersion) return;
    for (const player of data.rows) {
      const row = element("div", "", "player");
      row.append(
        element("strong", "#" + player.place),
        element("span", player.name || words.guest),
        element("b", format.format(player.points) + " " + words.points),
      );
      $("#places").append(row);
    }
    const count = offset + data.rows.length;
    status.textContent = data.total
      ? format.format(count) +
        " " +
        words.of +
        " " +
        quantity(data.total, words.players)
      : words.empty;
    next.hidden = count >= data.total || !data.rows.length;
    next.onclick = () => loadBoard(chart, count);
  } catch (error) {
    if (version === boardVersion)
      failure(status, error, () => loadBoard(chart, offset));
  }
}

// The RPC returns one extra row when another page is available.
const pageSize = 6;
let version = 0,
  query;
async function load(reset) {
  const request = ++version;
  const status = $("#status");
  if (reset) {
    query = {
      search: search.value.trim(),
      sort: sort.value,
      level: level.value || undefined,
    };
    songs.replaceChildren();
  }
  more.hidden = true;
  status.textContent = words.loading;
  try {
    const rows = await read("songs", {
      ...query,
      start_at: songs.childElementCount,
    });
    if (request !== version) return;
    songs.append(...rows.slice(0, pageSize).map(songRow));
    more.hidden = rows.length <= pageSize;
    status.textContent = songs.childElementCount ? "" : words.none;
  } catch (error) {
    if (request === version) failure(status, error, () => load(false));
  }
}
form.onsubmit = (event) => {
  event.preventDefault();
  load(true);
};
level.onchange = sort.onchange = () => load(true);
search.oninput = () => {
  if (!search.value) load(true);
};
more.onclick = () => load(false);

load(true);
