export default function CountSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Trusted By Students
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-10 text-center">
          
          <div>
            <h3 className="text-4xl font-bold text-blue-600">50K+</h3>
            <p className="text-gray-600">Students</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-blue-600">120+</h3>
            <p className="text-gray-600">Courses</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-blue-600">1M+</h3>
            <p className="text-gray-600">Tests Taken</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-blue-600">98%</h3>
            <p className="text-gray-600">Success Rate</p>
          </div>

        </div>

      </div>
    </section>
  );
}
