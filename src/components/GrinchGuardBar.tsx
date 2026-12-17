import React from 'react';
import { formatINR } from '../utils/settlement';

interface GrinchGuardBarProps {
  members: readonly string[];
  share: Record<string, number>;
  budgetCap: number;
  totalSavings: number;
  grinchMode: boolean;
  onToggleGrinchMode: () => void;
}

export const GrinchGuardBar: React.FC<GrinchGuardBarProps> = ({
  members,
  share,
  budgetCap,
  totalSavings,
  grinchMode,
  onToggleGrinchMode,
}) => {
  return (
    <section
      aria-labelledby="grinch-mode-heading"
      className="rounded-lg bg-[#0D261A]/62 backdrop-blur-md border border-[#E8C547]/25 shadow-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
        <div className="flex items-start md:items-center gap-gutter-md">
          <div className="w-11 h-11 rounded-md bg-[#1B4332]/75 border border-[#E8C547]/40 flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-headline-md text-[#E8C547]"
              aria-hidden="true"
            >
              savings
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <h2
                id="grinch-mode-heading"
                className="font-headline text-title-lg md:text-headline-md text-[#F8F9FA]"
              >
                Grinch Mode: Splurge Guard
              </h2>
              <span
                id="grinch-status-pill"
                role="status"
                className={
                  grinchMode
                    ? 'inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-[#1B4332] border border-[#2D6A4F] text-[#F8F9FA]'
                    : 'inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-[#091D13]/70 border border-[#2D6A4F]/50 text-[#C2D6CA]'
                }
              >
                <span className="font-label text-label-md">
                  {grinchMode ? 'Active' : 'Paused'}
                </span>
              </span>
            </div>
            <p className="font-body text-body-sm md:text-body-md text-[#C2D6CA] text-pretty">
              Flags group members whose share exceeds the per-person budget cap
              and calculates total budget savings.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-gutter-lg pt-gutter-sm md:pt-0 border-t md:border-t-0 border-[#E8C547]/20">
          <div className="flex flex-col md:items-end">
            <span className="font-label text-label-sm text-[#C2D6CA] uppercase">
              Total Group Savings
            </span>
            <span
              id="total-savings-value"
              className="font-mono text-mono-lg tabular-nums text-[#E8C547]"
            >
              {formatINR(totalSavings)}
            </span>
          </div>

          <button
            id="grinch-toggle-btn"
            type="button"
            role="switch"
            aria-checked={grinchMode}
            aria-label="Toggle Grinch Mode Splurge Guard"
            onClick={onToggleGrinchMode}
            className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border p-1 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C547] ${
              grinchMode
                ? 'border-[#BA181B] bg-[#BA181B]'
                : 'border-[#2D6A4F]/70 bg-[#091D13]/75'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 rounded-full shadow-sm transform transition-transform duration-state-change ease-state-change ${
                grinchMode
                  ? 'translate-x-6 bg-[#F8F9FA]'
                  : 'translate-x-0 bg-[#C2D6CA]'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Grinch Mode Member Guardrail Grid */}
      {grinchMode && (
        <div
          id="grinch-guard-panel"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-sm pt-gutter-sm border-t border-[#E8C547]/20"
        >
          {members.map((member) => {
            const spent = share[member] ?? 0;
            const over = spent > budgetCap;
            const delta = Math.abs(budgetCap - spent);

            if (over) {
              return (
                <div
                  key={member}
                  className="p-gutter-md rounded-md bg-[#091D13]/52 backdrop-blur-md text-[#F8F9FA] flex flex-col gap-gutter-xs border border-[#BA181B]"
                >
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-label text-label-lg text-[#F8F9FA]">
                      {member}
                    </span>
                    <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-[#0D261A]/80 border border-[#BA181B] text-[#FCA5A5] whitespace-nowrap shrink-0">
                      <span
                        className="material-symbols-outlined text-label-sm"
                        aria-hidden="true"
                      >
                        warning
                      </span>
                      <span className="font-label text-label-sm">Over Cap</span>
                    </span>
                  </div>
                  <span className="font-mono text-mono-md tabular-nums text-[#F8F9FA]">
                    {formatINR(spent)}
                  </span>
                  <span className="font-body text-body-sm text-[#FCA5A5]">
                    +{formatINR(delta)} over cap
                  </span>
                </div>
              );
            }

            return (
              <div
                key={member}
                className="p-gutter-md rounded-md bg-[#091D13]/48 backdrop-blur-md text-[#F8F9FA] border border-[#2D6A4F]/55 flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-xs">
                  <span className="font-label text-label-lg text-[#F8F9FA]">
                    {member}
                  </span>
                  <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-[#1B4332] border border-[#2D6A4F] text-[#F8F9FA] whitespace-nowrap shrink-0">
                    <span className="font-label text-label-sm">Saved</span>
                  </span>
                </div>
                <span className="font-mono text-mono-md tabular-nums text-[#E8C547]">
                  {formatINR(spent)}
                </span>
                <span className="font-body text-body-sm text-[#C2D6CA]">
                  {formatINR(delta)} under cap
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
