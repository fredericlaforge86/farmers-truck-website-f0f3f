import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Farmers' Truck - Mobile Market Solutions",
  description: 'Custom mobile market trucks bringing fresh food to communities. Serving hospitals, cities, food banks, and grocers.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header className="bg-ft-green text-white py-4">
          <nav className="max-w-6xl mx-auto px-4 flex items-center justify-between">
            <a href="/" className="text-2xl font-bold">Farmers' Truck</a>
            <div className="space-x-6">
              <a href="/" className="hover:text-ft-orange transition">Home</a>
              <a href="/blog" className="hover:text-ft-orange transition">Blog</a>
              <a href="https://farmerstruck.com" className="hover:text-ft-orange transition">Main Site</a>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="bg-gray-100 py-8 mt-12">
          <div className="max-w-6xl mx-auto px-4 text-center text-gray-600">
            <p>&copy; {new Date().getFullYear()} Farmers' Truck. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
