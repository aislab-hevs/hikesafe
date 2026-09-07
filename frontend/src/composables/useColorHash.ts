import { computed, type MaybeRefOrGetter, toValue } from 'vue'

const colors = [
  'red-darken-1',
  'pink-darken-1',
  'purple-darken-1',
  'indigo-darken-1',
  'blue-darken-1',
  'teal-darken-1',
  'green-darken-1',
  'orange-darken-2',
  'blue-grey-darken-1',
  'brown-darken-1',
]

const colorsDark = [
  'red-darken-2',
  'pink-darken-2',
  'purple-darken-2',
  'indigo-darken-2',
  'blue-darken-2',
  'teal-darken-2',
  'green-darken-2',
  'orange-darken-3',
  'blue-grey-darken-2',
  'brown-darken-2',
]

export default function useColorHash(value: MaybeRefOrGetter<string | number | undefined | null>) {
  function numberHashIndex(value: number): number {
    return Math.abs(Math.trunc(value)) % colors.length
  }

  function stringHashIndex(value: string): number {
    let hash = 0

    for (const char of value) {
      hash = (hash * 31 + char.charCodeAt(0)) | 0
    }

    return Math.abs(hash) % colors.length
  }

  const index = computed<number>(() => {
    const rawValue = toValue(value)

    if (rawValue == null) return 0
    if (typeof rawValue === 'number') return numberHashIndex(rawValue)

    return stringHashIndex(rawValue)
  })

  const color = computed<string>(() => colors[index.value]!)

  const colorDark = computed<string>(() => colorsDark[index.value]!)

  return { color, colorDark }
}
