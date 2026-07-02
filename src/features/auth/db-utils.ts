import { db } from "@/lib/db";

/**
 * Dynamically upsert the user details from Supabase Auth session into our public.users table.
 */
export async function syncUserSession(
  id: string,
  email: string,
  fullName?: string | null,
  avatarUrl?: string | null
) {
  return await db.user.upsert({
    where: { id },
    update: {
      email,
      fullName: fullName || null,
      avatarUrl: avatarUrl || null,
    },
    create: {
      id,
      email,
      fullName: fullName || null,
      avatarUrl: avatarUrl || null,
    },
  });
}

/**
 * Fetch the user's localized database profile details.
 */
export async function getUserProfile(id: string) {
  return await db.user.findUnique({
    where: { id },
  });
}
