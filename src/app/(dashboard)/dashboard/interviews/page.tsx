import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { InterviewsClient } from "./interviews-client";

export default async function InterviewsPage() {
  // 1. Verify user authentication session on the server
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return <InterviewsClient />;
}
