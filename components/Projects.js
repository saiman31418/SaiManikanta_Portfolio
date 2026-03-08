export default function Projects() {
  const projects = [
    {
      title: "Test Automation Framework Development",
      company: "Cognizant Technology Solutions",
      impact: "Automated 100+ test cases",
      description: "Built a scalable Selenium-based automation framework for web application testing, reducing manual testing effort and enabling faster regression testing cycles.",
      technologies: ["Java", "Selenium WebDriver", "TestNG", "Maven"],
      metrics: ["100+ test cases", "Regression ready", "Reusable utilities"],
      icon: "⚡"
    },
    {
      title: "API Testing & Validation",
      company: "Cognizant Technology Solutions",
      impact: "Automated REST API testing workflows",
      description: "Designed and implemented REST API testing suite with comprehensive validation, enabling early detection of backend integration issues.",
      technologies: ["REST API", "Java", "Postman", "Jenkins"],
      metrics: ["50+ API tests", "CI/CD integrated", "Coverage ready"],
      icon: "🔌"
    },
    {
      title: "UI Automation & Quality Assurance",
      company: "Cognizant Technology Solutions",
      impact: "Systematic test coverage improvement",
      description: "Developed automated UI testing strategy for critical business workflows, ensuring consistent quality across releases and reducing post-deployment defects.",
      technologies: ["Selenium", "JavaScript", "Cypress", "UFT"],
      metrics: ["Comprehensive coverage", "Defect detection", "Quality focus"],
      icon: "🎯"
    }
  ];

  return (
    <section id="projects" className="py-16 bg-gray-50 border-b border-gray-200">
      <div className="container max-w-6xl">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            Key Accomplishments
          </h2>
          <p className="text-gray-600">Automation projects and technical contributions</p>
        </div>

        <div className="space-y-8">
          {projects.map((project, idx) => (
            <div key={idx} className="p-8 border border-gray-200 rounded-lg bg-white hover:shadow-lg transition">
              
              <div className="flex items-start gap-4 mb-4">
                <span className="text-4xl">{project.icon}</span>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900">{project.title}</h3>
                  <p className="text-blue-600 font-semibold mt-1">{project.company}</p>
                </div>
              </div>

              {/* Impact badge */}
              <div className="inline-block mb-4 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-700 font-semibold text-sm">📈 {project.impact}</p>
              </div>

              {/* Description */}
              <p className="text-gray-700 leading-relaxed mb-6">{project.description}</p>

              {/* Metrics grid */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {project.metrics.map((metric, i) => (
                  <div key={i} className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-center">
                    <p className="text-blue-600 font-semibold text-sm">{metric}</p>
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 bg-gray-100 border border-gray-300 text-gray-700 text-xs font-medium rounded hover:bg-blue-50 hover:border-blue-300 transition">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 text-center">
          <a href="https://github.com/saiman31418" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition shadow-sm hover:shadow-md">
            <span>📂 View More on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
