import { clerkClient } from "@clerk/nextjs/server";
import type { VendorRole } from "@/lib/vendor/roles";

type GrantRetailerInput = {
  clerkUserId: string;
  retailAccountId: string;
  existingPublicMetadata?: Record<string, unknown>;
};

export async function grantRetailerClerkAccess({
  clerkUserId,
  retailAccountId,
  existingPublicMetadata = {},
}: GrantRetailerInput): Promise<boolean> {
  try {
    const client = await clerkClient();
    const roles = new Set<string>();

    if (existingPublicMetadata.vendorRole === "both") {
      roles.add("distributor");
      roles.add("retailer");
    } else if (existingPublicMetadata.vendorRole === "distributor") {
      roles.add("distributor");
      roles.add("retailer");
    } else if (Array.isArray(existingPublicMetadata.vendorRoles)) {
      for (const role of existingPublicMetadata.vendorRoles) {
        if (role === "distributor" || role === "retailer") roles.add(String(role));
      }
      roles.add("retailer");
    } else if (existingPublicMetadata.connector === true) {
      roles.add("distributor");
      roles.add("retailer");
    } else {
      roles.add("retailer");
    }

    const vendorRole: VendorRole | "both" =
      roles.has("distributor") && roles.has("retailer")
        ? "both"
        : "retailer";

    await client.users.updateUserMetadata(clerkUserId, {
      publicMetadata: {
        ...existingPublicMetadata,
        vendorRole,
        retail_account_id: retailAccountId,
      },
    });

    return true;
  } catch {
    return false;
  }
}

export async function grantDistributorClerkAccess(
  clerkUserId: string,
  existingPublicMetadata: Record<string, unknown> = {},
): Promise<boolean> {
  try {
    const client = await clerkClient();
    const hasRetailer =
      existingPublicMetadata.vendorRole === "retailer" ||
      existingPublicMetadata.vendorRole === "both" ||
      (Array.isArray(existingPublicMetadata.vendorRoles) &&
        existingPublicMetadata.vendorRoles.includes("retailer"));

    await client.users.updateUserMetadata(clerkUserId, {
      publicMetadata: {
        ...existingPublicMetadata,
        vendorRole: hasRetailer ? "both" : "distributor",
        connector: true,
      },
    });

    return true;
  } catch {
    return false;
  }
}

export async function grantFulfillmentClerkAccess(
  clerkUserId: string,
  existingPublicMetadata: Record<string, unknown> = {},
): Promise<boolean> {
  try {
    const client = await clerkClient();
    await client.users.updateUserMetadata(clerkUserId, {
      publicMetadata: {
        ...existingPublicMetadata,
        fulfillmentPartner: true,
      },
    });

    return true;
  } catch {
    return false;
  }
}

export async function getClerkUserByEmail(email: string) {
  try {
    const client = await clerkClient();
    const { data } = await client.users.getUserList({
      emailAddress: [email],
      limit: 1,
    });
    return data[0] ?? null;
  } catch {
    return null;
  }
}
