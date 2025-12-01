export default function Team() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-4xl font-bold text-gray-900 mb-12">
          Our Team
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Team Card 1 */}
          <div className="flex gap-6 p-6 border border-gray-300 rounded-2xl hover:shadow-lg transition">
            {/* Icon */}
            <div className="w-20 h-20 bg-lime-300 rounded-full flex items-center justify-center text-3xl">
              🙂
            </div>
            {/* Details */}
            <div className="flex-1">
              <h3 className="text-xl font-bold">DEVIKA JAISON </h3>
              <p className="text-gray-500">Marketing Lead </p>
              <p className="mt-2 text-gray-600 text-sm">
                Guides projects and manages strategy.</p>
            </div>
          </div>

          {/* Team Card 2 */}
          <div className="flex gap-6 p-6 border border-gray-300 rounded-2xl hover:shadow-lg transition">
            <div className="w-20 h-20 bg-lime-300 rounded-full flex items-center justify-center text-3xl">
              🙂
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold">HIBA</h3>
              <p className="text-gray-500">SEO Specialist </p>
              <p className="mt-2 text-gray-600 text-sm">
                Helps websites rank higher.
              </p>
            </div>
          </div>

        </div>

        {/* Button */}
        <div className="text-center mt-10">
          <button className="border border-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-black hover:text-white transition">
            See All Team
          </button>
        </div>

      </div>
    </section>
  );
}
