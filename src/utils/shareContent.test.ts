import { afterEach, describe, expect, it, vi } from 'vitest';
import { shareContent, ShareUnsupportedError } from './shareContent';

const data = { title: 'Note', text: 'Example' };
afterEach(() => vi.unstubAllGlobals());

describe('shareContent', () => {
    it('reports unsupported sharing', async () => {
        vi.stubGlobal('navigator', {});
        await expect(shareContent(data, { current: false })).rejects.toBeInstanceOf(ShareUnsupportedError);
    });
    it('treats cancellation as normal', async () => {
        vi.stubGlobal('navigator', { share: vi.fn().mockRejectedValue(new DOMException('Cancelled', 'AbortError')) });
        const busy = { current: false };
        await expect(shareContent(data, busy)).resolves.toBeUndefined();
        expect(busy.current).toBe(false);
    });
    it('propagates failures and releases the lock', async () => {
        const failure = new Error('Failed');
        vi.stubGlobal('navigator', { share: vi.fn().mockRejectedValue(failure) });
        const busy = { current: false };
        await expect(shareContent(data, busy)).rejects.toBe(failure);
        expect(busy.current).toBe(false);
    });
    it('shares once while a request is pending', async () => {
        let finish!: () => void;
        const share = vi.fn(() => new Promise<void>(resolve => { finish = resolve; }));
        vi.stubGlobal('navigator', { share });
        const busy = { current: false };
        const pending = shareContent(data, busy);
        await shareContent(data, busy);
        expect(share).toHaveBeenCalledTimes(1);
        expect(share).toHaveBeenCalledWith(data);
        finish();
        await pending;
        expect(busy.current).toBe(false);
    });
});
