// Serialised with .toString() into an inline <head> script, so it must stay self-contained.
export function applySidebarState(): void {
  try {
    if (localStorage.getItem("sidebar") === "closed") {
      document.documentElement.dataset.sidebar = "closed";
    }
  } catch {
    // Storage blocked (e.g. some private modes): the sidebar just starts open.
  }
}
