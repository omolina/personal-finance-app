import cookie from 'cookie'
import { prisma } from './prisma'

const SESSION_COOKIE = 'userId'

export function setSessionCookie(res, userId) {
  res.setHeader(
    'Set-Cookie',
    cookie.serialize(SESSION_COOKIE, String(userId), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7
    })
  )
}

export function clearSessionCookie(res) {
  res.setHeader(
    'Set-Cookie',
    cookie.serialize(SESSION_COOKIE, '', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 0
    })
  )
}

export async function getCurrentUser(req) {
  const cookies = cookie.parse(req.headers.cookie || '')
  const userId = Number(cookies[SESSION_COOKIE])
  if (!userId) return null

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      twoFactorEnabled: true
    }
  })

  return user
}

export async function requireUser(req, res) {
  const user = await getCurrentUser(req)
  if (!user) {
    res.status(401).json({ error: 'No autenticado' })
    return null
  }
  return user
}
