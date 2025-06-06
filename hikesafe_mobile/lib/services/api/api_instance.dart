import 'dart:convert';

import 'package:hikesafe/lib/formatter.dart';
import 'package:hikesafe/models/http_response.dart';
import 'package:hikesafe/services/keycloak_service.dart';
import 'package:hikesafe/stores/env_store.dart';
import 'package:http/http.dart' as http;

String jsonMultipart(Object json) => jsonEncode(json);

http.MultipartFile bytesFileMultipart(String field, String filename, List<int> value) =>
    http.MultipartFile.fromBytes(field, value, filename: filename);

class APIInstance {
  static final String baseUrl = EnvStore.backendUrl;
  static final KeycloakService keycloakService = KeycloakService();

  Map<String, String> get _headers => {
    "Authorization": "Bearer ${keycloakService.accessToken}",
    "Content-Type": "application/json",
  };

  Uri _buildUrl(String endpoint, Map<String, dynamic> query) =>
      Uri.parse("$baseUrl/$endpoint${_buildQuery(query)}");

  String _buildQuery(Map<String, dynamic> query) {
    String queryString = "";

    if (query.isNotEmpty) {
      List<String> search = [];
      query.forEach((key, value) => search.add("$key=${value.toString()}"));
      queryString = "?${search.join("&")}";
    }
    return queryString;
  }

  Future<http.Response> _sendRequest(Future<http.Response> Function() request) async {
    late http.Response response;

    response = await request();
    if (response.statusCode == 401) {
      // Delay to account for token refresh waiting time
      await Future.delayed(const Duration(milliseconds: 500));
      await keycloakService.refreshTokenRequest();
      response = await request();
    }

    return response;
  }

  HttpResponse _buildResponse(http.Response response, bool applyCamelCase) {
    if (response.body == "") return HttpResponse(response.statusCode, null);

    Object body = jsonDecode(response.body);
    if (applyCamelCase) body = toCamelCase(body);

    return HttpResponse(response.statusCode, body);
  }

  Future<HttpResponse> get(
    String endpoint, {
    Map<String, dynamic> query = const {},
    Duration timeoutDuration = const Duration(seconds: 10),
    bool applyCamelCase = true,
  }) async {
    request() async => await http.get(_buildUrl(endpoint, query), headers: _headers);

    http.Response response = await _sendRequest(request).timeout(timeoutDuration);
    return _buildResponse(response, applyCamelCase);
  }

  Future<HttpResponse> put(
    String endpoint,
    Object? body, {
    Map<String, dynamic> query = const {},
    Duration timeoutDuration = const Duration(seconds: 10),
    bool applyCamelCase = true,
  }) async {
    request() async =>
        await http.put(_buildUrl(endpoint, query), headers: _headers, body: jsonEncode(body));

    http.Response response = await _sendRequest(request).timeout(timeoutDuration);
    return _buildResponse(response, applyCamelCase);
  }

  Future<HttpResponse> post(
    String endpoint,
    Object? body, {
    Map<String, dynamic> query = const {},
    Duration timeoutDuration = const Duration(seconds: 10),
    bool applyCamelCase = true,
  }) async {
    request() async =>
        await http.post(_buildUrl(endpoint, query), headers: _headers, body: jsonEncode(body));

    http.Response response = await _sendRequest(request).timeout(timeoutDuration);
    return _buildResponse(response, applyCamelCase);
  }

  Future<HttpResponse> delete(
    String endpoint,
    Object? body, {
    Map<String, dynamic> query = const {},
    Duration timeoutDuration = const Duration(seconds: 10),
    bool applyCamelCase = true,
  }) async {
    request() async =>
        await http.delete(_buildUrl(endpoint, query), headers: _headers, body: jsonEncode(body));

    http.Response response = await _sendRequest(request).timeout(timeoutDuration);
    return _buildResponse(response, applyCamelCase);
  }

  /// get raw response bytes from the endpoint
  Future<HttpResponse> getBytes(
    String endpoint, {
    Map<String, dynamic> query = const {},
    Map<String, String> headers = const {},
    Duration timeoutDuration = const Duration(seconds: 20),
  }) async {
    final mergedHeaders = {..._headers, ...headers};
    request() async => await http.get(_buildUrl(endpoint, query), headers: mergedHeaders);

    http.Response response = await _sendRequest(request).timeout(timeoutDuration);
    return HttpResponse(response.statusCode, response.bodyBytes);
  }

  Future<HttpResponse> multipartFormData(
    String endpoint, {
    Map<String, dynamic> query = const {},
    Map<String, String> formData = const {},
    List<http.MultipartFile> files = const [],
    Duration timeoutDuration = const Duration(seconds: 60),
  }) async {
    final request = http.MultipartRequest("POST", _buildUrl(endpoint, query));
    request.headers.addAll(_headers);

    formData.forEach((key, value) => request.fields[key] = value);
    request.files.addAll(files);

    http.StreamedResponse response = await request.send().timeout(timeoutDuration);
    if (response.statusCode == 401) {
      // Delay to account for token refresh waiting time
      await Future.delayed(const Duration(milliseconds: 500));
      await keycloakService.refreshTokenRequest();
      response = await request.send();
    }

    dynamic body;
    try {
      body = toCamelCase(jsonDecode(await response.stream.bytesToString()));
    } catch (_) {}

    return HttpResponse(response.statusCode, body);
  }
}
