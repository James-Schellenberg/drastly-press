import { NextResponse } from "next/server";
import { updateConnectorIntroStatus } from "@/lib/db/vendor-pipeline";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";
import type { ConnectorIntroStatus } from "@/types/database";

const STATUSES: ConnectorIntroStatus[] = [
  "submitted",
  "in_conversation",
  "activated",
];

type PatchBody = {
  status?: ConnectorIntroStatus;
  retailAccountId?: string;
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

  const { id } = await context.params;
  let body: PatchBody;
  try {
    body = (await request.json()) as PatchBody;
  } catch {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  if (!body.status || !STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  const ok = await updateConnectorIntroStatus({
    introId: id,
    status: body.status,
    retailAccountId: body.retailAccountId,
  });

  if (!ok) {
    return NextResponse.json({ error: "Could not update intro." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
