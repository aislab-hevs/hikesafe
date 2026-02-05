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

const IrregularityLevels: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.irregularityLevel.regular' },
  { value: 2, key: 'routeChoices.irregularityLevel.fairlyRegular' },
  { value: 3, key: 'routeChoices.irregularityLevel.irregular' },
  { value: 4, key: 'routeChoices.irregularityLevel.veryIrregular' },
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

const ObstacleHeights: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.obstacleHeight.level1' },
  { value: 2, key: 'routeChoices.obstacleHeight.level2' },
  { value: 3, key: 'routeChoices.obstacleHeight.level3' },
  { value: 4, key: 'routeChoices.obstacleHeight.level4' },
  { value: 5, key: 'routeChoices.obstacleHeight.climbingPassage' },
]

const LongitudinalGradientLevels: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.longitudinalGradientLevel.level1' },
  { value: 2, key: 'routeChoices.longitudinalGradientLevel.level2' },
  { value: 3, key: 'routeChoices.longitudinalGradientLevel.level3' },
  { value: 4, key: 'routeChoices.longitudinalGradientLevel.level4' },
  { value: 5, key: 'routeChoices.longitudinalGradientLevel.level5' },
]

const WidthSizes: RouteChoice[] = [
  { value: 0, key: 'general.nothingSelected' },
  { value: 1, key: 'routeChoices.widthSize.size1' },
  { value: 2, key: 'routeChoices.widthSize.size2' },
  { value: 3, key: 'routeChoices.widthSize.size3' },
  { value: 4, key: 'routeChoices.widthSize.size4' },
  { value: 5, key: 'routeChoices.widthSize.size5' },
]

const Types: RouteChoice[] = [
  { value: 0, key: 'routeChoices.type.roundTrip' },
  { value: 1, key: 'routeChoices.type.loop' },
  { value: 2, key: 'routeChoices.type.oneWay' },
]

const RouteChoices = {
  TechnicalLevels,
  RiskLevels,
  PhysicalLevels,
  IrregularityLevels,
  InstabilityLevels,
  SlipperinessLevels,
  ObstacleHeights,
  LongitudinalGradientLevels,
  WidthSizes,
  Types,
}

export default RouteChoices
