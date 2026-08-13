type Props = Record<string, string | undefined>;

export function track(event: string, props: Props = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  if (typeof window === "undefined") return;
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...props });
  if (import.meta.env.DEV) console.info("[analytics]", event, props);
}
