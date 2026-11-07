import { contactHref } from "@/data/contactInquiries";

export const homeTagline =
  "a literary house for those who live through language";

export const navLinks = [
  { href: "/", label: "The Studio" },
  { href: "/collection", label: "The Collection" },
  { href: "/library", label: "The Library" },
  { href: "/press", label: "The Press" },
  { href: "/desk", label: "The Desk" },
] as const;

export const footerConnectLinks = [
  {
    href: "https://facebook.com/drastly.studio",
    label: "Facebook",
  },
  {
    href: "https://instagram.com/drastly.studio",
    label: "Instagram",
  },
  {
    href: contactHref("events"),
    label: "Events",
  },
  {
    href: contactHref("general"),
    label: "Contact Us",
  },
] as const;

export const footerExploreLinks = [
  { href: "/word", label: "The Word" },
  { href: "/collection", label: "The Collection" },
  { href: "/library", label: "The Library" },
  { href: "/press", label: "The Press" },
  { href: "/desk", label: "The Desk" },
] as const;

export const footerPartnerLinks = [
  {
    href: "/retail-inquiries",
    label: "Retail Inquiries",
  },
  {
    href: "/distributor-application",
    label: "Become a Distributor",
  },
  {
    href: "/vendor-dashboard",
    label: "Vendor Dashboard",
  },
  {
    href: contactHref("collaborations"),
    label: "Collaborate With Us",
  },
  {
    href: contactHref("media"),
    label: "Press / Media Kit",
  },
] as const;

export const homeChapterBrand = "Drastly";

export const chapterLinks = [
  {
    href: "/word",
    title: "Definition",
    line: "discover the language and lore behind drastly and tread the path of finding the perfect word",
  },
  {
    href: "/collection",
    title: "Literary Curios",
    line: "browse the curated collection of collectible objects and tools for various correspondence",
  },
  {
    href: "/library/drastly-paperback",
    title: "Inaugural Work",
    line: "collect the printed works that shaped the studio and explore the words behind the world",
  },
] as const;

export type HomeFeaturedBundle = {
  id: string;
  title: string;
  imageSrc?: string | null;
  href?: string;
};

/** Fifth homepage chapter — full-width bundle rail below the stack. */
export const homeBundleSection = {
  chapterIndex: 5,
  title: "Studio Bundles",
  description:
    "assembled editions and correspondence kits—offered in limited runs.",
} as const;

/** Double-wide homepage bundle frames — full site width, horizontal scroll when more than two. */
export const homeFeaturedBundles: HomeFeaturedBundle[] = [
  {
    id: "signed-bundle",
    title: "Signed Bundle",
    imageSrc: null,
    href: "/shop/signed-bundle",
  },
  {
    id: "drastly-studio-collection",
    title: "Drastly Studio Collection",
    imageSrc: null,
    href: "/shop/drastly-studio-collection",
  },
  {
    id: "complete-collection",
    title: "Complete Collection",
    imageSrc: null,
    href: "/shop/complete-collection",
  },
];

/** Home rail — square tiles with transparent artwork; paper shows through the frame. */
export const homeActionTiles = [
  { id: "share", label: "To share", imageSrc: null },
  { id: "say", label: "To say", imageSrc: "/images/wax-seal.png" },
  { id: "erase", label: "To erase", imageSrc: "/images/eraser-shavings.png" },
] as const;
