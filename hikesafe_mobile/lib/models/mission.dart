import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:hikesafe/models/mission_status.dart';
import 'package:hikesafe/models/pod.dart';
import 'package:latlong2/latlong.dart';

class Mission {
  int id;
  int creatorId;
  int userId;
  String name;
  bool reference;
  String dueDate;
  MissionStatus status;
  List<Segment> segments;
  List<Pod> pods;

  Mission({
    required this.id,
    required this.creatorId,
    required this.userId,
    required this.name,
    required this.reference,
    required this.dueDate,
    required this.status,
    List<Segment>? segments,
    List<Pod>? pods,
  }) : segments = segments ?? [],
       pods = pods ?? [];

  factory Mission.fromMap(Map<String, dynamic> data) {
    return Mission(
      id: data["id"] as int,
      creatorId: data["creatorId"] as int,
      userId: data["userId"] as int,
      name: data["name"] as String,
      reference: data["reference"] as bool,
      dueDate: (data["dueDate"] as String).split("-").reversed.join("."),
      status: MissionStatus.fromString(data["status"] as String),
      segments: data.containsKey("segments") && data["segments"] != null
          ? (data["segments"] as List<dynamic>).map((segment) => Segment.fromMap(segment)).toList()
          : [],
      pods: data.containsKey("pods") && data["pods"] != null
          ? (data["pods"] as List<dynamic>).map((pod) => Pod.fromMap(pod)).toList()
          : [],
    );
  }

  @override
  String toString() {
    return "Mission(id: $id, creatorId: $creatorId, userId: $userId, name: $name, reference: $reference, dueDate: $dueDate, status: $status, segments: ${segments.length}, pods: ${pods.length})";
  }
}

class Segment {
  int id;
  List<List<double>> coordinates;

  Segment({required this.id, required this.coordinates});

  Segment.fromMap(Map<String, dynamic> map)
    : this(
        id: map["id"],
        coordinates: (map["coordinates"] as List)
            .map((inner) => (inner as List).cast<double>())
            .toList(),
      );

  Polyline toPolyLine(Color color) {
    return Polyline(
      color: color,
      strokeWidth: 8,
      points: coordinates
          .map((List<double> coordinates) => LatLng(coordinates[0], coordinates[1]))
          .toList(),
    );
  }
}
