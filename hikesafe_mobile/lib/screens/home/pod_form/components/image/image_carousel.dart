import 'dart:typed_data';

import 'package:carousel_slider/carousel_slider.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';

class ImageCarousel extends GetView<FieldController> {
  const ImageCarousel({super.key, required this.images, required this.onDelete});

  final List<Uint8List> images;
  final Function(int) onDelete;

  @override
  Widget build(BuildContext context) {
    return CarouselSlider(
      options: CarouselOptions(height: 400.0),
      items: images.asMap().entries.map((entry) {
        int index = entry.key;
        Uint8List image = entry.value;

        return SizedBox(
          width: MediaQuery.of(context).size.width,
          child: Center(
            child: Stack(
              children: [
                Image.memory(image),
                if (!controller.viewMode)
                  Positioned(
                    bottom: 0,
                    left: 0,
                    right: 0,
                    child: GestureDetector(
                      onTap: () => onDelete(index),
                      child: Container(
                        color: Colors.white.withAlpha(48),
                        child: Padding(
                          padding: const EdgeInsets.all(8.0),
                          child: Icon(Icons.delete, color: Colors.redAccent, size: 32),
                        ),
                      ),
                    ),
                  ),
              ],
            ),
          ),
        );
      }).toList(),
    );
  }
}
