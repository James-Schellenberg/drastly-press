import { NextResponse } from "next/server";
import {
  contactInquiryTopics,
  resolveContactTopic,
  type ContactInquiryTopicId,
} from "@/data/contactInquiries";
import { insertContactInquiry } from "@/lib/db/insert-contact-inquiry";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  topic?: string;
  name?: string;
  email?: string;
  organization?: string;
  message?: string;
  sourcePath?: string;
};

function isValidTopic(topic: string): topic is ContactInquiryTopicId {
  return topic in contactInquiryTopics;
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const topic = resolveContactTopic(body.topic);
  if (body.topic && !isValidTopic(body.topic)) {
    return NextResponse.json({ error: "Invalid inquiry type." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const organization = body.organization?.trim();
  const sourcePath = body.sourcePath?.trim();

  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }

  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!message || message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { error: "Please enter a message (at least 10 characters)." },
      { status: 400 },
    );
  }

  if (organization && organization.length > 160) {
    return NextResponse.json(
      { error: "Organization name is too long." },
      { status: 400 },
    );
  }

  if (sourcePath && sourcePath.length > 500) {
    return NextResponse.json({ error: "Invalid source path." }, { status: 400 });
  }

  const result = await insertContactInquiry({
    topic,
    name,
    email,
    organization,
    message,
    sourcePath,
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        error:
          "Contact form is not connected yet. Write to press@drastly.com directly.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true, id: result.id });
}
