export default function Banner() {
  return (
    <section className="bg-gray-100 py-24">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Text */}
        <div>
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
              Grow Your Business With Our Digital Services
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            We help brands reach more customers through simple and effective online strategies.
            </p>

          <button className="mt-6 px-8 py-3 bg-black hover:bg-gray-800 text-white rounded-lg">
            Book a consultation
          </button>
        </div>

        {/* Right Image */}
        <div>
          <img src="/banner-img.png" alt="banner image" className="w-full" />
        </div>

      </div>
    </section>
  );
}
