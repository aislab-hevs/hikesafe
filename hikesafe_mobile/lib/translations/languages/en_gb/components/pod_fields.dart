const Map<String, String> englishPodFields = {
  "generalInfo": "General POD information",
  "technicalLevel": "Technical level",
  "riskLevel": "Risk level",
  "technicalDimension": "Technical dimensions",
  "dangerDimension": "Danger dimensions",
  "otherFactorsTechnical": "Other factors (technical)",
  "helpForHands": "Help for hands",
  "pathEnvironment": "Path environment",
  "otherFactorsDanger": "Other factors (danger)",
  "technicalEquipment": "Technical equipment for protection or assistance",
  "otherDimensions": "Other dimensions",

  "type_label": "POD Type",
  "type_1": "Other",
  "type_2": "Path",
  "type_3": "Stream",
  "type_4": "Crest",
  "type_5": "Ladders",
  "type_6": "Stairs",
  "type_7": "Obstacle",
  "type_8": "Temporary Obstacle",
  "type_9": "Slope",
  "type_10": "Stones",
  "type_11": "Bridge",
  "type_12": "Roots",

  "description_label": "POD Description (optional)",

  "technicalLevel_label": "Technical level",
  "technicalLevel_1": "Easy",
  "technicalLevel_2": "Fairly easy",
  "technicalLevel_3": "Somewhat difficult",
  "technicalLevel_4": "Difficult",
  "technicalLevel_5": "Very difficult",

  "riskLevel_label": "Risk level",
  "riskLevel_1": "Low",
  "riskLevel_2": "Fairly low",
  "riskLevel_3": "Medium",
  "riskLevel_4": "Fairly high",
  "riskLevel_5": "High",

  "irregularLevel_label": "Irregularity of the path",
  "irregularLevel_help":
      "Regular: The entire sole can be straightened\nQuite irregular: Approx. 2/3 of the sole can be applied\nIrregular: Approx. 1/3 of the sole can be laid\nVery uneven: The sole can only be laid occasionally",
  "irregularLevel_1": "Regular",
  "irregularLevel_2": "Fairly Regular",
  "irregularLevel_3": "Irregular",
  "irregularLevel_4": "Very Irregular",

  "instabilityLevel_label": "Instability",
  "instabilityLevel_help":
      "Stable: Hard surface, fine gravel, earthy ground\nFairly stable: Coarse gravel, some loose stones\nUnstable: Lots of loose stones\nVery unstable: Large loose stones, unstable boulders",
  "instabilityLevel_1": "Stable",
  "instabilityLevel_2": "Fairly Stable",
  "instabilityLevel_3": "Unstable",
  "instabilityLevel_4": "Very Unstable",

  "slipperinessLevel_label": "Slipperiness",
  "slipperinessLevel_help":
      "Not slippery: Rock with rough surface, quick drying\nFairly slippery: Roots, rock with rather rough surface, wooden planks\nSlippery: Roots, rock with rather smooth surface\nVery slippery: Rock with smooth surface, smooth roots, wet rocks",
  "slipperinessLevel_1": "Not Slippery",
  "slipperinessLevel_2": "Fairly Slippery",
  "slipperinessLevel_3": "Slippery",
  "slipperinessLevel_4": "Very Slippery",

  "obstacleHeightLevel_label": "Obstacle Step Height",
  "obstacleHeightLevel_help":
      "<10 cm: No obstacle or maximum ankle height\n10-20 cm: Corresponds to the average height of the steps of a staircase\n21-50 cm: Corresponds to a height between a step of a staircase and the knee \n>50cm: Corresponds to a height above the knee\nClimbing passages: Hands are absolutely necessary to move forward",
  "obstacleHeightLevel_1": "< 10cm",
  "obstacleHeightLevel_2": "10 - 20cm",
  "obstacleHeightLevel_3": "21 - 50cm",
  "obstacleHeightLevel_4": "> 50cm",
  "obstacleHeightLevel_5": "Climbing paths",

  "longitudinalGradientLevel_label": "Longitudinal Gradient",
  "longitudinalGradientLevel_help":
      "The longitudinal slope is the average slope of the path, measured over a distance of 5 to 15 meters",
  "longitudinalGradientLevel_1": "< 10° / < 18%",
  "longitudinalGradientLevel_2": "11 - 20° / 18 - 36%",
  "longitudinalGradientLevel_3": "21 - 30° / 37 - 58%",
  "longitudinalGradientLevel_4": "31 - 40° / 59 - 83%",
  "longitudinalGradientLevel_5": "40° / > 83%",

  "widthLevel_label": "Path Width",
  "widthLevel_help":
      "The width of the path corridor includes the course of the path as well as the passable ground. The measurement should be made at the narrowest point in the path",
  "widthLevel_1": "> 200cm",
  "widthLevel_2": "121 - 200cm",
  "widthLevel_3": "81 - 120cm",
  "widthLevel_4": "31 - 80cm",
  "widthLevel_5": "<= 30cm",

  "longitudinalGradientDangerLevel_label": "Longitudinal Gradient",
  "longitudinalGradientDangerLevel_help":
      "The longitudinal slope is the average slope of the path, measured over a distance of 5 to 15 meters",
  "longitudinalGradientDangerLevel_1": "< 10° / < 18%",
  "longitudinalGradientDangerLevel_2": "11 - 20° / 18 - 36%",
  "longitudinalGradientDangerLevel_3": "21 - 30° / 37 - 58%",
  "longitudinalGradientDangerLevel_4": "31 - 40° / 59 - 83%",
  "longitudinalGradientDangerLevel_5": "40° / > 83%",

  "downstreamSlopeGradient_label": "Downstream Slope Gradient",
  "downstreamSlopeGradient_help":
      "The gradient of the downstream slope corresponds to the inclination of the slope on the side towards which a watercourse descends (opposes the upstream). This is the slope, expressed in percent or degree, of the slope next to the path",
  "downstreamSlopeGradient_1": "Almost no slope (fall into the void impossible)",
  "downstreamSlopeGradient_2":
      "Slope passable without the help of hands (fall in the void hardly possible)",
  "downstreamSlopeGradient_3": "Slope passable only with the help of hands (possible fall)",
  "downstreamSlopeGradient_4": "Slope not passable without aids (probable fall)",
  "downstreamSlopeGradient_5": "Unpassable slopes or vertical cliff (almost sure fall)",

  "downstreamSlopeLength_label": "Longitudinal Gradient",
  "downstreamSlopeLength_help":
      "The length of the downstream slope corresponds to the length of the slope on the side towards which a watercourse descends (opposes the upstream). This is the length of the slope next to the path",
  "downstreamSlopeLength_1": "<= 5m",
  "downstreamSlopeLength_2": "6 - 10 m",
  "downstreamSlopeLength_3": "11 - 20 m",
  "downstreamSlopeLength_4": "> 20 m",
  "downstreamSlopeLength_5":
      "Vertical heel 1-3 m regardless of the length of the slope and the resulting inclination",
  "downstreamSlopeLength_6":
      "Vertical cliff > 3m or slope leading to a vertical cliff > 3m before the person stops",

  "isNarrow_label": "Lane width < 50 cm (less than hip width)",
  "hasSteepTransversalIncline_label": "Strong transversal inclination of the path",
  "hasHandHelp_label":
      "Available and useful aids (chain, steel cable, tight rope, stable handrail, natural or artificial holds)",
  "isForestPath_label":
      "Forest, woods (relatively many bushes or trees that could stop the fall or to which one could cling)",
  "isRidge_label": "Ridge (both sides of the path are exposed)",
  "hasUpstreamObstacle_label":
      "Upstream: cliff or obstacle; Little freedom of movement at shoulder height",
  "isSlopeTowardsFall_label": "Slope of the path towards the fall location",
  "isPoorlyMarked_label":
      "Unclear delineation of path edge to fall edge (path edge merging with fall edge, eroded path edge) or poor hazard identification/visibility",
  "hasSpecialImpactSituation_label":
      "Special impact situation (railroad, heavily used road, impetuous waters)",
  "probableImpact_label": "Collision with a rigid object (rock, tree) probable",
  "hasSafetyGuardrail_label":
      "Balustrade or fence, which can slow down or possibly prevent a fall into the void",
  "hasRopes_label": "Chain, steel cable, rope, handrail, handle (normally on the upstream side)",
  "hasBridges_label":
      "Suspension bridge without sufficient visual protection or slightly oscillating",
  "isVertigo_label": "Highly exposed passage with vertiginous view into the void",
  "hasStairs_label": "Staircase or bridge with metal gate with view through",
  "hasLadders_label": "Ladder",
  "hasIcyPassage_label": "Passages often icy in summer (especially if exposed NW - N - E)",
  "hasStream_label": "Stream that often rises in the afternoon without a bridge or footbridge",
};
