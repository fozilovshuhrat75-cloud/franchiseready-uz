import { redirect } from "next/navigation";
import type { Lang } from "@/lib/i18n";

/* The compare feature was removed at the client's request (2026-12-23); old links go to the rating. */
export default async function ComparePage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  redirect(`/${lang}/rating`);
}
