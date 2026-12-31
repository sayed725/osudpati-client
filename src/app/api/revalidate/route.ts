import { env } from "@/env";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

type RevalidateBody = {
  tags?: string[];
  paths?: string[];
  secret?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as RevalidateBody;
    const headerSecret = request.headers.get("x-revalidate-secret");
    const providedSecret = headerSecret || body.secret;

    const configuredSecret = env.REVALIDATE_SECRET;
    if (configuredSecret && providedSecret !== configuredSecret) {
      return NextResponse.json(
        { revalidated: false, message: "Invalid revalidation secret" },
        { status: 401 },
      );
    }

    const tags = Array.isArray(body.tags)
      ? body.tags.filter((t): t is string => typeof t === "string" && t.length > 0)
      : [];
    const paths = Array.isArray(body.paths)
      ? body.paths.filter((p): p is string => typeof p === "string" && p.length > 0)
      : [];

    if (tags.length === 0 && paths.length === 0) {
      return NextResponse.json(
        { revalidated: false, message: "Provide at least one tag or path" },
        { status: 400 },
      );
    }

    for (const tag of tags) {
      revalidateTag(tag, { expire: 0 });
    }

    for (const path of paths) {
      revalidatePath(path);
    }

    return NextResponse.json({
      revalidated: true,
      tags,
      paths,
      now: Date.now(),
    });
  } catch (error) {
    console.error("Revalidation error:", error);
    return NextResponse.json(
      { revalidated: false, message: "Failed to revalidate" },
      { status: 500 },
    );
  }
}
