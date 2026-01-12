import jwt from 'jsonwebtoken'
import prisma from '@/lib/prisma'

/**
 * 从 cookies 获取用户信息（App Router）
 * @param cookies - Next.js cookies 对象
 * @returns 用户对象或 null
 */
export const getUserFromCookies = async (cookies: { get: (name: string) => { value: string } | undefined }) => {
  const tokenCookie = cookies.get('token')
  const token = tokenCookie?.value
  if (!token) {
    return null
  }
  
  try {
    const jwtSecret = process.env.JWT_SECRET
    if (!jwtSecret) {
      console.error('JWT_SECRET environment variable is not set')
      return null
    }

    const payload = jwt.verify(token, jwtSecret) as { username: string }
    const user = await prisma.user.findUnique({
      where: {
        name: payload.username,
      },
    })

    return user
  } catch (e) {
    console.error('Error verifying token:', e)
    return null
  }
}

/**
 * 从请求中获取用户信息（用于 Route Handlers）
 * @param request - NextRequest 对象
 * @returns 用户对象或 null
 */
export const getUserFromRequest = async (request: Request) => {
  const token = request.headers.get('cookie')
    ?.split(';')
    .find(c => c.trim().startsWith('token='))
    ?.split('=')[1]

  if (!token) {
    return null
  }

  try {
    const jwtSecret = process.env.JWT_SECRET
    if (!jwtSecret) {
      console.error('JWT_SECRET environment variable is not set')
      return null
    }

    const payload = jwt.verify(token, jwtSecret) as { username: string }
    const user = await prisma.user.findUnique({
      where: {
        name: payload.username,
      },
    })

    return user
  } catch (e) {
    console.error('Error verifying token:', e)
    return null
  }
}
