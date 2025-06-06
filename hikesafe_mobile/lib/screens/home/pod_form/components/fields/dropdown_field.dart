import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/default_alert_dialog.dart';
import 'package:hikesafe/models/pod_field.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';

class DropdownField extends StatefulWidget {
  const DropdownField({super.key, required this.field});

  final PodField field;

  static Widget builder(PodField field) => DropdownField(field: field);

  @override
  State<DropdownField> createState() => _DropdownFieldState();
}

class _DropdownFieldState extends State<DropdownField> {
  final FieldController _controller = Get.find<FieldController>();
  int? _dropdownValue;
  bool _helpAvailable = false;

  @override
  void initState() {
    super.initState();

    WidgetsBinding.instance.addPostFrameCallback((_) {
      int? controllerValue = _controller.getValue(widget.field.dbKey) as int?;
      if (controllerValue == null) _controller.setValue(widget.field.dbKey, null);

      setState(() {
        _dropdownValue = controllerValue;
        _helpAvailable = "${widget.field.id}_help".tr != "${widget.field.id}_help";
      });
    });
  }

  void _openHelpMenu() => DefaultAlertDialog.open(
    title: "help".tr,
    content: "${widget.field.id}_help".tr,
    showCancel: false,
  );

  void onChanged(int? value) {
    setState(() => _dropdownValue = value);
    _controller.setValue(widget.field.dbKey, value);
  }

  @override
  Widget build(BuildContext context) {
    String id = widget.field.id;

    return Column(
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            Row(
              spacing: 4,
              children: [
                Text("${id}_label".tr, style: Theme.of(context).textTheme.bodySmall),
                if (widget.field.required) Text("*"),
              ],
            ),
            if (_helpAvailable)
              GestureDetector(
                onTap: _openHelpMenu,
                child: Icon(Icons.info, color: Colors.blue, size: 16),
              ),
          ],
        ),
        DropdownButton(
          items: List.generate(
            widget.field.maxOptionValue,
            (index) =>
                DropdownMenuItem<int>(value: index + 1, child: Text("${id}_${index + 1}".tr)),
          ),
          isExpanded: true,
          iconEnabledColor: Theme.of(context).primaryColor,
          onChanged: _controller.viewMode ? null : onChanged,
          value: _dropdownValue,
          hint: Text("${id}_label".tr),
        ),
      ],
    );
  }
}
