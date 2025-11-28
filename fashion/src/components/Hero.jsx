export default function Hero() {
  return (
    <section
      className="h-screen flex items-center justify-center bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/src/assets/hero-fashion.jpg')" }}
    >
      <div className="bg-black/50 p-10 rounded-xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
          Elegance & Style
        </h1>
        <p className="mt-4 text-lg md:text-xl">
          Custom fashion designs made with perfection.
        </p>
      </div>
    </section>
  );
}

