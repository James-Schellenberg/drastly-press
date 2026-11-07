import { clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { createAttribution, linkRetailAccountClerkUser } from "@/lib/db/vendor-pipeline";
import { grantRetailerClerkAccess, getClerkUserByEmail } from "@/lib/clerk/vendor-access";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";

type PatchBody = {
  action?: "link_retailer" | "attribute";
  clerkUserId?: string;
  retailerEmail?: string;
  distributorUserId?: string;
  commissionRate?: number;
  sourceIntroId?: string;
};

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireStudioAdmin();
  if ("error" in auth) return auth.error;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not connected." },
      { status: 503 },
    );
  }

  const { id: retailAccountId } = await context.params;
  let body: PatchBody;
  try {
    body = (await request.json()) as PatchBody;
  } catch {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  if (body.action === "link_retailer") {
    let clerkUserId = body.clerkUserId?.trim();
    let publicMetadata: Record<string, unknown> = {};

    if (!clerkUserId && body.retailerEmail?.trim()) {
      const clerkUser = await getClerkUserByEmail(body.retailerEmail.trim());
      clerkUserId = clerkUser?.id;
      publicMetadata = (clerkUser?.publicMetadata ?? {}) as Record<string, unknown>;
    } else if (clerkUserId) {
      const client = await clerkClient();
      const clerkUser = await client.users.getUser(clerkUserId);
      publicMetadata = (clerkUser.publicMetadata ?? {}) as Record<string, unknown>;
    }

    if (!clerkUserId) {
      return NextResponse.json(
        { error: "Retailer Clerk user not found." },
        { status: 400 },
      );
    }

    const linked = await linkRetailAccountClerkUser({
      retailAccountId,
      clerkUserId,
    });

    if (!linked) {
      return NextResponse.json({ error: "Could not link account." }, { status: 400 });
    }

    await grantRetailerClerkAccess({
      clerkUserId,
      retailAccountId,
      existingPublicMetadata: publicMetadata,
    });

    return NextResponse.json({ ok: true, clerkUserId, retailAccountId });
  }

  if (body.action === "attribute" && body.distributorUserId) {
    const ok = await createAttribution({
      retailAccountId,
      distributorUserId: body.distributorUserId,
      commissionRate: body.commissionRate,
      sourceIntroId: body.sourceIntroId,
    });

    if (!ok) {
      return NextResponse.json({ error: "Could not attribute distributor." }, { status: 400 });
    }

    return NextResponse.json({ ok: true, retailAccountId });
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}
