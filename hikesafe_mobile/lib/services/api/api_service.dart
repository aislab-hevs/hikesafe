import 'package:hikesafe/services/api/api_instance.dart';

class APIService {
  static final APIInstance _staticInstance = APIInstance();
  static final APIService _serviceInstance = APIService._();

  APIInstance get instance => _staticInstance;

  APIService._();

  factory APIService() => _serviceInstance;
}
