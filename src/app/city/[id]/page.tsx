'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, MapPin, Calendar, FileText, Trash2 } from 'lucide-react'
import Link from 'next/link'
import PhotoUpload from '@/components/PhotoUpload'
import PhotoGallery from '@/components/PhotoGallery'

interface Photo {
  id: string
  url: string
  caption?: string | null
  uploadedBy: string
  createdAt: string
}

interface City {
  id: string
  name: string
  country: string
  province?: string | null
  visitDate?: string | null
  description?: string | null
  createdAt: string
  photos: Photo[]
}

export default function CityDetail() {
  const params = useParams()
  const router = useRouter()
  const [city, setCity] = useState<City | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchCity = async () => {
    try {
      const response = await fetch(`/api/cities/${params.id}`)
      const data = await response.json()
      setCity(data)
    } catch (error) {
      console.error('获取城市详情失败:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCity()
  }, [params.id])

  const handleDeleteCity = async () => {
    if (!confirm('确定要删除这个城市及其所有照片吗？此操作不可恢复。')) return

    try {
      const response = await fetch(`/api/cities/${params.id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        router.push('/')
      }
    } catch (error) {
      console.error('删除失败:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-200 border-t-pink-500"></div>
      </div>
    )
  }

  if (!city) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">城市不存在</p>
          <Link href="/" className="text-pink-500 hover:underline mt-2 inline-block">
            返回首页
          </Link>
        </div>
      </div>
    )
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Back Button */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-gray-600 hover:text-pink-500 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        返回首页
      </Link>

      {/* City Header */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-8">
        <div className="h-48 bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-500 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <MapPin className="w-20 h-20 text-white/30" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6">
            <h1 className="text-3xl font-bold text-white">{city.name}</h1>
            <p className="text-white/80 mt-1">
              {city.province ? `${city.province} · ` : ''}{city.country}
            </p>
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
            {city.visitDate && (
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-pink-500" />
                <span>{new Date(city.visitDate).toLocaleDateString('zh-CN')}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <FileText className="w-4 h-4 text-pink-500" />
              <span>{city.photos.length} 张照片</span>
            </div>
          </div>

          {city.description && (
            <p className="text-gray-600 mb-4">{city.description}</p>
          )}

          <div className="flex gap-3">
            <PhotoUpload cityId={city.id} onSuccess={fetchCity} />
            <button
              onClick={handleDeleteCity}
              className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-500 rounded-lg hover:bg-red-50 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              删除城市
            </button>
          </div>
        </div>
      </div>

      {/* Photos Section */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">照片回忆</h2>
        <PhotoGallery photos={city.photos} onPhotoDeleted={fetchCity} />
      </div>
    </main>
  )
}
