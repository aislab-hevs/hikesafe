import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/default_alert_dialog.dart';
import 'package:hikesafe/services/keycloak_service.dart';

final KeycloakService keycloakService = KeycloakService();

class Sidebar extends StatelessWidget {
  const Sidebar({super.key});

  @override
  Widget build(BuildContext context) {
    return Drawer(
      child: ListView(
        padding: EdgeInsets.all(8.0),
        children: [
          Padding(
            padding: EdgeInsets.only(top: MediaQuery.paddingOf(context).top),
            child: Column(
              spacing: 0,
              children: [
                Text("<Role>", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                Text("<username>", style: TextStyle(fontSize: 13)),
                Text("<email>", style: TextStyle(fontSize: 13)),
                Text("<phone_number>", style: TextStyle(fontSize: 13)),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 16.0),
            child: Divider(color: Theme.of(context).colorScheme.primary),
          ),
          ListTile(title: Text("Home"), leading: Icon(Icons.home_outlined), onTap: () {}),
          ListTile(title: Text("Score"), leading: Icon(Icons.leaderboard_outlined), onTap: () {}),
          ListTile(title: Text("About"), leading: Icon(Icons.info_outline), onTap: () {}),
          ListTile(
            title: Text("Account"),
            leading: Icon(Icons.account_circle_outlined),
            onTap: () {},
          ),
          ListTile(
            title: Text("logout".tr),
            leading: Icon(Icons.logout),
            onTap: () => DefaultAlertDialog.open(
              title: "logout".tr,
              content: "logoutContent".tr,
              onApply: keycloakService.logout,
            ),
          ),
        ],
      ),
    );
  }
}
