export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 mt-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid md:grid-cols-4 grid-cols-1 gap-12">

          {/* Logo + Tagline */}
          <div>
            <h2 className="text-3xl font-bold">Digital Agency</h2>
            <p className="text-gray-400 mt-4">
              Boosting online presence through powerful digital marketing strategies.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Services</li>
              <li className="hover:text-white cursor-pointer">About Us</li>
              <li className="hover:text-white cursor-pointer">Case Studies</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@agency.com  </li>
              <li>Phone: +91 98765 43210</li>
              <li>Address: 123 Digital Ave, Marketing City</li>
            </ul>
          </div>

          {/* Social Icons */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4 text-gray-400">
              <span className="hover:text-white cursor-pointer text-2xl">🌐</span>
              <span className="hover:text-white cursor-pointer text-2xl">📘</span>
              <span className="hover:text-white cursor-pointer text-2xl">🐦</span>
              <span className="hover:text-white cursor-pointer text-2xl">📸</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-14 pt-6 text-center text-gray-500">
          © 2025 Positivus. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
