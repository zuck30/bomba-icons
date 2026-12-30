import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';

/// bomba icon by file name, for example `BombaIcon('search', size: 32)`.
/// copy the svg files into `assets/icons/` and declare them in pubspec.yaml,
/// then copy this file into your project.
class BombaIcon extends StatelessWidget {
  const BombaIcon(this.name, {super.key, this.size = 24, this.color});

  /// icon file name without extension, for example `arrow-down`.
  final String name;

  /// rendered width and height in logical pixels.
  final double size;

  /// tint color. defaults to the ambient `IconTheme` color.
  final Color? color;

  @override
  Widget build(BuildContext context) {
    final effectiveColor =
        color ?? IconTheme.of(context).color ?? Colors.black;
    return SvgPicture.asset(
      'assets/icons/$name.svg',
      width: size,
      height: size,
      colorFilter: ColorFilter.mode(effectiveColor, BlendMode.srcIn),
    );
  }
}
