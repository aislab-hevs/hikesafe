import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/loading_column.dart';
import 'package:hikesafe/models/mission.dart';
import 'package:hikesafe/models/mission_status.dart';
import 'package:hikesafe/screens/home/mission_list/components/mission_list_controller.dart';
import 'package:hikesafe/screens/home/mission_list/components/mission_list_controls.dart';
import 'package:hikesafe/screens/home/mission_list/components/mission_tile.dart';
import 'package:hikesafe/screens/home/mission_list/components/status_title.dart';

class MissionList extends GetView<MissionListController> {
  const MissionList({super.key});

  List<Widget> buildList(List<Mission> missions) {
    if (missions.isEmpty) return [];
    final List<Widget> tiles = [];
    List<Mission> filtered = missions;
    MissionStatus? prevStatus;

    if (controller.filtered.value) {
      filtered = filtered.where((m) => m.status != MissionStatus.validated).toList();
    }
    filtered.sort((a, b) => a.status.index.compareTo(b.status.index));

    for (Mission mission in filtered) {
      if (prevStatus != mission.status) {
        tiles.add(StatusTitle(status: mission.status));
        prevStatus = mission.status;
      }

      tiles.add(MissionTile(mission: mission));
    }

    return tiles;
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(8.0),
      child: Column(
        spacing: 8,
        children: [
          const MissionListControls(),
          Obx(() {
            if (controller.loading.value) return LoadingColumn(expanded: true);
            return Expanded(
              child: controller.missions.isNotEmpty
                  ? ListView(children: buildList(controller.missions))
                  : Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [Text("noMissions".tr)],
                    ),
            );
          }),
        ],
      ),
    );
  }
}
