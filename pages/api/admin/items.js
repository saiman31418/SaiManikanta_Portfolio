import fs from 'fs'
import path from 'path'
import { client, writeClient } from '../../../lib/sanity'

function isAdmin(req){
  const cookies = (req.headers.cookie || '').split(';').reduce((acc, cookie) => {
    const [key, value] = cookie.trim().split('=')
    if (key) acc[key] = value || true
    return acc
  }, {})
  return cookies.admin === '1'
}

const dataPath = path.join(process.cwd(), 'data', 'timeline.json')

async function getLocal(){
  const raw = fs.readFileSync(dataPath, 'utf-8')
  return JSON.parse(raw)
}

export default async function handler(req,res){
  if(!isAdmin(req) && req.method !== 'GET') return res.status(401).json({ error: 'unauthorized' })

  // If Sanity write client is configured, use Sanity for persistence
  const useSanity = !!writeClient

  if(req.method === 'GET'){
    if(useSanity){
      const groq = '*[_type == "timelineItem"] | order(date desc){_id, title, date, short, description, media}'
      const docs = await client.fetch(groq)
      const items = docs.map(d => ({ id: d._id, title: d.title, date: d.date, short: d.short, description: d.description, media: d.media || null }))
      return res.status(200).json({ items })
    }

    const data = await getLocal()
    return res.status(200).json(data)
  }

  if(req.method === 'POST'){
    const body = req.body
    if(useSanity){
      const doc = {
        _type: 'timelineItem',
        title: body.title,
        date: body.date,
        short: body.short,
        description: body.description || body.short,
        media: body.media || null
      }
      const created = await writeClient.create(doc)
      return res.status(200).json({ ok: true, id: created._id })
    }

    const raw = fs.readFileSync(dataPath, 'utf-8')
    const data = JSON.parse(raw)
    data.items.unshift(body)
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2))
    return res.status(200).json({ ok: true })
  }

  if(req.method === 'DELETE'){
    const { id } = req.body
    if(useSanity){
      await writeClient.delete(id)
      return res.status(200).json({ ok: true })
    }

    const raw = fs.readFileSync(dataPath, 'utf-8')
    const data = JSON.parse(raw)
    data.items = data.items.filter(i => i.id !== id)
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2))
    return res.status(200).json({ ok: true })
  }

  if(req.method === 'PUT'){
    const body = req.body
    if(useSanity){
      const updateObj = { 
        title: body.title, 
        date: body.date, 
        short: body.short, 
        description: body.description 
      }
      if(body.media) updateObj.media = body.media
      await writeClient.patch(body.id).set(updateObj).commit()
      return res.status(200).json({ ok: true })
    }

    const raw = fs.readFileSync(dataPath, 'utf-8')
    const data = JSON.parse(raw)
    data.items = data.items.map(i => {
      if(i.id === body.id){
        return { ...i, title: body.title, date: body.date, short: body.short, description: body.description }
      }
      return i
    })
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2))
    return res.status(200).json({ ok: true })
  }

  res.status(405).end()
}
