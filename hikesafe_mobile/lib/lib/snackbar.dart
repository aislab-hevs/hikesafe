import 'package:flutter/material.dart';
import 'package:get/get.dart';

class Snackbar {
  static void success(String message, {String? title}) {
    Get.snackbar(
      title ?? "success".tr,
      message,
      icon: Icon(Icons.check_circle, color: Colors.green),
      shouldIconPulse: false,
    );
  }

  static void error(String message, {String? title}) {
    Get.snackbar(
      title ?? "error".tr,
      message,
      icon: Icon(Icons.error, color: Colors.red),
      shouldIconPulse: false,
    );
  }
}
