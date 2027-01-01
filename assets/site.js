// The date, the bar's colour, the folded story and the finder. Nothing is requested, counted or stored except the language chosen.
(() => {
  const root = document.documentElement, zh = root.lang.startsWith("zh");
  const all = (selector, from = document) => [...from.querySelectorAll(selector)];
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const now = new Date(), day = (options) => now.toLocaleDateString(zh ? "zh-CN" : "en-US", options);
  const today = zh ? `${day({ month: "long", day: "numeric" })} ${day({ weekday: "long" })}` : day({ weekday: "long", month: "long", day: "numeric" });
  all("[data-today]").forEach((node) => { node.textContent = today; });
  all("[data-lang]").forEach((link) => link.addEventListener("click", () => {
    try { localStorage.setItem("evenfold-lang", link.dataset.lang); } catch { /* private browsing */ }
  }));

  const papers = all(".paper"), theme = document.querySelector("meta[name=theme-color]");
  let under = null, waiting = false;
  const settle = () => {
    waiting = false;
    const paper = papers.find((sheet) => sheet.getBoundingClientRect().bottom > 30) ?? papers.at(-1);
    if (paper === under) return;
    under = paper;
    const style = getComputedStyle(paper), page = style.getPropertyValue("--page").trim();
    root.style.setProperty("--page", page);
    root.style.setProperty("--ink", style.getPropertyValue("--ink"));
    if (theme) theme.content = page;
  };
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(settle); } };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { under = null; ask(); });
  settle();

  all("details").forEach((story) => {
    const fold = story.querySelector(".fold"), sheet = story.querySelector(".sheet");
    let running = [];
    story.querySelector("summary").addEventListener("click", (event) => {
      if (still.matches || !fold.animate) return;
      event.preventDefault();
      const opening = !story.open || story.classList.contains("closing"), from = story.open ? fold.offsetHeight : 0;
      running.forEach((animation) => animation.cancel());
      story.open = true;
      story.classList.toggle("closing", !opening);
      const full = sheet.offsetHeight, way = from / full, timing = { duration: opening ? 520 : 340, easing: "cubic-bezier(.22,.8,.24,1)", fill: "both" };
      const turned = (share) => `rotateX(${(share - 1) * 82}deg)`;
      running = [
        fold.animate({ height: [`${from}px`, opening ? `${full}px` : "0px"] }, timing),
        sheet.animate({ transform: [turned(way), turned(opening ? 1 : 0)] }, timing)
      ];
      running[0].onfinish = () => {
        if (!opening) { story.open = false; story.classList.remove("closing"); }
        running.forEach((animation) => animation.cancel());
        running = [];
      };
    });
  });

  const form = document.querySelector("[data-finder]");
  if (form) {
    const field = form.querySelector("input"), count = form.querySelector(".count"), lines = all(".found li");
    const words = lines.map((line) => all("b, span", line).map((node) => [node, node.textContent]));
    const mark = (node, text, term) => {
      node.textContent = "";
      const lower = text.toLowerCase();
      let at = 0;
      for (let hit = term ? lower.indexOf(term) : -1; hit >= 0; hit = lower.indexOf(term, at)) {
        const found = document.createElement("mark");
        found.textContent = text.slice(hit, hit + term.length);
        node.append(text.slice(at, hit), found);
        at = hit + term.length;
      }
      node.append(text.slice(at));
    };
    const look = () => {
      const term = field.value.trim().toLowerCase();
      let hits = 0;
      lines.forEach((line, index) => {
        const has = term ? words[index].some(([, text]) => text.toLowerCase().includes(term)) : index < 5;
        line.hidden = !has;
        if (has) { hits += 1; words[index].forEach(([node, text]) => mark(node, text, term)); }
      });
      count.textContent = !term ? "" : hits ? count.dataset.some.replace("#", hits) : count.dataset.none;
    };
    form.hidden = false;
    form.addEventListener("submit", (event) => event.preventDefault());
    field.addEventListener("input", look);
    all("button", form).forEach((button) => button.addEventListener("click", () => { field.value = button.textContent; look(); }));
  }
})();
