export interface ClipboardWriter {
  writeText: (text: string) => Promise<void>;
}

export type CopyResult = 'copied' | 'error';

export async function copyTextToClipboard(
  text: string,
  clipboard?: ClipboardWriter,
): Promise<CopyResult> {
  if (text.trim().length === 0 || !clipboard) {
    return 'error';
  }

  try {
    await clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'error';
  }
}
