import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/expanded_square_button.dart';
import 'package:hikesafe/screens/home/pod_form/components/field_controller.dart';
import 'package:hikesafe/screens/home/pod_form/components/image/image_carousel.dart';
import 'package:hikesafe/screens/home/pod_form/components/image/image_source_selector.dart';
import 'package:image_picker/image_picker.dart';

class ImageSelectorForm extends StatefulWidget {
  const ImageSelectorForm({super.key});

  @override
  State<ImageSelectorForm> createState() => _ImageSelectorFormState();
}

class _ImageSelectorFormState extends State<ImageSelectorForm> {
  static const String _fieldKey = "images";
  final FieldController _controller = Get.find<FieldController>();
  late final List<Uint8List> _images;

  @override
  void initState() {
    super.initState();
    _images = _controller.getValue(_fieldKey) as List<Uint8List>? ?? [];
    WidgetsBinding.instance.addPostFrameCallback((_) => _controller.setRequiredFields([_fieldKey]));
  }

  void _deleteImage(int index) {
    setState(() {
      _images.removeAt(index);
      _controller.setValue(_fieldKey, _images);
    });
  }

  Future<void> _pickImage() async {
    ImageSourceSelector.open((XFile? data) async {
      if (data != null) {
        Uint8List image = await data.readAsBytes();
        setState(() => _images.add(image));
        _controller.setValue(_fieldKey, _images);
        Get.back();
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(8.0),
      child: Column(
        children: [
          if (_images.isNotEmpty)
            Column(
              spacing: 4,
              children: [
                ImageCarousel(images: _images, onDelete: _deleteImage),
                if (!_controller.viewMode)
                  ExpandedSquareButton(
                    onPressed: _images.length < 3 ? _pickImage : null,
                    icon: const Icon(Icons.add_photo_alternate_outlined),
                    child: Text("addImage".tr),
                  ),
              ],
            )
          else
            SizedBox(
              height: 400,
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.image_outlined, size: 64, color: Colors.grey.shade400),
                  const SizedBox(height: 16),
                  Text(
                    "noImageSelected".tr,
                    style: TextStyle(fontSize: 16, color: Colors.grey.shade600),
                  ),
                  const SizedBox(height: 12),
                  TextButton.icon(
                    onPressed: _pickImage,
                    icon: const Icon(Icons.add_photo_alternate_outlined),
                    label: Text("addImage".tr),
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}
