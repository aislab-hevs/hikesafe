import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/pod_field.dart';
import 'package:hikesafe/stores/pod_field_store.dart';

class FieldCategory extends StatelessWidget {
  const FieldCategory({super.key, required this.category, this.showTitle = true});

  final PodFieldCategory category;
  final bool showTitle;

  @override
  Widget build(BuildContext context) {
    List<PodField> fields = PodFieldStore.getByCategory(category);
    ThemeData theme = Theme.of(context);

    return Column(
      spacing: 4,
      children: [
        if (showTitle)
          Align(
            alignment: Alignment.centerLeft,
            child: Text(
              category.toShortString().tr,
              style: theme.textTheme.titleLarge?.copyWith(
                color: theme.primaryColor,
                fontWeight: FontWeight.bold,
              ),
            ),
          ),
        ...fields.map((field) => field.buildWidget()),
      ],
    );
  }
}
