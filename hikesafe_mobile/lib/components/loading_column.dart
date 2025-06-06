import 'package:flutter/material.dart';

class LoadingColumn extends StatelessWidget {
  const LoadingColumn({super.key, this.expanded = false});

  final bool expanded;

  @override
  Widget build(BuildContext context) {
    Widget column = Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [CircularProgressIndicator()],
    );

    return expanded ? Expanded(child: column) : column;
  }
}
