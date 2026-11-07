import { PREORDER_MESSAGE } from "@/data/storefront";

type Props = {
  className?: string;
};

export function PreorderNotice({ className = "" }: Props) {
  return (
    <p
      className={`ds-paragraph-muted border-l-2 border-burgundy/30 pl-5 text-sm ${className}`}
    >
      {PREORDER_MESSAGE}
    </p>
  );
}
