import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:file_picker/file_picker.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'SuperBoat',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF0D5BD8)),
        useMaterial3: true,
      ),
      home: const WebViewScreen(),
    );
  }
}

class WebViewScreen extends StatefulWidget {
  const WebViewScreen({super.key});

  @override
  State<WebViewScreen> createState() => _WebViewScreenState();
}

class _WebViewScreenState extends State<WebViewScreen> {
  late final WebViewController controller;
  bool isLoading = true;

  @override
  void initState() {
    super.initState();
    controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFFFFFFFF))
      ..setNavigationDelegate(
        NavigationDelegate(
          onProgress: (int progress) {
            // Update loading bar.
          },
          onPageStarted: (String url) {},
          onPageFinished: (String url) {
            if (mounted) {
              setState(() {
                isLoading = false;
              });
            }
          },
          onWebResourceError: (WebResourceError error) {
             debugPrint('Web Resource Error: ${error.description}');
          },
          onNavigationRequest: (NavigationRequest request) {
            return NavigationDecision.navigate;
          },
        ),
      )
      ..loadFlutterAsset('assets/www/login_selection.html'); // Entry point

    if (controller.platform is AndroidWebViewController) {
       final AndroidWebViewController androidController =
          controller.platform as AndroidWebViewController;
       AndroidWebViewController.enableDebugging(true);
       androidController.setMediaPlaybackRequiresUserGesture(false);
       
       // Grant permissions specifically for WebView content access
       androidController.setOnPlatformPermissionRequest(
         (request) => request.grant(),
       );

       // Handle file chooser (upload) requests
       androidController.setOnShowFileSelector((FileSelectorParams params) async {
          try {
             // Basic implementation using file_picker
             final result = await FilePicker.platform.pickFiles(
               // Map accept types if possible, but 'any' is safest fallback
               type: params.acceptTypes.any((type) => type.contains('image')) 
                   ? FileType.image 
                   : FileType.any,
               allowMultiple: params.mode == FileSelectorMode.openMultiple,
             );

             if (result != null && result.files.isNotEmpty) {
               final List<String> uris = result.files
                   .where((element) => element.path != null)
                   .map((element) => Uri.file(element.path!).toString())
                   .toList();
               return uris;
             }
          } catch (e) {
             debugPrint("File picker error: $e");
          }
          return [];
       });
    }

    checkPermissions();
  }

  Future<void> checkPermissions() async {
    await [
      Permission.camera,
      Permission.storage,
      Permission.photos,
    ].request();
  }

  @override
  Widget build(BuildContext context) {
    return WillPopScope(
      onWillPop: () async {
        if (await controller.canGoBack()) {
          await controller.goBack();
          return false;
        }
        return true;
      },
      child: Scaffold(
        body: SafeArea(
          child: Stack(
            children: [
              WebViewWidget(controller: controller),
              if (isLoading)
                const Center(
                  child: CircularProgressIndicator(),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
