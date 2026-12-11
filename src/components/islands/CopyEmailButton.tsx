import { useEffect, useRef, useState } from 'react';
import { copyTextToClipboard, type CopyResult } from '../../utils/clipboard';

export interface CopyEmailButtonProps {
  readonly email: string;
}

type CopyState = 'idle' | CopyResult;

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<CopyState>('idle');
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const clipboard = typeof navigator !== 'undefined' ? navigator.clipboard : undefined;
    const result = await copyTextToClipboard(email, clipboard);
    setStatus(result);

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = window.setTimeout(() => {
      setStatus('idle');
      resetTimerRef.current = null;
    }, 2500);
  };

  const buttonLabel =
    status === 'copied'
      ? 'E-mail copiado'
      : status === 'error'
        ? 'Não foi possível copiar'
        : 'Copiar e-mail';

  return (
    <div className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex cursor-pointer items-center gap-2 rounded px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] ${
          status === 'copied'
            ? 'bg-surface-elevated text-ink ring-1 ring-crimson'
            : 'bg-crimson text-white hover:bg-crimson-hover'
        }`}
      >
        <span key={status} className="animate-panel-fade inline-flex items-center gap-2">
          {status === 'copied' ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          )}
          <span>{buttonLabel}</span>
        </span>
      </button>

      <span className="sr-only" aria-live="polite">
        {status === 'copied'
          ? `E-mail ${email} copiado para a área de transferência.`
          : status === 'error'
            ? 'Falha ao copiar e-mail automaticamente.'
            : ''}
      </span>
    </div>
  );
}
