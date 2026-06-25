import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { adminSignIn, adminSignUp, ADMIN_EMAIL } from "../../lib/cms";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
});

function AdminLogin() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "signin") await adminSignIn(email, password);
      else await adminSignUp(email, password);
      router.navigate({ to: "/admin" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          ( cophycode. · Admin )
        </p>
        <h1 className="mt-4 font-display text-5xl text-cream">
          {mode === "signin" ? "Sign in" : "Create admin"}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Only <span className="text-cream">{ADMIN_EMAIL}</span> can manage content.
          {mode === "signin"
            ? " First time? Create the admin account first."
            : " Use the admin email above."}
        </p>

        <form onSubmit={onSubmit} className="mt-10 space-y-4">
          <label className="block">
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-sm border border-cream/15 bg-transparent px-4 py-3 text-sm text-cream outline-none focus:border-acid"
            />
          </label>
          <label className="block">
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Password
            </span>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-sm border border-cream/15 bg-transparent px-4 py-3 text-sm text-cream outline-none focus:border-acid"
            />
          </label>

          {error && (
            <p className="rounded-sm border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-acid px-6 py-3 text-xs uppercase tracking-[0.2em] text-ink disabled:opacity-50"
          >
            {loading ? "…" : mode === "signin" ? "Sign in →" : "Create account →"}
          </button>

          <button
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="w-full text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-cream"
          >
            {mode === "signin"
              ? "Need to create the admin account? →"
              : "← Back to sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
