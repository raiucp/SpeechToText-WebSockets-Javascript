import { Promise } from "../../common/Exports";

/**
 * Contract for authentication providers used by the {@link Recognizer}.
 *
 * Implementations must return an {@link AuthInfo} containing the HTTP header
 * name and credential value to authenticate WebSocket upgrade requests.
 */
export interface IAuthentication {
    /** Fetches authentication info, potentially from a cache. */
    Fetch(authFetchEventId: string): Promise<AuthInfo>;
    /** Forces a fresh credential fetch (called after a 403 response). */
    FetchOnExpiry(authFetchEventId: string): Promise<AuthInfo>;
}

/** Pairs an HTTP header name with its authentication token value. */
export class AuthInfo {
    private headerName: string;
    private token: string;

    public constructor(headerName: string, token: string) {
        this.headerName = headerName;
        this.token = token;
    }

    public get HeaderName(): string {
        return this.headerName;
    }

    public get Token(): string {
        return this.token;
    }
}
