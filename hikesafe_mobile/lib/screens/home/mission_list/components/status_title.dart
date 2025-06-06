import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/mission_status.dart';

class StatusTitle extends StatelessWidget {
  const StatusTitle({super.key, required this.status});

  final MissionStatus status;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(left: 8.0),
      child: Text(
        status.toShortString().tr,
        style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold),
      ),
    );
  }
}
