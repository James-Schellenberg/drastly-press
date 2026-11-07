export type VendorRole = "distributor" | "retailer";

type VendorMetadata = {
  /** @deprecated Legacy flag — still grants distributor access. */
  connector?: boolean;
  vendorRole?: "distributor" | "retailer" | "both";
  vendorRoles?: string[];
  /** Clerk publicMetadata link to a retail_accounts row after approval. */
  retail_account_id?: string;
};

function addRole(roles: Set<VendorRole>, value: string | undefined) {
  if (value === "distributor" || value === "retailer") {
    roles.add(value);
  }
}

/** Parse Clerk publicMetadata into distinct vendor roles (backward compatible). */
export function parseVendorRoles(
  publicMetadata: VendorMetadata | null | undefined,
): VendorRole[] {
  const roles = new Set<VendorRole>();

  if (publicMetadata?.connector === true) {
    roles.add("distributor");
  }

  const vendorRole = publicMetadata?.vendorRole;
  if (vendorRole === "both") {
    roles.add("distributor");
    roles.add("retailer");
  } else {
    addRole(roles, vendorRole);
  }

  if (Array.isArray(publicMetadata?.vendorRoles)) {
    for (const role of publicMetadata.vendorRoles) {
      addRole(roles, role);
    }
  }

  return [...roles];
}

export function hasVendorRole(
  publicMetadata: VendorMetadata | null | undefined,
  role: VendorRole,
): boolean {
  return parseVendorRoles(publicMetadata).includes(role);
}

export function isDistributor(
  publicMetadata: VendorMetadata | null | undefined,
): boolean {
  return hasVendorRole(publicMetadata, "distributor");
}

export function isRetailer(
  publicMetadata: VendorMetadata | null | undefined,
): boolean {
  return hasVendorRole(publicMetadata, "retailer");
}

export function hasAnyVendorRole(
  publicMetadata: VendorMetadata | null | undefined,
): boolean {
  return parseVendorRoles(publicMetadata).length > 0;
}

export function getRetailAccountIdFromMetadata(
  publicMetadata: VendorMetadata | null | undefined,
): string | null {
  const id = publicMetadata?.retail_account_id?.trim();
  return id || null;
}
