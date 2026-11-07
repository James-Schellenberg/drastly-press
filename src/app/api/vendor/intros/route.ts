import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { ensureUserRecord } from "@/lib/db/ensure-user";
import { getConnectorIntros } from "@/lib/db/get-connector-intros";
import { insertConnectorIntro } from "@/lib/db/insert-connector-intro";
import { isDistributor } from "@/lib/vendor/roles";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type IntroPayload = {
  shopName?: string;
  city?: string;
  contactName?: string;
  contactEmail?: string;
  notes?: string;
};

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const clerkUser = await currentUser();
  if (!clerkUser || !isDistributor(clerkUser.publicMetadata)) {
    return NextResponse.json({ error: "Distributor access required." }, { status: 403 });
  }

  const dbUser = await ensureUserRecord(clerkUser);
  if (!dbUser) {
    return NextResponse.json(
      {
        error:
          "Database not connected. Add DATABASE_URL to load your intros.",
      },
      { status: 503 },
    );
  }

  const intros = await getConnectorIntros(dbUser.id);
  if (!intros) {
    return NextResponse.json(
      { error: "Could not load intros." },
      { status: 503 },
    );
  }

  return NextResponse.json({ intros });
}

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const clerkUser = await currentUser();
  if (!clerkUser || !isDistributor(clerkUser.publicMetadata)) {
    return NextResponse.json({ error: "Distributor access required." }, { status: 403 });
  }

  let body: IntroPayload;
  try {
    body = (await request.json()) as IntroPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const shopName = body.shopName?.trim() ?? "";
  const city = body.city?.trim() ?? "";
  const contactName = body.contactName?.trim();
  const contactEmail = body.contactEmail?.trim();
  const notes = body.notes?.trim();

  if (!shopName || shopName.length > 160) {
    return NextResponse.json(
      { error: "Please enter the shop name." },
      { status: 400 },
    );
  }

  if (!city || city.length > 120) {
    return NextResponse.json({ error: "Please enter the city." }, { status: 400 });
  }

  if (contactName && contactName.length > 120) {
    return NextResponse.json({ error: "Contact name is too long." }, { status: 400 });
  }

  if (contactEmail && (!EMAIL_RE.test(contactEmail) || contactEmail.length > 254)) {
    return NextResponse.json(
      { error: "Please enter a valid contact email." },
      { status: 400 },
    );
  }

  if (notes && notes.length > 2000) {
    return NextResponse.json({ error: "Notes are too long." }, { status: 400 });
  }

  const dbUser = await ensureUserRecord(clerkUser);
  if (!dbUser) {
    return NextResponse.json(
      {
        error:
          "Database not connected. Add DATABASE_URL to submit intros.",
      },
      { status: 503 },
    );
  }

  const result = await insertConnectorIntro({
    userId: dbUser.id,
    shopName,
    city,
    contactName,
    contactEmail,
    notes,
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        error:
          "Intro form is not connected yet. Write to press@drastly.com directly.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true, id: result.id });
}
