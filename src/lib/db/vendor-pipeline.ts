import type { ContactInquiryTopicId } from "@/data/contactInquiries";
import { getSql } from "@/lib/db/sql";

/** Contact topics that surface in the admin inbox (excludes media & events for now). */
export const ADMIN_INBOX_CONTACT_TOPICS = [
  "general",
  "press",
  "collaborations",
  "retail",
  "distributor",
  "fulfillment_issue",
] as const satisfies readonly ContactInquiryTopicId[];

export type AdminInboxContactTopic = (typeof ADMIN_INBOX_CONTACT_TOPICS)[number];
import type {
  ConnectorIntroAdmin,
  ConnectorIntroStatus,
  PayoutBatch,
  PipelineSummary,
  RetailAccount,
  RetailAccountAdmin,
  RetailAccountStatus,
  RetailContactInquiry,
  RevenueSummary,
  AdminInboxItem,
  DeskSummary,
  WholesaleOrder,
  WholesaleOrderStatus,
} from "@/types/database";

function monthStart(date = new Date()): string {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1));
  return d.toISOString().slice(0, 10);
}

export async function getPipelineSummary(): Promise<PipelineSummary | null> {
  const sql = getSql();
  if (!sql) return null;

  const rows = await sql`
    select
      (select count(*)::int from public.contact_inquiries
        where topic = 'retail' and pipeline_status = 'open') as open_inquiries,
      (select count(*)::int from public.connector_intros
        where status in ('submitted', 'in_conversation')) as open_intros,
      (select count(*)::int from public.retail_accounts
        where status in ('approved', 'active')) as active_retail_accounts,
      coalesce((select sum(amount_cents)::int from public.distributor_commissions
        where status = 'accrued'), 0) as accrued_cents,
      coalesce((select sum(amount_cents)::int from public.distributor_commissions
        where status = 'paid'), 0) as paid_cents
  `;

  return rows[0] as PipelineSummary;
}

export async function getContactInquiries(
  topic?: AdminInboxContactTopic,
): Promise<RetailContactInquiry[] | null> {
  const sql = getSql();
  if (!sql) return null;

  const rows = topic
    ? await sql`
        select
          id,
          name,
          email,
          organization,
          message,
          topic,
          pipeline_status,
          retail_account_id,
          created_at,
          reviewed_at
        from public.contact_inquiries
        where topic = ${topic}
        order by created_at desc
        limit 100
      `
    : await sql`
        select
          id,
          name,
          email,
          organization,
          message,
          topic,
          pipeline_status,
          retail_account_id,
          created_at,
          reviewed_at
        from public.contact_inquiries
        where topic in ('general', 'press', 'collaborations', 'retail', 'distributor', 'fulfillment_issue')
        order by created_at desc
        limit 100
      `;

  return rows as RetailContactInquiry[];
}

/** @deprecated use getContactInquiries('retail') */
export async function getRetailContactInquiries(): Promise<
  RetailContactInquiry[] | null
> {
  return getContactInquiries("retail");
}

export async function getConnectorIntrosAdmin(): Promise<
  ConnectorIntroAdmin[] | null
> {
  const sql = getSql();
  if (!sql) return null;

  const rows = await sql`
    select
      ci.id,
      ci.shop_name,
      ci.city,
      ci.contact_name,
      ci.contact_email,
      ci.notes,
      ci.status,
      ci.retail_account_id,
      ci.created_at,
      ci.user_id as distributor_user_id,
      u.display_name as distributor_name,
      u.email as distributor_email
    from public.connector_intros ci
    inner join public.users u on u.id = ci.user_id
    order by ci.created_at desc
    limit 100
  `;

  return rows as ConnectorIntroAdmin[];
}

export async function getRetailAccountsAdmin(): Promise<
  RetailAccountAdmin[] | null
> {
  const sql = getSql();
  if (!sql) return null;

  const rows = await sql`
    select
      ra.id,
      ra.business_name,
      ra.city,
      ra.clerk_user_id,
      ra.contact_email,
      ra.status,
      ra.contact_inquiry_id,
      ra.source_intro_id,
      ra.created_at,
      u.display_name as distributor_name,
      raa.commission_rate,
      coalesce(sum(dc.amount_cents) filter (
        where dc.period_month = date_trunc('month', current_date)::date
          and dc.status = 'accrued'
      ), 0) as month_accrued_cents,
      coalesce(sum(dc.amount_cents) filter (where dc.status = 'accrued'), 0) as total_accrued_cents
    from public.retail_accounts ra
    left join public.retail_account_attributions raa
      on raa.retail_account_id = ra.id and raa.active = true
    left join public.users u on u.id = raa.distributor_user_id
    left join public.distributor_commissions dc
      on dc.retail_account_id = ra.id
    group by
      ra.id,
      ra.business_name,
      ra.city,
      ra.clerk_user_id,
      ra.contact_email,
      ra.status,
      ra.contact_inquiry_id,
      ra.source_intro_id,
      ra.created_at,
      u.display_name,
      raa.commission_rate
    order by ra.created_at desc
    limit 100
  `;

  return (rows as Array<Record<string, unknown>>).map((row) => ({
    id: String(row.id),
    business_name: String(row.business_name),
    city: row.city ? String(row.city) : null,
    clerk_user_id: row.clerk_user_id ? String(row.clerk_user_id) : null,
    contact_email: row.contact_email ? String(row.contact_email) : null,
    status: row.status as RetailAccountStatus,
    contact_inquiry_id: row.contact_inquiry_id
      ? String(row.contact_inquiry_id)
      : null,
    source_intro_id: row.source_intro_id ? String(row.source_intro_id) : null,
    created_at: String(row.created_at),
    distributor_name: row.distributor_name ? String(row.distributor_name) : null,
    commission_rate:
      row.commission_rate != null ? Number(row.commission_rate) : null,
    month_accrued_cents: Number(row.month_accrued_cents ?? 0),
    total_accrued_cents: Number(row.total_accrued_cents ?? 0),
  }));
}

export async function getDistributorsList(): Promise<
  Array<{ id: string; display_name: string | null; email: string }> | null
> {
  const sql = getSql();
  if (!sql) return null;

  const rows = await sql`
    select distinct u.id, u.display_name, u.email
    from public.users u
    inner join public.connector_intros ci on ci.user_id = u.id
    order by u.display_name nulls last, u.email
  `;

  return rows as Array<{ id: string; display_name: string | null; email: string }>;
}

type CreateRetailAccountInput = {
  businessName: string;
  city?: string;
  contactEmail?: string;
  status?: RetailAccountStatus;
  contactInquiryId?: string;
  sourceIntroId?: string;
};

export async function createRetailAccount(
  input: CreateRetailAccountInput,
): Promise<{ ok: true; account: RetailAccount } | { ok: false }> {
  const sql = getSql();
  if (!sql) return { ok: false };

  const rows = await sql`
    insert into public.retail_accounts (
      business_name,
      city,
      contact_email,
      status,
      contact_inquiry_id,
      source_intro_id
    )
    values (
      ${input.businessName},
      ${input.city ?? null},
      ${input.contactEmail ?? null},
      ${input.status ?? "approved"},
      ${input.contactInquiryId ?? null},
      ${input.sourceIntroId ?? null}
    )
    returning
      id,
      business_name,
      city,
      clerk_user_id,
      contact_email,
      status,
      contact_inquiry_id,
      source_intro_id,
      created_at
  `;

  const row = rows[0] as RetailAccount;
  return { ok: true, account: row };
}

export async function approveRetailInquiry(options: {
  inquiryId: string;
  businessName: string;
  city?: string;
  sourceIntroId?: string;
  distributorUserId?: string;
  commissionRate?: number;
}): Promise<
  | { ok: true; retailAccountId: string }
  | { ok: false; reason: string }
> {
  const sql = getSql();
  if (!sql) return { ok: false, reason: "no_database" };

  const inquiryRows = await sql`
    select id, email, organization, pipeline_status
    from public.contact_inquiries
    where id = ${options.inquiryId} and topic = 'retail'
    limit 1
  `;

  const inquiry = inquiryRows[0] as
    | {
        id: string;
        email: string;
        organization: string | null;
        pipeline_status: string;
      }
    | undefined;

  if (!inquiry) return { ok: false, reason: "inquiry_not_found" };
  if (inquiry.pipeline_status !== "open") {
    return { ok: false, reason: "inquiry_already_processed" };
  }

  const created = await createRetailAccount({
    businessName: options.businessName,
    city: options.city,
    contactEmail: inquiry.email,
    status: "approved",
    contactInquiryId: inquiry.id,
    sourceIntroId: options.sourceIntroId,
  });

  if (!created.ok) return { ok: false, reason: "create_failed" };

  const retailAccountId = created.account.id;

  await sql`
    update public.contact_inquiries
    set
      pipeline_status = 'approved',
      retail_account_id = ${retailAccountId},
      reviewed_at = now()
    where id = ${options.inquiryId}
  `;

  if (options.sourceIntroId) {
    await sql`
      update public.connector_intros
      set
        status = 'activated',
        retail_account_id = ${retailAccountId}
      where id = ${options.sourceIntroId}
    `;
  }

  if (options.distributorUserId) {
    await deactivateAttributions(retailAccountId);
    await sql`
      insert into public.retail_account_attributions (
        retail_account_id,
        distributor_user_id,
        commission_rate,
        active
      )
      values (
        ${retailAccountId},
        ${options.distributorUserId},
        ${options.commissionRate ?? 0.1},
        true
      )
    `;
  }

  return { ok: true, retailAccountId };
}

export async function declineContactInquiry(
  inquiryId: string,
): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  const rows = await sql`
    update public.contact_inquiries
    set pipeline_status = 'declined', reviewed_at = now()
    where id = ${inquiryId}
      and topic in ('general', 'press', 'collaborations', 'retail', 'distributor', 'fulfillment_issue')
      and pipeline_status = 'open'
    returning id
  `;

  return rows.length > 0;
}

/** @deprecated use declineContactInquiry */
export async function declineRetailInquiry(
  inquiryId: string,
): Promise<boolean> {
  return declineContactInquiry(inquiryId);
}

export async function approveDistributorApplication(
  inquiryId: string,
): Promise<
  | { ok: true; clerkLinked: boolean }
  | { ok: false; reason: string }
> {
  const sql = getSql();
  if (!sql) return { ok: false, reason: "no_database" };

  const inquiryRows = await sql`
    select id, email, pipeline_status, topic
    from public.contact_inquiries
    where id = ${inquiryId} and topic = 'distributor'
    limit 1
  `;

  const inquiry = inquiryRows[0] as
    | { id: string; email: string; pipeline_status: string; topic: string }
    | undefined;

  if (!inquiry) return { ok: false, reason: "application_not_found" };
  if (inquiry.pipeline_status !== "open") {
    return { ok: false, reason: "application_already_processed" };
  }

  await sql`
    update public.contact_inquiries
    set pipeline_status = 'approved', reviewed_at = now()
    where id = ${inquiryId}
  `;

  return { ok: true, clerkLinked: false };
}

export async function getRevenueSummary(): Promise<RevenueSummary | null> {
  const sql = getSql();
  if (!sql) return null;

  const rows = await sql`
    select
      coalesce((
        select sum(total_cents)::int from public.orders
        where created_at >= date_trunc('month', current_date)
          and status not in ('pending', 'cancelled')
      ), 0) as retail_month_cents,
      coalesce((
        select sum(total_cents)::int from public.orders
        where status not in ('pending', 'cancelled')
      ), 0) as retail_total_cents,
      coalesce((
        select sum(total_cents)::int from public.wholesale_orders
        where ordered_at >= date_trunc('month', current_date)
          and status in ('confirmed', 'fulfilled')
      ), 0) as wholesale_month_cents,
      coalesce((
        select sum(total_cents)::int from public.wholesale_orders
        where status in ('confirmed', 'fulfilled')
      ), 0) as wholesale_total_cents,
      coalesce((
        select sum(amount_cents)::int from public.distributor_commissions
        where status = 'accrued'
      ), 0) as commissions_due_cents,
      coalesce((
        select sum(amount_cents)::int from public.distributor_commissions
        where status = 'paid'
      ), 0) as commissions_paid_cents
  `;

  return rows[0] as RevenueSummary;
}

export async function getDeskSummary(): Promise<DeskSummary | null> {
  const sql = getSql();
  if (!sql) return null;

  const rows = await sql`
    select
      count(*) filter (where desk_tier = 'reader')::int as reader_count,
      count(*) filter (where desk_tier = 'patron')::int as patron_count,
      count(*) filter (
        where desk_tier in ('reader', 'patron')
          and created_at >= date_trunc('month', current_date)
      )::int as new_members_month,
      count(*) filter (where desk_tier in ('reader', 'patron'))::int as total_members
    from public.users
  `;

  return rows[0] as DeskSummary;
}

type PipelineInboxInput = {
  summary: PipelineSummary | null;
  retailInquiries: RetailContactInquiry[];
  distributorApplications: RetailContactInquiry[];
  generalInquiries: RetailContactInquiry[];
  pressInquiries: RetailContactInquiry[];
  collaborationInquiries: RetailContactInquiry[];
  fulfillmentIssues: RetailContactInquiry[];
  intros: ConnectorIntroAdmin[];
  accounts: RetailAccountAdmin[];
};

const INBOX_CONTACT_LABELS: Record<string, { kind: AdminInboxItem["kind"]; title: string }> = {
  general: { kind: "contact_general", title: "General inquiry" },
  press: { kind: "contact_press", title: "Press inquiry" },
  collaborations: { kind: "contact_collaborations", title: "Collaboration request" },
  fulfillment_issue: { kind: "contact_fulfillment_issue", title: "Fulfillment issue" },
};

export function buildAdminInbox(data: PipelineInboxInput): AdminInboxItem[] {
  const items: AdminInboxItem[] = [];

  for (const inquiry of [
    ...data.generalInquiries,
    ...data.pressInquiries,
    ...data.collaborationInquiries,
    ...data.fulfillmentIssues,
  ]) {
    if (inquiry.pipeline_status !== "open") continue;
    const meta = INBOX_CONTACT_LABELS[inquiry.topic];
    if (!meta) continue;
    items.push({
      id: `${inquiry.topic}-${inquiry.id}`,
      kind: meta.kind,
      title: meta.title,
      detail: inquiry.organization ?? inquiry.name,
      created_at: inquiry.created_at,
      entity_id: inquiry.id,
    });
  }

  for (const inquiry of data.retailInquiries) {
    if (inquiry.pipeline_status !== "open") continue;
    items.push({
      id: `retail-${inquiry.id}`,
      kind: "retail_inquiry",
      title: "New retail inquiry",
      detail: inquiry.organization ?? inquiry.name,
      created_at: inquiry.created_at,
      entity_id: inquiry.id,
    });
  }

  for (const app of data.distributorApplications) {
    if (app.pipeline_status !== "open") continue;
    items.push({
      id: `distributor-${app.id}`,
      kind: "distributor_application",
      title: "Distributor application",
      detail: app.name,
      created_at: app.created_at,
      entity_id: app.id,
    });
  }

  for (const account of data.accounts) {
    if (account.clerk_user_id) continue;
    items.push({
      id: `link-${account.id}`,
      kind: "link_account",
      title: "Account to link",
      detail: account.business_name,
      created_at: account.created_at,
      entity_id: account.id,
    });
  }

  if ((data.summary?.accrued_cents ?? 0) > 0) {
    items.push({
      id: "payout-due",
      kind: "payout",
      title: "Payout ready",
      detail: `${((data.summary?.accrued_cents ?? 0) / 100).toLocaleString("en-US", { style: "currency", currency: "USD" })} accrued`,
      created_at: new Date().toISOString(),
      entity_id: "payout",
    });
  }

  for (const intro of data.intros) {
    if (intro.status !== "submitted") continue;
    items.push({
      id: `intro-${intro.id}`,
      kind: "intro",
      title: "Intro to review",
      detail: intro.shop_name,
      created_at: intro.created_at,
      entity_id: intro.id,
    });
  }

  return items.sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
}

export async function updateConnectorIntroStatus(options: {
  introId: string;
  status: ConnectorIntroStatus;
  retailAccountId?: string;
}): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  const rows = await sql`
    update public.connector_intros
    set
      status = ${options.status},
      retail_account_id = coalesce(${options.retailAccountId ?? null}, retail_account_id)
    where id = ${options.introId}
    returning id
  `;

  return rows.length > 0;
}

export async function linkRetailAccountClerkUser(options: {
  retailAccountId: string;
  clerkUserId: string;
}): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  const rows = await sql`
    update public.retail_accounts
    set clerk_user_id = ${options.clerkUserId}, status = 'active'
    where id = ${options.retailAccountId}
    returning id
  `;

  return rows.length > 0;
}

async function deactivateAttributions(retailAccountId: string) {
  const sql = getSql();
  if (!sql) return;

  await sql`
    update public.retail_account_attributions
    set active = false
    where retail_account_id = ${retailAccountId} and active = true
  `;
}

export async function createAttribution(options: {
  retailAccountId: string;
  distributorUserId: string;
  commissionRate?: number;
  sourceIntroId?: string;
}): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  await deactivateAttributions(options.retailAccountId);

  const rows = await sql`
    insert into public.retail_account_attributions (
      retail_account_id,
      distributor_user_id,
      commission_rate,
      active
    )
    values (
      ${options.retailAccountId},
      ${options.distributorUserId},
      ${options.commissionRate ?? 0.1},
      true
    )
    returning id
  `;

  if (options.sourceIntroId) {
    await sql`
      update public.connector_intros
      set retail_account_id = ${options.retailAccountId}, status = 'activated'
      where id = ${options.sourceIntroId}
    `;

    await sql`
      update public.retail_accounts
      set source_intro_id = ${options.sourceIntroId}
      where id = ${options.retailAccountId}
    `;
  }

  return rows.length > 0;
}

export async function accrueCommissionForOrder(
  wholesaleOrderId: string,
): Promise<{ ok: true; amountCents: number } | { ok: false }> {
  const sql = getSql();
  if (!sql) return { ok: false };

  const orderRows = await sql`
    select id, retail_account_id, total_cents, ordered_at, status
    from public.wholesale_orders
    where id = ${wholesaleOrderId}
    limit 1
  `;

  const order = orderRows[0] as
    | {
        id: string;
        retail_account_id: string;
        total_cents: number;
        ordered_at: string;
        status: string;
      }
    | undefined;

  if (!order || order.status === "cancelled" || order.status === "pending") {
    return { ok: false };
  }

  const attrRows = await sql`
    select distributor_user_id, commission_rate
    from public.retail_account_attributions
    where retail_account_id = ${order.retail_account_id} and active = true
    limit 1
  `;

  const attr = attrRows[0] as
    | { distributor_user_id: string; commission_rate: string }
    | undefined;

  if (!attr) return { ok: false };

  const amountCents = Math.round(
    order.total_cents * Number(attr.commission_rate),
  );

  if (amountCents <= 0) return { ok: false };

  const periodMonth = monthStart(new Date(order.ordered_at));

  const existing = await sql`
    select id from public.distributor_commissions
    where wholesale_order_id = ${order.id}
    limit 1
  `;

  if (existing.length > 0) {
    return { ok: true, amountCents };
  }

  await sql`
    insert into public.distributor_commissions (
      distributor_user_id,
      retail_account_id,
      wholesale_order_id,
      period_month,
      amount_cents,
      status
    )
    values (
      ${attr.distributor_user_id},
      ${order.retail_account_id},
      ${order.id},
      ${periodMonth}::date,
      ${amountCents},
      'accrued'
    )
  `;

  return { ok: true, amountCents };
}

export async function createWholesaleOrder(input: {
  retailAccountId: string;
  orderRef: string;
  totalCents: number;
  status?: WholesaleOrderStatus;
}): Promise<
  | { ok: true; order: WholesaleOrder; commissionCents: number }
  | { ok: false }
> {
  const sql = getSql();
  if (!sql) return { ok: false };

  const rows = await sql`
    insert into public.wholesale_orders (
      retail_account_id,
      order_ref,
      total_cents,
      status
    )
    values (
      ${input.retailAccountId},
      ${input.orderRef},
      ${input.totalCents},
      ${input.status ?? "confirmed"}
    )
    returning
      id,
      retail_account_id,
      order_ref,
      total_cents,
      ordered_at,
      status,
      created_at
  `;

  const order = rows[0] as WholesaleOrder;
  const accrual = await accrueCommissionForOrder(order.id);

  return {
    ok: true,
    order,
    commissionCents: accrual.ok ? accrual.amountCents : 0,
  };
}

export async function runPayoutBatch(options: {
  periodMonth?: string;
  notes?: string;
}): Promise<{ ok: true; batch: PayoutBatch } | { ok: false }> {
  const sql = getSql();
  if (!sql) return { ok: false };

  const period = options.periodMonth ?? monthStart();

  const pending = await sql`
    select id, amount_cents
    from public.distributor_commissions
    where status = 'accrued' and period_month <= ${period}::date
  `;

  if (pending.length === 0) return { ok: false };

  const totalCents = pending.reduce(
    (sum, row) => sum + Number((row as { amount_cents: number }).amount_cents),
    0,
  );

  const batchRows = await sql`
    insert into public.payout_batches (period_month, total_cents, commission_count, notes)
    values (${period}::date, ${totalCents}, ${pending.length}, ${options.notes ?? null})
    returning id, period_month, total_cents, commission_count, notes, created_at
  `;

  const batch = batchRows[0] as PayoutBatch;

  for (const row of pending) {
    const id = (row as { id: string }).id;
    await sql`
      update public.distributor_commissions
      set status = 'paid', payout_batch_id = ${batch.id}
      where id = ${id}
    `;
  }

  return { ok: true, batch };
}

export async function getPayoutBatches(): Promise<PayoutBatch[] | null> {
  const sql = getSql();
  if (!sql) return null;

  const rows = await sql`
    select id, period_month, total_cents, commission_count, notes, created_at
    from public.payout_batches
    order by created_at desc
    limit 24
  `;

  return rows as PayoutBatch[];
}

export async function getUserIdByEmail(
  email: string,
): Promise<string | null> {
  const sql = getSql();
  if (!sql) return null;

  const rows = await sql`
    select id from public.users where lower(email) = lower(${email}) limit 1
  `;

  return rows[0]?.id ? String(rows[0].id) : null;
}

export type StudioPipelineData = {
  summary: PipelineSummary | null;
  revenue: RevenueSummary | null;
  desk: DeskSummary | null;
  inbox: AdminInboxItem[];
  generalInquiries: RetailContactInquiry[];
  pressInquiries: RetailContactInquiry[];
  collaborationInquiries: RetailContactInquiry[];
  fulfillmentIssues: RetailContactInquiry[];
  retailInquiries: RetailContactInquiry[];
  distributorApplications: RetailContactInquiry[];
  intros: ConnectorIntroAdmin[];
  accounts: RetailAccountAdmin[];
  distributors: Array<{ id: string; display_name: string | null; email: string }>;
  payouts: PayoutBatch[];
};

export async function loadStudioPipelineData(): Promise<StudioPipelineData | null> {
  if (!getSql()) return null;

  const [
    summary,
    revenue,
    desk,
    generalInquiries,
    pressInquiries,
    collaborationInquiries,
    fulfillmentIssues,
    retailInquiries,
    distributorApplications,
    intros,
    accounts,
    distributors,
    payouts,
  ] = await Promise.all([
    getPipelineSummary(),
    getRevenueSummary(),
    getDeskSummary(),
    getContactInquiries("general"),
    getContactInquiries("press"),
    getContactInquiries("collaborations"),
    getContactInquiries("fulfillment_issue"),
    getContactInquiries("retail"),
    getContactInquiries("distributor"),
    getConnectorIntrosAdmin(),
    getRetailAccountsAdmin(),
    getDistributorsList(),
    getPayoutBatches(),
  ]);

  const core = {
    summary,
    generalInquiries: generalInquiries ?? [],
    pressInquiries: pressInquiries ?? [],
    collaborationInquiries: collaborationInquiries ?? [],
    fulfillmentIssues: fulfillmentIssues ?? [],
    retailInquiries: retailInquiries ?? [],
    distributorApplications: distributorApplications ?? [],
    intros: intros ?? [],
    accounts: accounts ?? [],
    distributors: distributors ?? [],
    payouts: payouts ?? [],
  };

  return {
    ...core,
    revenue,
    desk,
    inbox: buildAdminInbox(core),
  };
}
