import type { User } from "@clerk/nextjs/server";
import { getSql } from "@/lib/db/sql";
import type { DbUser } from "@/types/database";

function primaryEmail(user: User): string {
  const email =
    user.primaryEmailAddress?.emailAddress ??
    user.emailAddresses[0]?.emailAddress;

  if (!email) {
    throw new Error("Clerk user has no email address");
  }

  return email;
}

function displayName(user: User): string | null {
  if (user.fullName?.trim()) {
    return user.fullName.trim();
  }

  const first = user.firstName?.trim();
  const last = user.lastName?.trim();
  if (first || last) {
    return [first, last].filter(Boolean).join(" ");
  }

  return null;
}

export async function ensureUserRecord(user: User): Promise<DbUser | null> {
  const sql = getSql();
  if (!sql) {
    return null;
  }

  const email = primaryEmail(user);
  const name = displayName(user);

  const existingRows = await sql`
    select *
    from users
    where clerk_user_id = ${user.id}
    limit 1
  `;

  const existing = existingRows[0] as DbUser | undefined;

  if (existing) {
    const needsUpdate =
      existing.email !== email || existing.display_name !== name;

    if (!needsUpdate) {
      return existing;
    }

    const updatedRows = await sql`
      update users
      set
        email = ${email},
        display_name = ${name}
      where id = ${existing.id}
      returning *
    `;

    return updatedRows[0] as DbUser;
  }

  const createdRows = await sql`
    insert into users (clerk_user_id, email, display_name)
    values (${user.id}, ${email}, ${name})
    returning *
  `;

  const created = createdRows[0] as DbUser;

  await sql`
    insert into email_preferences (user_id)
    values (${created.id})
    on conflict (user_id) do nothing
  `;

  return created;
}
