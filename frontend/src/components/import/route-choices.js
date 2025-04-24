const TechnicalLevels = [
  { value: 0, title: 'None' },
  { value: 1, title: 'Easy' },
  { value: 2, title: 'Little difficult' },
  { value: 3, title: 'Quite difficult' },
  { value: 4, title: 'Difficult' },
  { value: 5, title: 'Very difficult' },
]

const RiskLevels = [
  { value: 0, title: 'None' },
  { value: 1, title: 'Very low' },
  { value: 2, title: 'Low' },
  { value: 3, title: 'Medium' },
  { value: 4, title: 'High' },
  { value: 5, title: 'Very high' },
]

const PhysicalLevels = RiskLevels

const IrregularityLevels = [
  { value: 0, title: 'None' },
  { value: 1, title: 'Regular' },
  { value: 2, title: 'Fairly regular' },
  { value: 3, title: 'Irregular' },
  { value: 4, title: 'Very irregular' },
]

const InstabilityLevels = [
  { value: 0, title: 'None' },
  { value: 1, title: 'Stable' },
  { value: 2, title: 'Fairly stable' },
  { value: 3, title: 'Unstable' },
  { value: 4, title: 'Very unstable' },
]

const SlipperinessLevels = [
  { value: 0, title: 'None' },
  { value: 1, title: 'Not slippery' },
  { value: 2, title: 'Quite slippery' },
  { value: 3, title: 'Slippery' },
  { value: 4, title: 'Very slippery' },
]

const ObstacleHeights = [
  { value: 0, title: 'None' },
  { value: 1, title: '< 10 cm' },
  { value: 2, title: '10-20 cm' },
  { value: 3, title: '21-50 cm' },
  { value: 4, title: '> 50 cm' },
  { value: 5, title: 'Climbing passage' },
]

const LongitudinalGradientLevels = [
  { value: 0, title: 'None' },
  { value: 1, title: '< 10° or < 18%' },
  { value: 2, title: '10-20° or 18-36%' },
  { value: 3, title: '21-30° or 37-58%' },
  { value: 4, title: '31-40° or 59-83%' },
  { value: 5, title: '> 40° or > 83%' },
]

const WidthSizes = [
  { value: 0, title: 'None' },
  { value: 1, title: '> 200 cm' },
  { value: 2, title: '121-200 cm' },
  { value: 3, title: '81-120 cm' },
  { value: 4, title: '31-80 cm' },
  { value: 5, title: '≤ 30 cm' },
]

const Types = [
  { value: 0, title: 'Round trip' },
  { value: 1, title: 'Loop' },
  { value: 2, title: 'One way' },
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
