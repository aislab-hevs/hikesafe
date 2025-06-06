import 'package:flutter/material.dart';

class SquareButton extends StatelessWidget {
  const SquareButton({
    super.key,
    required this.onPressed,
    required this.child,
    this.borderRadius = const BorderRadius.all(Radius.circular(4.0)),
    this.color,
  });

  final Function? onPressed;
  final Widget child;
  final BorderRadius borderRadius;
  final Color? color;

  @override
  Widget build(BuildContext context) {
    ButtonStyle style = FilledButton.styleFrom(
      backgroundColor: color,
      shape: RoundedRectangleBorder(borderRadius: borderRadius),
    );

    return FilledButton(
      onPressed: onPressed == null ? null : () => onPressed!(),
      style: style,
      child: child,
    );
  }
}
