import { redirect } from "next/navigation";

/** Old address; the CCNA now lives on the résumé. */
export default function CertificationsPage() {
  redirect("/resume#certification");
}
