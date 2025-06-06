import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:flutter_map_compass/flutter_map_compass.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/loading_popup.dart';
import 'package:hikesafe/lib/map_defaults.dart';
import 'package:hikesafe/screens/home/mission_view/components/mission_controller.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';
import 'package:hikesafe/screens/home/pod_form/pod_form.dart';
import 'package:latlong2/latlong.dart';

class MissionMap extends GetView<MissionController> {
  const MissionMap({super.key});

  List<Polyline> _buildPolylines(BuildContext context) {
    return controller.mission.value.segments
        .map((segment) => segment.toPolyLine(Theme.of(context).colorScheme.primary))
        .toList();
  }

  LatLngBounds _boundsFromPolylines(List<Polyline> polylines) {
    if (polylines.isEmpty) return MapDefaults.switzerlandBounds;
    List<LatLng> points = polylines.expand((polyline) => polyline.points).toList();

    double minLat = points.first.latitude;
    double maxLat = points.first.latitude;
    double minLng = points.first.longitude;
    double maxLng = points.first.longitude;

    for (LatLng point in points) {
      if (point.latitude < minLat) minLat = point.latitude;
      if (point.latitude > maxLat) maxLat = point.latitude;
      if (point.longitude < minLng) minLng = point.longitude;
      if (point.longitude > maxLng) maxLng = point.longitude;
    }

    return LatLngBounds(
      LatLng(minLat, minLng), // southwest
      LatLng(maxLat, maxLng), // northeast
    );
  }

  @override
  Widget build(BuildContext context) {
    return Obx(() {
      final List<Polyline> polylines = _buildPolylines(context);

      return FlutterMap(
        options: MapOptions(
          cameraConstraint: CameraConstraint.contain(bounds: MapDefaults.switzerlandBounds),
          initialCameraFit: CameraFit.bounds(
            bounds: _boundsFromPolylines(polylines),
            padding: EdgeInsets.all(20),
          ),
        ),
        children: [
          MapDefaults.swissTopoLayer,
          const MapCompass.cupertino(hideIfRotatedNorth: true),
          PolylineLayer(polylines: polylines),
          MarkerLayer(
            alignment: Alignment.topCenter,
            markers: controller.mission.value.pods
                .map(
                  (pod) => Marker(
                    point: pod.location.toLatLng(),
                    rotate: true,
                    child: GestureDetector(
                      onTap: () {
                        LoadingPopup<void>().open(
                          () => pod.loadImages(),
                          (void _) => Get.to(() => PodForm(), binding: FieldBinding.fromPod(pod)),
                        );
                      },
                      child: Icon(Icons.location_on, size: 40, color: Colors.blue),
                    ),
                  ),
                )
                .toList(),
          ),
        ],
      );
    });
  }
}
