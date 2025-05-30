/**
 * Extracts the max value from a list of pods and applies it with the setter function
 * @param pods List of pods
 * @param setter Setter function, called with key, value arguments
 */
export default function applyPodFeatures(pods = [], setter = () => {}) {
  const features = {
    technicalLevel: 0,
    riskLevel: 0,
    irregularLevel: 0,
    instabilityLevel: 0,
    slipperinessLevel: 0,
    obstacleHeightLevel: 0,
    longitudinalGradientLevel: 0,
    widthLevel: 0,
    hasLadders: false,
    hasBridges: false,
    hasStairs: false,
    isVertigo: false,
  }

  pods.forEach((pod) => {
    Object.keys(features).forEach((key) => {
      const feature = features[key]
      const podValue = pod[key]
      if (typeof feature !== 'boolean') {
        features[key] = Math.max(feature, podValue)
      } else {
        features[key] = feature || podValue
      }
    })
  })

  Object.keys(features).forEach((key) => {
    setter(key, features[key])
  })
}
