import { cookies } from "next/headers";
import { LOCALE_COOKIE, resolveLocale, translate } from "./i18n.js";

export async function createLocalizedMetadata(title) {
  const cookieStore = await cookies();
  const locale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  return { title: translate(title, locale) };
}
