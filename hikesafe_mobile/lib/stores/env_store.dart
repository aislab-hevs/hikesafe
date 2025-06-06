import 'package:flutter_dotenv/flutter_dotenv.dart';

class EnvStore {
  static late final String keycloakHost;
  static late final String keycloakRealm;
  static late final String keycloakClient;
  static late final String backendUrl;

  static Future<void> init() async {
    await dotenv.load(fileName: ".env");

    keycloakHost = _getStringValue("KEYCLOAK_HOST");
    keycloakRealm = _getStringValue("KEYCLOAK_REALM");
    keycloakClient = _getStringValue("KEYCLOAK_CLIENT");
    backendUrl = _getStringValue("BACKEND_URL");
  }

  static String _getStringValue(String key, {String defaultValue = ""}) =>
      dotenv.env[key] ?? defaultValue;
}
