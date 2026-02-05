import 'dart:typed_data';

import 'package:change_case/change_case.dart';
import 'package:hikesafe/models/point.dart';
import 'package:hikesafe/services/api/api_service.dart';
import 'package:hikesafe/services/api/extensions/pods.dart';

enum PodStatus {
  validated,
  pending,
  requestedChanges,
  rejected;

  static PodStatus fromString(String status) =>
      PodStatus.values.firstWhere((podStatus) => podStatus.toString() == "PodStatus.$status");
}

enum PodType {
  other,
  path,
  stream,
  crest,
  ladders,
  stairs,
  obstacle,
  temporaryObstacle,
  slope,
  stones,
  bridge,
  roots;

  int get id => PodType.values.indexOf(this) + 1;

  static PodType fromId(int id) => PodType.values[id - 1];

  static PodType fromString(String status) => PodType.values.firstWhere(
    (podType) => podType.toString() == "PodType.${status.toCamelCase()}",
  );

  String toSnackCaseString() => toString().split(".")[1].toSnakeCase().toUpperCase();
}

class Pod {
  final int id;
  final int missionId;

  final PodType type;
  final String? description;

  final DateTime date;
  final DateTime? modificationDate;

  final Map<String, int> levels;
  final Map<String, bool> flags;

  final Point location;
  final List<int> imageIds;
  List<Uint8List> images;

  final String language;
  final PodStatus status;

  Pod({
    required this.id,
    required this.missionId,
    required this.type,
    required this.description,
    required this.date,
    required this.modificationDate,
    required this.levels,
    required this.flags,
    required this.location,
    required this.imageIds,
    this.images = const [],
    required this.language,
    required this.status,
  });

  factory Pod.fromMap(Map<String, dynamic> data) {
    final PodStatus status = PodStatus.fromString((data["status"] as String).toLowerCase());
    final PodType type = data["type"] != null
        ? PodType.fromString(data["type"] as String)
        : PodType.fromId(data["type_id"] as int);

    final Map<String, int> levels = {};
    final Map<String, bool> flags = {};

    data.forEach((String key, dynamic value) {
      if (value is int && !(key.toLowerCase()).endsWith("id")) {
        levels[key] = value;
      } else if (value is bool) {
        flags[key] = value;
      }
    });

    return Pod(
      id: data["id"] as int,
      missionId: data["missionId"] as int,
      type: type,
      description: data["description"] as String?,
      date: DateTime.parse(data["date"] as String),
      modificationDate: data["modificationDate"] != null
          ? DateTime.parse(data["modificationDate"])
          : null,
      levels: levels,
      flags: flags,
      location: Point.fromMap(data["location"]),
      imageIds: (data["images"] as List<dynamic>).map((id) => id as int).toList(),
      language: data["language"] as String,
      status: status,
    );
  }

  Future<void> loadImages() async {
    if (images.length == imageIds.length) return;
    List<Uint8List> podImages = [];

    for (int imageId in imageIds) {
      Uint8List image = await APIService().getPodImage(imageId);
      podImages.add(image);
    }

    images = podImages;
  }

  @override
  String toString() {
    return "Pod(id: $id, missionId: $missionId, type: $type, description: $description, date: $date, modificationDate: $modificationDate, levels: $levels, flags: $flags, location: $location, imageIds: $imageIds, images: ${images.length} language: $language, status: $status)";
  }
}
