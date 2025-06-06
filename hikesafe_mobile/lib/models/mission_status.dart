import 'package:change_case/change_case.dart';
import 'package:flutter/material.dart';

enum MissionStatus {
  toDo,
  started,
  stopped,
  toValidate,
  validated,
  training,
  exam;

  factory MissionStatus.fromString(String status) {
    return MissionStatus.values.firstWhere(
      (mealType) => mealType.toString() == "MissionStatus.${status.toCamelCase()}",
      orElse: () => MissionStatus.validated,
    );
  }

  String toShortString() => toString().split(".").last;

  Map<String, dynamic> toJson() {
    return {"status": toShortString().toConstantCase()};
  }

  Color mapStatusColor() {
    switch (this) {
      case MissionStatus.started:
        return Colors.teal;
      case MissionStatus.stopped:
        return Colors.red;
      case MissionStatus.toDo:
        return Colors.blue;
      case MissionStatus.toValidate:
        return Colors.orange;
      case MissionStatus.validated:
        return Colors.green;
      default:
        return Colors.black;
    }
  }
}
