import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { username, password } = body as { username?: string; password?: string }

    // 输入验证
    if (!username || !password) {
      return NextResponse.json(
        { error: 'Bad Request', message: '用户名和密码不能为空' },
        { status: 400 }
      )
    }

    // 查找用户
    const user = await prisma.user.findUnique({
      where: { name: username },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized', message: '用户名或密码错误' },
        { status: 401 }
      )
    }

    // 验证密码
    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Unauthorized', message: '用户名或密码错误' },
        { status: 401 }
      )
    }

    // 检查 JWT_SECRET 环境变量
    const jwtSecret = process.env.JWT_SECRET
    if (!jwtSecret) {
      console.error('JWT_SECRET environment variable is not set')
      return NextResponse.json(
        { error: 'Internal Server Error', message: '服务器配置错误' },
        { status: 500 }
      )
    }

    // 生成 JWT token
    const token = jwt.sign({ username: user.name }, jwtSecret, { expiresIn: '3d' })

    // 创建响应并设置 cookie
    const response = NextResponse.json(
      { message: 'success', token },
      { status: 200 }
    )

    // 设置 httpOnly cookie
    response.cookies.set('token', token, {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 60 * 24 * 3, // 3 天
      sameSite: 'lax',
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal Server Error', message: '登录失败，请稍后重试' },
      { status: 500 }
    )
  }
}
