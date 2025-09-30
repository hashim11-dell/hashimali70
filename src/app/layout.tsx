import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Sports Shop",
  description: "Your one-stop sports shop",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">🏀 Sports Shop</h1>
          <nav>
            <Link href="/" className="mx-2 hover:text-gray-300">Home</Link>
            <Link href="/about" className="mx-2 hover:text-gray-300">About</Link>
            <Link href="/contact" className="mx-2 hover:text-gray-300">Contact</Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-blue-600 text-white p-4 text-center mt-10">
          &copy; 2025 Sports Shop. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
