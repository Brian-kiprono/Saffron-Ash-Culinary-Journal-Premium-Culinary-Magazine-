import { useState } from 'react';
import { Check, Copy, Printer, Share2 } from 'lucide-react';
import { useReader } from '@/src/context/ReaderContext';

interface ShareMenuProps {
  title: string;
  showPrint?: boolean;
}

export function ShareMenu({ title, showPrint = false }: ShareMenuProps) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useReader();

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      showToast('Link copied to clipboard');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Copy the URL directly from your browser address bar');
    }
  }

  async function handleShare() {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, url: window.location.href });
        return;
      } catch {
        // User cancelled native share; fallback silently
        return;
      }
    }
    await handleCopyLink();
  }

  return (
    <div className="flex flex-wrap items-center gap-2 no-print">
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-2 border border-[#e2ded4] bg-white px-3.5 py-2 text-xs font-medium text-[#161614] transition-colors hover:border-[#161614] whitespace-nowrap shrink-0"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[#14532d]" /> : <Copy className="h-3.5 w-3.5" />}
        <span>{copied ? 'Copied' : 'Copy Link'}</span>
      </button>

      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-2 border border-[#e2ded4] bg-white px-3.5 py-2 text-xs font-medium text-[#161614] transition-colors hover:border-[#161614] whitespace-nowrap shrink-0"
      >
        <Share2 className="h-3.5 w-3.5" />
        <span>Share</span>
      </button>

      {showPrint && (
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 border border-[#e2ded4] bg-white px-3.5 py-2 text-xs font-medium text-[#161614] transition-colors hover:border-[#161614] whitespace-nowrap shrink-0"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Print</span>
        </button>
      )}
    </div>
  );
}
