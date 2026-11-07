export type DeskTier = "free" | "reader" | "patron";

export type DbUser = {
  id: string;
  clerk_user_id: string;
  email: string;
  display_name: string | null;
  desk_tier: DeskTier;
  stripe_customer_id: string | null;
  created_at: string;
  updated_at: string;
};

export type DbEmailPreferences = {
  user_id: string;
  desk_writing: boolean;
  drop_alerts: boolean;
  updated_at: string;
};

export type DbOrder = {
  id: string;
  user_id: string | null;
  stripe_payment_intent_id: string | null;
  stripe_checkout_session_id: string | null;
  status: string;
  currency: string;
  total_cents: number;
  items: unknown[];
  created_at: string;
};

export type DbSubscription = {
  id: string;
  user_id: string;
  stripe_subscription_id: string;
  tier: "reader" | "patron";
  status: string;
  current_period_end: string | null;
  created_at: string;
  updated_at: string;
};

export type AccountProfile = {
  user: DbUser;
  emailPreferences: DbEmailPreferences;
  orders: DbOrder[];
  subscription: DbSubscription | null;
};

export type ConnectorIntroStatus =
  | "submitted"
  | "in_conversation"
  | "activated";

export type ConnectorIntro = {
  id: string;
  shop_name: string;
  city: string;
  contact_name: string | null;
  contact_email: string | null;
  notes: string | null;
  status: ConnectorIntroStatus;
  retail_account_id: string | null;
  created_at: string;
};

export type ConnectorIntroAdmin = ConnectorIntro & {
  distributor_user_id: string;
  distributor_name: string | null;
  distributor_email: string;
};

export type ContactInquiryPipelineStatus = "open" | "approved" | "declined";

export type RetailContactInquiry = {
  id: string;
  name: string;
  email: string;
  organization: string | null;
  message: string;
  topic: string;
  pipeline_status: ContactInquiryPipelineStatus;
  retail_account_id: string | null;
  created_at: string;
  reviewed_at: string | null;
};

export type RevenueSummary = {
  retail_month_cents: number;
  retail_total_cents: number;
  wholesale_month_cents: number;
  wholesale_total_cents: number;
  commissions_due_cents: number;
  commissions_paid_cents: number;
};

export type AdminInboxKind =
  | "retail_inquiry"
  | "distributor_application"
  | "contact_general"
  | "contact_press"
  | "contact_collaborations"
  | "contact_fulfillment_issue"
  | "contact_support"
  | "link_account"
  | "payout"
  | "intro";

export type DeskSummary = {
  reader_count: number;
  patron_count: number;
  new_members_month: number;
  total_members: number;
};

export type AdminInboxItem = {
  id: string;
  kind: AdminInboxKind;
  title: string;
  detail: string;
  created_at: string;
  entity_id: string;
};

export type RetailAccountStatus =
  | "pending"
  | "approved"
  | "active"
  | "inactive";

export type RetailAccount = {
  id: string;
  business_name: string;
  city: string | null;
  clerk_user_id: string | null;
  contact_email: string | null;
  status: RetailAccountStatus;
  contact_inquiry_id: string | null;
  source_intro_id: string | null;
  created_at: string;
};

export type RetailAccountAdmin = RetailAccount & {
  distributor_name: string | null;
  commission_rate: number | null;
  month_accrued_cents: number;
  total_accrued_cents: number;
};

export type WholesaleOrderStatus =
  | "pending"
  | "confirmed"
  | "fulfilled"
  | "cancelled";

export type WholesaleOrder = {
  id: string;
  retail_account_id: string;
  order_ref: string;
  total_cents: number;
  ordered_at: string;
  status: WholesaleOrderStatus;
  created_at: string;
};

export type DistributorCommissionStatus = "accrued" | "paid";

export type DistributorCommission = {
  id: string;
  distributor_user_id: string;
  retail_account_id: string;
  wholesale_order_id: string | null;
  period_month: string;
  amount_cents: number;
  status: DistributorCommissionStatus;
  created_at: string;
};

export type DistributorAttributedAccount = {
  retail_account_id: string;
  business_name: string;
  city: string | null;
  commission_rate: number;
  attributed_at: string;
  month_accrued_cents: number;
  total_accrued_cents: number;
  paid_cents: number;
};

export type PayoutBatch = {
  id: string;
  period_month: string;
  total_cents: number;
  commission_count: number;
  notes: string | null;
  created_at: string;
};

export type PipelineSummary = {
  open_inquiries: number;
  open_intros: number;
  active_retail_accounts: number;
  accrued_cents: number;
  paid_cents: number;
};

export type FulfillmentChannel = "retail" | "wholesale";

export type FulfillmentPackingProfile = "retail" | "wholesale";

export type FulfillmentStatus = "pending" | "shipped" | "cancelled";

export type FulfillmentShippingAddress = {
  name?: string;
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
};

export type FulfillmentLineItem = {
  sku?: string;
  title?: string;
  quantity?: number;
};

export type FulfillmentOrder = {
  id: string;
  channel: FulfillmentChannel;
  order_ref: string;
  total_cents: number;
  line_items: FulfillmentLineItem[];
  shipping_address: FulfillmentShippingAddress | null;
  packing_profile: FulfillmentPackingProfile;
  packing_instructions_id: string | null;
  fulfillment_status: FulfillmentStatus;
  shipped_at: string | null;
  ordered_at: string;
};

export type FulfillmentQueueItem = FulfillmentOrder;
