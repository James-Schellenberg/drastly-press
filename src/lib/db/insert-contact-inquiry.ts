import { getSql } from "@/lib/db/sql";
import type { ContactInquiryTopicId } from "@/data/contactInquiries";

export type ContactInquiryInput = {
  topic: ContactInquiryTopicId;
  name: string;
  email: string;
  organization?: string;
  message: string;
  sourcePath?: string;
};

export async function insertContactInquiry(
  input: ContactInquiryInput,
): Promise<{ ok: true; id: string } | { ok: false; reason: "no_database" }> {
  const sql = getSql();
  if (!sql) {
    return { ok: false, reason: "no_database" };
  }

  const rows = await sql`
    insert into public.contact_inquiries (
      topic,
      name,
      email,
      organization,
      message,
      source_path
    )
    values (
      ${input.topic},
      ${input.name},
      ${input.email},
      ${input.organization ?? null},
      ${input.message},
      ${input.sourcePath ?? null}
    )
    returning id
  `;

  const id = rows[0]?.id;
  if (!id) {
    throw new Error("Failed to insert contact inquiry");
  }

  return { ok: true, id: String(id) };
}
