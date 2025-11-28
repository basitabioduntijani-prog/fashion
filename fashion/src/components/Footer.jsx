import React from "react"

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-600">
          © {new Date().getFullYear()} Fashion Designer — All rights reserved.
        </div>

        <div className="flex gap-4 text-sm">
          <a href="#" className="hover:underline">Instagram</a>
          <a href="#" className="hover:underline">Pinterest</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  )
}
