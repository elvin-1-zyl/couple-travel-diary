'use client'

import { useState, useEffect } from 'react'
import { Plus, MapPin, Heart, Image as ImageIcon } from 'lucide-react'
import CityCard from '@/components/CityCard'
import AddCityModal from '@/components/AddCityModal'

interface City {
  id: string
  name: string
  country: string
  province?: string | null
  visitDate?: string | null
  description?: string | null
  _count: {
    photos: number
  }
}

export default function Home() {
  const [cities, setCities] = useState<City[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  const fetchCities = async () => {
    try {
      const response = await fetch('/api/cities')
      const data = await response.json()
      setCities(data)
    } catch (error) {
      console.error('获取城市列表失败:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCities()
  }, [])

  const totalPhotos = cities.reduce((sum, city) => sum + city._count.photos, 0)

  return (
    <main className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <header className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-4">
          <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
          <span className="text-sm text-gray-600">我们的旅行日记</span>
          <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          记录我们一起走过的每一步
        </h1>
        <p className="text-gray-500">每一座城市，都是我们的回忆</p>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-pink-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-pink-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{cities.length}</p>
              <p className="text-xs text-gray-500">去过的城市</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-pink-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{totalPhotos}</p>
              <p className="text-xs text-gray-500">珍贵照片</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-pink-100 col-span-2 md:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-800">继续探索</p>
              <p className="text-xs text-gray-500">世界在等我们去发现</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">我们的足迹</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors shadow-md"
        >
          <Plus className="w-4 h-4" />
          添加城市
        </button>
      </div>

      {/* Cities Grid */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-200 border-t-pink-500"></div>
          <p className="mt-2 text-gray-500">加载中...</p>
        </div>
      ) : cities.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
          <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">还没有记录任何城市</p>
          <p className="text-sm text-gray-400">点击上方按钮，添加你们的第一站吧！</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>
      )}

      {/* Modal */}
      <AddCityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchCities}
      />
    </main>
  )
}
