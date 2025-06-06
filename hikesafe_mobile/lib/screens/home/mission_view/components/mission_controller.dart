import 'dart:typed_data';

import 'package:get/get.dart';
import 'package:hikesafe/models/mission.dart';
import 'package:hikesafe/models/mission_status.dart';
import 'package:hikesafe/models/pod.dart';
import 'package:hikesafe/screens/home/mission_list/components/mission_list_controller.dart';
import 'package:hikesafe/services/api/api_service.dart';
import 'package:hikesafe/services/api/extensions/missions.dart';
import 'package:hikesafe/services/api/extensions/pods.dart';

class MissionBinding extends Bindings {
  final Mission mission;

  MissionBinding(this.mission);

  @override
  void dependencies() {
    Get.put(MissionController(mission: mission), permanent: false);
  }
}

class MissionController extends GetxController {
  final APIService _apiService = APIService();

  final Rx<Mission> mission;
  final RxBool loading = false.obs;

  bool get isMissionStarted => mission.value.status == MissionStatus.started;

  MissionListController get _missionListController => Get.find<MissionListController>();

  MissionController({required Mission mission}) : mission = mission.obs;

  @override
  void onInit() {
    super.onInit();
    loadDetailedMission();
  }

  Future<Mission> loadDetailedMission() async {
    loading.value = true;
    try {
      mission.value = await _apiService.getMissionById(mission.value.id, detailed: true);
      return mission.value;
    } finally {
      loading.value = false;
    }
  }

  Future<bool> updateMissionStatus(MissionStatus status) async {
    bool success = await _apiService.updateMissionStatus(mission.value.id, status);
    if (success) {
      mission.value.status = status;
      mission.refresh();
      _missionListController.updateMissionStatus(mission.value.id, status);
    }
    return success;
  }

  Future<void> addPod(Map<String, dynamic> podData) async {
    _addPodFields(podData);
    Pod pod = await APIService().createPod(podData);
    pod.images = podData["images"] as List<Uint8List>;
    mission.value.pods.add(pod);
    mission.refresh();
  }

  Future<void> updatePod(int podId, Map<String, dynamic> podData) async {
    _addPodFields(podData);

    Pod pod = await APIService().updatePod(podId, podData);
    pod.images = podData["images"] as List<Uint8List>;

    int index = _getPodIndex(pod.id);
    mission.value.pods[index] = pod;
    mission.refresh();
  }

  Future<bool> deletePod(int podId) async {
    final int index = _getPodIndex(podId);
    if (index < 0) return false;

    final bool deleted = await _apiService.deletePod(podId);
    if (deleted) {
      mission.value.pods.removeAt(index);
      mission.refresh();
    }

    return deleted;
  }

  void _addPodFields(Map<String, dynamic> podData) {
    podData["date"] = DateTime.now().toIso8601String();
    podData["mission_id"] = mission.value.id;
    podData["language"] = Get.locale?.languageCode ?? "en";
  }

  int _getPodIndex(int podId) => mission.value.pods.indexWhere((pod) => pod.id == podId);
}
