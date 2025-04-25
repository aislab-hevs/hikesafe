import { defineStore } from 'pinia'
import HikeSafeService from '@/service/HikeSafeService.js'

export const useImageStore = defineStore('images', () => {
  const images = {}

  async function getImage(id) {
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
