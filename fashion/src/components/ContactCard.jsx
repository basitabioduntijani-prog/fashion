export default function ContactCard() {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-3xl mx-auto text-center px-6">
        <h2 className="text-3xl font-bold">Get in Touch</h2>
        <p className="mt-4 text-gray-300">
          Need a custom dress, couture piece, or fashion styling?  
          Reach out anytime.
        </p>

        <div className="mt-10 bg-gray-800 p-8 rounded-2xl shadow-xl">
          <p className="text-lg font-semibold">Email:</p>
          <a href="mailto:designer@example.com" className="text-pink-400 underline">
            designer@example.com
          </a>

          <p className="mt-6 text-lg font-semibold">Phone:</p>
          <p className="text-pink-300">+234 812 345 6789</p>
        </div>
      </div>
    </section>
  );
}
