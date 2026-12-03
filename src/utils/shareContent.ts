export class ShareUnsupportedError extends Error {}

export async function shareContent(data: ShareData, busy: { current: boolean }): Promise<void> {
    if (busy.current) return;
    if (typeof navigator.share !== 'function') throw new ShareUnsupportedError();
    busy.current = true;
    try {
        await navigator.share(data);
    } catch (error) {
        if (!(error instanceof DOMException && error.name === 'AbortError')) throw error;
    } finally {
        busy.current = false;
    }
}
