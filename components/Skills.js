export default function Skills() {
  const skillCategories = [
    {
      category: "Test Automation",
      skills: ["Selenium WebDriver", "UFT (Unified Functional Testing)", "Cypress", "TestNG"],
      icon: "⚙️"
    },
    {
      category: "Programming",
      skills: ["Java", "JavaScript", "Python", "SQL"],
      icon: "💻"
    },
    {
      category: "Tools & Platforms",
      skills: ["Jenkins", "GitHub", "JIRA", "Git", "Cucumber", "Docker"],
      icon: "🛠️"
    },
    {
      category: "Expertise Areas",
      skills: ["UI Test Automation", "API Testing", "Test Framework Design", "CI/CD Pipelines"],
      icon: "✅"
    }
  ];

  return (
    <section id="skills" className="py-16 bg-white">
      <div className="container max-w-6xl">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            Technical Skills
          </h2>
          <p className="text-gray-600">Core technologies and expertise areas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="p-6 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-lg font-bold text-gray-900">{category.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-sm font-medium rounded hover:bg-blue-100 transition">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
