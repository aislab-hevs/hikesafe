import Formatter from '@/lib/formatter.ts'

enum POD_TYPE {
  OTHER = 'OTHER',
  PATH = 'PATH',
  STREAM = 'STREAM',
  CREST = 'CREST',
  LADDERS = 'LADDERS',
  STAIRS = 'STAIRS',
  OBSTACLE = 'OBSTACLE',
  TEMPORARY_OBSTACLE = 'TEMPORARY_OBSTACLE',
  SLOPE = 'SLOPE',
  STONES = 'STONES',
  BRIDGE = 'BRIDGE',
  ROOTS = 'ROOTS',
}

function getTranslationKey(type: POD_TYPE): string {
  return `podTypes.${Formatter.camelizeString(type.toLowerCase())}`
}

export const PodTypeUtils = { getTranslationKey }

export default POD_TYPE
