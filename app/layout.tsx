import "./globals.css";

export const metadata = {
  title: "Skyspire HQ",
  description: "Venture Studio Control Center",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased" style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}>
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-72 border-r" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}>
            <div className="px-8 pt-10 pb-8">
              <h1 className="text-xl font-semibold tracking-tight">
                Skyspire HQ ☁️
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Venture Studio Control
              </p>
            </div>

            <nav className="px-4">
              <div className="space-y-1">
                <p className="px-4 pb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Core
                </p>

                <a
                  href="/"
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-900 hover:bg-white hover:shadow-sm"
                >
                  Executive
                </a>

                <a
                  href="/portfolio"
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-sm"
                >
                  Portfolio
                </a>

                <a
                  href="/backlog"
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-sm"
                >
                  Backlog
                </a>

                <a
                  href="/capital"
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-sm"
                >
                  Capital
                </a>
              </div>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 bg-white">
            <div className="mx-auto max-w-6xl px-12 py-14">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
