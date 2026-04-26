"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import {
  NotebookPen,
  Eye,
  EyeOff,
  Loader2,
  Check,
} from "lucide-react";

interface SignupFormProps {
  className?: string;
}

export function SignupForm({ className }: SignupFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreedToTerms) {
      setError("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setIsLoading(true);
    setError(null);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: fullName,
        },
      },
    });

    if (signUpError) {
      console.error("Sign up error:", signUpError);
      setError(signUpError.message);
      setIsLoading(false);
      return;
    }

    console.log("Sign up success:", data);
    router.push("/app");
  };

  const passwordRequirements = [
    { met: password.length >= 8, text: "At least 8 characters" },
    { met: /[A-Z]/.test(password), text: "One uppercase letter" },
    { met: /[a-z]/.test(password), text: "One lowercase letter" },
    { met: /[0-9]/.test(password), text: "One number" },
  ];

  return (
    <div className={cn("w-full max-w-md mx-auto", className)}>
      <div className="bg-canvas rounded-2xl border border-border p-8">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-ink-primary rounded-md flex items-center justify-center">
            <NotebookPen size={18} className="text-canvas" strokeWidth={2} />
          </div>
          <span className="text-lg font-semibold text-ink-primary">Pagewise</span>
        </div>

        <h1 className="text-[28px] font-semibold text-ink-primary tracking-tight mb-2">
          Create your workspace
        </h1>
        <p className="text-sm text-ink-secondary mb-6">
          A clean place for your notes, plans, and ideas — built for one or many.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-ink-primary mb-1.5"
            >
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Edmund Hee"
              required
              className="w-full h-11 px-3 bg-canvas border border-border rounded-md text-sm text-ink-primary placeholder:text-ink-tertiary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-ink-primary mb-1.5"
            >
              Work email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@workspace.com"
              required
              className="w-full h-11 px-3 bg-canvas border border-border rounded-md text-sm text-ink-primary placeholder:text-ink-tertiary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-ink-primary mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 10 characters"
                required
                minLength={8}
                className="w-full h-11 px-3 pr-10 bg-canvas border border-border rounded-md text-sm text-ink-primary placeholder:text-ink-tertiary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-tertiary hover:text-ink-secondary"
              >
                {showPassword ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </button>
            </div>
            <p className="text-xs text-ink-tertiary mt-1.5">
              Use a mix of letters, numbers, and symbols.
            </p>
          </div>

          <label className="flex items-center gap-3 p-3 bg-surface rounded-md border border-border cursor-pointer hover:border-ink-tertiary transition-colors">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="w-5 h-5 rounded border border-border bg-canvas accent-accent cursor-pointer"
            />
            <span className="text-xs text-ink-secondary leading-relaxed">
              I agree to the Terms of Service and Privacy Policy.
            </span>
          </label>

          {error && (
            <p className="text-sm text-danger">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 bg-ink-primary text-canvas rounded-md font-medium text-sm hover:bg-ink-secondary transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading && <Loader2 size={16} className="animate-spin" />}
            Create workspace
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-ink-tertiary">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <button
          type="button"
          className="w-full h-11 bg-canvas border border-border rounded-md font-medium text-sm text-ink-primary hover:bg-hover-surface transition-colors flex items-center justify-center gap-2"
        >
          <GlobeIcon className="w-4 h-4" />
          Continue with SSO
        </button>

        <p className="text-sm text-ink-secondary text-center mt-8">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-accent hover:text-accent-hover font-medium"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}