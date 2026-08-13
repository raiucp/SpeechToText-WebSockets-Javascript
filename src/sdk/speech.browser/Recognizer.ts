import { FileAudioSource, MicAudioSource, PcmRecorder } from "../../common.browser/Exports";
import { IAudioSource, Promise, Storage } from "../../common/Exports";
import { IAuthentication, Recognizer, RecognizerConfig } from "../speech/Exports";
import { SpeechConnectionFactory } from "./SpeechConnectionFactory";

/**
 * Creates a {@link Recognizer} that captures audio from the default microphone
 * using a {@link PcmRecorder}.
 *
 * @param recognizerConfig - Recognition configuration (mode, language, format).
 * @param authentication - Authentication provider (subscription key or token).
 * @returns A fully wired Recognizer ready to call {@link Recognizer.Recognize}.
 */
const CreateRecognizer = (recognizerConfig: RecognizerConfig, authentication: IAuthentication): Recognizer => {
    return CreateRecognizerWithPcmRecorder(
        recognizerConfig,
        authentication);
};

/**
 * Creates a {@link Recognizer} that captures audio from the default microphone
 * using a {@link PcmRecorder}. Identical to {@link CreateRecognizer}; exposed
 * for explicit API naming.
 *
 * @param recognizerConfig - Recognition configuration.
 * @param authentication - Authentication provider.
 */
const CreateRecognizerWithPcmRecorder = (recognizerConfig: RecognizerConfig, authentication: IAuthentication): Recognizer => {
    return CreateRecognizerWithCustomAudioSource(
        recognizerConfig,
        authentication,
        new MicAudioSource(new PcmRecorder()));
};

/**
 * Creates a {@link Recognizer} that reads audio from a WAV {@link File} object.
 *
 * The file is read in chunks and streamed at roughly real-time speed to the
 * Cognitive Services endpoint.
 *
 * @param recognizerConfig - Recognition configuration.
 * @param authentication - Authentication provider.
 * @param file - A browser `File` handle pointing to a `.wav` file.
 */
const CreateRecognizerWithFileAudioSource = (recognizerConfig: RecognizerConfig, authentication: IAuthentication, file: File): Recognizer =>  {
    return CreateRecognizerWithCustomAudioSource(
        recognizerConfig,
        authentication,
        new FileAudioSource(file));
};

/**
 * Creates a {@link Recognizer} with a caller-supplied audio source.
 *
 * Use this when you need a custom {@link IAudioSource} implementation
 * (e.g. a Web Audio API pipeline or a pre-recorded buffer).
 *
 * @param recognizerConfig - Recognition configuration.
 * @param authentication - Authentication provider.
 * @param audioSource - Any object implementing the {@link IAudioSource} interface.
 */
const CreateRecognizerWithCustomAudioSource = (recognizerConfig: RecognizerConfig, authentication: IAuthentication, audioSource: IAudioSource): Recognizer =>  {
    return new Recognizer (
        authentication,
        new SpeechConnectionFactory(),
        audioSource,
        recognizerConfig);
};

export { CreateRecognizer, CreateRecognizerWithCustomAudioSource, CreateRecognizerWithFileAudioSource, CreateRecognizerWithPcmRecorder };
