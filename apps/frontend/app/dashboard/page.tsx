import { auth } from "@/lib/auth";
import { DashboardPageClient } from "./DashboardPageClient";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const DashboardPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if(session) return <DashboardPageClient session={session}/>
  else redirect("/auth/signup");
};

export default DashboardPage;
