import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEFAULT_LOCALE, isLocale, resolveLocale, translate } from "../lib/i18n.js";
import { carePlans, quoteCategories, websitePackages } from "../lib/pricing.js";

const projects = JSON.parse(readFileSync(new URL("../assets/projects.json", import.meta.url), "utf8"));

test("locale preferences accept only supported languages and fall back to English", () => {
  assert.equal(isLocale("ar"), true);
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("fr"), false);
  assert.equal(resolveLocale("fr"), DEFAULT_LOCALE);
  assert.equal(resolveLocale(undefined), DEFAULT_LOCALE);
});

test("Arabic translations cover every project-estimator category and option", () => {
  for (const category of quoteCategories) {
    assert.notEqual(translate(category.label, "ar"), category.label, `category: ${category.label}`);
    for (const item of category.items) {
      assert.notEqual(translate(item.name, "ar"), item.name, `option: ${item.name}`);
    }
  }
});

test("Arabic translations cover website package and care plan content", () => {
  for (const item of [...websitePackages, ...carePlans]) {
    for (const value of [item.name, item.description, item.timeline, ...(item.inclusions ?? [])]) {
      if (value) assert.notEqual(translate(value, "ar"), value, `package content: ${value}`);
    }
  }
});

test("Arabic translations cover portfolio descriptions and project scopes", () => {
  for (const project of projects) {
    for (const value of [
      project.category,
      project.status,
      project.summary,
      project.exploration,
      ...project.scope,
    ]) {
      assert.notEqual(translate(value, "ar"), value, `project content: ${value}`);
    }
  }
});

test("Arabic translations cover new homepage labels and service descriptions", () => {
  for (const value of [
    "English",
    "SELECTED STUDIO DIRECTIONS",
    "A USEFUL FIRST CONVERSATION",
    "Customer portals and internal tools scoped around real workflows.",
    "Digital systems,",
    "made clear.",
    "See the work before you read the pitch.",
    "Start with the problem, not a predefined package.",
    "Portfolio / Selected work",
    "Open project details",
  ]) {
    assert.notEqual(translate(value, "ar"), value, `homepage content: ${value}`);
  }
});

test("English remains the default language without transforming content", () => {
  const content = "Tell us what you need to improve.";
  assert.equal(translate(content, "en"), content);
  assert.equal(translate(content, DEFAULT_LOCALE), content);
});
