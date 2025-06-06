import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/expanded_square_button.dart';
import 'package:hikesafe/components/layout.dart';
import 'package:hikesafe/components/loading_column.dart';
import 'package:hikesafe/screens/home/mission_view/components/mission_controller.dart';
import 'package:hikesafe/screens/home/mission_view/components/mission_controls.dart';
import 'package:hikesafe/screens/home/mission_view/components/mission_map.dart';

class MissionView extends GetView<MissionController> {
  const MissionView({super.key});

  @override
  Widget build(BuildContext context) {
    return Layout(
      title: "${controller.mission.value.name} - ${controller.mission.value.dueDate}",
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.only(left: 8.0, right: 8.0, bottom: 8.0),
            child: ExpandedSquareButton(
              onPressed: null,
              icon: Icon(Icons.download),
              child: Text("downloadMap".tr),
            ),
          ),
          Obx(() => Expanded(child: controller.loading.value ? LoadingColumn() : MissionMap())),
          const MissionControls(),
        ],
      ),
    );
  }
}
