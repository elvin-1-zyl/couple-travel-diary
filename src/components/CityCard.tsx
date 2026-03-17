'use client'

import { MapPin, Calendar, Image as ImageIcon, Heart } from 'lucide-react'
import Link from 'next/link'

interface CityCardProps {
  city: {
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
}

export default function CityCard({ city }: CityCardProps) {
  return (
    <Link href={`/city/${city.id}`}>
      <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer border border-pink-100">
        <div className="h-32 bg-gradient-to-br from-pink-400 to-purple-500 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <MapPin className="w-12 h-12 text-white/80" />
          </div>
          <div className="absolute top-3 right-3 bg-white/90 rounded-full px-2 py-1 flex items-center gap-1">
            <Heart className="w-3 h-3 text-pink-500 fill-pink-500" />
            <span className="text-xs text-gray-700">我们的足迹</span>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-pink-600 transition-colors">
            {city.name}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {city.province ? `${city.province} · ` : ''}{city.country}
          </p>
          
          {city.visitDate && (
            <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
              <Calendar className="w-3 h-3" />
              <span>{new Date(city.visitDate).toLocaleDateString('zh-CN')}</span>
            </div>
          )}
          
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <ImageIcon className="w-4 h-4 text-pink-400" />
              <span>{city._count.photos} 张照片</span>
            </div>
            <span className="text-xs text-pink-500 font-medium">查看详情 →</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
