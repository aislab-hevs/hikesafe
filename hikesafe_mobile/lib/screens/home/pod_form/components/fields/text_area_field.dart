import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/pod_field.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';

class TextAreaField extends StatefulWidget {
  const TextAreaField({super.key, required this.field});

  final PodField field;

  static Widget builder(PodField field) => TextAreaField(field: field);

  @override
  State<TextAreaField> createState() => _TextAreaFieldState();
}

class _TextAreaFieldState extends State<TextAreaField> {
  final FieldController _controller = Get.find<FieldController>();
  late final TextEditingController _textController;

  @override
  void initState() {
    super.initState();

    String? controllerValue = _controller.getValue(widget.field.dbKey) as String?;
    _textController = TextEditingController(text: controllerValue ?? "");
    _textController.addListener(_onTextChanged);

    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (controllerValue == null) _controller.setValue(widget.field.dbKey, null);
    });
  }

  @override
  void dispose() {
    _textController.removeListener(_onTextChanged);
    _textController.dispose();
    super.dispose();
  }

  void _onTextChanged() => _controller.setValue(widget.field.dbKey, _textController.text);

  @override
  Widget build(BuildContext context) {
    String title = "${widget.field.id}_label".tr;

    return Column(
      spacing: 4,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(title, style: Theme.of(context).textTheme.bodySmall),
        TextField(
          controller: _textController,
          minLines: 5,
          maxLines: 5,
          maxLength: 250,
          keyboardType: TextInputType.multiline,
          decoration: InputDecoration(border: OutlineInputBorder(), hintText: title),
          readOnly: _controller.viewMode,
        ),
      ],
    );
  }
}
