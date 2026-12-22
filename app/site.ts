const DEFAULT_SITE_URL = "https://akimike4.github.io/portfolio";

export const siteUrl = new URL(process.env.SITE_URL || DEFAULT_SITE_URL);

if (!siteUrl.pathname.endsWith("/")) {
  siteUrl.pathname += "/";
}
