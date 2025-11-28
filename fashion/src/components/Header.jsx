import React from "react"

export default function Header() {
  return (
    <header className="w-full bg-white shadow sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500 rounded-lg shadow-sm flex items-center justify-center text-white font-bold">
            FD
          </div>
          <div>
            <h1 className="text-lg font-semibold">Fashion Designer</h1>
            <p className="text-xs text-gray-500">Signature | Bespoke | Sustainable</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a href="#collections" className="hover:underline">Collections</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <button className="ml-4 px-4 py-2 rounded-md border border-gray-200 text-sm">Book a Fitting</button>
        </nav>

        <div className="md:hidden">
          <button className="p-2 rounded-md border">Menu</button>
        </div>
      </div>
    </header>
  )
}
