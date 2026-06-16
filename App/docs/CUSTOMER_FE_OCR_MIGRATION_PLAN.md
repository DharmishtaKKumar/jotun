# Customer Frontend — OCR Migration & UAE Split Plan

**Date:** 2026-06-02
**Author:** Vipin Mohan
**Status:** Planning
**Scope:** Customer mobile app (`jotun-customer/`, React Native 0.81, repo `RNjotun`) — UAE split (Dubai `6`, Abu Dhabi `7`) and OCR migration support
**Last-verified:** 2026-06-02 (code audit against current `jotun-customer` repo, branch `RN-version-update`)
**Companion docs:** Admin FE plan (Amal), Backend OCR migration plan (Cyril), `OCR_MIGRATION_PLAN_ALL_COUNTRIES.md`

---

## 1) Purpose

Document the customer mobile app changes required to support OCR migration and the UAE market separation (Dubai & NE vs Abu Dhabi), aligned with the backend OCR migration plan and Amal's admin FE plan.

Backend country IDs (per backend plan): **UAE = 1, KSA = 2, Egypt = 3, Dubai = 6, Abu Dhabi = 7.** UAE (1) is being split into Dubai (6) and Abu Dhabi (7).

---

## 2) Confirmed Findings (Customer FE)

1. The app gates features on a **numeric `country_id`** held in Redux `USER_DATA` (loaded from `profile/get`). This matches the backend IDs above (UAE=1, KSA=2, Egypt=3).
2. **OCR / Scan** is currently shown only for `country_id == 1 || country_id == 2` (UAE + KSA) — hardcoded in `App/Navigator/router.js`.
3. **Rewards** flow forks on the same hardcoded IDs: UAE/KSA (`1`/`2`) → YGG redemptions (`coupons-redemptions`); everyone else → normal coupons (`coupons-listing`).
4. **Units vs litres** labels fork on `country_id == 3` (Egypt → "Units"; all others → "Ltrs"), plus several `country_id != 3` gates for sales/invoice views.
5. Dubai (`6`) and Abu Dhabi (`7`) are **not referenced anywhere** in the customer app today. With no change, both would fall through to the *non-UAE, non-KSA* branches — i.e. they would **lose Scan and lose YGG rewards** and be treated as normal-coupon countries.
6. **No `ocr-enabled-countries` API is consumed** in this repo yet (Cyril's endpoint is not wired in).
7. A hardcoded `COUNTRY_DATA` list exists in `phone-input.js`, but it only drives the **phone dial code** at registration (Egypt +20 / UAE +971 / KSA +966) and is independent of backend `country_id`. Dubai & Abu Dhabi share +971, so this list likely needs no change.

---

## 3) Current Architecture Summary

### 3.1 Profile load and country state

| Layer | Location | Current state |
|-------|----------|---------------|
| Profile load | `profile/get` (GET) | Response → Redux `USER_DATA` |
| State | `App/Store/Reducer/reducer.js:11,27` | Stores `USER_DATA` (incl. `country_id`) |
| Access | components read `Store.getState().Reducer.USER_DATA.country_id` | e.g. `App/Src/Container/Home/home.js:77` |
| API client | `App/Service/service.js` | Base URL `API_URL_AUTH` from `.env`; Bearer token; `isV2`, `isGet` flags |

### 3.2 Country-gated features (hardcoded)

| Feature | Location | Current rule | Effect |
|---------|----------|--------------|--------|
| Scan/OCR tab | `App/Navigator/router.js:144` (used at 153, 199, 224, 232) | `isScanEnabled = country_id == 2 \|\| country_id == 1` | Scan tab shown only for UAE + KSA |
| Rewards (normal) | `App/Src/Container/Other/drawer.js:240` | `country_id != 1 && country_id != 2` → `coupons-listing` | Egypt etc. get normal coupons |
| Rewards (YGG) | `App/Src/Container/Other/drawer.js:255` | `country_id == 1 \|\| country_id == 2` → `coupons-redemptions` | UAE + KSA get YGG redemptions |
| Sales label | `App/Src/Components/Cards/sales-performance.js:62` | `country_id == 1` → `customer_served` else `painters_served` | UAE-specific label |
| Units/litres | `App/Src/Components/Cards/sales-performance.js:77,80,92`; `Other/scanned-invoice-details.js:193,213` | `country_id == 3` → Units, else Ltrs | Egypt = Units |
| Sales/invoice views | `App/Src/Container/Profile/sales-performance.js` (86, 257–290, 336, 452, 629, 765, …); `Other/my-points.js:782,795,833` | `country_id != 3` | Hidden for Egypt |
| Home logo/blocks | `App/Src/Container/Home/home.js:404,412,414` | `country_id == 3 \|\| true` / `!= 3 && false` | Dead conditions (always on / always off) — flag for cleanup |

### 3.3 Distribution of `country_id` checks

`country_id` is referenced **34 times across 8 files**:

```
12×  country_id == 3      (Egypt → Units / Egypt-only branches)
12×  country_id != 3      (non-Egypt → litres / hide-for-Egypt)
 4×  country_id == 1      (UAE)
 3×  country_id == 2      (KSA)
 2×  country_id != 1
 1×  country_id != 2
```

Files: `router.js`, `Home/home.js`, `Auth/complete-profile.js`, `Other/drawer.js`, `Other/scanned-invoice-details.js`, `Other/my-points.js`, `Profile/sales-performance.js`, `Components/Cards/sales-performance.js`.

### 3.4 Registration / country selection

| Layer | Location | Notes |
|-------|----------|-------|
| Country list at signup | `Auth/complete-profile.js:177` → `auth/get-country` (GET) | Backend-driven list; auto-picks up new countries (6, 7) if backend returns them |
| Store data | `Auth/complete-profile.js:205` → `auth/get-store-data` (GET, by `country_id`) | Backend-scoped |
| Phone dial code | `Components/FormElements/phone-input.js:16-36` | Hardcoded Egypt/UAE/KSA dial codes only; Dubai & AUH share +971 → no change expected |

### 3.5 Data scoping

Customer APIs (`sales/get`, `ocr/*`, `reward/ygg/*`, `profile/*`) do **not** send `country_id` in the request body — data is scoped by the auth token on the backend. So shop/data separation between Dubai and Abu Dhabi is **backend-scoped**; the customer app has no shop-level country filter to change.

---

## 4) Impact of the UAE Split (the core problem)

When a customer's `country_id` changes from `1` (UAE) to `6` (Dubai) or `7` (Abu Dhabi), every **hardcoded `== 1`** branch silently breaks:

| Current rule | Dubai (6) / Abu Dhabi (7) result today | Required behavior |
|--------------|----------------------------------------|-------------------|
| Scan: `== 1 \|\| == 2` | **Scan tab disappears** | Scan should remain (driven by OCR-enabled list) |
| Rewards: `== 1 \|\| == 2` → YGG | Falls to `!= 1 && != 2` → **normal coupons, loses YGG** | Should keep YGG redemptions |
| Sales label: `== 1` → `customer_served` | Reverts to `painters_served` | Match prior UAE label |
| Units (`== 3` Egypt) | Not Egypt → litres ✅ | Correct, no change |

KSA (2) and Egypt (3) are unaffected by the split itself.

---

## 5) Frontend Implementation Plan

### 5.1 Integrate the OCR-enabled-countries API (preferred — removes hardcoding)

Per Cyril's instruction ("use the GET api … to get OCR enabled countries and to avoid hardcoding country ids"):

1. After profile load, call the customer OCR-enabled-countries GET endpoint (Cyril's `…/ocr-migration-dev` base) **or** consume an `is_ocr_enabled` flag if backend adds it to `profile/get`.
2. Store the result in Redux (extend `USER_DATA` or add a reducer key).
3. Derive `isScanEnabled` / `isOcrEnabled` from that list/flag instead of `country_id == 1 || == 2`.
4. **Fallback:** if the API fails, retain the current hardcoded behavior (now extended to include 6 and 7 — see 5.2).

### 5.2 Minimum change (if API not ready) — extend the hardcoded IDs

Add Dubai (`6`) and Abu Dhabi (`7`) wherever UAE (`1`) is checked:

| File | Line | Change |
|------|------|--------|
| `App/Navigator/router.js` | 144 | `isScanEnabled` → include `6` and `7` |
| `App/Src/Container/Other/drawer.js` | 255 | YGG `coupons-redemptions` condition → include `6`, `7` |
| `App/Src/Container/Other/drawer.js` | 240 | normal `coupons-listing` condition → also exclude `6`, `7` |
| `App/Src/Components/Cards/sales-performance.js` | 62 | `customer_served` label → include `6`, `7` |

> Recommended: centralize this in a helper (see 5.4) so the same set drives every check.

### 5.3 No change expected

| Area | Reason |
|------|--------|
| Units/litres (`== 3`) | Dubai/AUH are not Egypt → litres path, correct |
| `auth/get-country` signup list | Backend-driven; new countries appear automatically |
| `phone-input.js` dial codes | Dubai & AUH both +971 |
| OCR/sales/reward APIs | No `country_id` in body — backend token-scoped |
| `reward_enabled` pause/resume (`coupons.js`, `coupons-normal.js`) | Flag-based, country-agnostic |

### 5.4 Recommended cleanup

| Item | File | Change |
|------|------|--------|
| Centralize country helpers | new `App/Helper/country.js` | `isOcrEnabled()`, `isYggRewardCountry()`, `isEgypt()`, `isUaeRegion()` (covers 1/6/7) — replace scattered numeric checks |
| Remove dead conditions | `Home/home.js:404,412,414` | `\|\| true` / `&& false` make checks meaningless — clean up while touching country logic |
| Remove debug log | `Other/drawer.js:136` | `console.log("profileData?.country_id", …)` |

---

## 6) Open Questions / Blockers

1. **YGG coupons mapping** (the blocker Jewel raised): how should YGG coupons appear for Dubai vs Abu Dhabi? Until confirmed, existing UAE data maps to Dubai (per Cyril). FE just needs both 6 and 7 to follow the **YGG redemption** path — no data decision in the app.
2. **OCR-enabled-countries API contract** — exact customer endpoint path, response shape, and whether `is_ocr_enabled` will instead be added to `profile/get`. Determines whether we do 5.1 or fall back to 5.2.
3. Is Scan/OCR enabled for **both** Dubai and Abu Dhabi (assumed yes, inheriting UAE)? Confirm with backend.

---

## 7) Effort / Sequencing

1. Branch from `RN-version-update` (or current stable base).
2. If API ready → implement 5.1 + 5.4. If not → ship 5.2 now (low risk, ~4 touch points) and follow up with 5.1.
3. Validate on **dev** first (build new APK/IPA), test all three: UAE→Dubai (6), UAE→Abu Dhabi (7), and unchanged KSA (2)/Egypt (3) accounts.

**Estimate:** 0.5 day for 5.2 (hardcoded extension) + 1–1.5 days for 5.1 (API integration, Redux wiring, fallback, QA across country profiles).

---

## 8) References (this repo)

| Path | Relevance |
|------|-----------|
| `App/Navigator/router.js:144` | Scan/OCR tab gate |
| `App/Src/Container/Other/drawer.js:240,255` | Rewards normal vs YGG routing |
| `App/Src/Components/Cards/sales-performance.js:62,77,80,92` | UAE label + units/litres |
| `App/Src/Container/Profile/sales-performance.js` | `country_id != 3` sales/invoice gates |
| `App/Src/Container/Other/my-points.js:782,795,833` | Scanned-invoice visibility |
| `App/Src/Container/Other/scanned-invoice-details.js:193,213` | Units/litres in invoice detail |
| `App/Src/Container/Home/home.js:404,412,414` | Dead country conditions (cleanup) |
| `App/Src/Container/Auth/complete-profile.js:177,205` | `get-country` / `get-store-data` at signup |
| `App/Src/Components/FormElements/phone-input.js:16` | Hardcoded dial-code list |
| `App/Store/Reducer/reducer.js:11,27` | `USER_DATA` state |
| `App/Service/service.js` | API client / base URL |
