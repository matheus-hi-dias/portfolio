import { describe, expect, it, vi } from 'vitest';
import { copyTextToClipboard } from '../src/utils/clipboard';

describe('copyTextToClipboard', () => {
  it('writes text and returns copied when clipboard succeeds', async () => {
    const writeText = vi.fn<(text: string) => Promise<void>>().mockResolvedValue(undefined);
    const result = await copyTextToClipboard('matheushidias.dev@gmail.com', { writeText });

    expect(writeText).toHaveBeenCalledWith('matheushidias.dev@gmail.com');
    expect(result).toBe('copied');
  });

  it('returns error when clipboard API is missing or text is empty', async () => {
    expect(await copyTextToClipboard('matheushidias.dev@gmail.com', undefined)).toBe('error');
    expect(
      await copyTextToClipboard('   ', {
        writeText: vi.fn<(text: string) => Promise<void>>().mockResolvedValue(undefined),
      }),
    ).toBe('error');
  });

  it('returns error when clipboard writeText rejects', async () => {
    const writeText = vi
      .fn<(text: string) => Promise<void>>()
      .mockRejectedValue(new Error('Permission denied'));

    const result = await copyTextToClipboard('matheushidias.dev@gmail.com', { writeText });
    expect(result).toBe('error');
  });
});
