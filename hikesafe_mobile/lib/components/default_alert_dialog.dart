import 'package:flutter/material.dart';
import 'package:get/get.dart';

enum PopTiming { start, end }

class DefaultAlertDialog extends StatelessWidget {
  const DefaultAlertDialog({
    super.key,
    this.title,
    this.content,
    this.applyText,
    this.cancelText,
    this.onApply,
    this.onCancel,
    this.showCancel = true,
    this.popTiming = PopTiming.end,
  });

  final String? title;
  final String? content;
  final String? applyText;
  final String? cancelText;
  final Function? onApply;
  final Function? onCancel;
  final bool showCancel;
  final PopTiming popTiming;

  static void open({
    String? title,
    String? content,
    String? applyText,
    String? cancelText,
    Function? onApply,
    Function? onCancel,
    bool showCancel = true,
    PopTiming popTiming = PopTiming.end,
  }) {
    Get.dialog(
      DefaultAlertDialog(
        title: title,
        content: content,
        applyText: applyText,
        cancelText: cancelText,
        onApply: onApply,
        onCancel: onCancel,
        showCancel: showCancel,
        popTiming: popTiming,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      actionsPadding: const EdgeInsets.all(8),
      contentPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
      title: Text(
        title ?? "alert".tr,
        style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
      ),
      content: Text(content ?? "content".tr),
      actions: [
        if (showCancel)
          TextButton(
            onPressed: () {
              if (popTiming == PopTiming.start) Get.back();
              if (onCancel != null) onCancel!();
              if (popTiming == PopTiming.end) Get.back();
            },
            child: Text(cancelText ?? "cancel".tr, style: const TextStyle(color: Colors.red)),
          ),
        TextButton(
          onPressed: () {
            if (popTiming == PopTiming.start) Get.back();
            if (onApply != null) onApply!();
            if (popTiming == PopTiming.end) Get.back();
          },
          child: Text(applyText ?? "ok".tr, style: const TextStyle(color: Colors.green)),
        ),
      ],
    );
  }
}
