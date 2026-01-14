import prisma from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/app/utils/server'

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ linkId: string }> }
) {
  try {
    // 验证用户身份
    const authResult = await requireAuth(request)
    if (authResult.error) {
      return authResult.error
    }
    const user = authResult.user!

    const { linkId } = await params
    const body = await request.json()
    const { title, url } = body as { title?: string; url?: string }

    // 输入验证
    if (!title || !url) {
      return NextResponse.json({ error: 'Bad Request', message: '标题和URL不能为空' }, { status: 400 })
    }

    // 检查链接是否存在
    const existingLink = await prisma.link.findUnique({
      where: { id: linkId },
    })

    if (!existingLink) {
      return NextResponse.json({ error: 'Not Found', message: '链接不存在' }, { status: 404 })
    }

    // 检查权限：只有创建者可以修改
    if (existingLink.creatorName !== user.name) {
      return NextResponse.json({ error: 'Forbidden', message: '无权修改此链接' }, { status: 403 })
    }

    // 更新链接
    const link = await prisma.link.update({
      where: { id: linkId },
      data: { title, url },
    })

    return NextResponse.json({ message: 'success', link }, { status: 200 })
  } catch (error) {
    console.error('Update link error:', error)
    return NextResponse.json(
      { error: 'Internal Server Error', message: '更新链接失败，请稍后重试' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ linkId: string }> }
) {
  try {
    // 验证用户身份
    const authResult = await requireAuth(request)
    if (authResult.error) {
      return authResult.error
    }
    const user = authResult.user!

    const { linkId } = await params

    // 检查链接是否存在
    const existingLink = await prisma.link.findUnique({
      where: { id: linkId },
    })

    if (!existingLink) {
      return NextResponse.json({ error: 'Not Found', message: '链接不存在' }, { status: 404 })
    }

    // 检查权限：只有创建者可以删除
    if (existingLink.creatorName !== user.name) {
      return NextResponse.json({ error: 'Forbidden', message: '无权删除此链接' }, { status: 403 })
    }

    // 删除链接
    await prisma.link.delete({
      where: { id: linkId },
    })

    return NextResponse.json({ message: 'success' }, { status: 200 })
  } catch (error) {
    console.error('Delete link error:', error)
    return NextResponse.json(
      { error: 'Internal Server Error', message: '删除链接失败，请稍后重试' },
      { status: 500 }
    )
  }
}
