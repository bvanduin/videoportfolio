// ---- EDIT THESE ----
const SITE = {
  name: "Benjamin van Duin",
  email: "bvanduin1@gmail.com",
  handleNote: "Originally published under the screen name Spec AMV, which appears in this video as a watermark or on-screen text."
};
// --------------------
const NAV = [["index.html","Home"],["work.html","Work"],["about.html","About"]];
const $ = s => document.querySelector(s);
const here = location.pathname.split("/").pop() || "index.html";
const cur = here === "project.html" ? "work.html" : here;
$("#hdr").innerHTML = `<div class="wrap"><a class="logo" href="index.html">${SITE.name}</a><nav aria-label="Main">${NAV.map(([h,t]) => `<a href="${h}"${h===cur?' aria-current="page"':""}>${t}</a>`).join("")}<a class="btn nav-btn" href="mailto:${SITE.email}?subject=Portfolio%20inquiry">Contact me</a></nav></div>`;
document.querySelectorAll("[data-name]").forEach(e => e.textContent = SITE.name);

// Newest first; projects without a date go last.
const load = () => fetch("data/projects.json").then(r => r.json()).then(ps => ps.sort((a, b) => (b.date || "").localeCompare(a.date || "")));
const fail = () => { const t = $("#grid") || $("#featured") || $("#project"); if (t) t.textContent = "Could not load projects. If you opened the file directly, run a local server (see README)."; };
const isWide = p => { const [w, h] = (p.format || "9:16").split(":").map(Number); return w > h; };
const ratio = p => (p.format || "9:16").replace(":", "/");
// Cards are always horizontal (16:9). Uses thumbnailWide, falling back to thumbnail.
const card = p => `<a class="panel" href="project.html?p=${p.slug}"><div class="frame" style="aspect-ratio:16/9"><span class="ph">${p.title}</span><img src="${p.thumbnailWide || p.thumbnail}" alt="" loading="lazy" onerror="this.remove()"></div><div class="cap"><h3>${p.title}</h3><p class="meta">${[(p.date || "").slice(0, 4) || p.year, p.duration, p.category].filter(Boolean).join(", ")}</p></div></a>`;

if ($("#featured")) load().then(ps => { $("#featured").innerHTML = ps.filter(p => p.featured).map(card).join(""); }).catch(fail);
if ($("#grid")) load().then(ps => { $("#grid").innerHTML = ps.map(card).join(""); }).catch(fail);

if ($("#project")) load().then(ps => {
  const p = ps.find(x => x.slug === new URLSearchParams(location.search).get("p"));
  if (!p) { $("#project").innerHTML = '<p>Project not found. <a href="work.html">Back to Work</a></p>'; return; }
  document.title = p.title + " | " + SITE.name;
  const v = p.video || {};
  const media = v.type === "vimeo" ? `<iframe src="https://player.vimeo.com/video/${v.id}" title="${p.title}" allowfullscreen></iframe>`
    : v.type === "youtube" ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}" title="${p.title}" allowfullscreen></iframe>`
    : `<video controls preload="metadata" playsinline poster="${p.thumbnail || p.thumbnailWide}" src="${v.src}"></video>`;
  const c = p.credits || {};
  const note = p.handle === false ? "" : `<p class="note">${SITE.handleNote}</p>`;
  const row = (k, val) => val ? `<dt>${k}</dt><dd>${val}</dd>` : "";
  const sec = (h, t) => t ? `<h2>${h}</h2><p class="prose">${t}</p>` : "";
  const created = p.date ? new Date(p.date + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }) : p.year;
  // Either one list of "steps", or "processGroups": [{label, steps}, ...] for several carousels.
  const groups = p.processGroups || (Array.isArray(p.steps) && p.steps.length ? [{ steps: p.steps }] : []);
  const hasSteps = groups.length > 0;
  $("#project").innerHTML = `<div class="proj${isWide(p) ? "" : " portrait"}">
    <div><div class="panel"><div class="frame player" style="aspect-ratio:${ratio(p)}">${media}</div></div>${note}</div>
    <div><h1 class="ptitle">${p.title}</h1>
    <dl>${row("Created", created)}${row("Length", p.duration)}${row("Format", p.format)}${row("Role", p.role)}${row("Tools", (p.tools || []).join(", "))}${row("Source", c.source)}${row("Music", c.music)}</dl>
    ${sec("Overview", p.summary)}${sec("Reflection", p.reflection)}</div></div>
    ${hasSteps ? `<section class="process"><h2>Process</h2>${groups.map((g, k) => `${g.label ? `<h3 class="group">${g.label}</h3>` : ""}<div class="carousel" data-g="${k}" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${g.label || "Process"} steps"></div>`).join("")}</section>` : ""}
    <p class="back"><a href="work.html">Back to Work</a></p>`;
  document.querySelectorAll(".carousel").forEach(el => carousel(el, groups[el.dataset.g].steps, p.carousel ? p.carousel === "portrait" : !isWide(p)));
}).catch(fail);

// Process carousel: one image and one block of text per step.
// portrait = true puts the image on the left at full height and the text beside it.
function carousel(el, steps, portrait) {
  el.classList.toggle("portrait", !!portrait);
  el.innerHTML = `<div class="frame"><span class="ph"></span><img alt=""></div>
    <div class="side"><div class="cap"><h3></h3><p></p></div>
    <div class="ctrl"><button class="cbtn" type="button" aria-label="Previous step">Previous</button><span class="count" aria-live="polite"></span><button class="cbtn" type="button" aria-label="Next step">Next</button></div></div>`;
  const [prev, next] = el.querySelectorAll(".cbtn");
  const img = el.querySelector("img"), ph = el.querySelector(".ph"), h = el.querySelector("h3"), t = el.querySelector(".cap p"), n = el.querySelector(".count");
  let i = 0;
  const show = k => {
    i = Math.max(0, Math.min(steps.length - 1, k));
    const s = steps[i];
    ph.textContent = s.title || `Step ${i + 1}`; img.hidden = false; img.src = s.image; img.alt = s.alt || s.title || s.text;
    h.textContent = s.title || ""; h.hidden = !s.title; t.textContent = s.text;
    n.textContent = `${i + 1} / ${steps.length}`;
    prev.disabled = i === 0; next.disabled = i === steps.length - 1;
  };
  img.onerror = () => { img.hidden = true; };
  prev.onclick = () => show(i - 1);
  next.onclick = () => show(i + 1);
  el.onkeydown = e => { if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); };
  let x0 = null;
  el.ontouchstart = e => { x0 = e.touches[0].clientX; };
  el.ontouchend = e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; };
  show(0);
}
