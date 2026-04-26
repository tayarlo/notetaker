import { AppShell } from "@/components/layout/AppShell";
import { createClient } from "@/lib/supabase/server";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // If no user, the middleware will redirect to login
  // But we still need to handle the case gracefully
  if (!user) {
    return null;
  }

  return <AppShell>{children}</AppShell>;
}