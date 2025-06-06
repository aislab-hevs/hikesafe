import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/screens/home/mission_list/components/mission_list_controller.dart';

class ValidatedMissionsSwitch extends GetView<MissionListController> {
  const ValidatedMissionsSwitch({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4.0)),
      child: Padding(
        padding: const EdgeInsets.only(left: 8.0),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text("hideValidated".tr),
            Transform.scale(
              scale: 0.7,
              child: Obx(() {
                return Switch(
                  value: controller.filtered.value,
                  onChanged: (value) => controller.filtered.value = value,
                );
              }),
            ),
          ],
        ),
      ),
    );
  }
}
