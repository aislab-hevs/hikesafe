import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';

class MapDefaults {
  static TileLayer get swissTopoLayer => TileLayer(
    urlTemplate:
        "https://wmts10.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-farbe/default/current/3857/{z}/{x}/{y}.jpeg",
    errorTileCallback: (tile, error, stackTrace) {},
    evictErrorTileStrategy: EvictErrorTileStrategy.notVisibleRespectMargin,
  );

  static LatLngBounds get switzerlandBounds => LatLngBounds(
    LatLng(45.77327047688937, 5.762430875893345),
    LatLng(47.98624517426206, 10.646740760594106),
  );
}
