import 'package:change_case/change_case.dart';

dynamic toCamelCase(dynamic data) {
  if (data is Map<String, dynamic>) return _mapToCamelCase(data);
  return _listToCamelCase(data as List<dynamic>);
}

Map<String, dynamic> _mapToCamelCase(Map<String, dynamic> map) {
  Map<String, dynamic> camelCase = {};

  map.forEach((key, value) {
    String updatedKey = key.toCamelCase();
    dynamic updatedValue;

    if (value is Map<String, dynamic>) {
      updatedValue = _mapToCamelCase(value);
    } else if (value is List<dynamic>) {
      updatedValue = _listToCamelCase(value);
    } else {
      updatedValue = value;
    }

    camelCase[updatedKey] = updatedValue;
  });

  return camelCase;
}

List<dynamic> _listToCamelCase(List<dynamic> list) {
  List<dynamic> updatedList = [];

  for (dynamic element in list) {
    if (element is Map<String, dynamic>) {
      updatedList.add(_mapToCamelCase(element));
    } else if (element is List<dynamic>) {
      updatedList.add(_listToCamelCase(element));
    } else {
      updatedList.add(element);
    }
  }

  return updatedList;
}
