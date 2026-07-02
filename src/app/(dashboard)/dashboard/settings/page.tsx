import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { SettingsClient } from "./settings-client";

export default async function SettingsPage() {
  // 1. Verify user authentication session on the server
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // 2. Hydrate user metadata values
  const fullName = user.user_metadata?.full_name ?? "";
  const email = user.email ?? "";

  const initialProfile = {
    fullName,
    email,
    track: "Senior Frontend Engineer",
    difficulty: "Senior",
  };

  return <SettingsClient initialProfile={initialProfile} />;
}
