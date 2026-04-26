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
} from "lucide-react";

interface LoginFormProps {
  className?: string;
}

export function LoginForm({ className }: LoginFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
      return;
    }

    router.push("/app");
    router.refresh();
  };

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
          Welcome back
        </h1>
        <p className="text-sm text-ink-secondary mb-8">
          Sign in to your workspace to keep writing where you left off.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-ink-primary mb-1.5"
            >
              Email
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
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-ink-primary"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-sm text-accent hover:text-accent-hover font-medium"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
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
          </div>

          {error && (
            <p className="text-sm text-danger">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 bg-ink-primary text-canvas rounded-md font-medium text-sm hover:bg-ink-secondary transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading && <Loader2 size={16} className="animate-spin" />}
            Continue with email
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-ink-tertiary">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="space-y-3">
          <button
            type="button"
            className="w-full h-11 bg-canvas border border-border rounded-md font-medium text-sm text-ink-primary hover:bg-hover-surface transition-colors flex items-center justify-center gap-2"
          >
            <GlobeIcon className="w-4 h-4" />
            Continue with Google
          </button>

          <button
            type="button"
            className="w-full h-11 bg-canvas border border-border rounded-md font-medium text-sm text-ink-primary hover:bg-hover-surface transition-colors flex items-center justify-center gap-2"
          >
            <AppleIcon className="w-4 h-4" />
            Continue with Apple
          </button>
        </div>

        <p className="text-sm text-ink-secondary text-center mt-8">
          New to Pagewise?{" "}
          <Link
            href="/signup"
            className="text-accent hover:text-accent-hover font-medium"
          >
            Create a workspace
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

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}