import bcrypt from 'bcrypt'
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

    // 验证用户名长度
    if (username.length < 3 || username.length > 20) {
      return NextResponse.json(
        { error: 'Bad Request', message: '用户名长度必须在 3-20 个字符之间' },
        { status: 400 }
      )
    }

    // 验证用户名格式（只允许字母、数字和下划线）
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      return NextResponse.json(
        { error: 'Bad Request', message: '用户名只能包含字母、数字和下划线' },
        { status: 400 }
      )
    }

    // 验证密码长度
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Bad Request', message: '密码长度至少为 6 个字符' },
        { status: 400 }
      )
    }

    // 检查用户是否已存在
    const existingUser = await prisma.user.findUnique({
      where: { name: username },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Conflict', message: '用户名已存在' },
        { status: 409 }
      )
    }

    // 创建用户
    await prisma.user.create({
      data: {
        name: username,
        password: bcrypt.hashSync(password, 10),
      },
    })

    return NextResponse.json({ message: 'success' }, { status: 201 })
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Internal Server Error', message: 'Unexpected error' },
      { status: 500 }
    )
  }
}
