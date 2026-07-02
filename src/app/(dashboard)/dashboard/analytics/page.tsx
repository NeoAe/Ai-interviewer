import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import dynamic from "next/dynamic";

const AnalyticsClient = dynamic(
  () => import("./analytics-client").then((mod) => mod.AnalyticsClient),
  {
    ssr: false,
    loading: () => (
      <div className="bg-muted/20 text-muted-foreground flex h-96 animate-pulse items-center justify-center rounded-lg text-xs">
        Loading charts...
      </div>
    ),
  }
);

export default async function AnalyticsPage() {
  // 1. Verify user authentication session on the server
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return <AnalyticsClient />;
}
