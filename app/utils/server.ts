import jwt from 'jsonwebtoken'
import { NextRequest, NextResponse } from 'next/server'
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
 * 验证用户身份，如果未登录则返回 401 响应
 * @param request - NextRequest 对象
 * @returns 如果已登录返回用户对象，否则返回错误响应
 */
export async function requireAuth(request: NextRequest): Promise<
  | { user: Awaited<ReturnType<typeof getUserFromCookies>>; error: null }
  | { user: null; error: NextResponse }
> {
  const user = await getUserFromCookies(request.cookies)
  if (!user) {
    return {
      user: null,
      error: NextResponse.json({ error: 'Unauthorized', message: '请先登录' }, { status: 401 }),
    }
  }
  return { user, error: null }
}

/**
 * 从请求中获取用户信息（用于 Route Handlers）
 * @param request - NextRequest 对象
 * @returns 用户对象或 null
 */
export const getUserFromRequest = async (request: Request) => {
  const token = request.headers
    .get('cookie')
    ?.split(';')
    .find((c) => c.trim().startsWith('token='))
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
