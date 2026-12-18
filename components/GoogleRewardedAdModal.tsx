/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GOOGLE_ADS_CONFIG } from '../services/adService';

interface GoogleRewardedAdModalProps {
  isOpen: boolean;
  score: number;
  stage: number;
  levelId: number;
  onWatchAd: () => void;
  onDecline: () => void;
}

const REWARD_SECONDS = GOOGLE_ADS_CONFIG.REWARD_EXTRA_SECONDS;

const GoogleRewardedAdModal: React.FC<GoogleRewardedAdModalProps> = ({
  isOpen,
  score,
  stage,
  levelId,
  onWatchAd,
  onDecline,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-2xl p-3 sm:p-5 select-none animate-in fade-in duration-200">
      <div className="bg-[#121318] text-white p-6 sm:p-8 rounded-3xl max-w-md w-full border border-amber-500/30 shadow-[0_0_50px_rgba(251,188,4,0.15)] flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mb-3">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-4xl sm:text-5xl shadow-lg animate-bounce">
            ⏰
          </div>
          <span className="absolute -bottom-1 -right-1 bg-red-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
            Time 0:00
          </span>
        </div>

        <h2 className="text-[23px] sm:text-[27px] font-extrabold text-white tracking-tight leading-tight">
          Watch an ad for more time?
        </h2>

        <p className="text-white/70 text-[13px] sm:text-[14px] mt-2 mb-4 leading-relaxed max-w-xs">
          Your solo time ran out! Watch a short rewarded ad to gain{' '}
          <strong className="text-emerald-400 font-extrabold">+{REWARD_SECONDS} SECONDS MORE</strong> and continue your game!
        </p>

        <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-3 mb-5 flex items-center justify-between text-left">
          <div>
            <div className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
              Stage {stage} • Level {levelId}
            </div>
            <div className="text-white font-extrabold text-[18px] tabular-nums mt-0.5">
              {score.toLocaleString()} <span className="text-xs font-normal text-white/60">Points</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
              Reward
            </div>
            <div className="text-emerald-400 font-extrabold text-[16px] flex items-center gap-1 justify-end">
              <span>⏱️</span> +{REWARD_SECONDS}s
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col gap-2.5">
          <button
            onClick={onWatchAd}
            className="w-full py-3.5 px-4 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 text-black font-extrabold text-[15px] sm:text-[16px] shadow-[0_0_25px_rgba(251,188,4,0.4)] hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>▶️</span>
            <span>Watch Ad for +{REWARD_SECONDS}s More Time</span>
          </button>

          <button
            onClick={onDecline}
            className="w-full py-2.5 px-4 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white font-semibold text-[13px] border border-white/10 transition-all duration-200 cursor-pointer"
          >
            No thanks, End Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default GoogleRewardedAdModal;
