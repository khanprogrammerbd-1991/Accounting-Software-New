import LoginForm from "./LoginForm";

export const metadata = {
  title: "Sign in | AccountPro",
};

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden bg-primary p-12 text-primary-content lg:flex lg:flex-col lg:justify-between">
        <p className="text-xl font-bold">AccountPro</p>
        <div>
          <h1 className="text-4xl font-bold leading-tight">
            Accurate books. Instant reports.
          </h1>
          <p className="mt-4 max-w-md opacity-80">
            Post journal entries once. The ledger, trial balance and financial
            statements follow automatically.
          </p>
        </div>
        <p className="text-sm opacity-60">Authorized personnel only.</p>
      </section>

      <section className="flex items-center justify-center p-6">
        <LoginForm />
      </section>
    </main>
  );
}