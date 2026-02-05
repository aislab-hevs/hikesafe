import type MISSION_STATUS from '@/lib/mission/mission-status.ts'
import type POD_STATUS from '@/lib/mission/pod-status.ts'
import type POD_TYPE from '@/lib/pod/pod-type.ts'
import type { PodLevel } from '@/lib/pod/pod-choices.ts'

export interface Coordinates {
  lat: number
  lng: number
}

export interface Pod {
  id: number

  type: POD_TYPE
  description: string

  date: string
  modificationDate: string

  userId: number
  missionId: number

  technicalLevel: number
  riskLevel: number
  irregularLevel: number
  instabilityLevel: number
  slipperinessLevel: number
  obstacleHeightLevel: number
  longitudinalGradientLevel: number
  longitudinalGradientDangerLevel: number
  widthLevel: number
  downstreamSlopeGradient: number
  downstreamSlopeLength: number

  hasLadders: boolean
  hasBridges: boolean
  hasStairs: boolean
  isVertigo: boolean
  isNarrow: boolean
  hasSteepTransversalIncline: boolean
  hasHandHelp: boolean
  isForestPath: boolean
  isRidge: boolean
  hasUpstreamObstacle: boolean
  isSlopeTowardsFall: boolean
  isPoorlyMarked: boolean
  hasSpecialImpactSituation: boolean
  probableImpact: boolean
  hasSafetyGuardrail: boolean
  hasRopes: boolean
  hasIcyPassage: boolean
  hasStream: boolean

  location: Coordinates
  images: number[]

  language: string
  isDeleted: boolean
  status: POD_STATUS
}

export type PodQueryLevelFilters = {
  [key in PodLevel | 'technicalLevel' | 'riskLevel']?: [number, number]
}

export interface PodQueryFilters {
  users: number[]
  levels: PodQueryLevelFilters
  status?: POD_STATUS[]
  types?: POD_TYPE[]
}

export interface PodQuery {
  itemsPerPage: number
  page: number
  orderBy?: { key: string; order: 'asc' | 'desc' }
  filters?: PodQueryFilters
}

export interface PodQueryResult {
  items: Pod[]
  total: number
}

export interface Route {
  id: number
  name: string
  description: string

  type: number

  technicalLevel: number
  riskLevel: number
  physicalLevel: number
  irregularLevel: number
  instabilityLevel: number
  slipperinessLevel: number
  obstacleHeightLevel: number
  longitudinalGradientLevel: number
  widthLevel: number
  heightGain: number
  heightLoss: number

  duration: number
  distance: number

  hasLadders: boolean
  hasBridges: boolean
  hasStairs: boolean
  isVertigo: boolean

  points: Coordinates[]
  pods?: Pod[]
  start?: Coordinates
}

export interface SavedRoute extends Route {
  date: string
}

export interface Segment {
  id: number
  coordinates: [number, number][]
  length?: number
}

export interface Mission {
  id?: number
  creatorId?: number
  userId: number
  name: string
  reference: boolean
  dueDate: string

  segments?: Segment[]
  pods?: Pod[]

  status?: MISSION_STATUS
}

export interface User {
  id: number
  firstname: string
  lastname: string
  email: string
  roleId: number
}

export interface MessageResponse {
  message: string
}
