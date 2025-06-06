import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/pod_field.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';
import 'package:hikesafe/stores/pod_field_store.dart';

const List<PodFieldCategory> _categories = [
  PodFieldCategory.riskLevel,
  PodFieldCategory.dangerDimension,
  PodFieldCategory.otherFactorsDanger,
  PodFieldCategory.pathEnvironment,
];

class DangerForm extends StatefulWidget {
  const DangerForm({super.key});

  @override
  State<DangerForm> createState() => _DangerFormState();
}

class _DangerFormState extends State<DangerForm> {
  final FieldController _controller = Get.find<FieldController>();

  @override
  void initState() {
    super.initState();

    List<String> fields = PodFieldStore.getRequiredFields(_categories);
    WidgetsBinding.instance.addPostFrameCallback((_) => _controller.setRequiredFields(fields));
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      child: Padding(
        padding: const EdgeInsets.all(8.0),
        child: Column(
          spacing: 8,
          children: [
            PodFieldCategory.riskLevel.buildCategoryForm(showTitle: false),
            PodFieldCategory.dangerDimension.buildCategoryForm(),
            PodFieldCategory.otherFactorsDanger.buildCategoryForm(),
            PodFieldCategory.pathEnvironment.buildCategoryForm(),
          ],
        ),
      ),
    );
  }
}
