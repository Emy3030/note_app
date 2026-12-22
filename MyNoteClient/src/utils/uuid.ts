// LIBRARY CHOICE: react-native-uuid, not the standard `uuid` package.
//
// The standard `uuid` package calls crypto.getRandomValues() internally.
// Hermes (RN's JS engine, mandatory as of the New Architecture) does not
// implement that Web Crypto API — calling `uuid` on it throws at
// runtime unless you also install `react-native-get-random-values` as a
// polyfill, import it as the very first line of the app's entry file
// (ordering matters and is a common source of bugs), and run
// `pod-install` for iOS. That's a native dependency and a build step
// for a problem this app doesn't actually have: note IDs need to be
// *unique*, not cryptographically unguessable — nothing security-
// sensitive (auth tokens, password reset links, etc.) depends on them.
//
// `react-native-uuid` generates RFC4122 v4 UUIDs using Math.random()
// under the hood and needs zero native setup — it's pure JS, works the
// moment it's installed. Given this project is already carrying real
// native dependencies (nitro-sqlite, notify-kit, webview), avoiding an
// unnecessary one here is a deliberate choice, not an oversight.
//
// If a future feature genuinely needs cryptographically strong random
// values, that's a separate, explicit decision — swap the
// implementation in this one file; nothing outside it needs to change.
import uuid from 'react-native-uuid';

export function generateId(): string {
  return uuid.v4() as string;
}
