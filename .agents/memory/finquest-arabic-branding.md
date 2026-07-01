---
name: FinQuest / NAMAA branding
description: Brand name and white-label co-brand rules for the FinQuest web prototype (now branded NAMAA).
---

The product brand is **NAMAA** in both locales: Arabic shows **نماء**, English shows **NAMAA**. (Originally the app was "FinQuest"; the English name was migrated to NAMAA too.)

**Why:** The user rebranded — first Arabic-only to نماء, then the English name to NAMAA as well.

**How to apply:** Any new user-facing brand mention → Arabic **نماء**, English **NAMAA**. It's enforced in scattered inline `lang === 'ar'` ternaries (banks title, recap weekly label) plus `en`/`ar` i18n strings, so it's easy to miss one.

Bank-partner showcase (banks page white-label box): shows a real **Alinma Bank** logo (needs a light/white backing to be visible on the dark bg) paired with the نماء/NAMAA wordmark, gated to Arabic only; English keeps a generic placeholder. Logo asset in `artifacts/finquest/src/assets/`.

Banks target-age stat is **+15** for both locales.
