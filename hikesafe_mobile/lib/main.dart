import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/auth_wrapper.dart';
import 'package:hikesafe/services/keycloak_service.dart';
import 'package:hikesafe/stores/env_store.dart';
import 'package:hikesafe/translations/app_translations.dart';

final KeycloakService keycloakService = KeycloakService();

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await EnvStore.init();
  await keycloakService.init();

  runApp(const App());
}

class App extends StatefulWidget {
  const App({super.key});

  @override
  State<App> createState() => _AppState();
}

class _AppState extends State<App> with WidgetsBindingObserver {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed) {
      keycloakService.refreshTokenRequest();
    }

    super.didChangeAppLifecycleState(state);
  }

  @override
  Widget build(BuildContext context) {
    return GetMaterialApp(
      title: "HikeSafe",
      theme: ThemeData(
        primaryColor: Color(0xFFFF6347),
        colorScheme: ColorScheme.fromSeed(seedColor: Color(0xFFFF6347), primary: Color(0xFFFF6347)),
      ),
      locale: Locale("en", "GB"),
      translations: AppTranslations(),
      fallbackLocale: Locale("en", "GB"),
      home: const AuthWrapper(),
    );
  }
}
