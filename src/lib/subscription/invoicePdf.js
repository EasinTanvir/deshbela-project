import { readFile } from "node:fs/promises";
import path from "node:path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { formatTaka } from "@/lib/earnings";
import { formatDay } from "@/lib/formatDate";
import { invoiceNumber } from "@/lib/subscription/billing";
import { planName } from "@/lib/subscription/plans";

const INK = rgb(0.11, 0.11, 0.11);
const MUTED = rgb(0.4, 0.4, 0.4);
const LINE = rgb(0.85, 0.85, 0.85);
const PRIMARY = rgb(0.12, 0.23, 0.35);

const PAGE = { width: 595, height: 842, margin: 56 };

async function loadFonts(pdf) {
  pdf.registerFontkit(fontkit);
  const fontsDir = path.join(process.cwd(), "src", "assets", "fonts");
  const [masthead, text] = await Promise.all([
    readFile(path.join(fontsDir, "PlayfairDisplay-ExtraBold.ttf")),
    readFile(path.join(fontsDir, "SolaimanLipi-normal.ttf")),
  ]);
  return {
    masthead: await pdf.embedFont(masthead),
    text: await pdf.embedFont(text, { subset: true }),
    label: await pdf.embedFont(StandardFonts.Helvetica),
    bold: await pdf.embedFont(StandardFonts.HelveticaBold),
  };
}

export async function buildInvoicePdf({ payment, siteName, siteContact }) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`${siteName} invoice ${invoiceNumber(payment)}`);
  const fonts = await loadFonts(pdf);
  const page = pdf.addPage([PAGE.width, PAGE.height]);
  const left = PAGE.margin;
  const right = PAGE.width - PAGE.margin;
  let y = PAGE.height - PAGE.margin;

  const write = (text, { x = left, size = 10, font = fonts.label, color = INK } = {}) => page.drawText(String(text), { x, y, size, font, color });
  const writeRight = (text, { size = 10, font = fonts.label, color = INK } = {}) =>
    page.drawText(String(text), { x: right - font.widthOfTextAtSize(String(text), size), y, size, font, color });
  const rule = (thickness = 0.75, color = LINE) => page.drawLine({ start: { x: left, y }, end: { x: right, y }, thickness, color });

  write(siteName, { size: 26, font: fonts.masthead });
  writeRight("INVOICE", { size: 18, font: fonts.bold, color: PRIMARY });
  y -= 18;
  write("Reporter subscription", { size: 10, color: MUTED });
  writeRight(invoiceNumber(payment), { size: 10, color: MUTED });
  y -= 14;
  rule(2, INK);

  y -= 30;
  write("BILLED TO", { size: 8, font: fonts.bold, color: MUTED });
  writeRight("PAID ON", { size: 8, font: fonts.bold, color: MUTED });
  y -= 16;
  write(payment.name, { size: 12, font: fonts.text });
  writeRight(formatDay(payment.paidAt), { size: 12 });
  y -= 15;
  write(payment.email, { size: 10, font: fonts.text, color: MUTED });
  writeRight(`Transaction ${payment.tranId}`, { size: 9, color: MUTED });

  y -= 40;
  write("DESCRIPTION", { size: 8, font: fonts.bold, color: MUTED });
  writeRight("AMOUNT", { size: 8, font: fonts.bold, color: MUTED });
  y -= 8;
  rule();
  y -= 20;
  write(`${planName(payment.plan)} reporter subscription`, { size: 11, font: fonts.bold });
  writeRight(formatTaka(payment.listPrice), { size: 11 });
  y -= 14;
  write(`${formatDay(payment.periodStart)} to ${formatDay(payment.periodEnd)}`, { size: 9, color: MUTED });

  if (payment.discountAmount > 0) {
    y -= 24;
    write(`Discount: ${payment.discountLabel}`, { size: 10, font: fonts.text });
    writeRight(`- ${formatTaka(payment.discountAmount)}`, { size: 10 });
  }

  y -= 16;
  rule();
  y -= 22;
  write("Total paid", { size: 12, font: fonts.bold });
  writeRight(formatTaka(payment.amount), { size: 14, font: fonts.bold, color: PRIMARY });
  y -= 12;
  rule(2, INK);

  y -= 28;
  write(`Paid online through SSLCommerz${payment.cardType ? ` (${payment.cardType})` : ""}.`, { size: 9, color: MUTED });
  y -= 13;
  write("A subscription cannot be cancelled in the middle of a cycle. It ends on the last day of the period above.", { size: 9, color: MUTED });

  y = PAGE.margin;
  rule();
  y -= 14;
  write(`${siteName}  ·  ${siteContact.email}  ·  ${siteContact.phone}`, { size: 8, font: fonts.text, color: MUTED });

  return pdf.save();
}
