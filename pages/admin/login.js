import { useState } from 'react'
import { useRouter } from 'next/router'
import { isAdminAuthenticated } from '../../lib/auth'

export default function Login(){
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const router = useRouter()

  async function submit(e){
    e.preventDefault()
    setErr('')
    const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) })
    if(res.ok) router.push('/admin')
    else setErr('Invalid password')
  }

  return (
    <div className="container py-20">
      <div className="max-w-md mx-auto p-6 border rounded bg-white">
        <h2 className="text-xl font-semibold mb-4">Admin login</h2>
        <form onSubmit={submit}>
          <label className="block text-sm text-slate-600">Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full mt-2 p-2 border rounded" />
          <div className="mt-4 flex gap-2">
            <button type="submit" className="px-4 py-2 bg-slate-900 text-white rounded">Login</button>
          </div>
          {err && <p className="text-red-600 mt-2">{err}</p>}
        </form>
        <p className="text-xs text-slate-500 mt-4">Password is set via ADMIN_PASSWORD environment variable</p>
      </div>
    </div>
  )
}

export async function getServerSideProps(context) {
  const { req } = context
  
  // Check if already authenticated - if so, redirect to admin
  if (isAdminAuthenticated(req)) {
    return {
      redirect: {
        destination: '/admin',
        permanent: false,
      },
    }
  }
  
  return {
    props: {},
  }
}
