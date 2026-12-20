package com.example

import android.annotation.SuppressLint
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.print.PrintAttributes
import android.print.PrintManager
import android.util.Base64
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.material3.Scaffold
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.FileProvider
import com.example.ui.theme.LaLaLaJobTheme
import com.example.ui.theme.NavyDeep
import java.io.ByteArrayInputStream
import java.io.File

private const val LOCAL_ORIGIN = "https://lalalajob.local"

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        val initialRef = extractReferralCode(intent)
        setContent {
            LaLaLaJobTheme {
                LocalWebAppShell(
                    initialReferralCode = initialRef,
                    onExitApp = { finish() }
                )
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
    }

    private fun extractReferralCode(intent: Intent?): String {
        return intent?.data?.getQueryParameter("ref").orEmpty()
            .trim()
            .replace(Regex("[^A-Za-z0-9_-]"), "")
    }
}

private class AndroidBridge(private val activityContext: Context) {
    private val mainHandler = Handler(Looper.getMainLooper())
    private var activePrintWebView: WebView? = null

    @JavascriptInterface
    fun copyToClipboard(text: String) {
        mainHandler.post {
            val clipboard = activityContext.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
            clipboard?.setPrimaryClip(ClipData.newPlainText("LA LA LA JOB", text))
        }
    }

    @JavascriptInterface
    fun shareText(title: String, text: String) {
        mainHandler.post {
            launchChooser(title, text)
        }
    }

    @JavascriptInterface
    fun openInChrome(url: String) {
        val safeUrl = url.trim()
        if (!safeUrl.startsWith("https://") && !safeUrl.startsWith("http://")) {
            mainHandler.post {
                val opened = runCatching {
                    val fileUri = buildStandaloneHtmlUri()
                    val viewIntent = Intent(Intent.ACTION_VIEW).apply {
                        setDataAndType(fileUri, "text/html")
                        setPackage("com.android.chrome")
                        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
                    }
                    activityContext.startActivity(viewIntent)
                    true
                }.getOrDefault(false)
                if (!opened) {
                    shareStandaloneHtml()
                }
            }
            return
        }
        mainHandler.post {
            val uri = Uri.parse(safeUrl)
            val chromeIntent = Intent(Intent.ACTION_VIEW, uri).apply {
                setPackage("com.android.chrome")
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            try {
                activityContext.startActivity(chromeIntent)
            } catch (_: Exception) {
                runCatching {
                    activityContext.startActivity(
                        Intent(Intent.ACTION_VIEW, uri).apply {
                            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                        }
                    )
                }
            }
        }
    }

    @JavascriptInterface
    fun shareToPlatform(platform: String, title: String, text: String, url: String) {
        val fullMessage = buildString {
            append(text.trim())
            if (url.isNotBlank() && !text.contains(url)) {
                append("\n")
                append(url.trim())
            }
        }
        mainHandler.post {
            when (platform.lowercase()) {
                "chrome" -> openInChrome(url)
                "whatsapp" -> {
                    if (url.isBlank()) {
                        val fileSent = tryShareHtmlToPackage("com.whatsapp", title, fullMessage) ||
                            tryShareHtmlToPackage("com.whatsapp.w4b", title, fullMessage)
                        if (fileSent) return@post
                    }
                    val sentDirect = tryPackageSend("com.whatsapp", title, fullMessage) ||
                        tryPackageSend("com.whatsapp.w4b", title, fullMessage)
                    if (!sentDirect) {
                        val waUri = Uri.parse("https://wa.me/?text=${Uri.encode(fullMessage)}")
                        try {
                            activityContext.startActivity(Intent(Intent.ACTION_VIEW, waUri))
                        } catch (_: Exception) {
                            launchChooser(title, fullMessage)
                        }
                    }
                }
                "facebook" -> {
                    val sentDirect = tryPackageSend("com.facebook.katana", title, fullMessage) ||
                        tryPackageSend("com.facebook.lite", title, fullMessage)
                    if (!sentDirect) {
                        if (url.startsWith("https://") || url.startsWith("http://")) {
                            val fbUri = Uri.parse(
                                "https://www.facebook.com/sharer/sharer.php?u=${Uri.encode(url)}&quote=${Uri.encode(text)}"
                            )
                            try {
                                activityContext.startActivity(Intent(Intent.ACTION_VIEW, fbUri))
                            } catch (_: Exception) {
                                launchChooser(title, fullMessage)
                            }
                        } else {
                            launchChooser(title, fullMessage)
                        }
                    }
                }
                "tiktok" -> {
                    copyToClipboard(fullMessage)
                    val sentDirect = tryPackageSend("com.zhiliaoapp.musically", title, fullMessage) ||
                        tryPackageSend("com.ss.android.ugc.trill", title, fullMessage)
                    if (!sentDirect) {
                        val launched = runCatching {
                            val pm = activityContext.packageManager
                            val launch = pm.getLaunchIntentForPackage("com.zhiliaoapp.musically")
                                ?: pm.getLaunchIntentForPackage("com.ss.android.ugc.trill")
                            if (launch != null) {
                                activityContext.startActivity(launch)
                                true
                            } else {
                                false
                            }
                        }.getOrDefault(false)
                        if (!launched) {
                            launchChooser(title, fullMessage)
                        }
                    }
                }
                "youtube" -> {
                    copyToClipboard(fullMessage)
                    val launched = runCatching {
                        val pm = activityContext.packageManager
                        val launch = pm.getLaunchIntentForPackage("com.google.android.apps.youtube.creator")
                            ?: pm.getLaunchIntentForPackage("com.google.android.youtube")
                        if (launch != null) {
                            activityContext.startActivity(launch)
                            true
                        } else {
                            false
                        }
                    }.getOrDefault(false)
                    if (!launched) {
                        launchChooser(title, fullMessage)
                    }
                }
                else -> launchChooser(title, fullMessage)
            }
        }
    }

    @JavascriptInterface
    fun shareStandaloneHtml() {
        mainHandler.post {
            runCatching {
                val fileUri = buildStandaloneHtmlUri()
                val sendIntent = Intent(Intent.ACTION_SEND).apply {
                    type = "text/html"
                    putExtra(Intent.EXTRA_STREAM, fileUri)
                    putExtra(Intent.EXTRA_SUBJECT, "LA LA LA JOB — Application HTML")
                    putExtra(
                        Intent.EXTRA_TEXT,
                        "Ouvrez ce fichier LA_LA_LA_JOB.html directement dans Google Chrome (sans limite de personnes)."
                    )
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                }
                activityContext.startActivity(
                    Intent.createChooser(sendIntent, "Envoyer LA LA LA JOB (ouvrir dans Chrome)")
                )
            }
        }
    }

    private fun buildStandaloneHtmlUri(): Uri {
        val assets = activityContext.assets
        val html = assets.open("www/index.html").bufferedReader(Charsets.UTF_8).use { it.readText() }
        val css = assets.open("www/styles.css").bufferedReader(Charsets.UTF_8).use { it.readText() }
        val js = assets.open("www/app.js").bufferedReader(Charsets.UTF_8).use { it.readText() }
        val logoBytes = assets.open("www/logo_lb.jpg").use { it.readBytes() }
        val logoBase64 = Base64.encodeToString(logoBytes, Base64.NO_WRAP)
        val logoDataUri = "data:image/jpeg;base64,$logoBase64"
        val safeJs = js
            .replace("logo_lb.jpg", logoDataUri)
            .replace("</script>", "<\\/script>", ignoreCase = true)
        val bundledHtml = html
            .replace("<link rel=\"manifest\" href=\"manifest.json\" />", "")
            .replace("logo_lb.jpg", logoDataUri)
            .replace("<link rel=\"stylesheet\" href=\"styles.css\" />", "<style>\n$css\n</style>")
            .replace("<script src=\"app.js\"></script>", "<script>\n$safeJs\n</script>")

        val exportDir = File(activityContext.cacheDir, "shared_web").apply { mkdirs() }
        val outFile = File(exportDir, "LA_LA_LA_JOB.html")
        outFile.writeText(bundledHtml, Charsets.UTF_8)

        return FileProvider.getUriForFile(
            activityContext,
            "${activityContext.packageName}.fileprovider",
            outFile
        )
    }

    private fun tryShareHtmlToPackage(packageName: String, title: String, text: String): Boolean {
        return try {
            val fileUri = buildStandaloneHtmlUri()
            val intent = Intent(Intent.ACTION_SEND).apply {
                type = "text/html"
                setPackage(packageName)
                putExtra(Intent.EXTRA_STREAM, fileUri)
                putExtra(Intent.EXTRA_SUBJECT, title)
                putExtra(Intent.EXTRA_TEXT, text)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            activityContext.startActivity(intent)
            true
        } catch (_: Exception) {
            false
        }
    }

    @JavascriptInterface
    fun printCv(title: String, htmlContent: String) {
        mainHandler.post {
            val printWebView = WebView(activityContext)
            printWebView.webViewClient = object : WebViewClient() {
                override fun onPageFinished(view: WebView, url: String?) {
                    val printManager = activityContext.getSystemService(Context.PRINT_SERVICE) as? PrintManager
                    if (printManager != null) {
                        val jobName = title.ifBlank { "CV_LA_LA_LA_JOB" }
                        val adapter = view.createPrintDocumentAdapter(jobName)
                        printManager.print(jobName, adapter, PrintAttributes.Builder().build())
                    }
                    activePrintWebView = null
                }
            }
            activePrintWebView = printWebView
            printWebView.loadDataWithBaseURL(LOCAL_ORIGIN, htmlContent, "text/html", "UTF-8", null)
        }
    }

    private fun tryPackageSend(packageName: String, title: String, text: String): Boolean {
        return try {
            val intent = Intent(Intent.ACTION_SEND).apply {
                type = "text/plain"
                setPackage(packageName)
                putExtra(Intent.EXTRA_SUBJECT, title)
                putExtra(Intent.EXTRA_TEXT, text)
            }
            activityContext.startActivity(intent)
            true
        } catch (_: Exception) {
            false
        }
    }

    private fun launchChooser(title: String, text: String) {
        val sendIntent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, title)
            putExtra(Intent.EXTRA_TEXT, text)
        }
        activityContext.startActivity(Intent.createChooser(sendIntent, title))
    }
}

@SuppressLint("SetJavaScriptEnabled")
@Composable
fun LocalWebAppShell(
    initialReferralCode: String = "",
    onExitApp: () -> Unit
) {
    val context = LocalContext.current
    var webViewRef by remember { mutableStateOf<WebView?>(null) }
    var pendingFileCallback by remember { mutableStateOf<ValueCallback<Array<Uri>>?>(null) }

    val photoPickerLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.PickVisualMedia()
    ) { uri ->
        val callback = pendingFileCallback
        pendingFileCallback = null
        if (callback != null) {
            callback.onReceiveValue(if (uri != null) arrayOf(uri) else null)
        }
    }

    BackHandler {
        val wv = webViewRef
        if (wv == null) {
            onExitApp()
        } else {
            wv.evaluateJavascript("window.handleAndroidBack ? window.handleAndroidBack() : false") { result ->
                if (result != "true") {
                    if (wv.canGoBack()) {
                        wv.goBack()
                    } else {
                        onExitApp()
                    }
                }
            }
        }
    }

    Scaffold(
        containerColor = NavyDeep,
        contentWindowInsets = WindowInsets.safeDrawing
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(NavyDeep)
                .padding(innerPadding)
        ) {
            AndroidView(
                modifier = Modifier
                    .fillMaxSize()
                    .testTag("local_webview"),
                factory = { ctx ->
                    WebView(ctx).apply {
                        setBackgroundColor(android.graphics.Color.rgb(4, 20, 38))
                        layoutParams = ViewGroup.LayoutParams(
                            ViewGroup.LayoutParams.MATCH_PARENT,
                            ViewGroup.LayoutParams.MATCH_PARENT
                        )
                        isFocusable = true
                        isFocusableInTouchMode = true

                        settings.javaScriptEnabled = true
                        settings.domStorageEnabled = true
                        settings.allowFileAccess = true
                        settings.loadsImagesAutomatically = true
                        settings.useWideViewPort = true
                        settings.loadWithOverviewMode = true
                        settings.cacheMode = WebSettings.LOAD_NO_CACHE
                        settings.setSupportZoom(false)

                        webViewClient = object : WebViewClient() {
                            override fun shouldInterceptRequest(
                                view: WebView?,
                                request: WebResourceRequest?
                            ): WebResourceResponse? {
                                val uri = request?.url ?: return null
                                if (uri.scheme == "https" && uri.host == "lalalajob.local") {
                                    val rawPath = uri.path.orEmpty().trimStart('/').ifBlank { "index.html" }
                                    val assetPath = "www/$rawPath"
                                    val mimeType = when {
                                        rawPath.endsWith(".html") -> "text/html"
                                        rawPath.endsWith(".css") -> "text/css"
                                        rawPath.endsWith(".js") -> "application/javascript"
                                        rawPath.endsWith(".json") -> "application/manifest+json"
                                        rawPath.endsWith(".svg") -> "image/svg+xml"
                                        rawPath.endsWith(".png") -> "image/png"
                                        rawPath.endsWith(".jpg") || rawPath.endsWith(".jpeg") -> "image/jpeg"
                                        else -> "application/octet-stream"
                                    }
                                    return try {
                                        val stream = ctx.assets.open(assetPath)
                                        WebResourceResponse(
                                            mimeType,
                                            "UTF-8",
                                            200,
                                            "OK",
                                            mapOf("Cache-Control" to "no-store"),
                                            stream
                                        )
                                    } catch (_: Exception) {
                                        WebResourceResponse(
                                            "text/plain",
                                            "UTF-8",
                                            404,
                                            "Not Found",
                                            emptyMap(),
                                            ByteArrayInputStream(ByteArray(0))
                                        )
                                    }
                                }
                                return super.shouldInterceptRequest(view, request)
                            }

                            override fun shouldOverrideUrlLoading(
                                view: WebView?,
                                request: WebResourceRequest?
                            ): Boolean {
                                val url = request?.url?.toString().orEmpty()
                                if (url.startsWith(LOCAL_ORIGIN) || url.startsWith("about:blank")) {
                                    return false
                                }
                                runCatching {
                                    ctx.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                                }
                                return true
                            }
                        }

                        webChromeClient = object : WebChromeClient() {
                            override fun onShowFileChooser(
                                webView: WebView?,
                                filePathCallback: ValueCallback<Array<Uri>>?,
                                fileChooserParams: FileChooserParams?
                            ): Boolean {
                                pendingFileCallback?.onReceiveValue(null)
                                pendingFileCallback = filePathCallback
                                photoPickerLauncher.launch(
                                    PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)
                                )
                                return true
                            }
                        }

                        val startUrl = if (initialReferralCode.isNotBlank()) {
                            "$LOCAL_ORIGIN/index.html?ref=${Uri.encode(initialReferralCode)}"
                        } else {
                            "$LOCAL_ORIGIN/index.html"
                        }
                        addJavascriptInterface(AndroidBridge(context), "AndroidBridge")
                        loadUrl(startUrl)
                        requestFocus()
                        webViewRef = this
                    }
                }
            )
        }
    }
}
