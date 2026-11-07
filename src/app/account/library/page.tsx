import { AccountSection } from "@/components/account/AccountSection";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";
import { ESSAY_SLUG } from "@/data/catalog";

export default function AccountLibraryPage() {
  return (
    <AccountSection
      title="Your Desk"
      description="Member writing and correspondence you've unlocked. Entitlements will sync from the database as checkout and signup flows go live."
    >
      <ul className="space-y-4">
        <li className="border border-ink/10 px-5 py-4">
          <p className="ds-chrome">Essay</p>
          <AnchorOrLink
            href={`/library/${ESSAY_SLUG}`}
            className="ds-link mt-2 inline-block"
          >
            Searching for the Perfect Word
          </AnchorOrLink>
          <p className="ds-paragraph-muted mt-2">
            Free for Desk members — full text unlocks here once entitlements are
            wired.
          </p>
        </li>
      </ul>
    </AccountSection>
  );
}
