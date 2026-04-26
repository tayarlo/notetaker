import { SignupForm } from "@/components/auth/SignupForm";

export const dynamic = "force-dynamic";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-surface flex items-center justify-center p-6">
      <SignupForm />
    </main>
  );
}