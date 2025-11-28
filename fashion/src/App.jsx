import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import ContactCard from "./components/ContactCard";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12">
        <Hero />

        <section className="mt-12">
          <h3 className="text-xl font-semibold tracking-tight mb-6">Featured Collections</h3>
          <Portfolio />
        </section>

        <section className="mt-12">
          <Services />
        </section>

        <section className="mt-12">
          <ContactCard />
        </section>
      </main>

      <Footer />
    </div>
  );
}
