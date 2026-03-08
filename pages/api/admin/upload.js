import fs from 'fs'
import path from 'path'

function isAdmin(req){
  const cookies = (req.headers.cookie || '').split(';').reduce((acc, cookie) => {
    const [key, value] = cookie.trim().split('=')
    if (key) acc[key] = value || true
    return acc
  }, {})
  return cookies.admin === '1'
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '100mb',
    },
  },
}

export default async function handler(req,res){
  res.setHeader('Content-Type', 'application/json')
  
  if(!isAdmin(req)) return res.status(401).json({ error: 'unauthorized' })
  
  if(req.method === 'POST'){
    try {
      const { file, filename, type } = req.body
      
      console.log('Upload request:', { filename, type, fileSize: file?.length || 0 })
      
      if(!file || !filename || !type){
        return res.status(400).json({ error: 'Missing required fields: ' + JSON.stringify({ file: !!file, filename: !!filename, type: !!type }) })
      }

      if(file.length > 100 * 1024 * 1024){
        return res.status(400).json({ error: 'File too large: ' + Math.round(file.length / 1024 / 1024) + 'MB (max 100MB)' })
      }

      const folder = type === 'image' ? 'images' : 'videos'
      const uploadsDir = path.join(process.cwd(), 'public', folder)
      
      console.log('Upload directory:', uploadsDir)
      
      if(!fs.existsSync(uploadsDir)){
        fs.mkdirSync(uploadsDir, { recursive: true })
        console.log('Created directory:', uploadsDir)
      }

      const filepath = path.join(uploadsDir, filename)
      console.log('Saving file to:', filepath)
      
      const buffer = Buffer.from(file, 'base64')
      console.log('Buffer size:', buffer.length)
      
      fs.writeFileSync(filepath, buffer)
      console.log('File saved successfully')
      
      // Verify file was actually written
      if(!fs.existsSync(filepath)){
        return res.status(500).json({ error: 'File was not saved' })
      }
      
      const stats = fs.statSync(filepath)
      console.log('File verified:', filepath, 'Size:', stats.size)
      
      const relativePath = `${folder}/${filename}`
      return res.status(200).json({ ok: true, path: relativePath, size: stats.size })
    } catch(err) {
      console.error('Upload error:', err)
      return res.status(500).json({ error: 'Upload failed: ' + err.message, stack: err.stack })
    }
  }

  res.status(405).json({ error: 'Method not allowed' })
}
