import test from "node:test";
import assert from "node:assert/strict";
import { createEstimatePdf } from "../lib/estimate-pdf.js";
import { calculateEstimate, quoteCategories, websitePackages } from "../lib/pricing.js";

test("small estimates remain a single page", () => {
  const items = [websitePackages[0]];
  const document = createEstimatePdf(items, calculateEstimate(items));

  assert.equal(document.internal.getNumberOfPages(), 1);
});

test("large estimates continue onto another page", () => {
  const items = quoteCategories.flatMap((category) => category.items);
  const document = createEstimatePdf(items, calculateEstimate(items));

  assert.ok(document.internal.getNumberOfPages() > 1);
});
