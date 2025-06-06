import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/default_alert_dialog.dart';
import 'package:hikesafe/components/expanded_square_button.dart';
import 'package:hikesafe/models/mission_status.dart';
import 'package:hikesafe/screens/home/mission_view/components/mission_controller.dart';
import 'package:hikesafe/screens/home/mission_view/components/mission_help_bottom_sheet.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';
import 'package:hikesafe/screens/home/pod_form/pod_form.dart';

class MissionControls extends GetView<MissionController> {
  const MissionControls({super.key});

  Future<void> _showStartedDialog() async {
    bool success = await controller.updateMissionStatus(MissionStatus.started);
    if (success) {
      DefaultAlertDialog.open(
        title: "missionStarted".tr,
        content: "missionStartedContent".tr,
        showCancel: false,
      );
    }
  }

  List<Widget> _buildButtons() {
    switch (controller.mission.value.status) {
      case MissionStatus.toDo:
        return _toDoButtons();
      case MissionStatus.started:
        return _startedButtons();
      case MissionStatus.stopped:
        return _stoppedButtons();
      case MissionStatus.toValidate:
        return [Text("missionWillBeValidated".tr, style: const TextStyle(color: Colors.blueGrey))];
      default:
        return [Text("missionHasBeenValidated".tr, style: const TextStyle(color: Colors.blueGrey))];
    }
  }

  List<Widget> _toDoButtons() {
    return [
      ExpandedSquareButton(
        onPressed: () => _showStartedDialog(),
        color: Colors.green,
        icon: const Icon(Icons.play_arrow),
        child: Text("startMission".tr),
      ),
    ];
  }

  List<Widget> _startedButtons() {
    return [
      ExpandedSquareButton(
        onPressed: MissionHelpBottomSheet.open,
        color: Colors.blue,
        icon: const Icon(Icons.help_outline),
        child: Text("missionHelp".tr),
      ),
      ExpandedSquareButton(
        onPressed: () => Get.to(() => PodForm(), binding: FieldBinding()),
        icon: const Icon(Icons.add),
        child: Text("addAPod".tr),
      ),
      ExpandedSquareButton(
        onPressed: () => controller.updateMissionStatus(MissionStatus.stopped),
        color: Colors.orange,
        icon: const Icon(Icons.pause),
        child: Text("stopMission".tr),
      ),
    ];
  }

  List<Widget> _stoppedButtons() {
    return [
      ExpandedSquareButton(
        onPressed: () => _showStartedDialog(),
        color: Colors.green,
        icon: const Icon(Icons.play_arrow),
        child: Text("resumeMission".tr),
      ),
      ExpandedSquareButton(
        onPressed: () => controller.updateMissionStatus(MissionStatus.toValidate),
        color: Colors.orange,
        icon: const Icon(Icons.check),
        child: Text("finalizeMission".tr),
      ),
    ];
  }

  @override
  Widget build(BuildContext context) {
    return Obx(() {
      final List<Widget> buttons = _buildButtons();

      return Padding(
        padding: EdgeInsets.all(buttons.isEmpty ? 4.0 : 8.0),
        child: Column(children: buttons),
      );
    });
  }
}
