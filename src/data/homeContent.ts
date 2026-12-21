export const homeTagline =
  "a literary house for those who live through language";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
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
] as const;

export const footerExploreLinks = [
  { href: "/shop", label: "Shop" },
] as const;

export const homeChapterBrand = "Drastly";

export const chapterLinks = [
  {
    href: "#definition",
    title: "Definition",
    line: "the word drastly, named plainly, before the book",
  },
  {
    href: "/shop",
    title: "The Shop",
    line: "the paperback, the bundles, and the objects from the first preorder",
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
