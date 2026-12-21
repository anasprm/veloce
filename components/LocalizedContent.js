import { cloneElement, isValidElement } from "react";
import { cookies } from "next/headers";
import { LOCALE_COOKIE, resolveLocale, translate } from "../lib/i18n";

function localizeNode(node, locale) {
  if (typeof node === "string") return translate(node, locale);
  if (Array.isArray(node)) return node.map((child) => localizeNode(child, locale));
  if (!isValidElement(node)) return node;

  const props = {};
  for (const [key, value] of Object.entries(node.props)) {
    if (key === "children") {
      props.children = localizeNode(value, locale);
    } else if (
      typeof value === "string" &&
      ["aria-label", "alt", "placeholder", "title", "value"].includes(key)
    ) {
      props[key] = translate(value, locale);
    } else {
      props[key] = value;
    }
  }
  return cloneElement(node, props);
}

export async function LocalizedContent({ children }) {
  const cookieStore = await cookies();
  const locale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  return localizeNode(children, locale);
}
