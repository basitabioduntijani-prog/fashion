import React from "react"

export default function Services() {
  const items = [
    { title: "Bespoke Tailoring", desc: "Custom patterns and fittings for a perfect silhouette." },
    { title: "Alterations & Repairs", desc: "Quick and careful garment adjustments." },
    { title: "Consultations", desc: "Style direction and wardrobe planning." },
  ]

  return (
    <div id="about" className="space-y-6 bg-white rounded-2xl p-8 shadow-sm">
      <h3 className="text-lg font-semibold">What we do</h3>
      <p className="text-sm text-gray-600">From runway-ready pieces to everyday tailoring, we cover all stages of garment creation.</p>

      <ul className="grid gap-4">
        {items.map((it, i) => (
          <li key={i} className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-md bg-gray-100 flex items-center justify-center font-semibold">
              {i + 1}
            </div>
            <div>
              <div className="font-medium">{it.title}</div>
              <div className="text-sm text-gray-500">{it.desc}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
