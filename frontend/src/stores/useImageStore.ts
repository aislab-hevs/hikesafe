import { defineStore } from 'pinia'
import HikeSafeService from '@/service/HikeSafeService.ts'

// Cache images to prevent unnecessary API calls.
const images: { [key: number]: string } = {}

export const useImageStore = defineStore('images', () => {
  async function getImage(id: number, usePrivate: boolean = false): Promise<string> {
    // If the image is in the cache, return it, otherwise get it from the backend.
    if (!images[id]) {
      try {
        if (usePrivate) {
          images[id] = await HikeSafeService.getPrivatePodImage(id)
        } else {
          images[id] = await HikeSafeService.getPodImage(id)
        }
      } catch {
        return Promise.reject('Image not found')
      }
    }
    return Promise.resolve(images[id])
  }

  return { getImage }
})
