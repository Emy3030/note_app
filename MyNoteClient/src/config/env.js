/**
 * Centralized environment configuration.
 *
 * Do NOT hardcode API URLs anywhere else in the app — import API_BASE_URL
 * from here instead. This is the one place that needs to change when
 * moving between emulator / physical device / production.
 *
 * Android emulator cannot reach the host machine via `localhost` — it
 * must use the special alias `10.0.2.2`. A physical device on the same
 * Wi-Fi needs the host machine's LAN IP. Set DEV_API_HOST in a local
 * `.env` (see .env.example) to override the default per-environment.
 */
import { Platform } from 'react-native';

// Falls back to sensible per-platform defaults for local development.
// Override by defining API_HOST in your .env (wired up via
// react-native-config or babel-plugin-dotenv once one is added in a
// later phase — for now this is the single manual switch).
const DEV_HOST_ANDROID_EMULATOR = '10.0.2.2';
const DEV_HOST_IOS_SIMULATOR = 'localhost';

// TODO(Phase 6): replace with a real build-time env var (e.g.
// react-native-config) so dev/staging/prod hosts don't require a code
// change. Tracked as a Phase 2 follow-up, not blocking.
const DEV_PORT = 3000;

function resolveDevHost() {
  if (Platform.OS === 'android') {
    return DEV_HOST_ANDROID_EMULATOR;
  }
  return DEV_HOST_IOS_SIMULATOR;
}

export const IS_DEV = typeof __DEV__ !== 'undefined' ? __DEV__ : true;

export const API_BASE_URL = IS_DEV
  ? `http://${resolveDevHost()}:${DEV_PORT}/api`
  : 'https://api.stridesnotes.app/api'; // placeholder — set real prod URL when it exists

export const API_TIMEOUT_MS = 10000;
