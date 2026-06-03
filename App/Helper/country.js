/**
 * File : country.js
 * Description: country-capability helpers (OCR / voucher / region) — replaces hardcoded country ids
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
 */

import { Store } from "../Store";

/*
 * Backend country ids: 1=UAE, 2=KSA, 3=Egypt, 5=Kuwait, 6=Dubai & NE, 7=Abu Dhabi.
 * UAE (1) is being split into Dubai (6) + Abu Dhabi (7); both inherit UAE behavior.
 *
 * OCR / voucher capability is driven ONLY by the backend `general/ocr-enabled-countries`
 * API (stored in Redux `OCR_COUNTRIES`). No hardcoded country fallback — if the API
 * hasn't loaded or fails, the feature is simply hidden, and a country disabled in admin
 * is respected immediately.
 */
const UAE_REGION_COUNTRIES = [1, 6, 7];
const EGYPT_COUNTRY_ID = 3;

function _getCountryId() {
    return Store.getState().Reducer.USER_DATA?.country_id;
}

function _getOcrState() {
    return Store.getState().Reducer.OCR_COUNTRIES || {};
}

// Scan / OCR upload availability — driven by `ocr_enabled_countries`
export function isOcrEnabled(countryId = _getCountryId()) {
    if (countryId == null) return false;
    const list = _getOcrState().ocr_enabled_countries;
    if (!Array.isArray(list)) return false;
    return list.map(Number).includes(Number(countryId));
}

// YGG / voucher redemption availability — driven by per-country `voucher_enabled`.
// Separate from OCR on purpose: a country can be OCR-enabled without vouchers (and vice versa).
export function isVoucherEnabled(countryId = _getCountryId()) {
    if (countryId == null) return false;
    const match = (_getOcrState().data || []).find(c => Number(c.id) === Number(countryId));
    return match ? match.voucher_enabled === true : false;
}

// Egypt-specific UI (units instead of litres, Egypt-only reward path).
// Intrinsic country behavior — the backend itself keys this on country_id == 3
// (no API flag exists for it), so the check stays by id here too.
export function isEgypt(countryId = _getCountryId()) {
    return Number(countryId) === EGYPT_COUNTRY_ID;
}

// UAE region (UAE + the Dubai/Abu Dhabi split) — drives a cosmetic label only
// (customer_served vs painters_served). There is NO backend flag for this, so it
// stays an explicit id check. Not a capability fallback.
export function isUaeRegion(countryId = _getCountryId()) {
    return UAE_REGION_COUNTRIES.map(Number).includes(Number(countryId));
}

/*
 * `general/countries` returns { id, country_name, flag_image (URL), country_code }.
 * `flag_image` is a remote URL, so an <Image> needs it wrapped as { uri }.
 */
export function flagSource(flag_image) {
    if (!flag_image) return undefined;
    return typeof flag_image === 'string' ? { uri: flag_image } : flag_image;
}
