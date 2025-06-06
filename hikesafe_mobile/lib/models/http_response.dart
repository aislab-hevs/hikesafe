class HttpResponse {
  final int statusCode;
  final Object? body;

  const HttpResponse(this.statusCode, this.body);

  @override
  String toString() {
    return "HttpResponse(statusCode: $statusCode, body: $body)";
  }
}