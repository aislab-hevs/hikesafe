import 'dart:ui';

import 'package:get/get.dart';
import 'package:hikesafe/translations/languages/en_gb/en_gb.dart';

class AppTranslations extends Translations {
  @override
  Map<String, Map<String, String>> get keys => {
    "en_GB": englishTranslations,
  };

  List<Locale> get supportedLocales => keys.keys.map((key) {
    List<String> codes = key.split("_");
    if (codes.length == 1) return Locale(key);
    return Locale(codes[0], codes[1]);
  }).toList();
}
