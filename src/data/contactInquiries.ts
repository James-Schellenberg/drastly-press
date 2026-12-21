export const contactInquiryTopics = {
  general: {
    id: "general",
    label: "General inquiry",
  },
  press: {
    id: "press",
    label: "Drastly Press consulting / hybrid publishing",
  },
  collaborations: {
    id: "collaborations",
    label: "Studio collaborations",
  },
  retail: {
    id: "retail",
    label: "Retail inquiries",
  },
  distributor: {
    id: "distributor",
    label: "Distributor application",
  },
  media: {
    id: "media",
    label: "Press / media kit",
  },
  events: {
    id: "events",
    label: "Events",
  },
  fulfillment_issue: {
    id: "fulfillment_issue",
    label: "Fulfillment issue (warehouse)",
  },
} as const;

export type ContactInquiryTopicId = keyof typeof contactInquiryTopics;

export const contactInquiryOptions = Object.values(contactInquiryTopics);

/** Topics shown on the public drop. Trade and warehouse topics stay in the data for later. */
export const publicContactTopicIds = [
  "general",
  "events",
  "media",
] as const satisfies readonly ContactInquiryTopicId[];

export const publicContactInquiryOptions = publicContactTopicIds.map(
  (id) => contactInquiryTopics[id],
);

const topicIds = new Set<string>(Object.keys(contactInquiryTopics));

export function resolveContactTopic(
  raw: string | undefined,
): ContactInquiryTopicId {
  if (raw && topicIds.has(raw)) {
    return raw as ContactInquiryTopicId;
  }
  return "general";
}

export function contactHref(topic?: ContactInquiryTopicId): string {
  if (!topic || topic === "general") {
    return "/contact";
  }
  return `/contact?topic=${topic}`;
}
