import 'package:flutter/material.dart';
import 'package:hikesafe/screens/home/home.dart';
import 'package:hikesafe/screens/login/login.dart';
import 'package:hikesafe/services/keycloak_service.dart';

final KeycloakService keycloakService = KeycloakService();

class AuthWrapper extends StatelessWidget {
  const AuthWrapper({super.key});

  @override
  Widget build(BuildContext context) {
    return StreamBuilder(
      stream: keycloakService.stream,
      builder: (context, snapshot) {
        final bool isLoggedIn = snapshot.data ?? false;
        if (isLoggedIn) return Home();
        return Login();
      },
    );
  }
}
