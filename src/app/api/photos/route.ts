import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { writeFile } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const cityId = formData.get('cityId') as string
    const caption = formData.get('caption') as string
    const uploadedBy = formData.get('uploadedBy') as string || '伴侣A'
    
    if (!file || !cityId) {
      return NextResponse.json({ error: '缺少必要参数' }, { status: 400 })
    }
    
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    
    const fileName = `${uuidv4()}-${file.name}`
    const uploadDir = join(process.cwd(), 'public', 'uploads')
    const filePath = join(uploadDir, fileName)
    
    await writeFile(filePath, buffer)
    
    const photo = await prisma.photo.create({
      data: {
        url: `/uploads/${fileName}`,
        caption,
        cityId,
        uploadedBy,
      }
    })
    
    return NextResponse.json(photo)
  } catch (error) {
    console.error('上传照片失败:', error)
    return NextResponse.json({ error: '上传照片失败' }, { status: 500 })
  }
}
