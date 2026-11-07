import { isDistributor } from "@/lib/vendor/roles";

type ConnectorMetadata = {
  connector?: boolean;
};

/**
 * @deprecated Prefer `isDistributor` from `@/lib/vendor/roles`.
 * True when the user has distributor access (legacy `connector: true` or `vendorRole`).
 */
export function isConnector(
  publicMetadata: ConnectorMetadata | null | undefined,
): boolean {
  return isDistributor(publicMetadata);
}
