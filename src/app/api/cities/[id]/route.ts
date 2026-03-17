import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const city = await prisma.city.findUnique({
      where: { id: params.id },
      include: {
        photos: {
          orderBy: { createdAt: 'desc' }
        }
      }
    })
    
    if (!city) {
      return NextResponse.json({ error: '城市不存在' }, { status: 404 })
    }
    
    return NextResponse.json(city)
  } catch (error) {
    return NextResponse.json({ error: '获取城市详情失败' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.city.delete({
      where: { id: params.id }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: '删除城市失败' }, { status: 500 })
  }
}
