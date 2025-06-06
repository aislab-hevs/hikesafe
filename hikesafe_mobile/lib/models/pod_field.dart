import 'package:flutter/material.dart';
import 'package:hikesafe/screens/home/pod_form/components/fields/checkbox_field.dart';
import 'package:hikesafe/screens/home/pod_form/components/fields/dropdown_field.dart';
import 'package:hikesafe/screens/home/pod_form/components/fields/field_category.dart';
import 'package:hikesafe/screens/home/pod_form/components/fields/level_selector.dart';
import 'package:hikesafe/screens/home/pod_form/components/fields/text_area_field.dart';

enum PodFieldCategory {
  generalInfo,
  technicalLevel,
  riskLevel,
  technicalDimension,
  dangerDimension,
  otherFactorsTechnical,
  helpForHands,
  pathEnvironment,
  otherFactorsDanger,
  technicalEquipment,
  otherDimensions,
}

extension PodFieldCategoryExtension on PodFieldCategory {
  String toShortString() => toString().split(".").last;

  Widget buildCategoryForm({bool showTitle = true}) =>
      FieldCategory(category: this, showTitle: showTitle);
}

enum PodFieldType { dropdown, checkbox, levelSelector, textArea }

Map<PodFieldType, Widget Function(PodField)> _builders = {
  PodFieldType.dropdown: DropdownField.builder,
  PodFieldType.checkbox: CheckboxField.builder,
  PodFieldType.levelSelector: LevelSelector.builder,
  PodFieldType.textArea: TextAreaField.builder,
};

class PodField {
  final String id;
  final String dbKey;
  final PodFieldCategory category;
  final PodFieldType type;
  final int maxOptionValue;
  final bool required;

  const PodField({
    required this.id,
    required this.dbKey,
    required this.category,
    required this.type,
    this.maxOptionValue = 0,
    this.required = false,
  });

  Widget buildWidget() => _builders[type]!(this);
}
