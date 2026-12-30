# Projukti Book — Capacitor Release R8/ProGuard rules
-keepattributes JavascriptInterface
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keep public class * extends com.getcapacitor.Plugin
-keep @com.getcapacitor.annotation.CapacitorPlugin class * { *; }
-keepclassmembers class * extends com.getcapacitor.Plugin {
    @com.getcapacitor.PluginMethod public void *(com.getcapacitor.PluginCall);
}
-keep class com.getcapacitor.** { *; }
-keep class bd.projukti.pdfplayer.** { *; }
-dontwarn kotlin.**
-dontwarn kotlinx.**
