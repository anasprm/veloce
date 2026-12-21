import { jsPDF } from "jspdf";

export function createEstimatePdf(items, totals) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageHeight = doc.internal.pageSize.getHeight();
  const pageBottom = pageHeight - 48;
  let y = 160;

  doc.setFillColor(19, 37, 31);
  doc.rect(0, 0, 595, 70, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("VELOCE DIGITAL SERVICES", 44, 43);
  doc.setTextColor(21, 36, 31);
  doc.setFontSize(22);
  doc.text("Indicative Project Estimate", 44, 110);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(
    `Reference: VEL-${Date.now().toString().slice(-8)}  |  ${new Date().toISOString().slice(0, 10)}`,
    44,
    130,
  );

  function addContinuationHeader() {
    doc.addPage();
    doc.setTextColor(21, 36, 31);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("VELOCE DIGITAL SERVICES — ESTIMATE CONTINUED", 44, 30);
    doc.setDrawColor(222, 223, 215);
    doc.line(44, 40, 551, 40);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    y = 58;
  }

  function ensureSpace(height) {
    if (y + height > pageBottom) addContinuationHeader();
  }

  function addRow(label, value) {
    ensureSpace(18);
    doc.text(label, 44, y);
    if (value) doc.text(value, 551, y, { align: "right" });
    y += 16;
  }

  ensureSpace(24);
  doc.setFont("helvetica", "bold");
  doc.text("Selected services", 44, y);
  y += 18;
  doc.setFont("helvetica", "normal");
  if (items.length === 0) {
    addRow("No items selected.", "");
  } else {
    for (const item of items) {
      const interval = item.interval === "month" ? " / month" : "";
      addRow(item.name, `AED ${item.price.toLocaleString("en-US")}${interval}`);
      if (item.recurring) {
        addRow(
          `${item.name} recurring`,
          `AED ${item.recurring.price.toLocaleString("en-US")} / month`,
        );
      }
    }
  }

  y += 18;
  ensureSpace(80);
  doc.setFont("helvetica", "bold");
  doc.text("Estimated totals", 44, y);
  y += 18;
  doc.setFont("helvetica", "normal");
  addRow(`One-time implementation: AED ${totals.oneTime.toLocaleString("en-US")}`, "");
  addRow(`Monthly recurring: AED ${totals.recurringMonthly.toLocaleString("en-US")}`, "");
  addRow(`Annual recurring: AED ${totals.recurringAnnual.toLocaleString("en-US")}`, "");

  y += 14;
  ensureSpace(94);
  doc.setFillColor(245, 244, 238);
  doc.rect(44, y - 12, 507, 82, "F");
  doc.setFont("helvetica", "bold");
  doc.text("Indicative estimate — not a formal quotation.", 54, y + 8);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(
    "Proposed commercial information. Scope, VAT, third-party fees and final terms require confirmation.",
    54,
    y + 26,
  );

  return doc;
}
