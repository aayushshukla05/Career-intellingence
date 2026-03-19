import Link from "next/link";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <nav className="p-4 bg-black text-white flex gap-6">
  <Link href="/">Home</Link>
  <Link href="/dashboard">Dashboard</Link>
  <Link href="/login">Login</Link>
  <Link href="/register">Register</Link>
</nav>

        {children}
      </body>
    </html>
  );
}