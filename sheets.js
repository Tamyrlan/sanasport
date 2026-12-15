// Content from Google Sheets. Renders the cards before script.js starts, so all existing site logic works unchanged.
// If a link is empty or the sheet cannot be loaded, the cards already written in the page stay as they are.
const SHEET_CSV = {
  // Таблица Sana Sport (доступ «все, у кого есть ссылка»). gid = номер листа из адреса таблицы.
  trainers: "https://docs.google.com/spreadsheets/d/16t577qIlZib3a3OO7uyJpv3gOMagGuwgZDtYZsqIpis/gviz/tq?tqx=out:csv&gid=1994968857",
  news: "https://docs.google.com/spreadsheets/d/16t577qIlZib3a3OO7uyJpv3gOMagGuwgZDtYZsqIpis/gviz/tq?tqx=out:csv&gid=1428208830",
  products: "https://docs.google.com/spreadsheets/d/16t577qIlZib3a3OO7uyJpv3gOMagGuwgZDtYZsqIpis/gviz/tq?tqx=out:csv&gid=2012553924",
  guests: "https://docs.google.com/spreadsheets/d/16t577qIlZib3a3OO7uyJpv3gOMagGuwgZDtYZsqIpis/gviz/tq?tqx=out:csv&gid=851306290",
  directions: "https://docs.google.com/spreadsheets/d/16t577qIlZib3a3OO7uyJpv3gOMagGuwgZDtYZsqIpis/gviz/tq?tqx=out:csv&gid=1248880565",
  // Лист «Промо» (плитки под шапкой на главной). Пусто = на сайте остаются плитки из кода.
  promos: "",
};

const SHEET_TIMEOUT_MS = 6000;
// Shown when the "Фото" cell of a news item or a direction is empty, so the photo block is never blank.
const FALLBACK_PHOTO = "images/parent1.jpg";
const sheetLanguage = new URLSearchParams(location.search).get("lang") === "kz" ? "kz" : "ru";

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [header = [], ...body] = rows;
  const keys = header.map((h) => h.trim().toLowerCase());
  return body
    .map((cells) => Object.fromEntries(keys.map((key, k) => [key, (cells[k] || "").trim()])))
    .filter((item) => Object.values(item).some(Boolean));
}

// Google Drive share links → direct image links; other values (site paths, URLs) are used as they are.
function imageUrl(value) {
  const id = value.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/)?.[1];
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1600` : value;
}

const imageList = (value) => value.split(/[\s,;]+/).filter(Boolean).map(imageUrl);

// Sheets turns "2026-10-05 13:52" into a date and exports it as "05.10.2026 13:52:00" or "10/5/2026 13:52:00".
function newsDate(value) {
  let m = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?/);
  if (m) return format(m[1], m[2], m[3], m[4], m[5]);
  m = value.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})(?: (\d{1,2}):(\d{2}))?/);
  if (m) return format(m[3], m[2], m[1], m[4], m[5]);
  m = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?: (\d{1,2}):(\d{2}))?/);
  if (m) return format(m[3], m[1], m[2], m[4], m[5]);
  return value;
  function format(y, mo, d, h = "0", mi = "00") {
    const p = (n) => String(n).padStart(2, "0");
    return `${y}-${p(mo)}-${p(d)} ${p(h)}:${mi}`;
  }
}

// "24900" → "24 900" (Sheets drops the space when it reads the price as a number).
const priceText = (value) => (/^\d+$/.test(value) ? Number(value).toLocaleString("ru-RU").replace(/\s/g, " ") : value);

const localized = (item, key) => (sheetLanguage === "kz" && item[`${key} (kz)`]) || item[key];

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "dataset") Object.assign(node.dataset, value);
    else if (key === "style") node.style.cssText = value;
    else node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

function replaceCards(selector, cards) {
  const old = document.querySelectorAll(selector);
  const parent = old[0].parentElement;
  old.forEach((card) => card.remove());
  parent.append(...cards);
}

const trainerCategories = { "спорт": "sport", "образование": "education", "творчество": "creative" };
const directionCategories = trainerCategories;
const productCategories = { "kids": "kids", "дети": "kids", "одежда": "clothes", "экипировка": "equipment", "сувениры": "souvenirs" };
const guestFormats = { "вертикальное": "portrait", "горизонтальное": "landscape", "квадрат": "square", "обрезка": "square guest-gallery__item--caption-crop", "широкое": "landscape guest-gallery__item--wide" };
const categoryCodes = (value, map) =>
  value.toLowerCase().split(/[,;/]+|\sи\s/).map((part) => map[part.trim()]).filter(Boolean);

const renderers = {
  promos: {
    present: () => document.querySelector(".promo"),
    render(rows) {
      const cards = rows.filter((row) => row["фото"]).map((row) => {
        const title = localized(row, "заголовок") || "";
        // Only plain colours (#963aff, navy) are accepted, so a typo cannot break the page style.
        const color = /^(#[0-9a-f]{3,8}|[a-z]+)$/i.test(row["цвет фона"]) ? row["цвет фона"] : "";
        const link = row["ссылка"];
        const strong = el("strong", {}, ...title.split("\n").flatMap((line, i) => (i ? [el("br"), line] : [line])));
        const props = {
          class: color ? "promo promo--color" : "promo",
          style: `background-image: url("${imageUrl(row["фото"])}");${color ? ` background-color: ${color};` : ""}`,
          "aria-label": title.replace(/\n/g, " "),
        };
        if (link) Object.assign(props, { href: link }, /^https?:/.test(link) ? { target: "_blank", rel: "noopener noreferrer" } : {});
        return el(link ? "a" : "div", props, el("div", { class: "promo__label" }, strong));
      });
      replaceCards(".promo", cards);
    },
  },
  trainers: {
    present: () => document.querySelector(".trainer-grid article"),
    render(rows) {
      window.trainerProfiles = window.trainerProfiles || {};
      const cards = rows.filter((row) => row["имя"] && row["фото"]).map((row) => {
        const src = imageUrl(row["фото"]);
        const codes = categoryCodes(row["категория"], trainerCategories);
        const label = row["категория"].replace(/\s*[,;/]\s*/g, " и ").toLowerCase();
        window.trainerProfiles[src.split("/").pop()] = {
          roles: { kk: row["должность (kz)"], ru: row["должность (ru)"], en: row["должность (en)"] },
          achievements: { kk: row["достижения (kz)"], ru: row["достижения (ru)"], en: row["достижения (en)"] },
        };
        return el("article", { "data-trainer-category": codes.join(" ") },
          el("img", { class: "trainer-photo", src, alt: row["имя"], loading: "lazy" }),
          el("h3", {}, row["имя"]),
          el("p", {}, label.charAt(0).toUpperCase() + label.slice(1)));
      });
      replaceCards(".trainer-grid article", cards);
    },
  },
  news: {
    present: () => document.querySelector(".news-card"),
    render(rows) {
      // Newest first by date, so a news item added anywhere in the sheet shows up at the top.
      const dated = rows.filter((row) => row["заголовок"]).map((row) => ({ row, date: newsDate(row["дата"]) || "" }));
      dated.sort((a, b) => b.date.localeCompare(a.date));
      const cards = dated.map(({ row }) => {
        const title = localized(row, "заголовок");
        const text = localized(row, "текст");
        const date = newsDate(row["дата"]);
        const images = imageList(row["фото"] || "");
        if (!images.length) images.push(FALLBACK_PHOTO);
        const image = images[0];
        return el("article", {
          class: "news-card",
          dataset: { sheet: "1", newsTitle: title, newsDate: date, newsImage: image, newsImages: images.join("\n"), newsText: text },
        },
          el("div", { class: "news-card__image", style: `background-image: url("${image}")` }),
          el("div", { class: "news-card__body" },
            el("time", {}, date), el("h2", {}, title), el("p", {}, text),
            el("button", { class: "news-read", type: "button" }, "Читать новость")));
      });
      replaceCards(".news-card", cards);
    },
  },
  directions: {
    present: () => document.querySelector(".direction-card"),
    render(rows) {
      const cards = rows.filter((row) => row["название"]).map((row) => {
        const image = row["фото"] ? imageUrl(row["фото"]) : FALLBACK_PHOTO;
        return el("article", {
          class: "direction-card",
          dataset: {
            sheet: "1",
            category: categoryCodes(row["категория"], directionCategories)[0] || "sport",
            name: localized(row, "название"),
            age: row["возраст"],
            description: localized(row, "описание"),
            image,
            price: priceText(row["цена"]),
          },
        },
          el("div", { class: "direction-card__image", style: `background-image: url("${image}")` }, el("span", {}, row["возраст"])),
          el("div", { class: "direction-card__body" },
            el("h2", {}, localized(row, "название")),
            el("p", {}, localized(row, "кратко")),
            el("button", { class: "choose-direction", type: "button" }, "Выбрать")));
      });
      replaceCards(".direction-card", cards);
    },
  },
  guests: {
    present: () => document.querySelector(".guest-gallery"),
    render(rows) {
      const columns = document.querySelectorAll(".guest-gallery__column");
      columns.forEach((column) => column.replaceChildren());
      rows.filter((row) => row["фото"]).forEach((row, i) => {
        const format = guestFormats[(row["формат"] || "").toLowerCase().trim()] || "portrait";
        const n = Math.floor(i / 3);
        // Mobile order of the 2-column masonry, same pattern as the nth-child rules in styles.css (works past 36 photos).
        const order = n === 0 ? [2, 3, 1][i] : i + 1;
        const item = el("figure", {
          class: `guest-gallery__item guest-gallery__item--${format}${order % 4 > 1 ? " guest-gallery__item--short" : ""}`,
          tabindex: "0",
          style: `order: ${order}; grid-column: ${order % 2 ? 1 : 2}`,
        },
          el("img", { src: imageUrl(row["фото"]), alt: row["имя"] || "Гость Sana Sport", loading: "lazy", decoding: "async" }),
          el("figcaption", { class: "guest-gallery__caption" },
            el("strong", {}, localized(row, "имя")), el("span", {}, localized(row, "кто гость"))));
        columns[i % columns.length].append(item);
      });
    },
  },
  products: {
    present: () => document.querySelector("[data-shop-grid]"),
    render(rows) {
      window.sanaShopProducts = rows.filter((row) => row["название"] && row["фото"]).map((row) => {
        const gallery = imageList(row["фото"]);
        return {
          category: categoryCodes(row["категория"], productCategories)[0] || "souvenirs",
          image: gallery[0],
          gallery,
          name: row["название"],
          kk: row["название (kz)"] || row["название"],
          price: row["цена"],
        };
      });
    },
  },
};

async function loadSheet(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SHEET_TIMEOUT_MS);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return parseCsv(await response.text());
  } finally {
    clearTimeout(timer);
  }
}

(async () => {
  const app = document.currentScript.dataset.app;
  await Promise.all(Object.entries(renderers).map(async ([name, renderer]) => {
    if (!SHEET_CSV[name] || !renderer.present()) return;
    try {
      const rows = await loadSheet(SHEET_CSV[name]);
      if (rows.length) renderer.render(rows);
    } catch (error) {
      console.warn(`Google Sheets "${name}" not loaded, keeping built-in cards.`, error);
    }
  }));
  document.body.append(el("script", { src: app }));
})();
