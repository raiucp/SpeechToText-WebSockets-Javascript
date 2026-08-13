/**
 * @fileoverview Entry point for the Microsoft Speech Browser SDK.
 *
 * This module bootstraps the SDK by attaching a default console logging listener
 * and re-exports every public symbol from the four SDK sub-packages:
 *
 * - `common`          – Platform-agnostic primitives (promises, streams, events, GUID generation).
 * - `common.browser`  – Browser-specific implementations (microphone/file audio sources, WebSocket transport).
 * - `sdk/speech`      – Core speech recognition logic (Recognizer, config, authentication, result types).
 * - `sdk/speech.browser` – Browser convenience factories for creating a Recognizer with default audio sources.
 *
 * @example
 * ```typescript
 * import * as SDK from "microsoft-speech-browser-sdk";
 *
 * const recognizer = SDK.CreateRecognizer(
 *   new SDK.RecognizerConfig(
 *     new SDK.SpeechConfig(new SDK.Context(
 *       new SDK.OS(navigator.userAgent, "Browser", null),
 *       new SDK.Device("MyApp", "MyApp", "1.0.0")
 *     )),
 *     SDK.RecognitionMode.Interactive,
 *     "en-us",
 *     SDK.SpeechResultFormat.Simple
 *   ),
 *   new SDK.CognitiveSubscriptionKeyAuthentication(subscriptionKey)
 * );
 * ```
 */

import { ConsoleLoggingListener, LocalStorage, SessionStorage } from "./src/common.browser/Exports";
import { Events, Storage } from "./src/common/Exports";

// Attach a default console logger so SDK events are visible in the browser console.
Events.Instance.AttachListener(new ConsoleLoggingListener());

export * from "./src/common/Exports";
export * from "./src/common.browser/Exports";
export * from "./src/sdk/speech/Exports";
export * from "./src/sdk/speech.browser/Exports";
