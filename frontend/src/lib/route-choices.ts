export type BaseLevel = 'technicalLevel' | 'riskLevel'

export type RouteLevel =
  | BaseLevel
  | 'physicalLevel'
  | 'irregularLevel'
  | 'instabilityLevel'
  | 'slipperinessLevel'
  | 'obstacleHeightLevel'
  | 'longitudinalGradientLevel'
  | 'widthLevel'
  | 'type'

export interface RouteChoice {
  value: number
  key: string
}

const TechnicalLevels: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.technicalLevel.easy' },
  { value: 2, key: 'routeChoices.technicalLevel.littleDifficult' },
  { value: 3, key: 'routeChoices.technicalLevel.quiteDifficult' },
  { value: 4, key: 'routeChoices.technicalLevel.difficult' },
  { value: 5, key: 'routeChoices.technicalLevel.veryDifficult' },
]

const RiskLevels: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.riskLevel.veryLow' },
  { value: 2, key: 'routeChoices.riskLevel.low' },
  { value: 3, key: 'routeChoices.riskLevel.medium' },
  { value: 4, key: 'routeChoices.riskLevel.high' },
  { value: 5, key: 'routeChoices.riskLevel.veryHigh' },
]

const PhysicalLevels: RouteChoice[] = RiskLevels

const IrregularLevel: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.irregularLevel.regular' },
  { value: 2, key: 'routeChoices.irregularLevel.fairlyRegular' },
  { value: 3, key: 'routeChoices.irregularLevel.irregular' },
  { value: 4, key: 'routeChoices.irregularLevel.veryIrregular' },
]

const InstabilityLevels: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.instabilityLevel.stable' },
  { value: 2, key: 'routeChoices.instabilityLevel.fairlyStable' },
  { value: 3, key: 'routeChoices.instabilityLevel.unstable' },
  { value: 4, key: 'routeChoices.instabilityLevel.veryUnstable' },
]

const SlipperinessLevels: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.slipperinessLevel.notSlippery' },
  { value: 2, key: 'routeChoices.slipperinessLevel.quiteSlippery' },
  { value: 3, key: 'routeChoices.slipperinessLevel.slippery' },
  { value: 4, key: 'routeChoices.slipperinessLevel.verySlippery' },
]

const ObstacleHeightLevels: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.obstacleHeightLevel.level1' },
  { value: 2, key: 'routeChoices.obstacleHeightLevel.level2' },
  { value: 3, key: 'routeChoices.obstacleHeightLevel.level3' },
  { value: 4, key: 'routeChoices.obstacleHeightLevel.level4' },
  { value: 5, key: 'routeChoices.obstacleHeightLevel.climbingPassage' },
]

const LongitudinalGradientLevels: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.longitudinalGradientLevel.level1' },
  { value: 2, key: 'routeChoices.longitudinalGradientLevel.level2' },
  { value: 3, key: 'routeChoices.longitudinalGradientLevel.level3' },
  { value: 4, key: 'routeChoices.longitudinalGradientLevel.level4' },
  { value: 5, key: 'routeChoices.longitudinalGradientLevel.level5' },
]

const WidthLevels: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.widthLevel.size1' },
  { value: 2, key: 'routeChoices.widthLevel.size2' },
  { value: 3, key: 'routeChoices.widthLevel.size3' },
  { value: 4, key: 'routeChoices.widthLevel.size4' },
  { value: 5, key: 'routeChoices.widthLevel.size5' },
]

const Types: RouteChoice[] = [
  { value: 0, key: 'routeChoices.type.roundTrip' },
  { value: 1, key: 'routeChoices.type.loop' },
  { value: 2, key: 'routeChoices.type.oneWay' },
]

const levelMapping: { [key in RouteLevel]: RouteChoice[] } = {
  technicalLevel: TechnicalLevels,
  riskLevel: RiskLevels,
  physicalLevel: PhysicalLevels,
  irregularLevel: IrregularLevel,
  instabilityLevel: InstabilityLevels,
  slipperinessLevel: SlipperinessLevels,
  obstacleHeightLevel: ObstacleHeightLevels,
  longitudinalGradientLevel: LongitudinalGradientLevels,
  widthLevel: WidthLevels,
  type: Types,
}

function getChoiceForLevel(
  level: RouteLevel,
  includeNothingSelected: boolean = false,
): RouteChoice[] {
  if (includeNothingSelected) return levelMapping[level]!
  return levelMapping[level].filter((choice) => choice.key != 'general.nothingSelected')
}

const RouteChoices = {
  getChoiceForLevel,
  TechnicalLevels,
  RiskLevels,
  PhysicalLevels,
  IrregularLevel,
  InstabilityLevels,
  SlipperinessLevels,
  ObstacleHeightLevels,
  LongitudinalGradientLevels,
  WidthLevels,
  Types,
}

export default RouteChoices
