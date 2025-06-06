import 'package:latlong2/latlong.dart';

class Point {
  final double lat;
  final double lng;

  Point({required this.lat, required this.lng});

  factory Point.fromMap(Map<String, dynamic> data) {
    return Point(lat: data["lat"] as double, lng: data["lng"] as double);
  }

  Point.defaultLocation() : lat = 46.2830, lng = 7.5383;

  LatLng toLatLng() => LatLng(lat, lng);

  @override
  String toString() {
    return "Point(lat: $lat, lng: $lng)";
  }
}

extension PointConverter on LatLng {
  Point toPoint() => Point(lat: latitude, lng: longitude);
}
