import 'package:flutter/material.dart';

class Layout extends StatelessWidget {
  const Layout({
    super.key,
    required this.title,
    this.centerTitle = true,
    this.actions,
    required this.child,
  });

  final String title;
  final bool centerTitle;
  final List<Widget>? actions;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        iconTheme: IconThemeData(color: Theme.of(context).colorScheme.primary),
        centerTitle: centerTitle,
        title: Text(title, style: TextStyle(color: Theme.of(context).colorScheme.primary)),
        actions: actions,
      ),
      body: SafeArea(child: child),
    );
  }
}
