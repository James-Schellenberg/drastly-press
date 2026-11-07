type FulfillmentMetadata = {
  /** Warehouse partner flag — grants access to the fulfillment view. */
  fulfillmentPartner?: boolean;
};

export function isFulfillmentPartner(
  publicMetadata: FulfillmentMetadata | null | undefined,
): boolean {
  return publicMetadata?.fulfillmentPartner === true;
}

export function canAccessFulfillment(
  publicMetadata: FulfillmentMetadata | null | undefined,
  options: { studioAdmin?: boolean } = {},
): boolean {
  return options.studioAdmin === true || isFulfillmentPartner(publicMetadata);
}
