import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageIntro } from "@/components/layout/PageIntro";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { resolveContactTopic } from "@/data/contactInquiries";
import { pageIntros } from "@/data/pageIntros";

export const metadata: Metadata = {
  title: "Contact",
  description: "Correspondence with Drastly Studio.",
};

type ContactPageProps = {
  searchParams: Promise<{ topic?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { topic: rawTopic } = await searchParams;
  const topic = resolveContactTopic(rawTopic);

  return (
    <SitePageChrome>
      <div className="ds-site-box pt-12 min-[850px]:pt-14">
        <PageIntro
          pageName={pageIntros.contact.pageName}
          title={pageIntros.contact.title}
          description={pageIntros.contact.description}
          descriptionClassName={pageIntros.contact.descriptionClassName}
        />
      </div>

      <div className="ds-site-box pb-16 min-[850px]:pb-20">
        <ContactForm defaultTopic={topic} />
      </div>
    </SitePageChrome>
  );
}
