package com.example.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

private val LaLaLaDarkColorScheme = darkColorScheme(
    primary = GoldBright,
    onPrimary = NavyDeep,
    primaryContainer = NavyContainer,
    onPrimaryContainer = GoldSoft,
    secondary = RoyalBlueBright,
    onSecondary = Color.White,
    secondaryContainer = Color(0xFF153B6E),
    onSecondaryContainer = RoyalBlueLight,
    tertiary = GoldPrimary,
    onTertiary = NavyDeep,
    tertiaryContainer = Color(0xFF3E3108),
    onTertiaryContainer = GoldSoft,
    background = DarkBackground,
    onBackground = TextPrimaryDark,
    surface = DarkSurface,
    onSurface = TextPrimaryDark,
    surfaceVariant = DarkSurfaceVariant,
    onSurfaceVariant = TextSecondaryDark,
    outline = Color(0xFF284A73),
    error = Color(0xFFFF8A80),
    onError = Color(0xFF5F0000),
    errorContainer = Color(0xFF4E1616),
    onErrorContainer = Color(0xFFFFDAD6)
)

private val LaLaLaLightColorScheme = lightColorScheme(
    primary = NavyPrimary,
    onPrimary = Color.White,
    primaryContainer = RoyalBlueLight,
    onPrimaryContainer = NavyDeep,
    secondary = RoyalBlue,
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFE7F0FF),
    onSecondaryContainer = NavyPrimary,
    tertiary = GoldPrimary,
    onTertiary = NavyDeep,
    tertiaryContainer = GoldSoft,
    onTertiaryContainer = GoldDeep,
    background = SlateSurface,
    onBackground = TextPrimaryLight,
    surface = CardWhite,
    onSurface = TextPrimaryLight,
    surfaceVariant = Color(0xFFEBF0F8),
    onSurfaceVariant = TextSecondaryLight,
    outline = SlateBorder,
    error = DangerRed,
    onError = Color.White,
    errorContainer = DangerContainer,
    onErrorContainer = Color(0xFF690005)
)

val LaLaLaShapes = Shapes(
    small = RoundedCornerShape(10.dp),
    medium = RoundedCornerShape(16.dp),
    large = RoundedCornerShape(22.dp),
    extraLarge = RoundedCornerShape(28.dp)
)

@Composable
fun LaLaLaJobTheme(
    darkTheme: Boolean = true,
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) LaLaLaDarkColorScheme else LaLaLaLightColorScheme
    MaterialTheme(
        colorScheme = colorScheme,
        typography = LaLaLaTypography,
        shapes = LaLaLaShapes,
        content = content
    )
}
