import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/models/pod_field.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';

final List<Color> colors = [
  Colors.green,
  Colors.blue,
  Colors.amberAccent,
  Colors.red,
  Colors.purple,
];

class LevelSelector extends StatefulWidget {
  const LevelSelector({super.key, required this.field});

  final PodField field;

  static Widget builder(PodField field) => LevelSelector(field: field);

  @override
  State<LevelSelector> createState() => _LevelSelectorState();
}

class _LevelSelectorState extends State<LevelSelector> {
  final FieldController _controller = Get.find<FieldController>();
  int? _currentLevel;

  @override
  void initState() {
    super.initState();

    WidgetsBinding.instance.addPostFrameCallback((_) {
      int? controllerValue = _controller.getValue(widget.field.dbKey) as int?;

      if (controllerValue == null) {
        _controller.setValue(widget.field.dbKey, null);
      } else {
        setState(() => _currentLevel = controllerValue - 1);
      }
    });
  }

  void _onChanged(int newLevel) {
    if (_controller.viewMode) return;
    setState(() => _currentLevel = newLevel);
    _controller.setValue(widget.field.dbKey, newLevel + 1);
  }

  @override
  Widget build(BuildContext context) {
    ThemeData theme = Theme.of(context);
    String title = "${widget.field.id}_label".tr;
    if (_currentLevel != null) {
      String levelName = "${widget.field.id}_${_currentLevel! + 1}".tr;
      title += ": $levelName";
    } else if (widget.field.required) {
      title += " *";
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: theme.textTheme.titleLarge?.copyWith(
            color: theme.primaryColor,
            fontWeight: FontWeight.bold,
          ),
        ),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          spacing: 8,
          children: colors.map((color) {
            int index = colors.indexOf(color);
            return Expanded(
              child: ElevatedButton(
                style: ElevatedButton.styleFrom(
                  backgroundColor: _currentLevel == index ? color : Colors.grey,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(4))),
                ),
                onPressed: () => _onChanged(index),
                child: Text(
                  "${index + 1}",
                  style: TextStyle(
                    color: _currentLevel == index && color == Colors.amberAccent
                        ? Colors.black
                        : Colors.white,
                    fontSize: 16,
                  ),
                ),
              ),
            );
          }).toList(),
        ),
      ],
    );
  }
}
