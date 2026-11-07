import { getSql } from "@/lib/db/sql";
import type {
  AccountProfile,
  DbEmailPreferences,
  DbOrder,
  DbSubscription,
  DbUser,
} from "@/types/database";

export async function getAccountProfile(
  dbUser: DbUser,
): Promise<AccountProfile> {
  const sql = getSql();

  if (!sql) {
    return {
      user: dbUser,
      emailPreferences: {
        user_id: dbUser.id,
        desk_writing: true,
        drop_alerts: true,
        updated_at: new Date().toISOString(),
      },
      orders: [],
      subscription: null,
    };
  }

  const [prefsRows, orderRows, subscriptionRows] = await Promise.all([
    sql`
      select *
      from email_preferences
      where user_id = ${dbUser.id}
      limit 1
    `,
    sql`
      select *
      from orders
      where user_id = ${dbUser.id}
      order by created_at desc
    `,
    sql`
      select *
      from subscriptions
      where user_id = ${dbUser.id}
        and status in ('active', 'trialing', 'past_due')
      order by created_at desc
      limit 1
    `,
  ]);

  const emailPreferences = (prefsRows[0] as DbEmailPreferences | undefined) ?? {
    user_id: dbUser.id,
    desk_writing: true,
    drop_alerts: true,
    updated_at: new Date().toISOString(),
  };

  return {
    user: dbUser,
    emailPreferences,
    orders: orderRows as DbOrder[],
    subscription: (subscriptionRows[0] as DbSubscription | undefined) ?? null,
  };
}
