export function trackEvent(event, language = "hy") {
  if (typeof window === "undefined") return;
  fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event, path: window.location.pathname, language }),
    keepalive: true,
  }).catch(() => {});
}
