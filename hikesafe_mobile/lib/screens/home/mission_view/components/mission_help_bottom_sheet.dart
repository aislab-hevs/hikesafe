import 'package:flutter/material.dart';
import 'package:get/get.dart';

class MissionHelpBottomSheet extends StatelessWidget {
  const MissionHelpBottomSheet({super.key});

  static void open() => Get.bottomSheet(MissionHelpBottomSheet());

  @override
  Widget build(BuildContext context) {
    final ThemeData theme = Theme.of(context);

    return Container(
      height: MediaQuery.of(context).size.height / 3,
      width: double.infinity,
      color: Colors.white,
      padding: EdgeInsets.all(8),
      child: Column(
        spacing: 8,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text("help".tr, style: theme.textTheme.titleMedium),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text("glossary".tr, style: theme.textTheme.titleSmall),
              Row(spacing: 4, children: [Text("${"pod".tr}:"), Text("podDescription".tr)]),
              Row(spacing: 4, children: [Text("${"bfu".tr}:"), Text("bfuDescription".tr)]),
            ],
          ),
        ],
      ),
    );
  }
}
