import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/pod_field.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';
import 'package:hikesafe/stores/pod_field_store.dart';

const List<PodFieldCategory> _categories = [
  PodFieldCategory.technicalLevel,
  PodFieldCategory.technicalDimension,
  PodFieldCategory.otherFactorsTechnical,
  PodFieldCategory.helpForHands,
  PodFieldCategory.technicalEquipment,
];

class TechnicalForm extends StatefulWidget {
  const TechnicalForm({super.key});

  @override
  State<TechnicalForm> createState() => _TechnicalFormState();
}

class _TechnicalFormState extends State<TechnicalForm> {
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
            PodFieldCategory.technicalLevel.buildCategoryForm(showTitle: false),
            PodFieldCategory.technicalDimension.buildCategoryForm(),
            PodFieldCategory.otherFactorsTechnical.buildCategoryForm(),
            PodFieldCategory.helpForHands.buildCategoryForm(),
            PodFieldCategory.technicalEquipment.buildCategoryForm(),
          ],
        ),
      ),
    );
  }
}
