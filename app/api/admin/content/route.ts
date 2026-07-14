import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { requestIsAdmin } from "../../../lib/admin-auth";
import { getSiteContent, saveSiteContent } from "../../../lib/site-content";

export async function GET(request: NextRequest) {
  if (!requestIsAdmin(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await getSiteContent());
}

export async function PUT(request: NextRequest) {
  if (!requestIsAdmin(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const saved = await saveSiteContent(await request.json());
    revalidatePath("/");
    revalidatePath("/gallery");
    return NextResponse.json(saved);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save content." }, { status: 500 });
  }
}
