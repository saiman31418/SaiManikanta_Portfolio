export default function Highlights({items=[]}){
  return (
    <section className="py-16 bg-gray-50 border-b border-gray-200">
      <div className="container max-w-6xl">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            Career Highlights
          </h2>
          <p className="text-gray-600">Key achievements and expertise areas</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((h, idx)=> (
            <div 
              key={h.title} 
              className="p-6 border border-gray-200 rounded-lg bg-white hover:shadow-lg hover:border-blue-200 transition"
            >
              <div className="text-4xl font-bold text-blue-600 mb-3">{idx + 1}</div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{h.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{h.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
