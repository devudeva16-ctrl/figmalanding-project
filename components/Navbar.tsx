export default function Navbar() {
  return (
    <header className="w-full bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">ExamPrep</h1>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 text-sm">
          <li className="cursor-pointer hover:text-blue-600">Home</li>
          <li className="cursor-pointer hover:text-blue-600">Courses</li>
          <li className="cursor-pointer hover:text-blue-600">About</li>
          <li className="cursor-pointer hover:text-blue-600">Contact</li>
        </ul>

        {/* Button */}
        <button className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg">
          Get Started
        </button>

        {/* Mobile */}
        <div className="md:hidden text-3xl cursor-pointer">☰</div>

      </nav>
    </header>
  );
}
