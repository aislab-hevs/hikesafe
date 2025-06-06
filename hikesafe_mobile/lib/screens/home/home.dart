import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:hikesafe/components/sidebar.dart';
import 'package:hikesafe/screens/home/mission_list/components/mission_list_controller.dart';
import 'package:hikesafe/screens/home/mission_list/mission_list.dart';
import 'package:hikesafe/screens/home/pod_list/pod_list.dart';
import 'package:hikesafe/screens/home/training/training.dart';

class Home extends StatefulWidget {
  const Home({super.key});

  @override
  State<Home> createState() => _HomeState();
}

class _HomeState extends State<Home> {
  final List<String> _titles = ["missionList".tr, "podList".tr, "training".tr];
  final List<Widget> _screens = [MissionList(), PodList(), Training()];

  int _selectedIndex = 0;

  @override
  void initState() {
    super.initState();
    Get.put(MissionListController());
  }

  @override
  Widget build(BuildContext context) {
    final ThemeData themeData = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        centerTitle: true,
        iconTheme: IconThemeData(color: themeData.colorScheme.primary),
        title: Text(
          _titles[_selectedIndex],
          style: TextStyle(color: themeData.colorScheme.primary),
        ),
      ),
      drawer: Sidebar(),
      bottomNavigationBar: NavigationBar(
        backgroundColor: Colors.white,
        onDestinationSelected: (int index) => setState(() => _selectedIndex = index),
        selectedIndex: _selectedIndex,
        destinations: [
          NavigationDestination(icon: Icon(Icons.signpost), label: "myMissions".tr),
          NavigationDestination(icon: Icon(Icons.location_pin), label: "myPods".tr),
          NavigationDestination(icon: Icon(Icons.school), label: "training".tr),
        ],
      ),
      backgroundColor: Colors.white,
      body: IndexedStack(index: _selectedIndex, children: _screens),
    );
  }
}
