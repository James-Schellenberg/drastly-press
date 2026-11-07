import type {
  FulfillmentPackingProfile,
  FulfillmentQueueItem,
} from "@/types/database";

export function splitFulfillmentQueue(items: FulfillmentQueueItem[]): {
  pending: FulfillmentQueueItem[];
  completed: FulfillmentQueueItem[];
} {
  const pending: FulfillmentQueueItem[] = [];
  const completed: FulfillmentQueueItem[] = [];

  for (const item of items) {
    if (item.fulfillment_status === "shipped") {
      completed.push(item);
    } else if (item.fulfillment_status === "pending") {
      pending.push(item);
    }
  }

  return { pending, completed };
}

export const PACKING_INSTRUCTIONS_PLACEHOLDER: Record<
  FulfillmentPackingProfile,
  string
> = {
  retail: "Retail packing instructions will appear here once SOPs are published.",
  wholesale:
    "Wholesale packing instructions will appear here once trade SOPs are published.",
};
