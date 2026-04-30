import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

import { requireSession } from "@/lib/auth";
import { all, getDb, one } from "@/lib/db";

type InvoiceRow = {
  id: string;
  invoice_no: string;
  issue_date: string;
  due_date: string | null;
  notes: string | null;
  status: string;
  client_name: string;
  client_email: string | null;
  client_phone: string | null;
  client_address: string | null;
  user_name: string;
  user_email: string;
};

type ItemRow = { description: string; qty: number; unit_price: number };

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await requireSession();
  const db = await getDb();

  const invoice = one<InvoiceRow>(
    db,
    `
    SELECT
      i.id, i.invoice_no, i.issue_date, i.due_date, i.notes, i.status,
      c.name as client_name, c.email as client_email, c.phone as client_phone, c.address as client_address,
      u.name as user_name, u.email as user_email
    FROM invoices i
    JOIN clients c ON c.id = i.client_id
    JOIN users u ON u.id = i.user_id
    WHERE i.id = ? AND i.user_id = ?
  `,
    [id, session.userId]
  );

  if (!invoice) return new Response("Not found", { status: 404 });

  const items = all<ItemRow>(
    db,
    `SELECT description, qty, unit_price FROM invoice_items WHERE invoice_id = ?`,
    [invoice.id]
  );

  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595.28, 841.89]); // A4
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const margin = 48;
  let y = 841.89 - margin;

  const drawText = (text: string, size = 11, bold = false, color = rgb(0.1, 0.1, 0.12)) => {
    page.drawText(text, {
      x: margin,
      y,
      size,
      font: bold ? fontBold : font,
      color,
    });
    y -= size + 6;
  };

  drawText("INVOICE", 22, true, rgb(0.2, 0.1, 0.45));
  drawText(`Invoice No: ${invoice.invoice_no}`, 11, true);
  drawText(`Issue Date: ${invoice.issue_date}`, 11);
  if (invoice.due_date) drawText(`Due Date: ${invoice.due_date}`, 11);
  drawText(`Status: ${invoice.status}`, 11);
  y -= 8;

  drawText(`From: ${invoice.user_name} (${invoice.user_email})`, 11);
  drawText(`To: ${invoice.client_name}`, 11, true);
  if (invoice.client_email) drawText(`Email: ${invoice.client_email}`, 11);
  if (invoice.client_phone) drawText(`Phone: ${invoice.client_phone}`, 11);
  if (invoice.client_address) drawText(`Address: ${invoice.client_address}`, 11);
  y -= 10;

  // Table header
  page.drawLine({
    start: { x: margin, y },
    end: { x: 595.28 - margin, y },
    thickness: 1,
    color: rgb(0.85, 0.85, 0.9),
  });
  y -= 16;

  page.drawText("Description", { x: margin, y, size: 11, font: fontBold });
  page.drawText("Qty", { x: 380, y, size: 11, font: fontBold });
  page.drawText("Unit", { x: 430, y, size: 11, font: fontBold });
  page.drawText("Amount", { x: 485, y, size: 11, font: fontBold });
  y -= 14;

  page.drawLine({
    start: { x: margin, y },
    end: { x: 595.28 - margin, y },
    thickness: 1,
    color: rgb(0.85, 0.85, 0.9),
  });
  y -= 14;

  let total = 0;
  for (const it of items) {
    const amount = Number(it.qty) * Number(it.unit_price);
    total += amount;
    page.drawText(String(it.description).slice(0, 48), { x: margin, y, size: 11, font });
    page.drawText(String(it.qty), { x: 380, y, size: 11, font });
    page.drawText(it.unit_price.toFixed(2), { x: 430, y, size: 11, font });
    page.drawText(amount.toFixed(2), { x: 485, y, size: 11, font });
    y -= 16;
  }

  y -= 6;
  page.drawLine({
    start: { x: margin, y },
    end: { x: 595.28 - margin, y },
    thickness: 1,
    color: rgb(0.85, 0.85, 0.9),
  });
  y -= 20;

  page.drawText("Total:", { x: 430, y, size: 12, font: fontBold });
  page.drawText(`Rs ${total.toFixed(2)}`, { x: 485, y, size: 12, font: fontBold });
  y -= 30;

  if (invoice.notes) {
    drawText("Notes", 12, true);
    drawText(invoice.notes, 11);
  }

  const bytes = await pdf.save();
  const body = Buffer.from(bytes);
  return new Response(body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${invoice.invoice_no}.pdf"`,
    },
  });
}

