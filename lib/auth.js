export function parseCookies(cookieString) {
  if (!cookieString) return {}
  
  return cookieString.split(';').reduce((acc, cookie) => {
    const [key, value] = cookie.trim().split('=')
    if (key) {
      acc[key] = value || true
    }
    return acc
  }, {})
}

export function isAdminAuthenticated(req) {
  const cookies = parseCookies(req.headers.cookie || '')
  return cookies.admin === '1'
}
