export default function handler(req,res){
  if(req.method !== 'POST') return res.status(405).end()
  const { password } = req.body
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'changeme'
  if(password === ADMIN_PASSWORD){
    res.setHeader('Set-Cookie', 'admin=1; HttpOnly; Path=/; Max-Age=86400; SameSite=Lax')
    return res.status(200).json({ ok: true })
  }
  return res.status(401).json({ error: 'invalid' })
}
