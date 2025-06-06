import 'package:get/get.dart';
import 'package:hikesafe/models/pod_field.dart';

class PodFieldStore {
  static const List<PodField> fields = [
    PodField(
      id: "type",
      dbKey: "type_id",
      category: PodFieldCategory.generalInfo,
      type: PodFieldType.dropdown,
      maxOptionValue: 12,
      required: true,
    ),
    PodField(
      id: "description",
      dbKey: "description",
      category: PodFieldCategory.generalInfo,
      type: PodFieldType.textArea,
      maxOptionValue: 12,
    ),
    PodField(
      id: "technicalLevel",
      dbKey: "technical_level",
      category: PodFieldCategory.technicalLevel,
      type: PodFieldType.levelSelector,
      required: true,
    ),
    PodField(
      id: "riskLevel",
      dbKey: "risk_level",
      category: PodFieldCategory.riskLevel,
      type: PodFieldType.levelSelector,
      required: true,
    ),
    PodField(
      id: "irregularLevel",
      dbKey: "irregular_level",
      category: PodFieldCategory.technicalDimension,
      type: PodFieldType.dropdown,
      maxOptionValue: 4,
      required: true,
    ),
    PodField(
      id: "instabilityLevel",
      dbKey: "instability_level",
      category: PodFieldCategory.technicalDimension,
      type: PodFieldType.dropdown,
      maxOptionValue: 4,
      required: true,
    ),
    PodField(
      id: "slipperinessLevel",
      dbKey: "slipperiness_level",
      category: PodFieldCategory.technicalDimension,
      type: PodFieldType.dropdown,
      maxOptionValue: 4,
      required: true,
    ),
    PodField(
      id: "obstacleHeightLevel",
      dbKey: "obstacle_height_level",
      category: PodFieldCategory.technicalDimension,
      type: PodFieldType.dropdown,
      maxOptionValue: 5,
      required: true,
    ),
    PodField(
      id: "longitudinalGradientLevel",
      dbKey: "longitudinal_gradient_level",
      category: PodFieldCategory.technicalDimension,
      type: PodFieldType.dropdown,
      maxOptionValue: 5,
      required: true,
    ),
    PodField(
      id: "widthLevel",
      dbKey: "width_level",
      category: PodFieldCategory.dangerDimension,
      type: PodFieldType.dropdown,
      maxOptionValue: 5,
      required: true,
    ),
    PodField(
      id: "longitudinalGradientDangerLevel",
      dbKey: "longitudinal_gradient_danger_level",
      category: PodFieldCategory.dangerDimension,
      type: PodFieldType.dropdown,
      maxOptionValue: 5,
      required: true,
    ),
    PodField(
      id: "downstreamSlopeGradient",
      dbKey: "downstream_slope_gradient",
      category: PodFieldCategory.dangerDimension,
      type: PodFieldType.dropdown,
      maxOptionValue: 5,
      required: true,
    ),
    PodField(
      id: "downstreamSlopeLength",
      dbKey: "downstream_slope_length",
      category: PodFieldCategory.dangerDimension,
      type: PodFieldType.dropdown,
      maxOptionValue: 6,
      required: true,
    ),
    PodField(
      id: "isNarrow",
      dbKey: "is_narrow",
      category: PodFieldCategory.otherFactorsTechnical,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasSteepTransversalIncline",
      dbKey: "has_steep_transversal_incline",
      category: PodFieldCategory.otherFactorsTechnical,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasHandHelp",
      dbKey: "has_hand_help",
      category: PodFieldCategory.helpForHands,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "isForestPath",
      dbKey: "is_forest_path",
      category: PodFieldCategory.pathEnvironment,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "isRidge",
      dbKey: "is_ridge",
      category: PodFieldCategory.otherFactorsDanger,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasUpstreamObstacle",
      dbKey: "has_upstream_obstacle",
      category: PodFieldCategory.otherFactorsDanger,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "isSlopeTowardsFall",
      dbKey: "is_slope_towards_fall",
      category: PodFieldCategory.otherFactorsDanger,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "isPoorlyMarked",
      dbKey: "is_poorly_marked",
      category: PodFieldCategory.otherFactorsDanger,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasSpecialImpactSituation",
      dbKey: "has_special_impact_situation",
      category: PodFieldCategory.otherFactorsDanger,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "probableImpact",
      dbKey: "probable_impact",
      category: PodFieldCategory.otherFactorsDanger,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasSafetyGuardrail",
      dbKey: "has_safety_guardrail",
      category: PodFieldCategory.technicalEquipment,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasRopes",
      dbKey: "has_ropes",
      category: PodFieldCategory.technicalEquipment,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasBridges",
      dbKey: "has_bridges",
      category: PodFieldCategory.otherDimensions,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "isVertigo",
      dbKey: "is_vertigo",
      category: PodFieldCategory.otherDimensions,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasStairs",
      dbKey: "has_stairs",
      category: PodFieldCategory.otherDimensions,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasLadders",
      dbKey: "has_ladders",
      category: PodFieldCategory.otherDimensions,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasIcyPassage",
      dbKey: "has_icy_passage",
      category: PodFieldCategory.otherDimensions,
      type: PodFieldType.checkbox,
    ),
    PodField(
      id: "hasStream",
      dbKey: "has_stream",
      category: PodFieldCategory.otherDimensions,
      type: PodFieldType.checkbox,
    ),
  ];

  static PodField? getById(String id) =>
      PodFieldStore.fields.firstWhereOrNull((element) => element.id == id);

  static List<PodField> getByCategory(PodFieldCategory category) =>
      fields.where((field) => field.category == category).toList();

  static List<String> getRequiredFields(List<PodFieldCategory> categories) {
    List<String> fields = [];

    for (PodFieldCategory category in categories) {
      fields.addAll(
        getByCategory(category).where((field) => field.required).map((field) => field.dbKey),
      );
    }

    return fields;
  }
}
