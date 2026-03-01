'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

interface IframeEmbedProps {
  url: string;
  title: string;
  cropTopDesktop?: number;
  cropTopMobile?: number;
  cropLeft?: number;
  showOpenButton?: boolean;
}

export default function IframeEmbed({
  url,
  title,
  cropTopDesktop = 180,
  cropTopMobile = 280,
  cropLeft = 0,
  showOpenButton = true,
}: IframeEmbedProps) {
  const searchParams = useSearchParams();
  const currentPreset = searchParams.get('p') || '';
  const isMapView = currentPreset === 'rehoboth-map';

  return (
    <div className="space-y-4">
      {showOpenButton && (
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <Link
              href="/listings"
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                !isMapView
                  ? 'bg-[var(--navy)] text-white'
                  : 'bg-[var(--dune)] text-[var(--slate)] hover:bg-[var(--warm-beige)]'
              }`}
            >
              List View
            </Link>
            <Link
              href="/listings?p=rehoboth-map"
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                isMapView
                  ? 'bg-[var(--navy)] text-white'
                  : 'bg-[var(--dune)] text-[var(--slate)] hover:bg-[var(--warm-beige)]'
              }`}
            >
              Map View
            </Link>
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-[var(--navy)] text-white rounded-xl hover:bg-[var(--navy-dark)] transition-colors text-sm font-medium"
            aria-label="Open listings in new tab"
          >
            <ExternalLink size={16} className="mr-2" />
            Open Fullscreen
          </a>
        </div>
      )}

      <div className="relative w-full overflow-hidden rounded-2xl shadow-lg bg-white">
        <div
          className="relative w-full"
          style={{
            height: `calc(80vh + ${cropTopDesktop}px)`,
          }}
        >
          <iframe
            src={url}
            title={title}
            className="absolute inset-0 w-full border-0 md:block hidden"
            style={{
              height: `calc(100% + ${cropTopDesktop}px)`,
              top: `-${cropTopDesktop}px`,
              left: `-${cropLeft}px`,
              width: cropLeft > 0 ? `calc(100% + ${cropLeft}px)` : '100%',
            }}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            loading="lazy"
          />
          <iframe
            src={url}
            title={title}
            className="absolute inset-0 w-full border-0 md:hidden block"
            style={{
              height: `calc(100% + ${cropTopMobile}px)`,
              top: `-${cropTopMobile}px`,
              left: `-${cropLeft}px`,
              width: cropLeft > 0 ? `calc(100% + ${cropLeft}px)` : '100%',
            }}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            loading="lazy"
          />
        </div>
      </div>

      <p className="text-xs text-[var(--slate)] text-center">
        Listings provided via Your Brokerage REALTOR®
      </p>
    </div>
  );
}
