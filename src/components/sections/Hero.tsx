export default function Hero() {
  return (
    <section className="bg-white py-20 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6">
          The Future is <span className="text-blue-600">Built by You.</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          Welcome to Lareciyo's Landing Page. We build cool things with code.
        </p>
        <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700 transition">
          Join the Challenge
        </button>
      </div>
    </section>
  );
}