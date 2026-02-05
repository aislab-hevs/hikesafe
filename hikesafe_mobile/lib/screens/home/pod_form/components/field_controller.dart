import 'package:get/get.dart';
import 'package:hikesafe/models/pod.dart';
import 'package:hikesafe/models/pod_field.dart';
import 'package:hikesafe/screens/home/mission_view/components/mission_controller.dart';
import 'package:hikesafe/stores/pod_field_store.dart';

class FieldBinding extends Bindings {
  final int? podId;
  final Map<String, dynamic> initialValues;

  FieldBinding({this.podId, Map<String, dynamic>? initialValues})
    : initialValues = initialValues ?? {};

  factory FieldBinding.fromPod(Pod pod) {
    Map<String, dynamic> initialValues = {};

    void assignValue(key, value) {
      PodField? field = PodFieldStore.getById(key);
      if (field != null) initialValues[field.dbKey] = value;
    }

    initialValues["type_id"] = pod.type.id;
    initialValues["description"] = pod.description;
    initialValues["location"] = pod.location;
    initialValues["images"] = pod.images;

    pod.levels.forEach(assignValue);
    pod.flags.forEach(assignValue);

    return FieldBinding(podId: pod.id, initialValues: initialValues);
  }

  @override
  void dependencies() {
    Get.put(FieldController(podId: podId, initialValues: initialValues));
  }
}

class FieldController extends GetxController {
  final int? podId;

  late final RxMap<String, dynamic> values;
  final RxBool formCompleted = false.obs;
  List<String> _requiredFields = [];

  late final bool viewMode;

  MissionController get _missionController => Get.find<MissionController>();

  FieldController({this.podId, Map<String, dynamic>? initialValues}) {
    values = initialValues != null ? initialValues.obs : <String, dynamic>{}.obs;
    viewMode = !_missionController.isMissionStarted;
  }

  void setValue(String key, value) {
    values[key] = value;
    checkFormCompletion();
  }

  dynamic getValue(String key) => values[key];

  void setRequiredFields(List<String> requiredFields) {
    _requiredFields = requiredFields;
    checkFormCompletion();
  }

  void checkFormCompletion() {
    for (String field in _requiredFields) {
      if (values[field] == null) {
        formCompleted.value = false;
        return;
      }
      if (values[field] is List && (values[field] as List).isEmpty) {
        formCompleted.value = false;
        return;
      }
    }
    formCompleted.value = true;
  }

  Future<void> saveFormData() async {
    final Map<String, dynamic> data = Map.from(values);
    data["type"] = PodType.fromId(data["type_id"] as int).toSnackCaseString();
    data.remove("type_id");

    if (podId != null) {
      await _missionController.updatePod(podId!, data);
    } else {
      await _missionController.addPod(data);
    }
  }

  Future<bool> deletePod() async {
    if (podId == null) return false;
    return await _missionController.deletePod(podId!);
  }
}
