package com.example

import android.content.Context
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.test.core.app.ApplicationProvider
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class LaLaLaJobSecurityAndFeaturesTest {

    @get:Rule
    val composeTestRule = createAndroidComposeRule<MainActivity>()

    @Test
    fun `local web assets exist with demo login zeh, social share support, and zero firebase or mobile money`() {
        val context = ApplicationProvider.getApplicationContext<Context>()
        val html = context.assets.open("www/index.html").bufferedReader().use { it.readText() }
        val css = context.assets.open("www/styles.css").bufferedReader().use { it.readText() }
        val js = context.assets.open("www/app.js").bufferedReader().use { it.readText() }
        val manifest = context.assets.open("www/manifest.json").bufferedReader().use { it.readText() }
        val icon = context.assets.open("www/icon.svg").bufferedReader().use { it.readText() }
        val logoBytes = context.assets.open("www/logo_lb.jpg").use { it.readBytes() }

        assertTrue(html.contains("LA LA LA JOB"))
        assertTrue(html.contains("og:title"))
        assertTrue(html.contains("og:image"))
        assertTrue(html.contains("logo_lb.jpg"))
        assertTrue(html.contains("manifest.json"))
        assertTrue(html.contains("btn-share-app"))
        assertTrue(manifest.contains("LA LA LA JOB"))
        assertTrue(manifest.contains("logo_lb.jpg"))
        assertTrue(manifest.contains("#041426"))
        assertTrue(icon.contains("<svg"))
        assertTrue(logoBytes.size > 10_000)
        assertTrue(js.contains("logo_lb.jpg"))

        assertTrue(css.contains("--navy-900"))
        assertTrue(css.contains(".auth-hero-logo"))
        assertTrue(css.contains(".btn-whatsapp"))
        assertTrue(css.contains(".btn-facebook"))
        assertTrue(css.contains(".btn-tiktok"))
        assertTrue(css.contains(".btn-youtube"))
        assertTrue(css.contains(".btn-chrome"))

        assertTrue(js.contains("\"zeh\""))
        assertTrue(js.contains("\"zeh123\""))
        assertTrue(js.contains("EMPLOYEUR_GRATUIT"))
        assertTrue(js.contains("EMPLOYEUR_PREMIUM"))
        assertTrue(js.contains("PARTENAIRE"))
        assertTrue(js.contains("CHERCHEUR"))
        assertTrue(js.contains("PUBLICITÉ ET PRODUITS"))
        assertTrue(js.contains("shareToChannel"))
        assertTrue(js.contains("openShareHubModal"))
        assertTrue(js.contains("shareStandaloneHtml"))
        assertTrue(js.contains("Google Chrome"))
        assertTrue(js.contains("WhatsApp"))
        assertTrue(js.contains("Facebook"))
        assertTrue(js.contains("TikTok"))
        assertTrue(js.contains("YouTube"))
        assertTrue(js.contains("share-btn-all"))
        assertTrue(js.contains("690779653"))
        assertTrue(js.contains("651839711"))
        assertTrue(js.contains("Paiement / Dépôt"))
        assertTrue(js.contains("openDepositModal"))

        val combinedLower = (html + "\n" + js).lowercase()
        assertFalse(combinedLower.contains("firebase"))
        assertFalse(combinedLower.contains("orange money"))
        assertFalse(combinedLower.contains("mtn"))
        assertFalse(combinedLower.contains("api_key"))
    }

    @Test
    fun `main activity displays local webview shell`() {
        composeTestRule.onNodeWithTag("local_webview").assertIsDisplayed()
    }
}
