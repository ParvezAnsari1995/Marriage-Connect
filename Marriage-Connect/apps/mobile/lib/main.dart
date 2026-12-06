import 'package:flutter/material.dart';
import 'config.dart';

void main() => runApp(const MarriageConnectApp());

class MarriageConnectApp extends StatelessWidget {
  const MarriageConnectApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
    title: 'Marriage Connect',
    debugShowCheckedModeBanner: false,
    theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFFA94E5C)), useMaterial3: true, scaffoldBackgroundColor: const Color(0xFFFFFAF7)),
    home: const DiscoverScreen(),
  );
}

class DiscoverScreen extends StatelessWidget {
  const DiscoverScreen({super.key});
  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('♥  Marriage Connect'), actions: [IconButton(onPressed: () {}, icon: const Icon(Icons.account_circle_outlined))]),
    body: ListView(padding: const EdgeInsets.all(20), children: [
      const SizedBox(height: 16),
      const Text('A meaningful beginning', style: TextStyle(color: Color(0xFFA65B62), letterSpacing: 1.5, fontWeight: FontWeight.bold)),
      const SizedBox(height: 12),
      const Text('Find someone who feels like home.', style: TextStyle(fontSize: 34, fontWeight: FontWeight.w700, height: 1.1)),
      const SizedBox(height: 12),
      const Text('Thoughtful connections, verified profiles and private conversations.', style: TextStyle(color: Colors.black54, height: 1.5)),
      const SizedBox(height: 28),
      FilledButton(onPressed: () {}, child: const Text('Create your profile')),
      const SizedBox(height: 30),
      const Text('Discover profiles', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
      const SizedBox(height: 12),
      _profile('Aarav', '29 · Lucknow, Uttar Pradesh', 'MBA · Business Analyst'),
      _profile('Ananya', '27 · Jaipur, Rajasthan', 'M.Com · Finance Professional'),
      _profile('Rohan', '30 · Pune, Maharashtra', 'B.Tech · Software Engineer'),
      const SizedBox(height: 16),
      Text('API endpoint configured: $apiBaseUrl', style: const TextStyle(fontSize: 10, color: Colors.black38)),
      const Text('Sample profiles are fictional. Authentication and live matching are not enabled in this starter.', style: TextStyle(fontSize: 11, color: Colors.black45)),
    ]),
    bottomNavigationBar: NavigationBar(destinations: const [
      NavigationDestination(icon: Icon(Icons.favorite_border), label: 'Discover'),
      NavigationDestination(icon: Icon(Icons.search), label: 'Search'),
      NavigationDestination(icon: Icon(Icons.chat_bubble_outline), label: 'Chats'),
      NavigationDestination(icon: Icon(Icons.person_outline), label: 'Profile'),
    ]),
  );
  Widget _profile(String name, String subtitle, String work) => Card(
    color: Colors.white, margin: const EdgeInsets.only(bottom: 12),
    child: ListTile(
      leading: CircleAvatar(backgroundColor: const Color(0xFFF0D9D0), child: Text(name[0], style: const TextStyle(color: Color(0xFFA94E5C)))),
      title: Text(name, style: const TextStyle(fontWeight: FontWeight.bold)),
      subtitle: Text('$subtitle\n$work'),
      isThreeLine: true,
      trailing: const Icon(Icons.chevron_right),
    ),
  );
}
