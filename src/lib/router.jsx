import { useState, useEffect, useCallback } from "react";
const clean = () => location.pathname.replace(/\/$/, "") || "/";
export function useRoute() {
  const [path, setPath] = useState(clean);
  useEffect(() => { const f = () => setPath(clean()); addEventListener("popstate", f); return () => removeEventListener("popstate", f); }, []);
  const go = useCallback((to) => { history.pushState({}, "", to); setPath(to); window.scrollTo(0, 0); }, []);
  return [path, go];
}
export function Link({ to, go, children, ...p }) {
  return <a href={to} {...p} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }}>{children}</a>;
}
