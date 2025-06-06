import 'package:hikesafe/models/http_response.dart';
import 'package:hikesafe/models/mission.dart';
import 'package:hikesafe/models/mission_status.dart';
import 'package:hikesafe/services/api/api_service.dart';

extension ApiMissions on APIService {
  Future<List<Mission>> getMissions({bool detailed = false}) async {
    HttpResponse response = await instance.get(
      "missions/",
      query: {"detailed": detailed},
    );

    if (response.body is List) {
      return (response.body as List).map((e) => Mission.fromMap(e)).toList();
    }

    return [];
  }

  Future<Mission> getMissionById(int missionId, {bool detailed = false}) async {
    HttpResponse response = await instance.get(
      "missions/$missionId/",
      query: {"detailed": detailed},
    );

    return Mission.fromMap(response.body as Map<String, dynamic>);
  }

  Future<bool> updateMissionStatus(int missionId, MissionStatus status) async {
    HttpResponse response = await instance.post(
      "missions/$missionId/status/",
      status,
    );
    return response.statusCode == 204;
  }
}