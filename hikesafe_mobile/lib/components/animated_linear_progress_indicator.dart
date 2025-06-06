import 'package:flutter/material.dart';

class AnimatedLinearProgressIndicator extends ImplicitlyAnimatedWidget {
  final double value;

  const AnimatedLinearProgressIndicator({
    super.key,
    required this.value,
    super.curve = Curves.easeInOut,
    super.duration = const Duration(milliseconds: 400),
  });

  @override
  ImplicitlyAnimatedWidgetState<ImplicitlyAnimatedWidget> createState() =>
      _AnimatedLinearProgressIndicatorState();
}

class _AnimatedLinearProgressIndicatorState
    extends AnimatedWidgetBaseState<AnimatedLinearProgressIndicator> {
  Tween<double>? _progressTween;

  @override
  void forEachTween(TweenVisitor<dynamic> visitor) {
    _progressTween =
        visitor(
              _progressTween,
              widget.value,
              (dynamic value) => Tween<double>(begin: value as double),
            )
            as Tween<double>?;
  }

  @override
  Widget build(BuildContext context) {
    return LinearProgressIndicator(value: _progressTween!.evaluate(animation));
  }
}
