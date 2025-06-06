import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/point.dart';
import 'package:hikesafe/screens/home/mission_view/components/mission_controller.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';
import 'package:hikesafe/screens/home/pod_form/components/pod_map.dart';
import 'package:latlong2/latlong.dart';

class LocationForm extends StatefulWidget {
  const LocationForm({super.key});

  @override
  State<LocationForm> createState() => _LocationFormState();
}

class _LocationFormState extends State<LocationForm> {
  final FieldController _controller = Get.find<FieldController>();
  final MissionController _missionController = Get.find<MissionController>();
  late final LatLng? _initialCenter;

  @override
  void initState() {
    super.initState();

    Point? controllerValue = _controller.getValue("location") as Point?;
    if (controllerValue == null) {
      _initialCenter = null;
    } else {
      _initialCenter = controllerValue.toLatLng();
    }

    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (controllerValue == null) _controller.setValue("location", Point.defaultLocation());
      _controller.setRequiredFields([]);
    });
  }

  void _onChange(LatLng newPosition) {
    if (_controller.viewMode) return;
    _controller.setValue("location", newPosition.toPoint());
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Expanded(
          child: PodMap(
            initialCenter: _initialCenter,
            onChange: _onChange,
            segments: _missionController.mission.value.segments,
          ),
        ),
      ],
    );
  }
}
