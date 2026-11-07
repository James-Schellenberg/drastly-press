import { NextResponse } from "next/server";
import { approveDistributorApplication } from "@/lib/db/vendor-pipeline";
import {
  getClerkUserByEmail,
  grantDistributorClerkAccess,
} from "@/lib/clerk/vendor-access";
import { getSql } from "@/lib/db/sql";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";

export async function POST(
  _request: Request,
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

  const { id } = await context.params;
  const result = await approveDistributorApplication(id);

  if (!result.ok) {
    return NextResponse.json({ error: result.reason }, { status: 400 });
  }

  const sql = getSql();
  if (sql) {
    const rows = await sql`
      select email from public.contact_inquiries where id = ${id} limit 1
    `;
    const email = rows[0]?.email ? String(rows[0].email) : null;
    if (email) {
      const clerkUser = await getClerkUserByEmail(email);
      if (clerkUser) {
        await grantDistributorClerkAccess(
          clerkUser.id,
          (clerkUser.publicMetadata ?? {}) as Record<string, unknown>,
        );
        return NextResponse.json({ ok: true, clerkLinked: true });
      }
    }
  }

  return NextResponse.json({
    ok: true,
    clerkLinked: false,
    note: "Approved. Applicant must sign up on the site, then grant distributor access in Clerk if not auto-linked.",
  });
}
