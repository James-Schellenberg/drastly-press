import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { isStudioAdmin } from "@/lib/vendor/is-studio-admin";

export async function requireStudioAdmin() {
  const { userId } = await auth();
  if (!userId) {
    return {
      error: NextResponse.json({ error: "Sign in required." }, { status: 401 }),
    };
  }

  const clerkUser = await currentUser();
  if (!clerkUser || !isStudioAdmin(clerkUser.publicMetadata)) {
    return {
      error: NextResponse.json({ error: "Studio admin access required." }, { status: 403 }),
    };
  }

  return { clerkUser };
}
