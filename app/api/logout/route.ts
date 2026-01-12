import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ message: 'Logged out successfully' })
  // 清除 token cookie
  response.cookies.set('token', '', {
    httpOnly: true,
    path: '/',
    maxAge: 0, // 立即过期
    sameSite: 'lax', // 同站策略  lax: 同站策略，严格模式，none: 无限制
  })

  return response
}
