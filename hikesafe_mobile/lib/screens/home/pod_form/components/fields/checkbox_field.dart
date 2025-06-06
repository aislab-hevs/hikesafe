import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/pod_field.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';

class CheckboxField extends StatefulWidget {
  const CheckboxField({super.key, required this.field});

  final PodField field;

  static Widget builder(PodField field) => CheckboxField(field: field);

  @override
  State<CheckboxField> createState() => _CheckboxFieldState();
}

class _CheckboxFieldState extends State<CheckboxField> {
  final FieldController _controller = Get.find<FieldController>();
  bool _checked = false;

  @override
  void initState() {
    super.initState();
    bool? controllerValue = _controller.getValue(widget.field.dbKey) as bool?;
    _checked = controllerValue ?? false;

    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (controllerValue == null) _controller.setValue(widget.field.dbKey, false);
    });
  }

  @override
  Widget build(BuildContext context) {
    return CheckboxListTile(
      title: Text("${widget.field.id}_label".tr),
      value: _checked,
      onChanged: _controller.viewMode
          ? null
          : (value) {
              _controller.setValue(widget.field.dbKey, value!);
              setState(() => _checked = value);
            },
      controlAffinity: ListTileControlAffinity.leading,
      contentPadding: EdgeInsets.zero,
      dense: true,
    );
  }
}
