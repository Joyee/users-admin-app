import { NextRequest, NextResponse } from 'next/server'

/**
 * Next.js v16 Proxy (formerly Middleware)
 * This function runs on every request before it reaches your routes.
 * 
 * @param request - The incoming request
 * @returns Response to intercept, or NextResponse.next() to continue
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // 允许公开访问的路由
  const publicPaths = ['/pages/login', '/pages/signup', '/api/login', '/api/signup']
  const isPublicPath = publicPaths.some(path => pathname.startsWith(path))

  // 如果是公开路径，直接放行
  if (isPublicPath) {
    return NextResponse.next()
  }

  // 对于需要认证的 API 路由，检查 token
  if (pathname.startsWith('/api/')) {
    const token = request.cookies.get('token')
    
    // 如果没有 token，返回 401
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized', message: '请先登录' },
        { status: 401 }
      )
    }
  }

  // 继续处理请求
  return NextResponse.next()
}
