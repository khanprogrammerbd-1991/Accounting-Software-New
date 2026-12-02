import Sidebar from "/Sidebar";

export default function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-base-200">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-base-300 bg-base-100 px-6 py-4">
          <p className="font-semibold">Accounts Department</p>
          <p className="text-sm text-base-content/60">Not signed in</p>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}