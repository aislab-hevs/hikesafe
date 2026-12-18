export type PodLevel =
  | 'irregularLevel'
  | 'instabilityLevel'
  | 'slipperinessLevel'
  | 'obstacleHeightLevel'
  | 'longitudinalGradientLevel'
  | 'longitudinalGradientDangerLevel'
  | 'widthLevel'
  | 'downstreamSlopeGradient'
  | 'downstreamSlopeLength'

export type PodFeature =
  | 'hasLadders'
  | 'hasBridges'
  | 'hasStairs'
  | 'isVertigo'
  | 'isNarrow'
  | 'hasSteepTransversalIncline'
  | 'hasHandHelp'
  | 'isForestPath'
  | 'isRidge'
  | 'hasUpstreamObstacle'
  | 'isSlopeTowardsFall'
  | 'isPoorlyMarked'
  | 'hasSpecialImpactSituation'
  | 'probableImpact'
  | 'hasSafetyGuardrail'
  | 'hasRopes'
  | 'hasIcyPassage'
  | 'hasStream'

export interface PodChoice {
  value: number
  key: string
}

const IrregularLevels: PodChoice[] = [
  { value: 1, key: 'routeChoices.irregularLevel.regular' },
  { value: 2, key: 'routeChoices.irregularLevel.fairlyRegular' },
  { value: 3, key: 'routeChoices.irregularLevel.irregular' },
  { value: 4, key: 'routeChoices.irregularLevel.veryIrregular' },
]

const InstabilityLevels: PodChoice[] = [
  { value: 1, key: 'routeChoices.instabilityLevel.stable' },
  { value: 2, key: 'routeChoices.instabilityLevel.fairlyStable' },
  { value: 3, key: 'routeChoices.instabilityLevel.unstable' },
  { value: 4, key: 'routeChoices.instabilityLevel.veryUnstable' },
]

const SlipperinessLevels: PodChoice[] = [
  { value: 1, key: 'routeChoices.slipperinessLevel.notSlippery' },
  { value: 2, key: 'routeChoices.slipperinessLevel.quiteSlippery' },
  { value: 3, key: 'routeChoices.slipperinessLevel.slippery' },
  { value: 4, key: 'routeChoices.slipperinessLevel.verySlippery' },
]

const ObstacleHeightLevels: PodChoice[] = [
  { value: 1, key: 'routeChoices.obstacleHeightLevel.level1' },
  { value: 2, key: 'routeChoices.obstacleHeightLevel.level2' },
  { value: 3, key: 'routeChoices.obstacleHeightLevel.level3' },
  { value: 4, key: 'routeChoices.obstacleHeightLevel.level4' },
  { value: 5, key: 'routeChoices.obstacleHeightLevel.climbingPassage' },
]

const LongitudinalGradientLevels: PodChoice[] = [
  { value: 1, key: 'routeChoices.longitudinalGradientLevel.level1' },
  { value: 2, key: 'routeChoices.longitudinalGradientLevel.level2' },
  { value: 3, key: 'routeChoices.longitudinalGradientLevel.level3' },
  { value: 4, key: 'routeChoices.longitudinalGradientLevel.level4' },
  { value: 5, key: 'routeChoices.longitudinalGradientLevel.level5' },
]

const LongitudinalGradientDangerLevels: PodChoice[] = LongitudinalGradientLevels

const WidthLevels: PodChoice[] = [
  { value: 1, key: 'routeChoices.widthLevel.size1' },
  { value: 2, key: 'routeChoices.widthLevel.size2' },
  { value: 3, key: 'routeChoices.widthLevel.size3' },
  { value: 4, key: 'routeChoices.widthLevel.size4' },
  { value: 5, key: 'routeChoices.widthLevel.size5' },
]

const DownstreamSlopeGradientLevels: PodChoice[] = [
  { value: 1, key: 'podChoices.downstreamSlopeGradient.level1' },
  { value: 2, key: 'podChoices.downstreamSlopeGradient.level2' },
  { value: 3, key: 'podChoices.downstreamSlopeGradient.level3' },
  { value: 4, key: 'podChoices.downstreamSlopeGradient.level4' },
  { value: 5, key: 'podChoices.downstreamSlopeGradient.level5' },
]

const DownstreamSlopeLengthLevels: PodChoice[] = [
  { value: 1, key: 'podChoices.downstreamSlopeLength.level1' },
  { value: 2, key: 'podChoices.downstreamSlopeLength.level2' },
  { value: 3, key: 'podChoices.downstreamSlopeLength.level3' },
  { value: 4, key: 'podChoices.downstreamSlopeLength.level4' },
  { value: 5, key: 'podChoices.downstreamSlopeLength.level5' },
  { value: 6, key: 'podChoices.downstreamSlopeLength.level6' },
]

const levelMapping: { [key in PodLevel]: PodChoice[] } = {
  irregularLevel: IrregularLevels,
  instabilityLevel: InstabilityLevels,
  slipperinessLevel: SlipperinessLevels,
  obstacleHeightLevel: ObstacleHeightLevels,
  longitudinalGradientLevel: LongitudinalGradientLevels,
  longitudinalGradientDangerLevel: LongitudinalGradientDangerLevels,
  widthLevel: WidthLevels,
  downstreamSlopeGradient: DownstreamSlopeGradientLevels,
  downstreamSlopeLength: DownstreamSlopeLengthLevels,
}

function getChoicesForLevel(level: PodLevel): PodChoice[] {
  return levelMapping[level]
}

const PodChoices = {
  getChoicesForLevel,
  IrregularLevels,
  InstabilityLevels,
  SlipperinessLevels,
  ObstacleHeightLevels,
  LongitudinalGradientLevels,
  LongitudinalGradientDangerLevels,
  WidthLevels,
  DownstreamSlopeGradientLevels,
  DownstreamSlopeLengthLevels,
}

export default PodChoices
