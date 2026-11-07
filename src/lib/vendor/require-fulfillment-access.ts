import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { canAccessFulfillment } from "@/lib/vendor/is-fulfillment-partner";
import { isStudioAdmin } from "@/lib/vendor/is-studio-admin";

export async function requireFulfillmentAccess() {
  const { userId } = await auth();
  if (!userId) {
    return {
      error: NextResponse.json({ error: "Sign in required." }, { status: 401 }),
    };
  }

  const clerkUser = await currentUser();
  if (!clerkUser) {
    return {
      error: NextResponse.json({ error: "Sign in required." }, { status: 401 }),
    };
  }

  const studioAdmin = isStudioAdmin(clerkUser.publicMetadata);
  if (!canAccessFulfillment(clerkUser.publicMetadata, { studioAdmin })) {
    return {
      error: NextResponse.json(
        { error: "Fulfillment access required." },
        { status: 403 },
      ),
    };
  }

  return { clerkUser, studioAdmin };
}
