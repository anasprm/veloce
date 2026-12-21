import test from "node:test";
import assert from "node:assert/strict";
import { calculateEstimate, websitePackages } from "../lib/pricing.js";

test("basic plus business totals one-time implementation only",()=>{
  assert.equal(calculateEstimate([websitePackages[0],websitePackages[1]]).oneTime,1798);
  assert.equal(calculateEstimate([websitePackages[0],websitePackages[1]]).recurringMonthly,0);
});

test("software setup and recurring fees remain separate",()=>{
  const software={id:"pro-manager",name:"PRO Manager",price:2499,interval:"once",recurring:{price:199,interval:"month"}};
  assert.deepEqual(calculateEstimate([software]),{oneTime:2499,recurringMonthly:199,recurringAnnual:0});
});
