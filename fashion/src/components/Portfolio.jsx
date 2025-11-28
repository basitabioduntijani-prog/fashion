import React from "react";
import projects from "../data/projects"; // default import

export default function Portfolio() {
  return (
    <div
      id="collections"
      className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {projects.map((p) => (
        <article key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
          {/* Image as background */}
          <div
            className="h-48 bg-gray-200 bg-cover bg-center"
            style={{ backgroundImage: `url(${p.img})` }}
          />
          <div className="p-4">
            <h4 className="font-semibold">{p.title}</h4>
            <p className="text-sm text-gray-600 mt-1">{p.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <a className="text-sm underline" href="#">
                View details
              </a>
              <span className="text-xs text-gray-500">2025 collection</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
