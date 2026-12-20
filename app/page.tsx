import { redirect } from "next/navigation";
import { hasSession } from "@/lib/pigment-session";
import { Welcome } from "./Welcome";

export default async function Home({
  searchParams,
}: {
  searchParams: { erreur?: string };
}) {
  if (await hasSession().catch(() => false)) redirect("/pigment");
  return <Welcome initialError={searchParams.erreur} />;
}
