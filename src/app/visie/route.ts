import { readFile } from "node:fs/promises";
import path from "node:path";
import { requireRole } from "@/lib/auth";

// Visie op FP&P (partneroverleg 10 december 2026). Alleen voor partners.
export const dynamic = "force-dynamic";

export async function GET() {
  await requireRole("partner");
  const html = await readFile(path.join(process.cwd(), "src/content/visie/index.html"), "utf8");
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
