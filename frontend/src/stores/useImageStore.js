import { defineStore } from 'pinia'
import HikeSafeService from '@/service/HikeSafeService.js'

// Cache images to prevent unnecessary API calls.
const images = {}

export const useImageStore = defineStore('images', () => {
  async function getImage(id) {
    // If the image is in the cache, return it, otherwise get it from the backend.
    if (!images[id]) {
      try {
        images[id] = await HikeSafeService.getPodImage(id)
      } catch {
        return Promise.reject('Image not found')
      }
    }
    return Promise.resolve(images[id])
  }

  return { getImage }
})
