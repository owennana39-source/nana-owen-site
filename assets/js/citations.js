(()=> {
  const root = document.querySelector("[data-citations]");
  if (!root) return;
  const grid = root.querySelector("[data-citation-grid]");
  const search = root.querySelector("[data-citation-search]");
  const filters = root.querySelector("[data-citation-filters]");
  const count = root.querySelector("[data-citation-count]");
  const status = root.querySelector("[data-citation-status]");
  const empty = root.querySelector("[data-citation-empty]");
  let entries = [];
  let activeCategory = "Toutes";
  const clean = value => String(value ?? "").trim();
  const dateLabel = value => {
    if (!value) return "";
    const date = new Date(value + "T12:00:00");
    return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("fr-FR",{day:"numeric",month:"long",year:"numeric"}).format(date);
  };
  const safeImage = value => {
    const path = clean(value);
    if (!path) return "";
    if (/^https:\/\//i.test(path)) return path;
    if (/^(assets\/images\/citations\/)[a-zA-Z0-9_./-]+$/.test(path) && !path.includes("..")) return path;
    return "";
  };
  const make = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const renderFilters = () => {
    const categories = ["Toutes", ...new Set(entries.map(item => clean(item.category)).filter(Boolean).sort((a,b)=>a.localeCompare(b,"fr")))];
    filters.replaceChildren();
    categories.forEach(category => {
      const button = make("button", category === activeCategory ? "filter active" : "filter", category);
      button.type = "button";
      button.setAttribute("aria-pressed", String(category === activeCategory));
      button.addEventListener("click", () => { activeCategory = category; renderFilters(); renderCards(); });
      filters.append(button);
    });
  };
  const cardFor = item => {
    const article = make("article", "quote-card" + (item.featured ? " quote-featured" : ""));
    article.dataset.id = clean(item.id);
    const top = make("div", "quote-card-top");
    top.append(make("span","quote-category",clean(item.category) || "Citation"));
    if (item.date) top.append(make("time","quote-date",dateLabel(item.date)));
    article.append(top);
    const image = safeImage(item.image);
    if (image) {
      const img = document.createElement("img");
      img.className = "quote-image";
      img.src = image;
      img.alt = clean(item.image_alt) || "Illustration de la citation";
      img.loading = "lazy";
      img.decoding = "async";
      article.append(img);
    }
    article.append(make("span","quote-mark","“"));
    const quote = make("blockquote","quote-text",clean(item.quote));
    article.append(quote);
    const footer = make("div","quote-attribution");
    footer.append(make("strong","quote-author",clean(item.author) || "Auteur non précisé"));
    if (item.source) footer.append(make("span","quote-source",clean(item.source)));
    article.append(footer);
    const actions = make("div","quote-actions");
    const copy = make("button","quote-copy","Copier la citation");
    copy.type = "button";
    copy.addEventListener("click", async () => {
      const text = "« " + clean(item.quote) + " »" + (item.author ? " — " + clean(item.author) : "");
      try {
        await navigator.clipboard.writeText(text);
        copy.textContent = "Copié ✓";
        setTimeout(() => copy.textContent = "Copier la citation", 1800);
      } catch { copy.textContent = "Copie indisponible"; }
    });
    actions.append(copy);
    article.append(actions);
    return article;
  };
  const renderCards = () => {
    const term = clean(search.value).toLocaleLowerCase("fr");
    const visible = entries.filter(item => {
      const matchesCategory = activeCategory === "Toutes" || clean(item.category) === activeCategory;
      const haystack = [item.quote,item.author,item.source,item.category].map(clean).join(" ").toLocaleLowerCase("fr");
      return matchesCategory && haystack.includes(term);
    }).sort((a,b) => String(b.date || "").localeCompare(String(a.date || "")));
    grid.replaceChildren(...visible.map(cardFor));
    count.textContent = entries.length + (entries.length > 1 ? " citations publiées" : " citation publiée");
    status.textContent = visible.length + (visible.length > 1 ? " résultat(s)" : " résultat");
    empty.hidden = visible.length > 0;
    if (entries.length && !visible.length) empty.querySelector("h2").textContent = "Aucun résultat pour cette recherche.";
    else empty.querySelector("h2").textContent = "Les premières citations arrivent.";
  };
  search.addEventListener("input", renderCards);
  fetch("data/citations.json", {cache:"no-store"})
    .then(response => { if (!response.ok) throw new Error("Fichier indisponible"); return response.json(); })
    .then(data => {
      entries = Array.isArray(data) ? data.filter(item => item && clean(item.quote)) : [];
      entries = entries.filter(item => !item._schema);
      if (entries.length) {
        const robots = document.querySelector('meta[name="robots"]');
        if (robots) robots.content = "index,follow";
      }
      renderFilters();
      renderCards();
    })
    .catch(() => {
      status.textContent = "Les citations ne sont pas disponibles pour le moment.";
      empty.querySelector("h2").textContent = "Chargement momentanément indisponible.";
      empty.hidden = false;
    });
})();