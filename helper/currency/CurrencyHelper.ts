// @ts-nocheck

/*
 * Copyright (c) 2023. Selldone® Business OS™
 *
 * Author: M.Pajuhaan
 * Web: https://selldone.com
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * All rights reserved. In the weave of time, where traditions and innovations intermingle, this content was crafted.
 * From the essence of thought, through the corridors of creativity, each word, and sentiment has been molded.
 * Not just to exist, but to inspire. Like an artist's stroke or a sculptor's chisel, every nuance is deliberate.
 * Our journey is not just about reaching a destination, but about creating a masterpiece.
 * Tread carefully, for you're treading on dreams.
 */

import {StorefrontLocalStorages} from "../local-storage/StorefrontLocalStorages";
import {Currency, type ICurrency} from "../../enums/payment/Currency";
import {SetupService} from "../../server/SetupService";
import {TrackConfig} from "../../enums/gtag/TrackConfig";
import {isObject} from "lodash-es";

/**
 * Fixed price separators a merchant can choose in the shop theme (`theme.price_format`),
 * as [thousands group, decimal]. No value follows the shopper's language.
 */
export const PriceSeparators: Record<string, readonly [string, string]> = {
  comma_dot: [",", "."], // 1,234.56
  dot_comma: [".", ","], // 1.234,56
  space_comma: ["\u00a0", ","], // 1 234,56 (no-break space)
  apostrophe_dot: ["’", "."], // 1’234.56
};

function GetPriceSeparators(code: string | null | undefined) {
  return code && Object.prototype.hasOwnProperty.call(PriceSeparators, code)
    ? PriceSeparators[code]
    : null;
}

// Prices render in long lists, so keep one formatter per locale and option set.
const priceFormatters = new Map<string, Intl.NumberFormat>();

function priceFormatter(
  locale: string | null | undefined,
  options: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  const key = `${locale}|${JSON.stringify(options)}`;
  let formatter = priceFormatters.get(key);
  if (!formatter) {
    try {
      // Latin digits keep prices readable next to inputs and the rest of the page (fa-IR would print ۱٬۲۳۴).
      formatter = new Intl.NumberFormat(`${locale || "en-US"}-u-nu-latn`, options);
    } catch {
      formatter = new Intl.NumberFormat("en-US", options);
    }
    priceFormatters.set(key, formatter);
  }
  return formatter;
}

/**
 * CurrencyHelper provides utilities for managing and retrieving currency information.
 *
 * This helper handles:
 * - User currency preferences (get/set from localStorage)
 * - Currency properties (name, symbol, format, unicode, decimals)
 * - Currency conversions and formatting
 * - Currency flag display logic
 */
export class CurrencyHelper {
  /**
   * Saves the user's selected currency to localStorage.
   *
   * Stores the selected currency code for a specific path/shop and updates the
   * global tracking configuration with the new currency.
   *
   * @param {string} path - The shop/storefront path identifier.
   * @param {keyof typeof Currency} currency - The currency code to save (e.g., "USD", "EUR").
   *
   * @example
   * CurrencyHelper.SetUserSelectedCurrency("/shop", "EUR");
   */
  static SetUserSelectedCurrency(
    path: string,
    currency: keyof typeof Currency,
  ) {
    // Save to localStorage with path-specific key
    localStorage.setItem(
      // @ts-ignore
      StorefrontLocalStorages.GetUserCurrencyPath(path),
      currency,
    );
    // Update global tracking configuration
    TrackConfig.SetCurrency(currency);
  }

  /**
   * Retrieves the user's selected currency from localStorage.
   *
   * Attempts to get the saved currency for the given path. If not found or invalid,
   * returns the default currency from system configuration.
   *
   * @param {string} path - The shop/storefront path identifier.
   * @returns {ICurrency} The currency object for the user's selected or default currency.
   *
   * @example
   * const currency = CurrencyHelper.GetUserSelectedCurrency("/shop");
   * // Returns: { code: "EUR", name: "Euro", ... }
   */
  static GetUserSelectedCurrency(path: string): ICurrency {
    const user_currency = localStorage.getItem(
      // @ts-ignore
      StorefrontLocalStorages.GetUserCurrencyPath(path),
    );
    // Return user's currency if valid
    if (user_currency && Currency[user_currency]) {
      return Currency[user_currency];
    }

    // Fall back to system default or USD
    const _default_code = SetupService.DefaultCurrency();
    if (!_default_code) return Currency.USD;
    return Currency[_default_code];
  }

  /**
   * Gets the multiplication factor for alternative currency display.
   *
   * Some currencies have alternative display names and factors (e.g., Iranian Toman vs Rial).
   * This method returns the multiplication factor needed for the alternative representation.
   *
   * @param {typeof Currency | keyof typeof Currency} current_currency - The current currency object or code.
   * @param {keyof typeof Currency | null} [opt_currency=null] - Optional override currency code.
   * @returns {number} The multiplication factor (default: 1 if no alternative display).
   *
   * @example
   * CurrencyHelper.GetUserSelectedCurrencyFactor("IRR"); // Returns 1000 (for Toman)
   */
  static GetUserSelectedCurrencyFactor(
    current_currency: typeof Currency | keyof typeof Currency,
    opt_currency: keyof typeof Currency | null = null,
  ): number {
    if (opt_currency)
      return Currency[opt_currency].alt_name
        ? Currency[opt_currency].alt_factor!
        : 1;

    const currency_obj = isObject(current_currency)
      ? current_currency
      : Currency[current_currency];

    return currency_obj?.alt_name ? currency_obj.alt_factor! : 1;
  }

  /**
   * Gets the display name of a currency.
   *
   * Returns the currency's display name, optionally using unicode symbols.
   * Handles alternative currency names (e.g., "Toman" instead of "Rial").
   *
   * @param {typeof Currency | keyof typeof Currency} current_currency - The current currency object or code.
   * @param {keyof typeof Currency | null} [opt_currency=null] - Optional override currency code.
   * @param {boolean} [unicode=false] - If true, returns unicode symbol if available.
   * @returns {string} The currency name or unicode symbol.
   *
   * @example
   * CurrencyHelper.GetUserSelectedCurrencyName("USD", null, true); // Returns "$"
   * CurrencyHelper.GetUserSelectedCurrencyName("EUR"); // Returns "Euro"
   */
  static GetUserSelectedCurrencyName(
    current_currency: typeof Currency | keyof typeof Currency,
    opt_currency: keyof typeof Currency | null = null,
    unicode = false,
  ): string {
    if (opt_currency) {
      // If currency not exist anymore:
      if (!Currency[opt_currency]) return `${opt_currency} Not exist 🚨!`;

      return unicode &&
        Currency[opt_currency].unicode &&
        !Currency[opt_currency]
          .alt_name /*Not for alt mode like IRR! Toman/Rial!*/
        ? Currency[opt_currency].unicode
        : Currency[opt_currency].alt_name
          ? Currency[opt_currency].alt_name!
          : Currency[opt_currency].name!;
    }

    // Default currency set by user:
    const default_currency = current_currency;

    return unicode && default_currency.unicode && !default_currency.alt_name
      ? default_currency.unicode
      : default_currency.alt_name
        ? default_currency.alt_name
        : default_currency.name;
  }

  /**
   * Gets the number of decimal places for a currency.
   *
   * Different currencies use different precision levels:
   * - Most currencies: 2 decimals (e.g., $10.50)
   * - Bitcoin: 8 decimals
   *
   * @param {typeof Currency | keyof typeof Currency} current_currency - The current currency object or code.
   * @param {keyof typeof Currency | null} [opt_currency=null] - Optional override currency code.
   * @returns {number} The number of decimal places.
   *
   * @example
   * CurrencyHelper.GetUserSelectedCurrencyFloats("USD"); // Returns 2
   */
  static GetUserSelectedCurrencyFloats(
    current_currency: typeof Currency | keyof typeof Currency,
    opt_currency: keyof typeof Currency | null = null,
  ) {
    if (opt_currency) return Currency[opt_currency].floats;

    return isObject(current_currency)
      ? current_currency.floats
      : Currency[current_currency]?.floats;
  }

  /**
   * Gets the rounding factor for a currency.
   *
   * Useful for rounding prices to the nearest valid amount for the currency.
   *
   * @param {typeof Currency | keyof typeof Currency} current_currency - The current currency object or code.
   * @param {keyof typeof Currency | null} [opt_currency=null] - Optional override currency code.
   * @returns {number} The rounding factor.
   *
   * @example
   * CurrencyHelper.GetUserSelectedCurrencyRoundFactor("USD"); // Returns 0.01
   */
  static GetUserSelectedCurrencyRoundFactor(
    current_currency: typeof Currency | keyof typeof Currency,
    opt_currency: keyof typeof Currency | null = null,
  ) {
    if (opt_currency) return Currency[opt_currency].round_factor;

    return isObject(current_currency)
      ? current_currency.round_factor
      : Currency[current_currency]?.round_factor;
  }

  /**
   * Gets the format specification for displaying currency amounts.
   *
   * Format specifies how to display currency amounts (position of symbol, spacing, etc.).
   *
   * @param {typeof Currency | keyof typeof Currency} current_currency - The current currency object or code.
   * @param {keyof typeof Currency | null} [opt_currency=null] - Optional override currency code.
   * @returns {*} The currency format specification.
   *
   * @example
   * CurrencyHelper.GetUserSelectedCurrencyFormat("USD"); // Format pattern
   */
  static GetUserSelectedCurrencyFormat(
    current_currency: typeof Currency | keyof typeof Currency,
    opt_currency: keyof typeof Currency | null = null,
  ) {
    if (opt_currency) return Currency[opt_currency].format;

    return isObject(current_currency)
      ? current_currency.format
      : Currency[current_currency]?.format;
  }

  /**
   * Gets the unicode symbol for a currency.
   *
   * Returns the unicode character representing the currency symbol (e.g., "$", "€", "¥").
   *
   * @param {typeof Currency | keyof typeof Currency} current_currency - The current currency object or code.
   * @param {keyof typeof Currency | null} [opt_currency=null] - Optional override currency code.
   * @returns {string} The unicode currency symbol.
   *
   * @example
   * CurrencyHelper.GetUserSelectedCurrencyUnicode("USD"); // Returns "$"
   */
  static GetUserSelectedCurrencyUnicode(
    current_currency: typeof Currency | keyof typeof Currency,
    opt_currency: keyof typeof Currency | null = null,
  ) {
    if (opt_currency) return Currency[opt_currency].unicode;

    return isObject(current_currency)
      ? current_currency.unicode
      : Currency[current_currency]?.unicode;
  }

  /**
   * Determines if the currency symbol should be displayed at the end of the amount.
   *
   * Default position for currency symbols is at the start (e.g., "$100"), but some
   * currencies display the symbol at the end (e.g., "100€"). This can be overridden
   * by merchant configuration.
   *
   * @param {typeof Currency | keyof typeof Currency} current_currency - The current currency object or code.
   * @param {keyof typeof Currency | null} [opt_currency=null] - Optional override currency code.
   * @returns {boolean} True if the symbol should be at the end, false for at the start.
   *
   * @example
   * CurrencyHelper.GetUserSelectedCurrencySignAtEnd("EUR"); // Returns true
   * CurrencyHelper.GetUserSelectedCurrencySignAtEnd("USD"); // Returns false
   */
  static GetUserSelectedCurrencySignAtEnd(
    current_currency: typeof Currency | keyof typeof Currency,
    opt_currency: keyof typeof Currency | null = null,
  ) {
    if (opt_currency) return !!Currency[opt_currency].at_end;

    return !!(isObject(current_currency)
      ? current_currency.at_end
      : Currency[current_currency]?.at_end);
  }

  //―――――――――――――――――――――― 🔢 Price number format ――――――――――――――――――――

  /**
   * Formats a price amount (without the currency sign) for a shopper locale, always with Latin digits.
   *
   * Fraction digits come from the currency's numeral `format`: "0,0.00" → exactly 2,
   * "0,0.[0000]" → up to 4, "0,0" → none. A `separators` code from {@link PriceSeparators}
   * (the shop's `theme.price_format`) replaces the locale's separators and keeps plain
   * thousands grouping whatever the shopper's language.
   *
   * @param {number} value - The amount, already multiplied by the currency's `alt_factor`.
   * @param {ICurrency} currency - The currency whose `format` decides the fraction digits.
   * @param {string | null} locale - A plain BCP 47 tag such as "de-DE" (no `-u-` extension); null or invalid → "en-US".
   * @param {string | null} [separators=null] - A {@link PriceSeparators} code; anything else follows the locale.
   * @returns {string} The formatted amount.
   *
   * @example
   * CurrencyHelper.FormatPriceNumber(1234.5, Currency.EUR, "de-DE"); // "1.234,50"
   * CurrencyHelper.FormatPriceNumber(1234.5, Currency.EUR, "en-US", "space_comma"); // "1 234,50"
   */
  static FormatPriceNumber(
    value: number,
    currency: ICurrency,
    locale: string | null,
    separators: string | null = null,
  ): string {
    const fraction = currency.format?.split(".")[1] ?? "";
    const max = fraction.replace(/[^0]/g, "").length;
    const options = {
      minimumFractionDigits: fraction.startsWith("[") ? 0 : max,
      maximumFractionDigits: max,
    };
    // Round half-up on the decimal string, as numeral does, so localized prices match the legacy format to the last digit.
    const rounded = Math.round(Number(`${value}e+${max}`)) / Math.pow(10, max);
    const amount = Number.isFinite(rounded) ? rounded : value;

    const custom = GetPriceSeparators(separators);
    if (!custom) return priceFormatter(locale, options).format(amount);

    return priceFormatter("en-US", options)
      .formatToParts(amount)
      .map((part) =>
        part.type === "group"
          ? custom[0]
          : part.type === "decimal"
            ? custom[1]
            : part.value,
      )
      .join("");
  }

  /**
   * The decimal separator {@link FormatPriceNumber} uses for the same locale and separators.
   *
   * @example
   * CurrencyHelper.GetPriceDecimalSeparator("de-DE"); // ","
   * CurrencyHelper.GetPriceDecimalSeparator("de-DE", "comma_dot"); // "."
   */
  static GetPriceDecimalSeparator(
    locale: string | null,
    separators: string | null = null,
  ): string {
    const custom = GetPriceSeparators(separators);
    if (custom) return custom[1];

    return (
      priceFormatter(locale, { minimumFractionDigits: 1 })
        .formatToParts(1.5)
        .find((part) => part.type === "decimal")?.value ?? "."
    );
  }

  /**
   * Whether the locale's own currency pattern puts a space between the sign and the amount.
   *
   * @example
   * CurrencyHelper.HasPriceSymbolSpace("de-DE"); // true  ("29,90 €")
   * CurrencyHelper.HasPriceSymbolSpace("en-US"); // false ("€29.90")
   */
  static HasPriceSymbolSpace(locale: string | null): boolean {
    return priceFormatter(locale, { style: "currency", currency: "EUR" })
      .formatToParts(1)
      .some((part) => part.type === "literal" && /\s/.test(part.value));
  }

  /**
   * Converts a number to a locale-specific currency formatted string.
   *
   * Uses JavaScript's built-in Intl.NumberFormat for locale-aware currency formatting.
   *
   * @param {number} amount - The amount to format.
   * @param {keyof typeof Currency} currency - The currency code.
   * @param {string} [local="en-US"] - The locale string (e.g., "en-US", "de-DE").
   * @returns {string} Formatted currency string (e.g., "$100.00", "100,00 €").
   *
   * @example
   * CurrencyHelper.ConvertToString(100.50, "USD"); // Returns "$100.50"
   * CurrencyHelper.ConvertToString(100.50, "EUR", "de-DE"); // Returns "100,50 €"
   */
  static ConvertToString(
    amount: number,
    currency: keyof typeof Currency,
    local: string = "en-US",
  ) {
    if (!currency) return amount;
    if (!amount) return amount + " " + currency;

    return amount.toLocaleString(local, {
      style: "currency",
      currency: currency,
    });
  }

  /**
   * Determines if a currency flag/icon should be displayed.
   *
   * Returns true if multiple currencies in the available list share the same unicode symbol,
   * which would require displaying flags/icons for disambiguation.
   *
   * @param {(keyof typeof Currency)[]} availableCurrencies - Array of available currency codes.
   * @returns {boolean} True if currency flags should be shown, false otherwise.
   *
   * @example
   * CurrencyHelper.NeedToSHowCurrencyFlag(["USD", "EUR", "GBP"]); // Returns false (all different symbols)
   * CurrencyHelper.NeedToSHowCurrencyFlag(["AUD", "USD"]); // Returns true ($ symbol collision)
   */
  static NeedToSHowCurrencyFlag(
    availableCurrencies: (keyof typeof Currency)[],
  ): boolean {
    if (!availableCurrencies?.length) return false;
    const unicodeCount: Record<string, number> = {}; // Define the type explicitly for clarity

    // Count occurrences of each unicode symbol
    for (const currencyCode of availableCurrencies) {
      const currency = Currency[currencyCode];
      if (currency && currency.unicode) {
        const unicode = currency.unicode;
        unicodeCount[unicode] = (unicodeCount[unicode] || 0) + 1;
        // If any symbol appears more than once, we need flags
        if (unicodeCount[unicode] >= 2) return true;
      }
    }

    return false;
  }

  /**
   * Gets the country name/code of a currency.
   *
   * Maps a currency code to its primary country of origin (e.g., "USD" -> "United States").
   *
   * @param {keyof typeof Currency | null} currencyCode - The currency code to look up.
   * @returns {string | null} The country name/code, or null if not found or input is null.
   *
   * @example
   * CurrencyHelper.GetCountryByCurrencyCode("JPY"); // Returns "Japan"
   * CurrencyHelper.GetCountryByCurrencyCode(null); // Returns null
   */
  static GetCountryByCurrencyCode(
    currencyCode: keyof typeof Currency | null,
  ): string | null {
    if (!currencyCode) return null;
    const currency = Currency[currencyCode];
    return currency ? currency.country : null;
  }
}
