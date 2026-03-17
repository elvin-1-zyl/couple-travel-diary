'use client'

import { useState } from 'react'
import { X, Trash2, User, Calendar } from 'lucide-react'

interface Photo {
  id: string
  url: string
  caption?: string | null
  uploadedBy: string
  createdAt: string
}

interface PhotoGalleryProps {
  photos: Photo[]
  onPhotoDeleted: () => void
}

export default function PhotoGallery({ photos, onPhotoDeleted }: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)

  const handleDelete = async (photoId: string) => {
    if (!confirm('确定要删除这张照片吗？')) return

    try {
      const response = await fetch(`/api/photos/${photoId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setSelectedPhoto(null)
        onPhotoDeleted()
      }
    } catch (error) {
      console.error('删除失败:', error)
    }
  }

  if (photos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p>还没有照片，快来上传第一张吧！</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {photos.map((photo) => (
          <div
            key={photo.id}
            onClick={() => setSelectedPhoto(photo)}
            className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer bg-gray-100"
          >
            <img
              src={photo.url}
              alt={photo.caption || '照片'}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute bottom-2 left-2 right-2">
                {photo.caption && (
                  <p className="text-white text-sm truncate">{photo.caption}</p>
                )}
                <div className="flex items-center gap-1 text-white/80 text-xs mt-1">
                  <User className="w-3 h-3" />
                  <span>{photo.uploadedBy}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.caption || '照片'}
              className="w-full h-full object-contain rounded-lg"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 rounded-b-lg">
              {selectedPhoto.caption && (
                <p className="text-white text-lg">{selectedPhoto.caption}</p>
              )}
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-4 text-white/80 text-sm">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {selectedPhoto.uploadedBy}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(selectedPhoto.createdAt).toLocaleDateString('zh-CN')}
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(selectedPhoto.id)}
                  className="flex items-center gap-1 text-red-400 hover:text-red-300 text-sm"
                >
                  <Trash2 className="w-4 h-4" />
                  删除
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
