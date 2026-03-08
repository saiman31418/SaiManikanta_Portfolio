import { useState } from 'react'

function Modal({open,item,onClose}){
  if(!open || !item) return null
  
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white max-w-2xl w-full p-8 rounded-lg shadow-lg max-h-[90vh] overflow-y-auto">
        <button className="mb-6 text-gray-400 hover:text-gray-600 text-2xl font-light" onClick={onClose}>✕</button>
        <h3 className="text-3xl font-bold text-gray-900">{item.title}</h3>
        <p className="text-sm text-blue-600 font-semibold mt-2">{item.date}</p>
        <div className="h-1 w-12 bg-blue-600 rounded-full my-4"></div>
        <p className="mt-6 text-gray-700 leading-relaxed text-lg">{item.description}</p>
        
        {/* Image Display */}
        {item.media?.image && (
          <div className="mt-8">
            <p className="text-sm font-semibold text-gray-600 mb-3">📷 Image</p>
            <img 
              src={`/${item.media.image}`} 
              alt="Media" 
              className="max-h-72 w-full object-contain rounded-lg border border-gray-200"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
        )}
        
        {/* Video Display */}
        {item.media?.video && (
          <div className="mt-8">
            <p className="text-sm font-semibold text-gray-600 mb-3">🎥 Video</p>
            {item.media.video.startsWith('http') ? (
              <a 
                href={item.media.video} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
              >
                Open Video
              </a>
            ) : (
              <div className="bg-gray-100 rounded-lg p-4">
                <video 
                  controls 
                  className="w-full max-h-72 rounded-lg"
                  onError={(e) => {
                    console.error('Video error:', e)
                    e.target.parentElement.innerHTML = '<p class="text-red-600">Video file not found</p>'
                  }}
                >
                  <source src={`/${item.media.video}`} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Timeline({items=[]}){
  let [openItem, setOpenItem] = useState(null)
  return (
    <section className="py-16 bg-white">
      <div className="container max-w-6xl">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Career Timeline</h2>
          <p className="text-gray-600">Education, professional development, and achievements</p>
        </div>
        
        <div className="space-y-6">
          {items.map((it, idx) => (
            <div 
              key={it.id} 
              className="group relative cursor-pointer"
              onClick={() => setOpenItem(it)}
            >
              {/* Timeline line */}
              <div className="absolute left-8 top-12 bottom-0 w-0.5 bg-gray-200"></div>
              
              {/* Timeline dot */}
              <div className="absolute left-2 top-2 w-12 h-12 bg-white border-4 border-blue-600 rounded-full group-hover:shadow-lg group-hover:shadow-blue-300 transition"></div>
              
              {/* Content */}
              <div className="ml-24 p-6 border border-gray-200 rounded-lg bg-gray-50 group-hover:bg-white group-hover:border-blue-300 group-hover:shadow-md transition">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition">{it.title}</h4>
                  <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{it.date}</span>
                </div>
                <p className="text-gray-700 font-medium mb-2">{it.short}</p>
                <p className="text-sm text-gray-600 line-clamp-2">{it.description}</p>
                
                {/* Media indicators */}
                <div className="mt-3 flex gap-2">
                  {it.media?.image && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">📷 Image</span>}
                  {it.media?.video && <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">🎥 Video</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Empty state */}
        {items.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No timeline items yet. Check back soon!</p>
          </div>
        )}
      </div>
      <Modal open={!!openItem} item={openItem} onClose={() => setOpenItem(null)} />
    </section>
  )
}
