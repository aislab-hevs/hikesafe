import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/pod_field.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';
import 'package:hikesafe/stores/pod_field_store.dart';

class GeneralInformationForm extends StatefulWidget {
  const GeneralInformationForm({super.key});

  @override
  State<GeneralInformationForm> createState() => _GeneralInformationFormState();
}

class _GeneralInformationFormState extends State<GeneralInformationForm> {
  final FieldController _controller = Get.find<FieldController>();

  @override
  void initState() {
    super.initState();
    List<String> fields = PodFieldStore.getRequiredFields([PodFieldCategory.generalInfo]);
    WidgetsBinding.instance.addPostFrameCallback((_) => _controller.setRequiredFields(fields));
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      child: Padding(
        padding: const EdgeInsets.all(8.0),
        child: PodFieldCategory.generalInfo.buildCategoryForm(),
      ),
    );
  }
}
