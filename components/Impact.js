export default function Impact() {
  const stats = [
    { number: "2.5+", label: "Years of SDET Experience", icon: "📅" },
    { number: "100+", label: "Test Cases Automated", icon: "✅" },
    { number: "90%", label: "Faster Test Execution", icon: "⚡" },
    { number: "8.8", label: "Bachelor's Degree CGPA", icon: "🎓" },
    { number: "2+", label: "Technologies Mastered", icon: "🛠️" }
  ];

  return (
    <section className="py-12 bg-gray-50 border-b border-gray-200">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold text-blue-600 mb-1">{stat.number}</div>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
