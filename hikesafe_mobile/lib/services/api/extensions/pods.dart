import 'dart:typed_data';

import 'package:hikesafe/models/http_response.dart';
import 'package:hikesafe/models/pod.dart';
import 'package:hikesafe/models/point.dart';
import 'package:hikesafe/services/api/api_instance.dart';
import 'package:hikesafe/services/api/api_service.dart';
import 'package:http/http.dart' as http;

extension ApiPods on APIService {
  Future<Pod> createPod(Map<String, dynamic> pod) async {
    return _sendPodData(pod, "pod/private/");
  }

  Future<Pod> updatePod(int podId, Map<String, dynamic> pod) async {
    return _sendPodData(pod, "pod/private/$podId/");
  }

  Future<bool> deletePod(int podId) async {
    final HttpResponse response = await instance.delete("pod/private/$podId/", null);
    return response.statusCode == 204;
  }

  Future<Uint8List> getPodImage(int imageId) async {
    final HttpResponse response = await instance.getBytes("pod/private/image/$imageId/");
    return response.body as Uint8List;
  }

  Future<Pod> _sendPodData(Map<String, dynamic> pod, String endpoint) async {
    final Map<String, dynamic> formData = _buildFormData(pod);
    final List<http.MultipartFile> multipartFiles = _buildMultipartFiles(
      pod["images"] as List<dynamic>,
    );

    final HttpResponse response = await instance.multipartFormData(
      endpoint,
      formData: {"pod": jsonMultipart(formData)},
      files: multipartFiles,
    );

    if (response.statusCode != 200) throw Exception(response.toString());
    return Pod.fromMap(response.body as Map<String, dynamic>);
  }

  Map<String, dynamic> _buildFormData(Map<String, dynamic> pod) {
    final Map<String, dynamic> formData = {};

    pod.forEach((key, value) {
      if (key == "images" || key == "location") return;
      if (value != null) formData[key] = value.toString();
    });

    formData["location"] = [(pod["location"] as Point).lat, pod["location"].lng];

    return formData;
  }

  List<http.MultipartFile> _buildMultipartFiles(List<dynamic> files) {
    final List<http.MultipartFile> multipartFiles = [];

    for (int i = 0; i < files.length; i++) {
      final Uint8List file = files[i] as Uint8List;
      multipartFiles.add(bytesFileMultipart("image_${i + 1}", "image_${i + 1}.jpg", file));
    }

    return multipartFiles;
  }
}
