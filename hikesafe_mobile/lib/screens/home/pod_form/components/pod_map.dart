import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:flutter_map_animations/flutter_map_animations.dart';
import 'package:flutter_map_compass/flutter_map_compass.dart';
import 'package:geolocator/geolocator.dart';
import 'package:hikesafe/lib/map_defaults.dart';
import 'package:hikesafe/models/mission.dart';
import 'package:latlong2/latlong.dart';

class PodMap extends StatefulWidget {
  const PodMap({
    super.key,
    this.showLocationButton = true,
    this.onChange,
    this.initialCenter,
    this.segments = const <Segment>[],
  });

  final LatLng? initialCenter;
  final bool showLocationButton;
  final Function(LatLng)? onChange;
  final List<Segment> segments;

  @override
  State<PodMap> createState() => _PodMapState();
}

class _PodMapState extends State<PodMap> with TickerProviderStateMixin {
  late final AnimatedMapController _controller = AnimatedMapController(vsync: this);
  late LatLng _center;
  bool _loadingPosition = false;

  @override
  void initState() {
    super.initState();
    _center = widget.initialCenter ?? const LatLng(46.2830, 7.5383);
  }

  void _updateCenter(LatLng center) {
    setState(() => _center = center);
    if (widget.onChange != null) widget.onChange!(center);
  }

  Future<Position> _determinePosition() async {
    bool serviceEnabled;
    LocationPermission permission;

    serviceEnabled = await Geolocator.isLocationServiceEnabled();
    if (!serviceEnabled) {
      return Future.error("Location services are disabled.");
    }

    permission = await Geolocator.checkPermission();
    if (permission == LocationPermission.denied) {
      permission = await Geolocator.requestPermission();
      if (permission == LocationPermission.denied) {
        return Future.error("Location permissions are denied");
      }
    }

    if (permission == LocationPermission.deniedForever) {
      return Future.error(
        "Location permissions are permanently denied, we cannot request permissions.",
      );
    }

    return await Geolocator.getCurrentPosition();
  }

  Future<void> _centerOnUser() async {
    setState(() => _loadingPosition = true);

    try {
      Position currentPosition = await _determinePosition();
      double currentZoom = _controller.mapController.camera.zoom;
      LatLng position = LatLng(currentPosition.latitude, currentPosition.longitude);

      _controller.animateTo(dest: position, zoom: currentZoom >= 16 ? currentZoom : 16);
      _updateCenter(position);
    } finally {
      setState(() => _loadingPosition = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        FlutterMap(
          mapController: _controller.mapController,
          options: MapOptions(
            onPositionChanged: (camera, hasGesture) => _updateCenter(camera.center),
            cameraConstraint: CameraConstraint.contain(bounds: MapDefaults.switzerlandBounds),
            initialCenter: _center,
          ),
          children: [
            MapDefaults.swissTopoLayer,
            const MapCompass.cupertino(hideIfRotatedNorth: true),
            PolylineLayer(
              polylines: widget.segments
                  .map((segment) => segment.toPolyLine(Theme.of(context).primaryColor))
                  .toList(),
            ),
            MarkerLayer(
              markers: [
                Marker(
                  point: _center,
                  width: 40,
                  height: 40,
                  child: Icon(Icons.adjust, size: 40, color: Colors.orange),
                ),
              ],
            ),
          ],
        ),
        if (widget.showLocationButton)
          Positioned(
            bottom: 20,
            right: 20,
            child: FloatingActionButton(
              shape: const CircleBorder(),
              onPressed: _loadingPosition ? null : _centerOnUser,
              child: _loadingPosition
                  ? Transform.scale(scale: 0.7, child: CircularProgressIndicator())
                  : Icon(Icons.my_location),
            ),
          ),
      ],
    );
  }
}
