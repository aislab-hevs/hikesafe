import 'package:get/get.dart';
import 'package:hikesafe/models/mission.dart';
import 'package:hikesafe/models/mission_status.dart';
import 'package:hikesafe/services/api/api_service.dart';
import 'package:hikesafe/services/api/extensions/missions.dart';

class MissionListBinding extends Bindings {
  @override
  void dependencies() {
    Get.put(MissionListController(), permanent: false);
  }
}

class MissionListController extends GetxController {
  final APIService _apiService = APIService();

  final RxList<Mission> missions = <Mission>[].obs;
  final RxBool filtered = false.obs;
  final RxBool loading = false.obs;

  @override
  void onInit() {
    super.onInit();
    loadMissions();
  }

  Future<void> loadMissions() async {
    loading.value = true;
    try {
      missions.value = await _apiService.getMissions();
    } catch (_) {
      missions.value = [];
    } finally {
      loading.value = false;
    }
  }

  void updateMissionStatus(int missionId, MissionStatus status) {
    int index = missions.indexWhere((element) => element.id == missionId);
    if (index != -1) {
      missions[index].status = status;
      missions.refresh();
    }
  }
}
