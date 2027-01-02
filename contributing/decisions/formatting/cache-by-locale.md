# Cache by locale

A formatter with a locale function calls it every time it formats a value, because the locale can change between any two calls: a user switches the language of an application, or a server handles requests of users with different languages.
The formatter needs an `Intl` object for each locale that the function returns.

Creating an object costs much more than using it.
For the `de` locale, creating a date or a number formatter takes 24 to 41 times as long as formatting a value on Node.js 26.15, and 5 to 120 times on Bun 1.5.

## Cache of several locales

The formatter keeps the objects in a `Map`, whose key is the locales converted to a string.
When the map is full, the formatter clears it before adding a new key.

- A server that alternates between languages reuses the objects of all of them, as long as the number of different keys does not exceed the limit.
  Lists of the same languages in a different order have different keys.
- The limit bounds the memory when the function returns arbitrary locales, such as those of the `Accept-Language` header.
- Clearing the whole map is simpler than evicting the least recently used object, but when there are more keys than the limit, the objects of frequent locales are created again too.
- The key compares arrays and `Intl.Locale` objects by value, so a function can return a new one every time.

## Only the last locale

The formatter keeps one object, and replaces it when the locales change.

- It needs neither a map nor a limit, and suits a browser, where the language rarely changes.
- A server that alternates between languages creates an object again after each switch.

## Canonical locales as the key

The formatter uses `String(Intl.getCanonicalLocales(locales))` as the key.

- Different spellings of a locale, such as `de-de` and `de-DE`, share an object.
- It rejects invalid locales every time, while a string key can match an invalid value to cached valid locales with the same text, such as the string `"de,en"` to the array `["de", "en"]`.
- For an array of two locales, it takes 30 times as long as the conversion to a string on Node.js, and longer than formatting a value.
