import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export interface AuthenticatedUser {
  userId: string;
  orgId: string;
  email: string;
}

/**
 * Verify the request is from an authenticated user and return their org context.
 * Returns null if unauthenticated — caller should return 401.
 */
export async function getAuthenticatedUser(): Promise<AuthenticatedUser | null> {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  const [dbUser] = await db
    .select({ orgId: users.orgId, email: users.email })
    .from(users)
    .where(eq(users.id, user.id))
    .limit(1);

  if (!dbUser) {
    return null;
  }

  return {
    userId: user.id,
    orgId: dbUser.orgId,
    email: dbUser.email,
  };
}

/**
 * Returns a 401 JSON response for unauthenticated requests.
 */
export function unauthorizedResponse(): NextResponse {
  return NextResponse.json(
    { error: "Authentication required" },
    { status: 401 }
  );
}
