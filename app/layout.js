import "./globals.css";
import { cookies } from "next/headers";
import { LocaleProvider } from "../components/LocaleProvider";
import { DEFAULT_LOCALE, LOCALE_COOKIE, resolveLocale, translate } from "../lib/i18n";

export async function generateMetadata() {
  const cookieStore = await cookies();
  const locale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value || DEFAULT_LOCALE);
  return {
    title: { default:translate("VELOCE — Digital Solutions", locale), template:"%s — VELOCE" },
    description:translate("Professional websites, automation and digital systems for growing businesses.", locale),
    metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  };
}

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const locale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value || DEFAULT_LOCALE);
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body><LocaleProvider initialLocale={locale}>{children}</LocaleProvider></body>
    </html>
  );
}
