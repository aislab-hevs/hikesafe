import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/pod_field.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';

class OtherForm extends StatefulWidget {
  const OtherForm({super.key});

  @override
  State<OtherForm> createState() => _OtherFormState();
}

class _OtherFormState extends State<OtherForm> {
  final FieldController _controller = Get.find<FieldController>();

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => _controller.setRequiredFields([]));
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      child: Padding(
        padding: const EdgeInsets.all(8.0),
        child: PodFieldCategory.otherDimensions.buildCategoryForm(),
      ),
    );
  }
}
