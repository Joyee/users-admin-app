import prisma from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/app/utils/server'

export async function POST(request: NextRequest) {
  try {
    // 验证用户身份
    const authResult = await requireAuth(request)
    if (authResult.error) {
      return authResult.error
    }
    const user = authResult.user!

    const body = await request.json()
    const { title, url } = body as { title?: string; url?: string }

    // 输入验证
    if (!title || !url) {
      return NextResponse.json({ error: 'Bad Request', message: '标题和URL不能为空' }, { status: 400 })
    }

    // 创建链接，使用当前登录用户的名称作为 creatorName
    const link = await prisma.link.create({
      data: {
        title,
        url,
        creatorName: user.name,
      },
    })

    return NextResponse.json({ message: 'success', link }, { status: 200 })
  } catch (error) {
    console.error('Create link error:', error)
    return NextResponse.json({ error: 'Internal Server Error', message: '创建链接失败，请稍后重试' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const links = await prisma.link.findMany({ orderBy: { createdAt: 'desc' } })
    return NextResponse.json({ data: links }, { status: 200 })
  } catch (error) {
    console.error('Get links error:', error)
    return NextResponse.json({ error: 'Internal Server Error', message: '获取链接失败，请稍后重试' }, { status: 500 })
  }
}
