export default function CaseStudies() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-gray-900 mb-12">
          Case Studies
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Box 1 */}
          <div className="bg-black text-white p-8 rounded-2xl">
            <p>
              We helped a startup grow their website traffic by 40% in two months.

            </p>
            <button className="mt-6 underline">Learn more →</button>
          </div>

          {/* Box 2 */}
          <div className="bg-gray-900 text-white p-8 rounded-2xl">
            <p>
              Our ads increased sales for a local store by 25%.
            </p>
            <button className="mt-6 underline">Learn more →</button>
          </div>

          {/* Box 3 */}
          <div className="bg-black text-white p-8 rounded-2xl">
            <p>
              Our content plan boosted engagement for a new brand.
            </p>
            <button className="mt-6 underline">Learn more →</button>
          </div>

        </div>

      </div>
    </section>
  );
}
