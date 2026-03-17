import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const cities = await prisma.city.findMany({
      include: {
        _count: {
          select: { photos: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(cities)
  } catch (error) {
    return NextResponse.json({ error: '获取城市列表失败' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, country, province, latitude, longitude, visitDate, description } = body
    
    const city = await prisma.city.create({
      data: {
        name,
        country: country || '中国',
        province,
        latitude,
        longitude,
        visitDate: visitDate ? new Date(visitDate) : null,
        description,
      }
    })
    
    return NextResponse.json(city)
  } catch (error) {
    return NextResponse.json({ error: '创建城市失败' }, { status: 500 })
  }
}
