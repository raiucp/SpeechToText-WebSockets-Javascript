
/** Status of a completed speech recognition phrase. */
export enum RecognitionStatus {
    /** Speech was recognized successfully. */
    Success,
    /** No speech was detected in the audio. */
    NoMatch,
    /** No speech was detected within the initial silence window. */
    InitialSilenceTimeout,
    /** Only noise/babble was detected; no recognisable speech. */
    BabbleTimeout,
    /** A service-side error occurred during recognition. */
    Error,
    /** Dictation session ended normally. */
    EndOfDictation,
}

/** Result payload for the `speech.startDetected` service message. */
export interface ISpeechStartDetectedResult {
    /** Offset in 100-nanosecond units from the start of the audio stream. */
    Offset?: number;
}

/** Intermediate (partial) speech recognition result. */
export interface ISpeechFragment {
    /** Current best-guess transcription of the audio so far. */
    Text: string;
    Offset?: number;
    Duration?: number;
}

/** Result payload for the `speech.endDetected` service message. */
export interface ISpeechEndDetectedResult {
    Offset?: number;
}

/** Final recognition result in {@link SpeechResultFormat.Simple} mode. */
export interface ISimpleSpeechPhrase {
    RecognitionStatus: RecognitionStatus;
    /** The display-formatted transcription text. */
    DisplayText: string;
    Duration?: number;
    Offset?: number;
}

/** Final recognition result in {@link SpeechResultFormat.Detailed} mode. */
export interface IDetailedSpeechPhrase {
    RecognitionStatus: RecognitionStatus;
    /** N-Best list of candidate phrases ranked by confidence. */
    NBest: IPhrase[];
    Duration?: number;
    Offset?: number;
}

/** A single entry in the N-Best list of a detailed phrase result. */
export interface IPhrase {
    /** Confidence score between 0 and 1. */
    Confidence?: number;
    /** Raw lexical form without punctuation or capitalisation. */
    Lexical: string;
    /** Inverse Text Normalised form (numbers, abbreviations expanded). */
    ITN: string;
    /** ITN with profanity masked. */
    MaskedITN: string;
    /** Display form with punctuation and capitalisation applied. */
    Display: string;
}
