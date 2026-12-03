type FilterState = Record<string, string>;

function initFilters(): void {
  const root = document.querySelector<HTMLElement>("[data-filter-root]");
  if (!root) return;

  const items = Array.from(
    root.querySelectorAll<HTMLElement>("[data-filter-item]"),
  );
  const buttons = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-filter-button]"),
  );
  const selects = Array.from(
    root.querySelectorAll<HTMLSelectElement>("[data-filter-select]"),
  );
  const search = root.querySelector<HTMLInputElement>("[data-filter-search]");
  const count = root.querySelector<HTMLElement>("[data-result-count]");
  const empty = root.querySelector<HTMLElement>("[data-empty-state]");
  const clear = root.querySelector<HTMLButtonElement>("[data-filter-clear]");

  if (items.length === 0) return;

  const keys = new Set<string>();
  for (const button of buttons) {
    const key = button.dataset.filterKey;
    if (key) keys.add(key);
  }
  for (const select of selects) {
    const key = select.dataset.filterSelect;
    if (key) keys.add(key);
  }

  const state: FilterState = {};
  const params = new URLSearchParams(window.location.search);
  for (const key of keys) {
    const value = params.get(key);
    if (value) state[key] = value;
  }
  if (search) {
    const query = params.get("q");
    if (query) state.q = query;
  }

  const setActiveButton = (key: string, value: string): void => {
    for (const button of buttons) {
      if (button.dataset.filterKey !== key) continue;
      const isActive = button.dataset.filterValue === value;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    }
  };

  const matches = (item: HTMLElement): boolean => {
    for (const [key, value] of Object.entries(state)) {
      if (!value || value === "all") continue;

      if (key === "q") {
        const haystack = (item.dataset.search ?? "").toLowerCase();
        if (!haystack.includes(value.toLowerCase())) return false;
        continue;
      }

      if (key === "tags") {
        const tags = (item.dataset.tags ?? "").split("|").filter(Boolean);
        if (!tags.includes(value)) return false;
        continue;
      }

      const actual = item.dataset[key] ?? "";
      if (actual !== value) return false;
    }
    return true;
  };

  const sections = Array.from(
    root.querySelectorAll<HTMLElement>("[data-filter-section]"),
  );

  const apply = (): void => {
    let visible = 0;
    for (const item of items) {
      const show = matches(item);
      item.hidden = !show;
      if (show) visible += 1;
    }

    for (const section of sections) {
      const hasVisibleItem = Array.from(
        section.querySelectorAll<HTMLElement>("[data-filter-item]"),
      ).some((item) => !item.hidden);
      section.hidden = !hasVisibleItem;
    }

    if (count) count.textContent = String(visible);
    if (empty) empty.hidden = visible > 0;
  };

  const syncUrl = (): void => {
    const url = new URL(window.location.href);
    for (const key of keys) {
      const value = state[key];
      if (value && value !== "all") url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (state.q) url.searchParams.set("q", state.q);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  };

  const update = (): void => {
    apply();
    syncUrl();
  };

  /* Restore controls from URL state. */
  for (const button of buttons) {
    const key = button.dataset.filterKey;
    if (!key) continue;
    const value = state[key] ?? "all";
    const isActive = button.dataset.filterValue === value;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }
  for (const select of selects) {
    const key = select.dataset.filterSelect;
    if (key && state[key]) select.value = state[key];
  }
  if (search && state.q) search.value = state.q;

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const key = button.dataset.filterKey;
      const value = button.dataset.filterValue;
      if (!key || !value) return;
      state[key] = value;
      setActiveButton(key, value);
      update();
    });
  }

  for (const select of selects) {
    select.addEventListener("change", () => {
      const key = select.dataset.filterSelect;
      if (!key) return;
      state[key] = select.value;
      update();
    });
  }

  if (search) {
    let timer = 0;
    search.addEventListener("input", () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const value = search.value.trim();
        if (value) state.q = value;
        else delete state.q;
        update();
      }, 120);
    });
  }

  clear?.addEventListener("click", () => {
    for (const key of Object.keys(state)) delete state[key];
    for (const button of buttons) {
      const isAll = button.dataset.filterValue === "all";
      button.classList.toggle("is-active", isAll);
      button.setAttribute("aria-pressed", String(isAll));
    }
    for (const select of selects) select.value = "all";
    if (search) search.value = "";
    update();
  });

  apply();
}

initFilters();
