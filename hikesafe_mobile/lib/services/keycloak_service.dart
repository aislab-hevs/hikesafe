import 'dart:async';
import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter_appauth/flutter_appauth.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:hikesafe/stores/env_store.dart';

class KeycloakService {
  static final KeycloakService _instance = KeycloakService._();
  final StreamController<bool> _authStream = StreamController();
  final FlutterSecureStorage _storage = FlutterSecureStorage();
  Timer? _refreshTimer;

  final FlutterAppAuth _appAuth = FlutterAppAuth();
  late final AuthorizationServiceConfiguration _config;
  TokenResponse? _token;

  String get accessToken => _token!.accessToken!;

  final List<String> _scopes = ["openid", "profile", "email"];
  final String _redirectUri = "ch.hevs.hikesafe://auth-redirect";
  late final String _client;

  Stream<bool> get stream => _authStream.stream;

  bool get isTokenValid => _isTokenValid();

  KeycloakService._() {
    String host = EnvStore.keycloakHost;
    String realm = EnvStore.keycloakRealm;
    String domain = "$host/realms/$realm";

    _client = EnvStore.keycloakClient;

    _config = AuthorizationServiceConfiguration(
      authorizationEndpoint: "$domain/protocol/openid-connect/auth",
      tokenEndpoint: "$domain/protocol/openid-connect/token",
      endSessionEndpoint: "$domain/protocol/openid-connect/logout",
    );
  }

  factory KeycloakService() {
    return _instance;
  }

  Map<String, dynamic>? getClaims() {
    if (_token?.accessToken == null) return null;

    try {
      // Token consists of Header.Payload.Signature
      // We are only interested in the payload
      String payload = _token!.accessToken!.split(".")[1];
      String normalizedPayload = base64Url.normalize(payload);
      String claimsString = utf8.decode(base64Url.decode(normalizedPayload));

      return json.decode(claimsString) as Map<String, dynamic>;
    } catch (e) {
      return null;
    }
  }

  Future<void> init() async {
    final String? refreshToken = await _storage.read(key: "refreshToken");
    await refreshTokenRequest(refreshToken: refreshToken);
    if (_isTokenValid()) _startTimer();
    _streamValidity();
  }

  Future<void> login() async {
    try {
      _token = await _appAuth.authorizeAndExchangeCode(
        AuthorizationTokenRequest(
          _client,
          _redirectUri,
          serviceConfiguration: _config,
          scopes: _scopes,
          allowInsecureConnections: kDebugMode,
        ),
      );
      if (_isTokenValid()) _startTimer();
      _streamValidity();
    } on FlutterAppAuthPlatformException {
      // User canceled login, do nothing
    } catch (e) {
      _authStream.add(false);
    }
  }

  Future<void> logout() async {
    clear() {
      _token = null;
      _authStream.add(false);
      _stopTimer();
      _storage.delete(key: "refreshToken");
    }

    // If the token is not valid, no request to Keycloak needs to be attempted.
    if (!_isTokenValid()) {
      clear();
      return;
    }

    try {
      await _appAuth.endSession(
        EndSessionRequest(
          idTokenHint: _token!.idToken,
          postLogoutRedirectUrl: _redirectUri,
          serviceConfiguration: _config,
          allowInsecureConnections: kDebugMode,
        ),
      );
    } finally {
      clear();
    }
  }

  Future<void> refreshTokenRequest({String? refreshToken}) async {
    if (refreshToken == null && _isTokenValid()) {
      refreshToken = _token!.refreshToken;
    }

    try {
      if (refreshToken != null) {
        _token = await _appAuth.token(
          TokenRequest(
            _client,
            _redirectUri,
            serviceConfiguration: _config,
            refreshToken: refreshToken,
            scopes: _scopes,
            allowInsecureConnections: kDebugMode,
          ),
        );
      }

      _streamValidity();
    } catch (e) {
      _authStream.add(false);
    }
  }

  bool _isTokenValid() {
    if (_token == null) return false;

    final Map<String, dynamic>? claims = getClaims();
    if (claims == null) return false;

    final int? exp = claims['exp'] as int?;
    if (exp == null) return false;

    final DateTime expiry = DateTime.fromMillisecondsSinceEpoch(exp * 1000);
    return DateTime.now().isBefore(expiry);
  }

  void _streamValidity() {
    bool tokenValid = _isTokenValid();
    if (tokenValid) _storage.write(key: "refreshToken", value: _token!.refreshToken);
    _authStream.add(tokenValid);
  }

  void _startTimer() {
    _stopTimer();
    _refreshTimer = Timer.periodic(Duration(seconds: 295), (Timer t) => refreshTokenRequest());
  }

  void _stopTimer() {
    if (_refreshTimer != null) {
      _refreshTimer!.cancel();
      _refreshTimer = null;
    }
  }
}
