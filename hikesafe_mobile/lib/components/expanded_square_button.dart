import 'package:flutter/material.dart';
import 'package:hikesafe/components/square_button.dart';

class ExpandedSquareButton extends StatelessWidget {
  const ExpandedSquareButton({
    super.key,
    required this.onPressed,
    required this.child,
    this.icon,
    this.borderRadius = const BorderRadius.all(Radius.circular(4.0)),
    this.color,
  });

  final Function? onPressed;
  final Widget child;
  final Icon? icon;
  final BorderRadius borderRadius;
  final Color? color;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Expanded(
          child: SquareButton(
            onPressed: onPressed,
            color: color,
            borderRadius: borderRadius,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              spacing: 8.0,
              children: [?icon, child],
            ),
          ),
        ),
      ],
    );
  }
}
