import 'package:flutter/material.dart';
import 'package:hikesafe/components/square_button.dart';
import 'package:hikesafe/services/keycloak_service.dart';

final KeycloakService keycloakService = KeycloakService();

class Login extends StatelessWidget {
  const Login({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Theme.of(context).colorScheme.primary,
        title: Center(
          child: Text("Login", style: TextStyle(color: Colors.white)),
        ),
      ),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(32.0),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Expanded(
                child: SquareButton(
                  onPressed: keycloakService.login,
                  child: Text("Login"),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
