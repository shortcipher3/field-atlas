"use strict";
const $ = (id) => document.getElementById(id),
  map = $("map"),
  mode = $("mode"),
  region = $("region");
const icons = {
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2",
  map: "M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17",
  save: "M3 6C3 1 21 1 21 6S3 11 3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
  down: "M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6",
  fit: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  reset: "M3 10a9 9 0 1 1 2 8M3 4v6h6",
};
document
  .querySelectorAll("i")
  .forEach(
    (i) =>
      (i.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
        icons[i.dataset.icon] +
        '"/></svg>'),
  );
$("trees").setAttribute(
  "d",
  Array.from({ length: 48 }, (_, i) => {
    const x = i * 7.8,
      y = 94 - Math.abs(172 - x) * 0.11,
      h = (8 + 14 * Math.sin(i * 38) ** 2) * (1 + Math.abs(180 - x) / 230);
    return (
      "M" +
      x +
      " " +
      (y - h) +
      "l-6 " +
      h +
      "h12Z M" +
      (x - 1) +
      " " +
      y +
      "v25h2V" +
      y +
      "Z"
    );
  }).join(""),
);
const maps = [
  "world",
  "us",
  "utah",
  "china",
  "parks",
  "high",
  "monuments",
  "heritage",
  "colorado",
];
const titles = {
  world: "World",
  us: "United States",
  utah: "Utah counties",
  china: "China",
  parks: "Utah state parks",
  high: "Utah county high points",
  monuments: "U.S. national monuments",
  heritage: "UNESCO World Heritage",
  colorado: "Colorado 14ers",
};
const db = {
  world: places.world,
  us: { ...places.us, ...places.marks },
  utah: places.utah,
  heritage,
};
for (const id of maps) if (!db[id]) db[id] = collections[id];
function blank() {
  return Object.fromEntries(maps.map((k) => [k, []]));
}
function checked(v, legacy = false) {
  if (!v || typeof v !== "object") throw Error();
  let result = blank();
  for (const a of maps) {
    if (legacy && a !== "us" && a !== "world" && !Object.hasOwn(v, a)) continue;
    const ids = v[a];
    if (
      !Array.isArray(ids) ||
      ids.some((k) => typeof k !== "string" || !Object.hasOwn(db[a], k)) ||
      new Set(ids).size !== ids.length
    )
      throw Error();
    result[a] = ids;
  }
  return result;
}
function parseBackup(v) {
  if (v?.version === 1)
    return {
      version: 2,
      current: 0,
      profiles: [{ name: "My atlas", visits: checked(v, true) }],
    };
  if (
    v?.version !== 2 ||
    !Array.isArray(v.profiles) ||
    v.profiles.length < 1 ||
    !Number.isInteger(v.current) ||
    !v.profiles[v.current]
  )
    throw Error();
  let names = new Set();
  const profiles = v.profiles.map((p) => {
    if (
      typeof p?.name !== "string" ||
      !p.name.trim() ||
      p.name.length > 48 ||
      names.has(p.name.trim().toLowerCase())
    )
      throw Error();
    names.add(p.name.trim().toLowerCase());
    return { name: p.name.trim(), visits: checked(p.visits) };
  });
  return { version: 2, profiles, current: v.current };
}
const key = "field-atlas-v1:" + location.pathname.replace(/index\.html$/, "");
let family = {
    version: 2,
    current: 0,
    profiles: [{ name: "My atlas", visits: blank() }],
  },
  storageOK = true,
  storageBlocked = false;
try {
  const raw = localStorage.getItem(key);
  if (raw) family = parseBackup(JSON.parse(raw));
} catch {
  storageOK = false;
  storageBlocked = true;
}
let visits = family.profiles[family.current].visits;
function save() {
  try {
    if (storageBlocked) throw Error();
    localStorage.setItem(key, JSON.stringify(family));
    storageOK = true;
  } catch {
    storageOK = false;
  }
  hint();
}
function profiles() {
  visits = family.profiles[family.current].visits;
  for (let el of [$("who"), $("person")]) {
    el.replaceChildren(...family.profiles.map((p, i) => new Option(p.name, i)));
    el.value = family.current;
  }
  $("nickname").value = family.profiles[family.current].name;
  $("remove").disabled = family.profiles.length === 1;
  $("summary").textContent =
    Object.values(visits).reduce((n, a) => n + a.length, 0) +
    " places in this profile · " +
    family.profiles.length +
    " profiles on this device";
  $("warning").textContent = storageOK
    ? "Profiles share this browser and are visible to anyone who uses it. Back up before moving devices."
    : "Storage unavailable or unreadable. Download your backup before closing.";
  $("message").textContent = "";
}
function refresh() {
  profiles();
  save();
  profiles();
  if (travel) {
    $("list").scrollTop = 0;
    draw();
    updateLog();
  }
}
$("who").onchange = $("person").onchange = (e) => {
  family.current = Number(e.target.value);
  refresh();
};
$("add").onclick = () => {
  let n = family.profiles.length + 1;
  while (family.profiles.some((p) => p.name.toLowerCase() === "traveler " + n))
    n++;
  family.current =
    family.profiles.push({ name: "Traveler " + n, visits: blank() }) - 1;
  refresh();
  $("nickname").select();
  $("message").textContent =
    "New blank profile created. Enter a name and choose Rename.";
};
$("rename").onclick = () => {
  const name = $("nickname").value.trim();
  if (
    !name ||
    family.profiles.some(
      (p, i) =>
        i !== family.current && p.name.toLowerCase() === name.toLowerCase(),
    )
  ) {
    $("message").textContent = "Choose a unique, nonempty name.";
    return;
  }
  family.profiles[family.current].name = name;
  refresh();
  $("message").textContent = "Profile renamed.";
};
$("nickname").onkeydown = (e) => {
  if (e.key === "Enter") $("rename").click();
};
$("remove").onclick = () => {
  if (
    family.profiles.length > 1 &&
    confirm(
      "Delete " +
        family.profiles[family.current].name +
        " and all their visits from this browser?",
    )
  ) {
    family.profiles.splice(family.current, 1);
    family.current = 0;
    refresh();
  }
};
$("clear").onclick = () => {
  if (
    confirm(
      "Clear all visits for " + family.profiles[family.current].name + " only?",
    )
  ) {
    family.profiles[family.current].visits = blank();
    refresh();
  }
};
function show(info) {
  $("info").hidden = !info;
  $("notes").hidden = info;
  profiles();
  $("modal").showModal();
}
$("manage").onclick = () => show(true);
$("about").onclick = () => show(false);
$("backup").onclick = () =>
  download(
    "atlas-family.json",
    JSON.stringify(family, null, 2),
    "application/json",
  );
$("one").onclick = () =>
  download(
    "atlas-profile.json",
    JSON.stringify(
      { version: 2, profiles: [family.profiles[family.current]], current: 0 },
      null,
      2,
    ),
    "application/json",
  );
$("import").onclick = () => $("file").click();
$("file").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  e.target.value = "";
  try {
    if (f.size > 8000000) throw Error();
    let raw = JSON.parse(await f.text()),
      incoming = parseBackup(raw);
    if (raw.version === 1) {
      if (
        !confirm(
          "Import this original atlas backup into " +
            family.profiles[family.current].name +
            "? Matching visits will be combined.",
        )
      )
        return;
      for (let a of maps)
        visits[a] = [
          ...new Set([...visits[a], ...incoming.profiles[0].visits[a]]),
        ];
    } else {
      if (
        !confirm(
          "Add " +
            incoming.profiles.length +
            " profiles to this device? Existing profiles will be kept. Duplicate names get a number.",
        )
      )
        return;
      let offset = family.profiles.length;
      for (let p of incoming.profiles) {
        let original = p.name.slice(0, 38),
          i = 2;
        while (
          family.profiles.some(
            (q) => q.name.toLowerCase() === p.name.toLowerCase(),
          )
        )
          p.name = original + " (" + i++ + ")";
        family.profiles.push(p);
      }
      family.current = offset + incoming.current;
    }
    refresh();
    $("modal").close();
    travel = true;
    setup();
  } catch {
    $("message").textContent =
      "Invalid or unsupported backup. Check the JSON file and try again.";
  }
};
profiles();
let area = "world",
  travel = true,
  data,
  pool,
  deck,
  index,
  correct,
  target,
  answered,
  revealed,
  filter = 0,
  base,
  view;
const utah = () => area === "utah";
const usa = () => area === "us",
  marks = () => ["parks", "peaks"].includes(region.value);
const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const layered = () => maps.indexOf(area) >= 4;
const china = () => area === "china";
const climbing = () =>
  ["high", "colorado"].includes(area) || region.value === "peaks";
function display(k, city = false) {
  let d = data[k],
    v = city ? d.capital : d.name;
  if (!china()) return v;
  let z = city ? d.seat : d.zh;
  return $("language").value === "zh"
    ? z
    : $("language").value === "en"
      ? v
      : v + " · " + z;
}
function flag(k, parent) {
  if (area !== "world" || !flags[k]) return;
  const img = new Image();
  img.className = "flag";
  img.alt = "";
  img.src = "data:image/svg+xml;base64," + flags[k];
  parent.prepend(img);
}
function layers() {
  const scopes = {
    china: [
      ["all", "All 33 regions"],
      ["Provinces", "22 provinces"],
      ["Autonomous regions", "5 autonomous regions"],
      ["Municipalities", "4 municipalities"],
      ["Special regions", "2 special regions"],
    ],
    colorado: [
      ["all", "All 58 peaks"],
      ["ranked", "53 ranked peaks"],
      ["other", "5 unranked peaks"],
      ...[...new Set(Object.values(collections.colorado).map((d) => d.range))]
        .sort()
        .map((r) => [r, r]),
    ],
    high: [
      ["all", "All high points"],
      ["shared", "Shared high points"],
    ],
    parks: [
      ["all", "46 parks & recreation areas"],
      ["extra", "4 other state sites"],
      ["everything", "All 50 destinations"],
    ],
    monuments: [
      ["all", "All monuments"],
      ["Utah", "In Utah"],
      ["insets", "Offshore insets"],
    ],
    heritage: [
      ["all", "All properties"],
      ["Cultural", "Cultural"],
      ["Natural", "Natural"],
      ["Mixed", "Mixed"],
      ["US", "United States"],
      ["CN", "China"],
    ],
  };
  return scopes[area];
}
function inLayer(d, r) {
  if (area === "parks")
    return r === "everything" || (r === "extra") === d.extra;
  if (r === "all") return true;
  if (area === "colorado")
    return r === "ranked"
      ? d.ranked
      : r === "other"
        ? !d.ranked
        : d.range === r;
  if (area === "high") return d.weight === 2;
  if (area === "monuments") return r === "insets" ? d.inset : d.sub.includes(r);
  return d.kind === r || d.codes.includes(r);
}
function siteMap() {
  const [bounds, outline] = {
    monuments: [[0, 0, 1200, 845], collections.usPaths],
    heritage: [[0, 64, 1600, 805], shapes.equirectangular],
    colorado: [[0, 0, 1000, 784], collections.coPaths],
    parks: [[150, 0, 700, 820], shapes.utah],
    high: [[150, 0, 700, 820], shapes.utah],
  }[area];
  base = bounds;
  fit();
  let svg =
    '<rect x="-5000" y="-5000" width="11000" height="11000" fill="#dfedef"/>';
  for (let [, d] of outline)
    svg +=
      '<path d="' +
      d +
      '" fill="#e1e5dd" stroke="#fbfcf5" stroke-width="1.2"/>';
  if (area === "monuments")
    svg +=
      '<path d="M30 705H1170" stroke="#91afa6"/><text x="32" y="695" font-family="sans-serif" font-size="14" fill="#315f53">Offshore sites · not to scale</text>';
  for (let k of pool) {
    let d = data[k];
    svg +=
      '<circle data-id="' +
      k +
      '" data-k="' +
      k +
      '" cx="' +
      d.x +
      '" cy="' +
      d.y +
      '"/>';
    if (d.inset)
      svg +=
        '<text x="' +
        (d.x + 12) +
        '" y="' +
        (d.y + 4) +
        '" font-size="12" font-family="sans-serif" fill="#19433c">' +
        d.name +
        "</text>";
  }
  map.innerHTML = svg;
}
function paintSites() {
  const ratio = view[2] / base[2],
    list = new Set(visits[area]);
  const size = area === "heritage" ? 3.2 : area === "monuments" ? 5.5 : 8;
  map.querySelectorAll(".caption").forEach((t) => t.remove());
  let marked = [],
    used = [];
  for (let el of [...map.querySelectorAll("[data-k]")].sort(
    (a, b) =>
      Number(list.has(b.dataset.k)) - Number(list.has(a.dataset.k)) ||
      a.dataset.k.localeCompare(b.dataset.k),
  )) {
    let k = el.dataset.k,
      d = data[k],
      on = list.has(k),
      r = (d.inset ? 6 : size) * ratio;
    el.setAttribute("r", r * (on ? (area === "heritage" ? 2.25 : 1.52) : 0.83));
    el.setAttribute("fill", on ? parkColor : "#ffffff");
    el.setAttribute("stroke", on ? "#ffffff" : "#536971");
    el.setAttribute("stroke-width", ratio * (on ? 2 : 1.1));
    if (on) marked.push(el);
    if (
      d.inset ||
      $("siteLabels").value === "none" ||
      (!on &&
        ($("siteLabels").value === "visited" ||
          (area === "heritage" && ratio > 0.33)))
    )
      continue;
    let fs =
        ratio * (area === "heritage" ? 17 : area === "monuments" ? 13 : 15),
      x = d.x + 1.6 * r,
      y = d.y;
    let w = fs * d.name.length * 0.55;
    if (x + w > base[0] + base[2]) x = d.x - w - 1.8 * r;
    if (x < base[0] || y < base[1] + fs || y > base[1] + base[3] - 28) continue;
    if (
      used.some(
        ([l, y0, right]) =>
          Math.abs(y - y0) < fs * 1.2 && right > x && l < x + w,
      )
    )
      continue;
    used.push([x, y, x + w]);
    let t = document.createElementNS(map.namespaceURI, "text");
    t.textContent = d.name;
    for (let [a, v] of Object.entries({
      class: "caption",
      x,
      y,
      "font-size": fs,
      "font-family": "sans-serif",
      "pointer-events": "none",
      "paint-order": "stroke",
      stroke: "white",
      "stroke-width": fs * 0.23,
      fill: on ? "#005433" : "#38524b",
      "font-weight": on ? "bold" : "normal",
    }))
      t.setAttribute(a, v);
    map.append(t);
  }
  for (let el of marked) map.append(el);
  $("legend").textContent = climbing() ? "Summited" : "Visited";
  $("legend").style.setProperty("--color", parkColor);
  $("legend").classList.remove("peakKey");
  keyItems([[climbing() ? "Not summited" : "Unvisited", "hollow"]]);
}
function locate(k) {
  const d = data[k],
    f = d.inset ? 0.45 : area === "heritage" ? 0.035 : 0.18;
  view = [
    d.x - (base[2] * f) / 2,
    d.y - (base[3] * f) / 2,
    base[2] * f,
    base[3] * f,
  ];
  applyView();
  paintSites();
  let el = map.querySelector('[data-k="' + k + '"]');
  el.setAttribute("stroke", "#db5726");
  el.setAttribute("stroke-width", f * 3);
  map.append(el);
  $("legend").textContent = d.name;
}
const usLayers = { nationalParks: "parks", stateHighPoints: "peaks" };
for (let id of maps) {
  $("collection").add(new Option(titles[id], id));
  if (id === "us") {
    $("collection").add(new Option("U.S. national parks", "nationalParks"));
    $("collection").add(
      new Option("U.S. state high points", "stateHighPoints"),
    );
  }
}
function selectCollection(choice) {
  area = usLayers[choice] ? "us" : choice;
  setup(usLayers[choice]);
}
$("collection").onchange = () => selectCollection($("collection").value);
function keyItems(items = []) {
  const swatches = $("swatches");
  swatches.replaceChildren();
  for (const [label, type, choice] of items) {
    const el = document.createElement(choice ? "button" : "span");
    el.className = "keyItem " + type;
    el.textContent = label;
    if (choice) {
      el.title = "Open " + label;
      el.onclick = () => selectCollection(choice);
    }
    swatches.append(el);
  }
}
$("language").onchange = start;

function hint() {
  $("hint").textContent = !storageOK
    ? "Browser storage unavailable or invalid. Back up your travel log before leaving."
    : travel
      ? "Saved in this browser · Select a place to toggle its visit."
      : "Practice is separate from your travel log.";
}
function setup(requestedLayer) {
  if (!travel && layered())
    area = {
      heritage: "world",
      monuments: "us",
      parks: "utah",
      high: "utah",
      colorado: "us",
    }[area];
  data = db[area];
  $("travelChoice").hidden = !travel;
  $("collection").value = area;
  $("language").hidden = !china();
  document.querySelector(".switch").hidden = travel;
  mode.querySelector('[value="flag"]').hidden = area !== "world";
  if (area !== "world" && mode.value === "flag") mode.value = "capital";
  document.body.classList.toggle("logging", travel);
  document.body.classList.toggle("points", layered());

  for (let id of ["practice", "travel", "world", "us", "utah", "china"]) {
    let active = id === area || id === (travel ? "travel" : "practice");
    $(id).classList.toggle("on", active);
    $(id).setAttribute("aria-pressed", active);
  }
  document.querySelector("h1").textContent = utah()
    ? travel
      ? "My Utah travels"
      : "Counties & seats"
    : travel
      ? usa()
        ? "My U.S. travels"
        : "My world travels"
      : usa()
        ? "States & capitals"
        : "Countries & capitals";
  $("projection").hidden = area !== "world";
  mode.options[0].text = utah()
    ? "Choose the county seat"
    : "Choose the capital";
  $("learn").hidden = travel;
  $("track").hidden = !travel;
  mode.options[1].text = utah()
    ? "Name the county"
    : usa()
      ? "Name the state"
      : "Name the country";
  if (china()) {
    mode.options[1].text = "Name the region";
    mode.options[0].text = "Choose the capital or seat";
  }
  if (travel) document.querySelector("h1").textContent = "Travel log";
  else if (china())
    document.querySelector("h1").textContent = "China & capitals";
  const scopes =
    layers() ||
    (utah()
      ? [
          ["all", "All 29 counties"],
          ["north", "Northern Utah"],
          ["central", "Central Utah"],
          ["south", "Southern Utah"],
        ]
      : usa()
        ? [
            ["50 states", "50 states"],
            ["all", "States, D.C. & territories"],
            ...(travel
              ? [
                  ["parks", "National parks"],
                  ["peaks", "State high points"],
                ]
              : []),
          ]
        : [
            ["all", "All countries"],
            ...[
              "Africa",
              "Asia",
              "Europe",
              "North America",
              "South America",
              "Oceania",
            ].map((r) => [r, r]),
            ...(travel ? [["extra", "Territories & other areas"]] : []),
          ]);
  region.replaceChildren(...scopes.map(([v, t]) => new Option(t, v)));
  if (requestedLayer) region.value = requestedLayer;
  start();
  hint();
}
function start() {
  if (travel && usa())
    $("collection").value =
      region.value === "parks"
        ? "nationalParks"
        : region.value === "peaks"
          ? "stateHighPoints"
          : "us";
  pool = Object.keys(data)
    .filter((k) => {
      let d = data[k],
        r = region.value;
      if (layered()) return inLayer(d, r);
      if (utah() && r !== "all")
        return (d.y < 285 ? "north" : d.y < 515 ? "central" : "south") === r;
      return r === "all"
        ? !!d.capital
        : r === "extra"
          ? !d.capital
          : d.region === r;
    })
    .sort((a, b) => data[a].name.localeCompare(data[b].name));
  filter = 0;
  $("search").value = "";
  $("list").scrollTop = 0;
  deck = shuffle(pool).slice(0, 10);
  $("labelWrap").hidden = layered() || !(travel || mode.value === "study");
  $("siteLabels").hidden = !layered();
  $("siteLabels").onchange = paintSites;
  index = correct = 0;
  revealed = new Set();
  target = null;
  draw();
  if (
    area === "colorado" &&
    !["all", "other", "ranked"].includes(region.value)
  ) {
    let xx = pool.map((k) => data[k].x),
      yy = pool.map((k) => data[k].y);
    let w = Math.max(...xx) - Math.min(...xx),
      h = Math.max(...yy) - Math.min(...yy);
    let scale = Math.max(0.22, (1.4 * w) / base[2], (1.3 * h) / base[3]);
    view = [
      Math.min(...xx) + w / 2 - (base[2] * scale) / 2,
      Math.min(...yy) + h / 2 - (base[3] * scale) / 2,
      base[2] * scale,
      base[3] * scale,
    ];
    applyView();
  }
  if (travel) updateLog();
  else question();
}
for (let id of ["practice", "travel", "world", "us", "utah", "china"])
  $(id).onclick = () => {
    if ($(id).classList.contains("on")) return;
    if (["world", "us", "utah", "china"].includes(id)) area = id;
    else {
      travel = id === "travel";
      if (!travel) mode.value = "study";
    }
    setup();
  };
region.onchange = mode.onchange = $("restart").onclick = start;
$("projection").onchange = () => {
  draw();
  paint();
};
const visitedColor = "#00594f",
  parkColor = "#b92f0e",
  summitColor = "#6327aa",
  unvisitedColor = "#f7f4e9";
const orange = "#f5ab46",
  green = "#218267",
  muted = "#dce2d8";
const palette = ["#afcdb6", "#9cbea9", "#bfd5bc", "#a3c4ad", "#b4d0b1"];
function draw() {
  if (layered()) return siteMap();
  base = china()
    ? [-12, -12, 800, 610]
    : utah()
      ? [0, 0, 1000, 810]
      : usa()
        ? [-18, -20, 995, 635]
        : [0, 64, 1600, 805];
  fit();
  let s =
    '<rect x="-5000" y="-5000" width="11000" height="11000" fill="#dfedef"/>';
  for (let i = -5; i < 24; i++)
    s +=
      '<path d="M' +
      i * 96 +
      " -500V2000M-500 " +
      i * 96 +
      'H2500" stroke="#ccdedf" stroke-width=".8"/>';
  const paths = china()
    ? collections.cnPaths
    : shapes[area !== "world" ? area : $("projection").value];
  for (let [k, d] of paths)
    s +=
      '<path data-id="' +
      k +
      '" stroke="#fcfcf3" stroke-width="' +
      (utah() ? 2.5 : usa() ? 1.5 : 1.05) +
      '" stroke-linejoin="round" d="' +
      d +
      '"/>';
  map.innerHTML = s;
  let dots = "";
  for (let p of map.querySelectorAll("path[data-id]")) {
    let k = p.dataset.id,
      b = p.getBBox();
    if (!pool.includes(k)) continue;
    const tiny =
      b.width * b.height < 90 ||
      (!usa() &&
        "ag bs bh bb km dm fm gd ki mv mh mu pw kn lc vc ws st sc to tv fj"
          .split(" ")
          .includes(k));
    if (tiny) {
      let x = b.x + b.width / 2,
        y = b.y + b.height / 2;
      if (!usa() && b.width > 90) {
        let pt = p.getPointAtLength(0);
        x = pt.x;
        y = pt.y;
      }
      dots +=
        '<circle data-id="' +
        k +
        '" cx="' +
        x +
        '" cy="' +
        y +
        '" r="4.1" stroke="#547b6b" stroke-width=".9"/>';
    }
  }
  if (usa() && travel)
    for (let k of Object.keys(places.marks)) {
      if (!pool.includes(k) && (!visits.us.includes(k) || marks())) continue;
      let { x, y } = data[k];
      dots +=
        '<path data-id="' +
        k +
        '" transform="translate(' +
        x +
        " " +
        y +
        ')" d="' +
        (data[k].region === "peaks" ? "M0 -7L7 6H-7Z" : "M-5 -5h10v10h-10Z") +
        '" stroke="#295c50" stroke-width="1.4"/>';
    }
  map.insertAdjacentHTML("beforeend", dots);
  for (let el of map.querySelectorAll("[data-id]"))
    if (pool.includes(el.dataset.id)) el.dataset.k = el.dataset.id;
}
function paint() {
  if (layered()) return paintSites();
  let study = mode.value === "study",
    find = mode.value === "find";
  for (let el of map.querySelectorAll("[data-id]")) {
    let k = el.dataset.id,
      active = !!el.dataset.k;
    let fill = active
      ? palette[
          utah() ? Number(k) % 5 : (k.charCodeAt(0) * 7 + k.charCodeAt(1)) % 5
        ]
      : muted;
    if (travel) {
      const on = visits[area].includes(k),
        mark = usa() && places.marks[k];
      if (mark) {
        const peak = data[k].region === "peaks";
        fill = on ? (peak ? summitColor : parkColor) : "#ffffff";
        el.setAttribute("stroke", on ? "#ffffff" : "#51636a");
        el.setAttribute("stroke-width", on ? 1.8 : 1.2);
        const r = (on ? 1.38 : 0.82) * Math.max(0.26, view[2] / base[2]);
        el.setAttribute(
          "transform",
          "translate(" + mark.x + " " + mark.y + ") scale(" + r + ")",
        );
        if (!active) el.setAttribute("pointer-events", "none");
      } else {
        let backdrop = usa() && marks();
        fill = backdrop
          ? "#e1e5dd"
          : on
            ? visitedColor
            : active
              ? unvisitedColor
              : "#d5dcd8";
        el.setAttribute(
          "stroke",
          on && !backdrop ? "#f9fff9" : backdrop ? "#ffffff" : "#9eaba4",
        );
        el.setAttribute(
          "stroke-width",
          backdrop
            ? 1.5
            : el.tagName === "circle"
              ? 1.3
              : usa() || utah()
                ? 1.2
                : 0.85,
        );
      }
    } else if (study && revealed.has(k)) fill = green;
    else if (
      !study &&
      target === k &&
      ((!find && mode.value !== "flag") || answered)
    )
      fill = orange;
    el.setAttribute("fill", fill);
    if (el.tagName === "circle")
      el.setAttribute(
        "r",
        !travel && fill === orange
          ? 7
          : Math.max(
              1,
              ((travel && fill === visitedColor ? 6.4 : 4.1) * view[2]) /
                base[2],
            ),
      );
  }
  if (travel && usa())
    for (let el of map.querySelectorAll("path[transform][data-id]"))
      if (visits.us.includes(el.dataset.id)) map.append(el);
  drawLabels();
  const markerMode = travel && usa() && marks(),
    peak = region.value === "peaks";
  $("legend").style.setProperty(
    "--color",
    travel
      ? markerMode
        ? peak
          ? summitColor
          : parkColor
        : visitedColor
      : study
        ? green
        : orange,
  );
  $("legend").classList.toggle("peakKey", markerMode && peak);
  $("legend").textContent = travel
    ? peak
      ? "Summited"
      : "Visited"
    : study
      ? "Revealed"
      : find && !answered
        ? "Select a location"
        : "Current question";
  let keys = travel
    ? [[peak ? "Not summited" : "Unvisited", markerMode ? "hollow" : "blank"]]
    : [];
  if (travel && usa() && !marks())
    keys.push(
      ["National parks", "park", "nationalParks"],
      ["High points", "peak", "stateHighPoints"],
    );
  keyItems(keys);
}
$("labels").onchange = drawLabels;
function drawLabels() {
  if (layered()) return paintSites();
  map.querySelectorAll(".caption").forEach((t) => t.remove());
  if ($("labelWrap").hidden || !$("labels").checked) return;
  if (utah()) {
    let items = "";
    Object.keys(data).forEach((id, i) => {
      if (!(travel ? visits.utah.includes(id) : revealed.has(id))) return;
      const { name, capital, x, y } = data[id],
        left = i < 15 ? 12 : 805,
        top = 45 + (i % 15) * 49;
      const dot = (a, b) =>
        '<circle cx="' +
        a +
        '" cy="' +
        b +
        '" r="11" fill="#163e37" stroke="#fffefa" stroke-width="1.6"/><text x="' +
        a +
        '" y="' +
        (b + 4.5) +
        '" font-size="12.5" fill="white" text-anchor="middle">' +
        (i + 1) +
        "</text>";
      items +=
        dot(x, y) +
        dot(left + 12, top) +
        '<text x="' +
        (left + 30) +
        '" y="' +
        (top - 1) +
        '" font-size="16" fill="#163e37">' +
        name.replace(" County", "") +
        '</text><text x="' +
        (left + 30) +
        '" y="' +
        (top + 16) +
        '" font-size="14" font-weight="400" fill="#335f55">' +
        capital +
        "</text>";
    });
    map.insertAdjacentHTML(
      "beforeend",
      '<g class="caption" font-family="sans-serif" font-weight="bold" pointer-events="none">' +
        items +
        "</g>",
    );
    return;
  }
  const occupied = [];
  for (let el of map.querySelectorAll("path[data-id]")) {
    const k = el.dataset.id;
    if (!(travel ? visits[area].includes(k) : revealed.has(k))) continue;
    const mark = usa() && places.marks[k];
    if (travel && usa() && marks() && !mark) continue;
    let b = el.getBBox(),
      x = b.x + b.width / 2,
      y = b.y + b.height / 2;
    if (mark) {
      x = mark.x + 9 * Math.max(0.32, view[2] / base[2]);
      y = mark.y + 2;
    } else if (!el.isPointInFill(new DOMPoint(x, y))) {
      let found = false;
      for (let fraction of [0.4, 0.6, 0.3, 0.7, 0.2, 0.8, 0.1, 0.9]) {
        x = b.x + fraction * b.width;
        if (el.isPointInFill(new DOMPoint(x, y))) {
          found = true;
          break;
        }
      }
      if (!found) continue;
    }
    if (area === "world" && k === "us") {
      const center = {
        "natural-earth": [420, 360],
        "equal-earth": [437, 293],
        equirectangular: [389, 347],
      }[$("projection").value];
      if (center && el.isPointInFill(new DOMPoint(...center))) [x, y] = center;
    }
    let name = display(k);
    let size = mark
      ? (marks() ? 11 : 9) * Math.max(0.32, view[2] / base[2])
      : Math.min(
          usa() ? 13 : 20,
          b.height * 0.55,
          b.width / (name.length * 0.59),
        );
    if (size < ((usa() ? 5.5 : 7) * view[2]) / base[2]) continue;
    let w = size * name.length * 0.58,
      left = mark ? x : x - w / 2;
    if (
      occupied.some(
        ([l, r, cy, h]) =>
          left < r && left + w > l && Math.abs(y - cy) < (h + size) * 0.56,
      )
    )
      continue;
    occupied.push([left, left + w, y, size]);
    let t = document.createElementNS(map.namespaceURI, "text");
    for (let [a, v] of Object.entries({
      class: "caption",
      x,
      y,
      "font-size": size,
      "font-family": "sans-serif",
      "text-anchor": mark ? "start" : "middle",
      "dominant-baseline": "middle",
      "pointer-events": "none",
      "paint-order": "stroke",
      stroke: travel && !mark ? visitedColor : "#f9fcf5",
      "stroke-width": size * 0.24,
      fill: travel && !mark ? "#ffffff" : "#173e36",
    }))
      t.setAttribute(a, v);
    t.textContent = name;
    map.append(t);
  }
}
function fit() {
  view = [...base];
  applyView();
}
function applyView() {
  map.setAttribute("viewBox", view.join(" "));
}
function point(x, y) {
  return new DOMPoint(x, y).matrixTransform(map.getScreenCTM().inverse());
}
function zoom(scale, p) {
  let f = Math.min(base[2] / view[2], Math.max(base[2] / view[2] / 48, scale));
  p ??= { x: view[0] + view[2] / 2, y: view[1] + view[3] / 2 };
  view = [
    p.x + (view[0] - p.x) * f,
    p.y + (view[1] - p.y) * f,
    view[2] * f,
    view[3] * f,
  ];
  applyView();
  paint();
}
$("plus").onclick = () => zoom(0.62);
$("minus").onclick = () => zoom(1.6);
$("fit").onclick = () => {
  fit();
  paint();
};
map.onwheel = (e) => {
  e.preventDefault();
  zoom(e.deltaY > 0 ? 1.2 : 0.83, point(e.clientX, e.clientY));
};
let drag;
map.onpointerdown = (e) => {
  if (!e.isPrimary) return;
  drag = {
    x: e.clientX,
    y: e.clientY,
    k: e.target.dataset.k,
    v: [...view],
    scale: map.getScreenCTM().a,
  };
  map.setPointerCapture(e.pointerId);
};
map.onpointermove = (e) => {
  let k = e.target.dataset.k,
    t = $("tip");
  t.hidden = true;
  if (drag) {
    let dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 4) drag.moved = true;
    if (drag.moved) {
      view[0] = drag.v[0] - dx / drag.scale;
      view[1] = drag.v[1] - dy / drag.scale;
      applyView();
    }
  } else if (k && (travel || (mode.value === "study" && revealed.has(k)))) {
    t.textContent = display(k);
    flag(k, t);
    t.hidden = false;
    t.style.left =
      Math.min(e.offsetX + 12, map.clientWidth - t.offsetWidth - 6) + "px";
    t.style.top = Math.max(3, e.offsetY - 38) + "px";
  }
};
map.onpointerleave = () => {
  $("tip").hidden = true;
};
map.onpointercancel = () => (drag = null);
map.onpointerup = (e) => {
  if (!e.isPrimary) return;
  let d = drag;
  drag = null;
  if (!d || d.moved || !d.k) return;
  $("tip").hidden = true;
  let k = d.k;
  if (travel) {
    toggle(k);
    if (layered())
      $("legend").textContent =
        (visits[area].includes(k) ? "Added · " : "Removed · ") + data[k].name;
  } else if (mode.value === "find" && !answered && target) answer(k);
  else if (mode.value === "study") {
    if (revealed.has(k)) {
      revealed.delete(k);
      target = null;
    } else {
      revealed.add(k);
      target = k;
    }
    studyView();
  }
};
function score(n, total, right) {
  $("score").innerHTML =
    "<span>" + n + " of " + total + "</span><strong>" + right + "</strong>";
  let bar = $("learn").querySelector("progress");
  bar.max = total;
  bar.value = n;
}
function button(label, fn, parent = "answers") {
  let b = document.createElement("button");
  b.textContent = label;
  b.onclick = fn;
  $(parent).append(b);
  return b;
}
function studyView() {
  score(revealed.size, pool.length, "Revealed");
  $("question").innerHTML =
    "<h2>" +
    (target ? display(target) : "Explore the map") +
    "</h2><p>" +
    (target
      ? (utah() ? "County seat · " : "Capital · ") + display(target, true)
      : utah()
        ? "Select a county to reveal its seat. Use Reveal all for a printable reference map."
        : "Select a place to reveal its name and capital. Select it again to hide it.") +
    "</p>";
  $("answers").replaceChildren();
  if (target) flag(target, $("question"));
  button("Reveal all", () => {
    revealed = new Set(pool);
    studyView();
  });
  button("Hide all", () => {
    revealed.clear();
    target = null;
    studyView();
  });
  let sel = document.createElement("select");
  sel.ariaLabel = "Look up a place";
  sel.style.width = "100%";
  sel.add(new Option("Look up a place…", ""));
  for (let k of pool) sel.add(new Option(display(k), k));
  sel.onchange = () => {
    if (sel.value) {
      target = sel.value;
      revealed.add(target);
      studyView();
      focusPlace(target);
    }
  };
  $("answers").append(sel);
  paint();
}
function focusPlace(k) {
  let el = map.querySelector('[data-id="' + k + '"]');
  if (!el) return;
  let b = el.getBBox();
  fit();
  let f = Math.max(
    0.08,
    Math.min(1, Math.max(b.width / base[2], b.height / base[3]) * 3),
  );
  if (f < 1) {
    view = [
      b.x + b.width / 2 - (base[2] * f) / 2,
      b.y + b.height / 2 - (base[3] * f) / 2,
      base[2] * f,
      base[3] * f,
    ];
    applyView();
  }
}
function question() {
  answered = false;
  $("answers").replaceChildren();
  $("result").textContent = "";
  $("next").hidden = true;
  if (mode.value === "study") return studyView();
  target = deck[index];
  paint();
  if (!target) {
    score(deck.length, deck.length, "Complete");
    $("question").innerHTML =
      "<h2>" + correct + " of " + deck.length + " correct</h2>";
    button("Practice again", start);
    $("legend").textContent = "Round complete";
    return;
  }
  score(index + 1, deck.length, correct + " correct");
  let cap = mode.value === "capital",
    find = mode.value === "find",
    name = display(target);
  $("question").innerHTML =
    "<h2>" +
    (cap
      ? (utah() ? "What is the county seat of " : "What is the capital of ") +
        name +
        "?"
      : find
        ? "Find " + name + " on the map."
        : "Which " +
          (china()
            ? "region"
            : utah()
              ? "county"
              : usa()
                ? "place"
                : "country") +
          " is highlighted?") +
    "</h2>";
  if (mode.value === "flag") {
    $("question").innerHTML = "<h2>Which country flies this flag?</h2>";
    $("legend").textContent = "Flag challenge";
  }
  if (cap || find || mode.value === "flag") flag(target, $("question"));
  if (china() && cap)
    $("question").innerHTML =
      "<h2>Which city is the capital or seat of " + name + "?</h2>";
  if (find) {
    $("next").hidden = false;
    $("next").textContent = "Show answer";
    return;
  }
  const options = shuffle([
    target,
    ...shuffle(pool.filter((k) => k !== target)).slice(0, 3),
  ]);
  options.forEach((k, i) => {
    let b = button(display(k, cap), () => answer(k));
    b.dataset.choice = k;
    b.insertAdjacentHTML("afterbegin", "<b>" + "ABCD"[i] + "</b>");
  });
}
function answer(k) {
  if (answered) return;
  answered = true;
  if (k === target) correct++;
  for (let b of $("answers").children) {
    b.disabled = true;
    if (b.dataset.choice === target) b.className = "good";
    else if (b.dataset.choice === k) b.className = "bad";
  }
  $("result").textContent =
    (k === target
      ? "Correct! "
      : k && mode.value === "find"
        ? "You picked " + data[k].name + ". "
        : k
          ? "Not quite. "
          : "") +
    display(target) +
    " · " +
    display(target, true);
  if (mode.value === "name") flag(target, $("result"));
  score(index + 1, deck.length, correct + " correct");
  $("next").hidden = false;
  $("next").textContent =
    index === deck.length - 1 ? "See results →" : "Next question →";
  paint();
}
$("next").onclick = () => {
  if (!answered) return answer(null);
  index++;
  fit();
  question();
};
function toggle(k) {
  const a = visits[area];
  if (a.includes(k)) a.splice(a.indexOf(k), 1);
  else a.push(k);
  save();
  updateLog();
}
function updateLog() {
  let a = visits[area],
    n = pool.filter((k) => a.includes(k)).length;
  $("tally").textContent = region.selectedOptions[0].text;
  $("filter").children[1].textContent = climbing() ? "Summited" : "Visited";
  $("count").textContent =
    n + " of " + pool.length + (climbing() ? " summited" : " visited");
  if (area === "high")
    $("count").textContent =
      n +
      "/" +
      pool.length +
      " peaks · " +
      pool
        .filter((k) => a.includes(k))
        .reduce((n, k) => n + data[k].weight, 0) +
      "/" +
      pool.reduce((n, k) => n + data[k].weight, 0) +
      " counties";
  $("meter").max = pool.length;
  $("meter").value = n;
  paint();
  let list = $("list"),
    scroll = list.scrollTop;
  list.replaceChildren();
  [...$("filter").children].forEach((b, i) => {
    b.classList.toggle("on", i === filter);
    b.onclick = () => {
      filter = i;
      list.scrollTop = 0;
      updateLog();
    };
  });
  const simple = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  for (let k of pool) {
    let on = a.includes(k);
    if (
      (filter === 1 && !on) ||
      (filter === 2 && on) ||
      !simple(
        [
          data[k].name,
          data[k].sub,
          data[k].capital,
          data[k].zh,
          data[k].seat,
          ...(data[k].codes || []).map(
            (c) => places.world[c.toLowerCase()]?.name,
          ),
        ].join(" "),
      ).includes(simple($("search").value.trim()))
    )
      continue;
    let b = button("", () => toggle(k), "list");
    let row = document.createElement("div");
    row.className = "visitrow";
    b.replaceWith(row);
    row.append(b);
    let text = document.createElement("span");
    text.textContent = display(k);
    b.append(text);
    let sub =
      data[k].sub || (area === "world" || china() ? display(k, true) : "");
    let members = family.profiles
      .filter((p) => p.visits[area].includes(k))
      .map((p) => p.name);
    if (sub) {
      let line = document.createElement("small");
      line.textContent = sub;
      text.append(line);
    }
    if (family.profiles.length > 1 && members.length) {
      let line = document.createElement("small");
      line.className = "people";
      line.textContent = members.join(" · ");
      text.append(line);
    }
    flag(k, b);
    if (layered() || (usa() && marks())) {
      let loc = document.createElement("button");
      loc.className = "locate";
      loc.textContent = "⌖";
      loc.title = "Locate " + display(k);
      loc.setAttribute("aria-label", loc.title);
      loc.onclick = () => {
        if (layered()) return locate(k);
        const { x, y } = data[k];
        view = [x - base[2] / 10, y - base[3] / 10, base[2] / 5, base[3] / 5];
        applyView();
        paint();
        $("legend").textContent =
          data[k].name +
          (visits.us.includes(k) ? " · Visited" : " · Unvisited");
      };
      row.append(loc);
    }

    b.setAttribute("aria-pressed", on);
    b.dataset.place = k;
    b.insertAdjacentHTML(
      "afterbegin",
      on ? '<b class="checked">✓</b>' : "<b></b>",
    );
  }
  if (!list.children.length) list.textContent = "No matching places.";
  list.scrollTop = scroll;
}
$("search").oninput = updateLog;
function download(name, content, type) {
  let link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
$("export").onclick = () => {
  let previous = [...view];
  if (travel) {
    fit();
    paint();
  }
  const svg = map.cloneNode(true);
  if (travel) {
    view = previous;
    applyView();
    paint();
  }
  svg.setAttribute("viewBox", base.join(" "));
  svg.setAttribute("width", base[2]);
  svg.setAttribute("height", base[3]);
  for (let el of svg.querySelectorAll("[data-id]")) {
    let k = el.dataset.id;
    if (!travel && el.tagName === "circle") el.setAttribute("r", 4.1);
    let title = document.createElementNS(svg.namespaceURI, "title");
    title.textContent = display(k) + (data[k].sub ? " · " + data[k].sub : "");
    el.append(title);
    el.removeAttribute("data-k");
  }
  const label = document.createElementNS(svg.namespaceURI, "text");
  label.setAttribute("x", base[0] + 18);
  label.setAttribute("y", base[1] + base[3] - 16);
  label.setAttribute("font-family", "sans-serif");
  label.setAttribute("font-size", usa() ? 13 : layered() ? 15 : 20);
  label.setAttribute("fill", "#244c45");
  label.textContent =
    region.selectedOptions[0].text +
    " · " +
    (travel ? $("count").textContent : "Practice");
  if (travel && usa() && !marks())
    label.textContent +=
      "    ■ " +
      visits.us.filter((k) => k.startsWith("park_")).length +
      " parks    ▲ " +
      visits.us.filter((k) => k.startsWith("peak_")).length +
      " high points";
  if (utah())
    label.textContent =
      "Utah counties & county seats   ·   " +
      (travel
        ? $("count").textContent
        : mode.value === "study"
          ? revealed.size + " revealed"
          : "Practice");
  if (layered())
    label.textContent =
      titles[area] +
      " · " +
      region.selectedOptions[0].text +
      " · " +
      $("count").textContent;
  if (china()) label.textContent += " · MapSVG CC BY 4.0";
  if (layered() || china()) {
    let desc = document.createElementNS(svg.namespaceURI, "desc");
    desc.textContent =
      area === "heritage"
        ? "UNESCO World Heritage Centre, https://data.unesco.org/explore/dataset/whc001/ · adapted CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/"
        : china()
          ? "Adapted from https://mapsvg.com/maps/china via @svg-maps/china · https://creativecommons.org/licenses/by/4.0/"
          : area === "colorado" || area === "monuments"
            ? "Wikipedia contributors, adapted CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/ https://en.wikipedia.org/wiki/" +
              (area === "colorado"
                ? "List_of_Colorado_fourteeners"
                : "List_of_national_monuments_of_the_United_States")
            : "Utah State Parks and Utah county high points · approximate markers";
    svg.append(desc);
  }
  svg.append(label);
  download(
    "atlas-" +
      (travel ? $("collection").value : area) +
      "-" +
      (travel ? "travel" : "practice") +
      ".svg",
    new XMLSerializer().serializeToString(svg),
    "image/svg+xml",
  );
};
setup();
