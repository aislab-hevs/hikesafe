export default function applyPodFeatures(pods = [], setter = () => {}) {
  const features = {
    technicalLevel: { key: 'technicalLevel', value: 0 },
    riskLevel: { key: 'riskLevel', value: 0 },
    maxIrregularity: { key: 'irregularLevel', value: 0 },
    maxInstability: { key: 'instabilityLevel', value: 0 },
    maxSlipperiness: { key: 'slipperinessLevel', value: 0 },
    maxObstacleSize: { key: 'obstacleHeightLevel', value: 0 },
    maxSteepness: { key: 'longitudinalGradientLevel', value: 0 },
    maxWidth: { key: 'widthLevel', value: 0 },
    ladders: { key: 'hasLadders', value: false },
    bridges: { key: 'hasBridges', value: false },
    stairs: { key: 'hasStairs', value: false },
    vertigo: { key: 'isVertigo', value: false },
  }

  pods.forEach((pod) => {
    Object.keys(features).forEach((featureKey) => {
      const feature = features[featureKey]
      const podValue = pod[feature.key]
      if (typeof feature.value !== 'boolean') {
        features[featureKey].value = Math.max(feature.value, podValue)
      } else {
        features[featureKey].value = feature.value || podValue
      }
    })
  })

  Object.keys(features).forEach((featureKey) => {
    setter(featureKey, features[featureKey].value)
  })
}
