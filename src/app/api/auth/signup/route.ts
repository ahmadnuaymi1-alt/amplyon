import { NextResponse } from "next/server";
import { z } from "zod/v4";
import { randomBytes } from "crypto";
import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";

const signupSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  fullName: z.string().min(1, "Name is required").max(100),
});

function generateSlug(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const suffix = randomBytes(4).toString("hex");
  return `${base}-${suffix}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = signupSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: z.prettifyError(parsed.error) },
        { status: 400 }
      );
    }

    const { email, password, fullName } = parsed.data;

    // Validate service role env vars before proceeding
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    const supabase = await createClient();
    const slug = generateSlug(fullName);

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          org_slug: slug,
        },
      },
    });

    if (authError) {
      return NextResponse.json(
        { error: authError.message },
        { status: 400 }
      );
    }

    if (!authData.user) {
      return NextResponse.json(
        { error: "Failed to create user" },
        { status: 500 }
      );
    }

    // Use the service role client to create the org and user rows (bypasses RLS)
    const adminClient = createAdminClient(supabaseUrl, serviceRoleKey);

    // Create organization
    const { data: org, error: orgError } = await adminClient
      .from("organizations")
      .insert({
        name: fullName + "'s Organization",
        slug,
        plan_id: "free",
      })
      .select("id")
      .single();

    if (orgError) {
      // Cleanup: delete the auth user to prevent orphaned records
      await adminClient.auth.admin.deleteUser(authData.user.id);
      return NextResponse.json(
        { error: "Failed to create organization" },
        { status: 500 }
      );
    }

    // Create user row linked to org
    const { error: userError } = await adminClient
      .from("users")
      .insert({
        id: authData.user.id,
        org_id: org.id,
        role: "owner",
        full_name: fullName,
        email,
      });

    if (userError) {
      // Cleanup: delete org and auth user
      await adminClient.from("organizations").delete().eq("id", org.id);
      await adminClient.auth.admin.deleteUser(authData.user.id);
      return NextResponse.json(
        { error: "Failed to create user profile" },
        { status: 500 }
      );
    }

    // Set org_id in the user's app_metadata so it appears in the JWT
    const { error: metadataError } = await adminClient.auth.admin.updateUserById(
      authData.user.id,
      {
        app_metadata: { org_id: org.id },
      }
    );

    if (metadataError) {
      // Non-fatal: user and org exist, metadata can be set later.
      // Log but don't fail the signup.
      console.error("Failed to set org_id in app_metadata:", metadataError.message);
    }

    return NextResponse.json(
      { user: { id: authData.user.id, email }, orgId: org.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
