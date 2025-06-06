import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/animated_linear_progress_indicator.dart';
import 'package:hikesafe/components/default_alert_dialog.dart';
import 'package:hikesafe/components/layout.dart';
import 'package:hikesafe/components/loading_popup.dart';
import 'package:hikesafe/components/square_button.dart';
import 'package:hikesafe/lib/snackbar.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';
import 'package:hikesafe/screens/home/pod_form/steps/danger_form.dart';
import 'package:hikesafe/screens/home/pod_form/steps/general_information_form.dart';
import 'package:hikesafe/screens/home/pod_form/steps/image_selector_form.dart';
import 'package:hikesafe/screens/home/pod_form/steps/location_form.dart';
import 'package:hikesafe/screens/home/pod_form/steps/other_form.dart';
import 'package:hikesafe/screens/home/pod_form/steps/technical_form.dart';

class PodForm extends StatefulWidget {
  const PodForm({super.key});

  @override
  State<PodForm> createState() => _PodFormState();
}

class _PodFormState extends State<PodForm> {
  final FieldController _controller = Get.find<FieldController>();
  late PageController _pageController;
  int _currentIndex = 0;

  static const List<Widget> _pages = [
    GeneralInformationForm(),
    LocationForm(),
    ImageSelectorForm(),
    TechnicalForm(),
    DangerForm(),
    OtherForm(),
  ];

  bool get _isFirstPage => _currentIndex == 0;

  bool get _isLastPage => _currentIndex == _pages.length - 1;

  // When the initialValues are set, then it is an existing pod that is being edited.
  // If they are not set, it is a new pod
  bool get _isEditMode => _controller.podId != null && !_controller.viewMode;

  @override
  void initState() {
    super.initState();
    _pageController = PageController();
  }

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  void _previousPage() => _paginate(-1);

  void _nextPage() async {
    if (_isLastPage) {
      _onFormCompleted();
    } else {
      _paginate(1);
    }
  }

  void _paginate(int offset) {
    int newIndex = _currentIndex + offset;
    setState(() => newIndex);
    _goToPage(newIndex);
  }

  void _goToPage(int index) {
    _pageController.animateToPage(
      index,
      duration: Duration(milliseconds: 300),
      curve: Curves.easeInOut,
    );
  }

  void _onFormCompleted() {
    if (_controller.viewMode) {
      Get.back();
      return;
    }
    LoadingPopup<void>().open(
      _controller.saveFormData,
      (void _) {
        Get.back(closeOverlays: true);
        if (_isEditMode) {
          Snackbar.success("updatedPodSuccess".tr);
        } else {
          Snackbar.success("createdPodSuccess".tr);
        }
      },
      onError: (error, stacktrace) {
        if (_isEditMode) {
          Snackbar.error("updatedPodError".tr);
        } else {
          Snackbar.error("createdPodError".tr);
        }
      },
    );
  }

  Future<void> _delete() async {
    LoadingPopup<bool>().open(_controller.deletePod, (bool deleted) {
      Get.back(closeOverlays: true);
      if (deleted) {
        Snackbar.success("deletePodSuccess".tr);
      } else {
        Snackbar.error("deletePodError".tr);
      }
    });
  }

  void _openDeleteDialog() {
    DefaultAlertDialog.open(
        title: "deletePod".tr,
        content: "deletePodConfirm".tr,
        applyText: "delete".tr,
        onApply: _delete,
        popTiming: PopTiming.start
    );
  }

  String _getTitle() {
    if (_controller.viewMode) return "viewPod".tr;
    return _isEditMode ? "editPod".tr : "newPod".tr;
  }

  String _getFinishString() {
    if (_isLastPage) return !_isEditMode || _controller.viewMode ? "finish".tr : "save".tr;
    return "next".tr;
  }

  @override
  Widget build(BuildContext context) {
    return Layout(
      title: _getTitle(),
      actions: _isEditMode
          ? [
              IconButton(
                onPressed: _openDeleteDialog,
                icon: Icon(Icons.delete, color: Colors.red),
                tooltip: "deletePod".tr,
              ),
            ]
          : null,
      child: Stack(
        children: [
          Positioned(
            top: 0,
            left: 0,
            right: 0,
            child: AnimatedLinearProgressIndicator(
              value: (_currentIndex + 1) / _pages.length,
              duration: const Duration(milliseconds: 500),
            ),
          ),
          Positioned.fill(
            top: 4,
            child: Column(
              children: [
                Expanded(
                  child: PageView(
                    controller: _pageController,
                    physics: NeverScrollableScrollPhysics(),
                    onPageChanged: (int index) => setState(() => _currentIndex = index),
                    children: _pages,
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  child: Row(
                    spacing: 8,
                    children: [
                      Expanded(
                        child: SquareButton(
                          onPressed: _isFirstPage ? null : _previousPage,
                          child: Text("previous".tr),
                        ),
                      ),
                      Expanded(
                        child: Obx(
                          () => SquareButton(
                            onPressed: !_controller.formCompleted.value || _controller.viewMode
                                ? null
                                : _nextPage,
                            child: Text(_getFinishString()),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
