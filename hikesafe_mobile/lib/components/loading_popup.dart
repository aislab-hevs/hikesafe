import 'package:flutter/material.dart';
import 'package:get/get.dart';

class LoadingPopup<T> {
  void open(
    Future<T> Function() futureFunction,
    Function(T) onFinishedFuture, {
    Function(Object error, Object stacktrace)? onError,
  }) {
    Get.dialog(
      _LoadingPopupWidget<T>(
        futureFunction: futureFunction,
        onFinishedFuture: onFinishedFuture,
        onError: onError,
      ),
      barrierDismissible: false,
    );
  }
}

class _LoadingPopupWidget<T> extends StatefulWidget {
  const _LoadingPopupWidget({
    required this.futureFunction,
    required this.onFinishedFuture,
    this.onError,
  });

  final Future<T> Function() futureFunction;
  final Function(T) onFinishedFuture;
  final Function(Object error, Object stacktrace)? onError;

  @override
  State<_LoadingPopupWidget<T>> createState() => _LoadingPopupWidgetState<T>();
}

class _LoadingPopupWidgetState<T> extends State<_LoadingPopupWidget<T>> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      try {
        T data = await widget.futureFunction();
        Get.back();
        widget.onFinishedFuture(data);
      } catch (error, stacktrace) {
        Get.back();
        if (widget.onError != null) widget.onError!(error, stacktrace);
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    double width = MediaQuery.of(context).size.width;
    return AlertDialog(
      insetPadding: EdgeInsets.all((width / 2) - 50),
      content: const SizedBox(
        width: 50,
        height: 50,
        child: Center(
          child: SizedBox(height: 50, width: 50, child: CircularProgressIndicator(strokeWidth: 5)),
        ),
      ),
    );
  }
}
