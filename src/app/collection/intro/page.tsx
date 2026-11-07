import { redirect } from "next/navigation";

export default function CollectionIntroPage() {
  redirect("/collection?view=intro");
}
