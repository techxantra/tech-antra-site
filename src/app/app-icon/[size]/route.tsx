import { ImageResponse } from "next/og";
import { AppIcon } from "@/lib/app-icon";

const SIZES = [192, 512];

export function generateStaticParams() {
  return SIZES.map((s) => ({ size: String(s) }));
}

/** PNG app icons for Android home screens (referenced by the web manifest). */
export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  const n = Number((await params).size);
  if (!SIZES.includes(n)) return new Response("Not found", { status: 404 });
  return new ImageResponse(<AppIcon size={n} />, { width: n, height: n });
}
