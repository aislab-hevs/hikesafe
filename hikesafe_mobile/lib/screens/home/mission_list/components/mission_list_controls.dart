import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/square_button.dart';
import 'package:hikesafe/screens/home/mission_list/components/mission_list_controller.dart';
import 'package:hikesafe/screens/home/mission_list/components/validated_missions_switch.dart';

class MissionListControls extends GetView<MissionListController> {
  const MissionListControls({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(
      spacing: 4.0,
      children: <Widget>[
        const ValidatedMissionsSwitch(),
        Obx(() {
          Widget icon = controller.loading.value
              ? Transform.scale(scale: 0.5, child: CircularProgressIndicator(color: Colors.grey))
              : Icon(Icons.sync);

          return SquareButton(
            onPressed: controller.loading.value ? null : controller.loadMissions,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              spacing: 8.0,
              children: [icon, Text("refreshMissions".tr)],
            ),
          );
        }),
      ],
    );
  }
}
