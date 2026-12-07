import React, { useEffect, useRef, useState } from 'react';
import { Mail, X } from 'lucide-react';

interface ShareEstimateModalProps {
  open: boolean;
  shareUrl: string;
  shareSummaryText: string;
  onClose: () => void;
}

export const ShareEstimateModal: React.FC<ShareEstimateModalProps> = ({
  open,
  shareUrl,
  shareSummaryText,
  onClose,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  if (!open) return null;

  const channels = [
    {
      name: 'WhatsApp',
      bg: '#25D366',
      href: `https://wa.me/?text=${encodeURIComponent(shareSummaryText + '\n' + shareUrl)}`,
    },
    {
      name: 'Telegram',
      bg: '#0088cc',
      href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareSummaryText)}`,
    },
    {
      name: 'Facebook',
      bg: '#1877F2',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'X',
      bg: '#000000',
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareSummaryText + '\n' + shareUrl)}`,
    },
    {
      name: 'E-mail',
      bg: '#121D42',
      href: `mailto:?subject=${encodeURIComponent('Meu plano NuvemUP')}&body=${encodeURIComponent(shareSummaryText + '\n' + shareUrl)}`,
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(shareUrl);
      setCopiedUrl(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Clipboard API may be blocked in restricted contexts; input stays selectable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-[480px] rounded-[20px] border border-white/12 bg-[#0A1128] p-6 shadow-2xl">
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Fechar compartilhamento"
          className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-[#90A1B9] hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <h2 id="share-modal-title" className="font-display text-xl font-extrabold text-white">
          Compartilhar
        </h2>

        <div className="mt-6 mb-6 flex justify-center gap-4 overflow-x-auto py-1">
          {channels.map((channel) => (
            <a
              key={channel.name}
              href={channel.href}
              target={channel.name === 'E-mail' ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="flex min-w-[60px] flex-col items-center gap-2 text-center"
            >
              <span
                className="flex h-13 w-13 items-center justify-center rounded-full border border-white/10 text-sm font-bold text-white"
                style={{ backgroundColor: channel.bg }}
              >
                {channel.name === 'E-mail' ? (
                  <Mail className="h-5 w-5" aria-hidden="true" />
                ) : (
                  channel.name.slice(0, 2).toUpperCase()
                )}
              </span>
              <span className="text-[14px] text-[#90A1B9]">{channel.name}</span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#121D42] px-3.5 py-2.5">
          <label htmlFor="shareUrlInput" className="sr-only">
            Link do cálculo
          </label>
          <input
            id="shareUrlInput"
            type="text"
            readOnly
            value={shareUrl}
            className="w-full truncate bg-transparent text-[14px] text-white focus:outline-none"
          />
          <button
            type="button"
            onClick={handleCopy}
            className="shrink-0 cursor-pointer rounded-lg border border-white/15 px-3.5 py-1.5 text-sm font-bold text-white hover:border-[#B5FF7B] hover:text-[#B5FF7B]"
          >
            {copiedUrl ? 'Copiado!' : 'Copiar'}
          </button>
        </div>
      </div>
    </div>
  );
};
