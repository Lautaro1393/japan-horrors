const raw =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteUrl = raw.replace(/\/+$/, "");

export const socialImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Tarjeta editorial con el título «La historia que Japón no debe ocultar» y el sello 1895–1945.",
} as const;

export function absoluteUrl(path: string): string {
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${suffix}`;
}
