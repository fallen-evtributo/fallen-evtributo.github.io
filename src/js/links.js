/* ==========================================================================
   Fallen — links.js — página de link na bio (links.html)

   Mostra os shows do mês corrente vindos da agenda (data/shows.json ou
   Google Calendar, via OndaData). Shows que já passaram ficam esmaecidos.
   Sem shows no mês, mostra o próximo show marcado, se houver.

   Requer content.js, shows.js, sources/* e data.js antes.
   ========================================================================== */

(() => {
  "use strict";

  const { parseDate, showDateTime, classifyShows, statusLabel } = window.OndaShows;

  const listEl = document.querySelector("[data-month-shows]");
  const statusEl = document.querySelector("[data-shows-status]");
  const titleEl = document.querySelector("[data-month-title]");

  const monthName = (date) =>
    new Intl.DateTimeFormat("pt-BR", { month: "long" }).format(date);

  const weekday = (date) =>
    new Intl.DateTimeFormat("pt-BR", { weekday: "short" })
      .format(date)
      .replace(".", "");

  const monthShort = (date) =>
    new Intl.DateTimeFormat("pt-BR", { month: "short" })
      .format(date)
      .replace(".", "");

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text) {
      node.textContent = text;
    }
    return node;
  };

  const place = (show) => {
    const where = [show.city, show.state].filter(Boolean).join(" - ");
    return [show.venue, where].filter(Boolean).join(" · ");
  };

  const renderShow = (show, { past = false, showMonth = false } = {}) => {
    const date = parseDate(show.date);
    const item = el("li", "bio-show");
    if (past) {
      item.classList.add("bio-show--past");
    }
    if (show.status !== "confirmed") {
      item.classList.add("bio-show--off");
    }

    const time = el("time", "bio-show__date");
    time.dateTime = show.date;
    time.append(
      el("span", "bio-show__day", String(date.getDate()).padStart(2, "0")),
      el("span", "bio-show__weekday", showMonth ? monthShort(date) : weekday(date))
    );

    const body = el("div", "bio-show__body");
    body.append(el("h3", "bio-show__title", show.title));

    const meta = [place(show), show.startTime ? show.startTime.replace(":", "h") : ""]
      .filter(Boolean)
      .join(" · ");
    if (meta) {
      body.append(el("p", "bio-show__meta", meta));
    }

    const tags = [];
    if (past) {
      tags.push("Já rolou");
    } else if (show.status !== "confirmed") {
      tags.push(statusLabel(show.status));
    }
    if (tags.length) {
      body.append(el("p", "bio-show__tag", tags.join(" · ")));
    }

    const actions = el("p", "bio-show__actions");
    if (!past && show.mapUrl) {
      const map = el("a", "", "Como chegar");
      map.href = show.mapUrl;
      map.target = "_blank";
      map.rel = "noopener";
      actions.append(map);
    }
    if (!past && show.ticketUrl && show.status === "confirmed") {
      const ticket = el("a", "", "Ingressos");
      ticket.href = show.ticketUrl;
      ticket.target = "_blank";
      ticket.rel = "noopener";
      actions.append(ticket);
    }
    if (actions.childElementCount) {
      body.append(actions);
    }

    item.append(time, body);
    return item;
  };

  const setStatus = (text) => {
    statusEl.textContent = text;
    statusEl.hidden = !text;
  };

  const hydrate = async () => {
    const now = new Date();
    const month = monthName(now);
    titleEl.textContent = `Shows de ${month}`;

    let events = [];
    try {
      ({ events } = await window.OndaData.getAgenda());
    } catch (error) {
      console.warn("[Fallen] Agenda indisponível.", error);
      setStatus("Não foi possível carregar os shows agora. Confira a agenda completa.");
      return;
    }

    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisMonth = events
      .filter((show) => {
        const date = parseDate(show.date);
        return date && date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
      })
      .sort((a, b) => showDateTime(a) - showDateTime(b));

    if (thisMonth.length) {
      setStatus("");
      listEl.replaceChildren(
        ...thisMonth.map((show) => renderShow(show, { past: parseDate(show.date) < startOfToday }))
      );
      return;
    }

    const next = classifyShows(events, now).upcoming[0];
    if (next) {
      setStatus(`Nenhum show marcado para ${month}. O próximo é este:`);
      listEl.replaceChildren(renderShow(next, { showMonth: true }));
    } else {
      setStatus(`Nenhum show marcado para ${month}. Novas datas em breve!`);
    }
  };

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  if (listEl && statusEl && titleEl) {
    hydrate();
  }
})();
