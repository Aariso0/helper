# Technology Stack

## Android App

Verified from `gradle/libs.versions.toml`, `app/build.gradle.kts`, and `README.md`:

- Language: Kotlin `2.3.21`
- UI: Jetpack Compose + Material 3 (Compose BOM `2026.09.00`)
- Architecture: MVVM + Room (`2.8.5`) + Kotlin Coroutines (`1.11.0`)
- Navigation: Navigation Compose (`2.10.2`)
- Build: Android Gradle Plugin `9.5.0`, KSP `2.3.12`
- Import & Media: Apache Commons CSV (`1.14.1`), kexcel-android (`0.1.2`), Coil (`3.6.3`)
- PDF Generation: Android platform `PdfDocument` + `Canvas`
- SDK Targets: `minSdk 24` (Android 7.0), `targetSdk 37`
- Current Version: `1.3.4` (`versionCode 7`)

## Project Website (`website/`)

- Markup & Styling: Static HTML5 and CSS3 (zero build step, GitHub Pages ready)
- Scripting: Vanilla ES2020+ JavaScript (no external runtime dependencies)
- Fonts: Inter and JetBrains Mono via Google Fonts
- Release Integration: GitHub REST API (`https://api.github.com/repos/Aariso0/helper/releases/latest`) with fallback to `https://github.com/Aariso0/helper/releases/latest`
- Hosting: GitHub Pages via `.github/workflows/pages.yml`
