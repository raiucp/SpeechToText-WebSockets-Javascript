
/**
 * Generates a v4-style GUID string (e.g. `"6b29fc40-ca47-4b30-83d6-c0d4e17e1a8c"`).
 *
 * Uses `Date.now()` combined with `Math.random()` as an entropy source.
 * Not cryptographically secure; suitable for correlation IDs and telemetry.
 */
const CreateGuid: () => string = (): string => {
    let d = new Date().getTime();
    const guid = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c: string) => {
        const r = (d + Math.random() * 16) % 16 | 0;
        d = Math.floor(d / 16);
        return (c === "x" ? r : (r & 0x3 | 0x8)).toString(16);
    });

    return guid;
};

/**
 * Generates a GUID with dashes removed and uppercased.
 * Used for request IDs, connection IDs, and audio node IDs in the speech protocol.
 */
const CreateNoDashGuid: () => string = (): string => {
    return CreateGuid().replace(new RegExp("-", "g"), "").toUpperCase();
};

export { CreateGuid, CreateNoDashGuid };
