# DOLLA DOLLA — progetto Android APK

Questa cartella contiene il progetto sorgente Android (Java + WebView). Non è ancora un APK compilato: per generarlo serve Android Studio con Android SDK installato.

## Collegare il sito

1. Pubblica il backend e il sito su un dominio con HTTPS.
2. Apri `android-app` con Android Studio.
3. In Android Studio apri **Build > Generate App Bundles or APKs > Generate APKs**.

Per collegare l'app al sito, imposta la proprietà Gradle `WEB_APP_URL` con l'URL HTTPS del sito. Per esempio, in `android-app/gradle.properties` aggiungi:

```
WEB_APP_URL=https://tuo-dominio.example
```

Poi sincronizza Gradle e genera l'APK da **Build > Build Bundle(s) / APK(s) > Build APK(s)**. Il file di debug viene normalmente creato in `app/build/outputs/apk/debug/app-debug.apk`.

Se `WEB_APP_URL` non è impostato, l'app mostra la pagina locale temporanea inclusa in `app/src/main/assets/index.html`.

## Stato reale del progetto

- Il contenitore Android è predisposto.
- Il sito originale completo non è ancora integrato nello starter: la pagina locale è solo temporanea.
- Il server deve essere pubblicato con HTTPS prima che l'app possa usarlo da altri telefoni.
- Saldi, esiti e pagamenti non devono essere considerati sicuri finché non vengono gestiti e verificati dal server.
- Questa build è solo demo con crediti virtuali; non include depositi o prelievi reali.
