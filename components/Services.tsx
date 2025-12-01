export default function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-4xl font-bold text-gray-900 mb-12">
          Services
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-3 grid-cols-1 gap-8">

          {/* Card 1 */}
          <div className="bg-lime-300 p-8 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900">SEO Services</h3>
            <p className="mt-3 text-gray-700">Increase your website visibility on search engines.</p>
            <a href="#" className="mt-4 inline-block font-semibold underline">
              Learn more →
            </a>
          </div>

          {/* Card 2 */}
          <div className="bg-black text-white p-8 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold">Social Media Ads</h3>
            <p className="mt-3 text-gray-300">Run ads on social platforms to reach more people.</p>
            <a href="#" className="mt-4 inline-block font-semibold underline">
              Learn more →
            </a>
          </div>

          {/* Card 3 */}
          <div className="bg-lime-300 p-8 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900">Email Campaigns</h3>
            <p className="mt-3 text-gray-700">Send targeted emails to grow your customer base.</p>
            <a href="#" className="mt-4 inline-block font-semibold underline">
              Learn more →
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
