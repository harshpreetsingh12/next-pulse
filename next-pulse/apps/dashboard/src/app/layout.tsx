import Link from 'next/link';
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white" >
        <nav className="flex gap-4 p-4 border-b border-white/10">
          <Link href="/dashboard" className="text-3xl text-white-600 text hover:text-blue-400">Home</Link>
          <Link href="/analytics" className="hover:text-blue-400">Analytics (Slow)</Link>
          <Link href="/settings" className="hover:text-blue-400">Settings</Link>
          <Link href="/error-test" className="hover:text-red-400">Trigger Error</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}