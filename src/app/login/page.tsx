import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ledger-bg px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-forest-500">
            Bahir Dar University
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ledger-ink">
            Asset &amp; Income Register
          </h1>
          <p className="mt-2 text-sm text-ledger-muted">
            Sign in with your institutional account.
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
