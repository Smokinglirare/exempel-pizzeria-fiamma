(() => {
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector("#nav-menu");

  if (nav && toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const revealTargets = document.querySelectorAll(
    ".section h2, .section .lead, .lunch, .menu-item, .delivery, .booking-form, .visit > *"
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  const bookingForm = document.querySelector("#booking-form");
  const bookingSuccess = document.querySelector("#booking-success");
  bookingForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      return;
    }
    bookingForm.hidden = true;
    bookingSuccess?.classList.add("is-visible");
    bookingSuccess?.focus?.();
  });

  const filterWrap = document.querySelector("#menu-filters");
  const menuGrid = document.querySelector("#menu-grid");
  const menuStatus = document.querySelector("#menu-status");
  const lunchBlock = document.querySelector("#dagens-lunch");

  if (!menuGrid) return;

  let menuData = null;
  let activeFilter = "all";

  const formatPrice = (n) => `${n}\u00a0kr`;

  const renderLunch = (data) => {
    if (!lunchBlock || !data?.dagensLunch?.enabled) {
      lunchBlock?.remove();
      return;
    }
    const d = data.dagensLunch;
    lunchBlock.innerHTML = `
      <div class="lunch__media">
        <img src="${d.today.image}" alt="" width="1000" height="667" loading="lazy" decoding="async">
      </div>
      <div class="lunch__copy">
        <p class="eyebrow">${d.title}</p>
        <h2>${d.today.name}</h2>
        <p class="lunch__meta">${d.subtitle}</p>
        <p>${d.today.description}</p>
        <p class="lunch__price">${formatPrice(d.price)}</p>
        <p class="lunch__meta">${d.includes}</p>
      </div>
    `;
  };

  const renderFilters = (filters) => {
    if (!filterWrap) return;
    filterWrap.innerHTML = "";
    filters.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${f.id === activeFilter ? " is-active" : ""}`;
      btn.dataset.filter = f.id;
      btn.textContent = f.label;
      btn.setAttribute("aria-pressed", f.id === activeFilter ? "true" : "false");
      btn.addEventListener("click", () => {
        activeFilter = f.id;
        filterWrap.querySelectorAll(".filter-btn").forEach((b) => {
          const on = b.dataset.filter === activeFilter;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        renderItems();
      });
      filterWrap.appendChild(btn);
    });
  };

  const matchesFilter = (item, filter) => {
    if (filter === "all") return true;
    if (filter === "pizza" || filter === "sallad" || filter === "pasta") {
      return item.category === filter;
    }
    return (item.tags || []).includes(filter);
  };

  const renderItems = () => {
    if (!menuData) return;
    const items = menuData.items.filter((item) => matchesFilter(item, activeFilter));
    menuGrid.innerHTML = "";
    if (menuStatus) {
      menuStatus.textContent =
        items.length === 0
          ? "Inga rätter matchar filtret."
          : `${items.length} rätter · meny från data/menu.json`;
    }
    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "menu-item reveal is-visible";
      const tags = (item.tags || [])
        .map((t) => `<span class="tag">${t}</span>`)
        .join("");
      li.innerHTML = `
        <img src="${item.image}" alt="" width="800" height="800" loading="lazy" decoding="async">
        <div class="menu-item__body">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <div class="menu-item__meta">
            <span class="price">${formatPrice(item.price)}</span>
            <div class="tags">${tags}</div>
          </div>
        </div>
      `;
      menuGrid.appendChild(li);
    });
  };

  fetch("/data/menu.json")
    .then((res) => {
      if (!res.ok) throw new Error("menu fetch failed");
      return res.json();
    })
    .then((data) => {
      menuData = data;
      renderLunch(data);
      renderFilters(data.filters || []);
      renderItems();
    })
    .catch(() => {
      if (menuStatus) menuStatus.textContent = "Kunde inte ladda menyn just nu.";
    });
})();
