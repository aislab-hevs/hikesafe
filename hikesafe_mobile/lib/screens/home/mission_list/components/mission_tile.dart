import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/mission.dart';
import 'package:hikesafe/screens/home/mission_view/components/mission_controller.dart';
import 'package:hikesafe/screens/home/mission_view/mission_view.dart';

class MissionTile extends StatelessWidget {
  const MissionTile({super.key, required this.mission});

  final Mission mission;

  @override
  Widget build(BuildContext context) {
    return ListTile(
      onTap: () => Get.to(() => MissionView(), binding: MissionBinding(mission)),
      title: SizedBox(
        height: 60,
        child: Row(
          spacing: 16.0,
          children: [
            Icon(Icons.flag, color: mission.status.mapStatusColor()),
            Expanded(
              child: Text(
                "${mission.name} - ${mission.dueDate} - <distance> km",
                overflow: TextOverflow.ellipsis,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
