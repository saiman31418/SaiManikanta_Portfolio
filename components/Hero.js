export default function Hero({ name, title, tagline }){
  return (
    <section className="py-20 bg-white border-b border-gray-200">
      <div className="container max-w-6xl">
        <div className="flex items-start justify-between gap-16">
          <div className="flex-1 pt-4">
            {/* Status Badge */}
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-green-700 text-sm font-semibold">Available for Opportunities</span>
            </div>
            
            {/* Name */}
            <h1 className="text-5xl font-bold text-gray-900 mb-2 leading-tight">
              {name}
            </h1>
            
            {/* Title */}
            <p className="text-2xl text-blue-600 font-semibold mb-4">{title}</p>
            
            {/* Tagline */}
            {tagline && <p className="text-lg text-gray-700 mb-8 max-w-2xl leading-relaxed">{tagline}</p>}
            
            {/* Key Facts - Simple Grid */}
            <div className="mb-8 space-y-3">
              <div className="flex items-center gap-3 text-gray-700">
                <span className="text-2xl">📅</span>
                <span><strong>2.5+ years</strong> of SDET experience at Cognizant</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <span className="text-2xl">🏆</span>
                <span>Award-winning automation specialist with focus on quality & reliability</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <span className="text-2xl">🎓</span>
                <span>B.Tech Computer Science (CGPA: 8.8) | KL University</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex gap-4 flex-wrap">
              <a href="#contact" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition shadow-sm hover:shadow-md">
                Get In Touch
              </a>
              <a href="/Manikanta_Relangi_Resume.pdf" className="px-6 py-3 border-2 border-gray-300 hover:border-blue-600 text-gray-900 hover:text-blue-600 font-semibold rounded-lg transition">
                📄 Download Resume
              </a>
            </div>
            
            {/* Social Links */}
            <div className="mt-10 flex gap-6 pt-8 border-t border-gray-200">
              <a href="https://www.linkedin.com/in/saimanikanta-relangi/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600 font-semibold transition flex items-center gap-2">
                <span>🔗</span>
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/saiman31418" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 font-semibold transition flex items-center gap-2">
                <span>💻</span>
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
