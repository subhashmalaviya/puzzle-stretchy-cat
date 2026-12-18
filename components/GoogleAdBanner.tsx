/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import adService from '../services/adService';

const GoogleAdBanner: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mode, setMode] = useState<'test' | 'live'>(adService.getMode());
  const [isBannerVisible, setIsBannerVisible] = useState(adService.isBottomBannerVisible());
  const adSlotRef = useRef<HTMLModElement | null>(null);

  const publisherId = adService.getPublisherId();
  const bannerSlotId = adService.getBannerSlotId();
  const useRealAdSense = adService.hasRealBannerSlot();

  useEffect(() => {
    const unsub = adService.subscribe(() => {
      setMode(adService.getMode());
      setIsBannerVisible(adService.isBottomBannerVisible());
    });
    return () => unsub();
  }, []);

  // Push real Google AdSense display unit when a valid slot ID is configured
  useEffect(() => {
    if (!useRealAdSense || !isBannerVisible || isCollapsed) return;
    const el = adSlotRef.current;
    if (!el || el.hasAttribute('data-adsbygoogle-status')) return;
    try {
      const adsbygoogle = ((window as any).adsbygoogle = (window as any).adsbygoogle || []);
      adsbygoogle.push({});
    } catch (err) {
      console.warn('[GoogleAdBanner] adsbygoogle.push failed:', err);
    }
  }, [useRealAdSense, isBannerVisible, isCollapsed, bannerSlotId]);

  if (!isBannerVisible || !useRealAdSense) return null;

  if (isCollapsed) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-20 flex justify-center pointer-events-auto">
        <button
          onClick={() => setIsCollapsed(false)}
          className="bg-[#121318]/95 hover:bg-[#1f2026] text-white/70 hover:text-white border-t border-x border-white/10 rounded-t-xl px-3 py-1 flex items-center gap-1.5 text-[10px] font-semibold transition-all duration-200 shadow-lg cursor-pointer"
          title="Show Ad Banner"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>▲ Ad</span>
          <span className="text-white/40 text-[9px]">(Expand)</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Advertisement"
      className="fixed bottom-0 left-0 right-0 z-20 pointer-events-auto select-none bg-[#121318]/95 backdrop-blur-md border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] transition-all duration-300"
    >
      <div className="max-w-4xl mx-auto px-2 sm:px-4 py-1 flex items-center justify-between gap-2 h-[54px] sm:h-[60px]">
        <div className="flex-1 flex items-center justify-center overflow-hidden min-w-0 h-full">
          <ins
            ref={adSlotRef}
            className="adsbygoogle"
            style={{ display: 'block', width: '100%', height: '50px' }}
            data-ad-client={publisherId}
            data-ad-slot={bannerSlotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
            {...(mode === 'test' ? { 'data-adtest': 'on' } : {})}
          />
        </div>
        <button
          onClick={() => setIsCollapsed(true)}
          className="text-white/40 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors text-[11px] shrink-0"
          title="Minimize Banner"
          aria-label="Minimize Ad Banner"
        >
          ▼
        </button>
      </div>
    </aside>
  );
};

export default GoogleAdBanner;
