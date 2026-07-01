---
name: FinQuest Arabic branding
description: Locale-dependent brand name and white-label co-brand rules for the FinQuest web prototype.
---

The brand name is **locale-dependent**: Arabic locale = **نماء** (latin form **NAMAA**); English locale stays **FinQuest**.

**Why:** The user asked to rebrand the Arabic version only; English copy must stay FinQuest. It is enforced in scattered spots (inline `lang === 'ar'` ternaries + a few `ar` i18n strings), so a new brand mention is easy to get wrong.

**How to apply:** Any new user-facing brand mention must be gated on locale — Arabic → نماء, English → FinQuest. The bank-partner showcase uses a real Alinma Bank logo (needs a light backing to be visible on the dark bg) only in Arabic; English keeps a generic placeholder. The banks target-age stat is likewise locale-split (AR 15-30 / EN 18-28).
