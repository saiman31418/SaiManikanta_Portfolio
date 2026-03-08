import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { isAdminAuthenticated } from '../../lib/auth'

export default function Admin(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [newTitle, setNewTitle] = useState('')
  const [newDate, setNewDate] = useState('')
  const [newShort, setNewShort] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [newImageFile, setNewImageFile] = useState(null)
  const [newImagePath, setNewImagePath] = useState('')
  const [newVideoFile, setNewVideoFile] = useState(null)
  const [newVideoPath, setNewVideoPath] = useState('')
  const [uploadingImage, setUploadingImage] = useState(false)
  const [uploadingVideo, setUploadingVideo] = useState(false)
  const [imageError, setImageError] = useState('')
  const [videoError, setVideoError] = useState('')
  const [editId, setEditId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDate, setEditDate] = useState('')
  const [editShort, setEditShort] = useState('')
  const [editDesc, setEditDesc] = useState('')
  const router = useRouter()

  useEffect(() => {
    // Client-side auth check - verify cookie exists
    const checkAuth = async () => {
      const res = await fetch('/api/admin/items')
      if (res.status === 401) {
        router.push('/admin/login')
        return
      }
    }
    checkAuth()
  }, [])

  async function load(){
    const res = await fetch('/api/admin/items')
    if(res.status === 401){ router.push('/admin/login'); return }
    const data = await res.json()
    setItems(data.items || [])
    setLoading(false)
  }

  useEffect(()=>{ load() }, [])

  async function uploadFile(file, type){
    if(!file) return null
    
    if(type === 'image') {
      setUploadingImage(true)
      setImageError('')
    } else {
      setUploadingVideo(true)
      setVideoError('')
    }
    
    try {
      const reader = new FileReader()
      reader.onload = async (e) => {
        try {
          const base64 = e.target.result.split(',')[1]
          console.log(`Uploading ${type}:`, file.name, `Original Size: ${file.size} bytes, Base64 Size: ${base64.length}`)
          
          const res = await fetch('/api/admin/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              file: base64,
              filename: file.name,
              type: type
            })
          })

          const data = await res.json()
          console.log('Upload response:', res.status, data)
          
          if(res.ok){
            if(type === 'image'){
              setNewImagePath(data.path)
              setUploadingImage(false)
              setImageError('')
              console.log('Image path set to:', data.path)
            } else {
              setNewVideoPath(data.path)
              setUploadingVideo(false)
              setVideoError('')
              console.log('Video path set to:', data.path)
            }
          } else {
            const errorMsg = data.error || 'Unknown error'
            console.error('Upload failed:', errorMsg)
            if(type === 'image') {
              setImageError(errorMsg)
              setUploadingImage(false)
            } else {
              setVideoError(errorMsg)
              setUploadingVideo(false)
            }
          }
        } catch(err) {
          console.error('Upload error:', err)
          if(type === 'image') {
            setImageError(err.message)
            setUploadingImage(false)
          } else {
            setVideoError(err.message)
            setUploadingVideo(false)
          }
        }
      }
      reader.readAsDataURL(file)
    } catch(err) {
      console.error('File read error:', err)
      if(type === 'image') {
        setImageError(err.message)
        setUploadingImage(false)
      } else {
        setVideoError(err.message)
        setUploadingVideo(false)
      }
    }
  }

  async function add(){
    const body = { 
      id: Date.now().toString(), 
      title: newTitle, 
      date: newDate, 
      short: newShort, 
      description: newDesc || newShort,
      media: {
        ...(newImagePath && { image: newImagePath }),
        ...(newVideoPath && { video: newVideoPath })
      }
    }
    const res = await fetch('/api/admin/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if(res.ok){ 
      setNewTitle(''); setNewDate(''); setNewShort(''); setNewDesc(''); 
      setNewImagePath(''); setNewVideoPath(''); setNewImageFile(null); setNewVideoFile(null)
      load() 
    }
  }

  async function update(){
    const body = { 
      id: editId,
      title: editTitle, 
      date: editDate, 
      short: editShort, 
      description: editDesc || editShort
    }
    const res = await fetch('/api/admin/items', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if(res.ok){ 
      setEditId(null)
      load() 
    }
  }

  function startEdit(item){
    setEditId(item.id)
    setEditTitle(item.title)
    setEditDate(item.date)
    setEditShort(item.short)
    setEditDesc(item.description)
  }

  async function del(id){
    if(!confirm('Delete this item?')) return
    const res = await fetch('/api/admin/items', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    if(res.ok) load()
  }

  async function logout(){ await fetch('/api/admin/logout'); router.push('/') }

  if(loading) return <div className="container py-12">Loading...</div>

  return (
    <div className="container py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Admin — Timeline</h2>
        <div className="flex gap-2">
          <button onClick={logout} className="px-3 py-1 border rounded">Logout</button>
        </div>
      </div>

      {/* Add New Item Form */}
      <div className="mb-6 p-4 border rounded bg-white">
        <h3 className="font-medium mb-4">Add new item</h3>
        <div className="space-y-2">
          <input placeholder="Title" value={newTitle} onChange={e=>setNewTitle(e.target.value)} className="w-full p-2 border rounded" />
          <input placeholder="Date (YYYY-MM)" value={newDate} onChange={e=>setNewDate(e.target.value)} className="w-full p-2 border rounded" />
          <input placeholder="Short description" value={newShort} onChange={e=>setNewShort(e.target.value)} className="w-full p-2 border rounded" />
          <textarea placeholder="Full description" value={newDesc} onChange={e=>setNewDesc(e.target.value)} className="w-full p-2 border rounded" rows="3" />
          
          {/* Image Upload */}
          <div className="border-2 border-dashed p-3 rounded bg-gray-50">
            <label className="text-sm font-medium block mb-2">Upload Image (Max: 20MB)</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={(e)=>{ 
                const file = e.target.files?.[0]
                if(file) {
                  if(file.size > 20 * 1024 * 1024) {
                    setImageError('File too large! Max 20MB for images')
                    e.target.value = ''
                    return
                  }
                  setNewImageFile(file)
                  setImageError('')
                  uploadFile(file, 'image')
                }
              }}
              className="w-full p-2 border rounded bg-white"
              disabled={uploadingImage}
            />
            {uploadingImage && <p className="text-sm text-blue-600 mt-2 animate-pulse">⏳ Uploading image...</p>}
            {imageError && <p className="text-sm text-red-600 mt-2">❌ Error: {imageError}</p>}
            {newImagePath && <p className="text-sm text-green-600 mt-2">✓ Image: {newImagePath}</p>}
          </div>

          {/* Video Upload */}
          <div className="border-2 border-dashed p-3 rounded bg-gray-50">
            <label className="text-sm font-medium block mb-2">Upload Video (Max: 100MB)</label>
            <input 
              type="file" 
              accept="video/*"
              onChange={(e)=>{ 
                const file = e.target.files?.[0]
                if(file) {
                  if(file.size > 100 * 1024 * 1024) {
                    setVideoError('File too large! Max 100MB for videos')
                    e.target.value = ''
                    return
                  }
                  setNewVideoFile(file)
                  setVideoError('')
                  uploadFile(file, 'video')
                }
              }}
              className="w-full p-2 border rounded bg-white"
              disabled={uploadingVideo}
            />
            {uploadingVideo && <p className="text-sm text-blue-600 mt-2 animate-pulse">⏳ Uploading video...</p>}
            {videoError && <p className="text-sm text-red-600 mt-2">❌ Error: {videoError}</p>}
            {newVideoPath && <p className="text-sm text-green-600 mt-2">✓ Video: {newVideoPath}</p>}
          </div>

          <div className="flex gap-2">
            <button onClick={add} disabled={!newTitle || !newDate || uploadingImage || uploadingVideo} className="px-3 py-1 bg-slate-900 text-white rounded disabled:opacity-50">Add Item</button>
            {(uploadingImage || uploadingVideo) && <p className="text-sm text-blue-600">⏳ Please wait for uploads to complete...</p>}
          </div>
        </div>
      </div>

      {/* Edit Item Form */}
      {editId && (
        <div className="mb-6 p-4 border rounded bg-blue-50">
          <h3 className="font-medium mb-4">Edit item</h3>
          <div className="space-y-2">
            <input placeholder="Title" value={editTitle} onChange={e=>setEditTitle(e.target.value)} className="w-full p-2 border rounded" />
            <input placeholder="Date (YYYY-MM)" value={editDate} onChange={e=>setEditDate(e.target.value)} className="w-full p-2 border rounded" />
            <input placeholder="Short description" value={editShort} onChange={e=>setEditShort(e.target.value)} className="w-full p-2 border rounded" />
            <textarea placeholder="Full description" value={editDesc} onChange={e=>setEditDesc(e.target.value)} className="w-full p-2 border rounded" rows="3" />
            <div className="flex gap-2">
              <button onClick={update} className="px-3 py-1 bg-green-600 text-white rounded">Update</button>
              <button onClick={()=>setEditId(null)} className="px-3 py-1 border rounded">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Items List */}
      <div className="space-y-3">
        <h3 className="font-medium">Timeline Items ({items.length})</h3>
        {items.length === 0 ? (
          <p className="text-slate-500">No items yet. Add one above!</p>
        ) : (
          items.map(it => (
            <div key={it.id} className="p-3 border rounded bg-white">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="font-medium">{it.title}</div>
                  <div className="text-sm text-slate-500">{it.date} — {it.short}</div>
                  {it.media?.image && <div className="text-xs text-slate-400 mt-1">📷 {it.media.image}</div>}
                  {it.media?.video && <div className="text-xs text-slate-400">🎥 {it.media.video}</div>}
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>startEdit(it)} className="px-2 py-1 border rounded text-blue-600">Edit</button>
                  <button onClick={()=>del(it.id)} className="px-2 py-1 border rounded text-red-600">Delete</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export async function getServerSideProps(context) {
  const { req } = context
  
  // Check if user is authenticated
  if (!isAdminAuthenticated(req)) {
    return {
      redirect: {
        destination: '/admin/login',
        permanent: false,
      },
    }
  }
  
  return {
    props: {},
  }
}
