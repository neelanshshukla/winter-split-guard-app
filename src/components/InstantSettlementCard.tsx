import React from 'react';
import type { Settlement } from '../types/expense';
import { formatINR } from '../utils/settlement';

interface InstantSettlementCardProps {
  totalSpend: number;
  avgPerPerson: number;
  overspenderCount: number;
  settlements: Settlement[];
}

export const InstantSettlementCard: React.FC<InstantSettlementCardProps> = ({
  totalSpend,
  avgPerPerson,
  overspenderCount,
  settlements,
}) => {
  return (
    <section aria-labelledby="settlement-heading">
      <article className="bg-[#0D261A]/64 backdrop-blur-md text-[#F8F9FA] rounded-lg border border-[#E8C547]/25 shadow-xl p-gutter-lg flex flex-col gap-gutter-md">
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-[#E8C547]/20">
          <div className="min-w-0">
            <h2
              id="settlement-heading"
              className="font-headline text-title-lg text-[#F8F9FA]"
            >
              Instant Settlement
            </h2>
            <p className="font-body text-body-sm text-[#C2D6CA]">
              Simplified minimum transfers to square up
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm shrink-0">
            <span
              id="settlement-count-badge"
              role="status"
              className="inline-flex items-center justify-center shrink-0 px-gutter-md py-gutter-xs rounded-full bg-[#1B4332] border border-[#2D6A4F] text-[#F8F9FA]"
            >
              <span className="font-label text-label-md tabular-nums">
                {settlements.length} transfer
                {settlements.length === 1 ? '' : 's'}
              </span>
            </span>
            <span
              className="material-symbols-outlined text-headline-md text-[#E8C547]"
              aria-hidden="true"
            >
              swap_horiz
            </span>
          </div>
        </header>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
          <div className="p-gutter-md rounded-md bg-[#091D13]/48 backdrop-blur-sm border border-[#2D6A4F]/50 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-[#C2D6CA] uppercase">
              Total Trip Spend
            </span>
            <span
              id="total-spend-metric"
              className="font-mono text-mono-lg tabular-nums text-[#F8F9FA]"
            >
              {formatINR(totalSpend)}
            </span>
          </div>
          <div className="p-gutter-md rounded-md bg-[#091D13]/48 backdrop-blur-sm border border-[#2D6A4F]/50 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-[#C2D6CA] uppercase">
              Avg Per Person
            </span>
            <span
              id="avg-spend-metric"
              className="font-mono text-mono-lg tabular-nums text-[#E8C547]"
            >
              {formatINR(avgPerPerson)}
            </span>
          </div>
          <div
            className={`p-gutter-md rounded-md bg-[#091D13]/48 backdrop-blur-sm flex flex-col gap-gutter-xs border ${
              overspenderCount > 0 ? 'border-[#BA181B]' : 'border-[#2D6A4F]/50'
            }`}
          >
            <span className="font-label text-label-sm text-[#C2D6CA] uppercase">
              Overspenders
            </span>
            <span
              id="overspenders-metric"
              className={`font-mono text-mono-lg tabular-nums ${
                overspenderCount > 0 ? 'text-[#FCA5A5]' : 'text-[#F8F9FA]'
              }`}
            >
              {overspenderCount}
            </span>
          </div>
        </div>

        {/* Who Owes Whom List */}
        <div id="settlement-list" className="flex flex-col gap-gutter-sm">
          {settlements.length === 0 ? (
            <div className="p-gutter-lg rounded-md bg-[#1B4332]/75 border border-[#2D6A4F] text-[#F8F9FA] flex items-center gap-gutter-md">
              <span
                className="material-symbols-outlined text-headline-md text-[#E8C547]"
                aria-hidden="true"
              >
                check_circle
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-lg">All squared up!</span>
                <span className="font-body text-body-sm text-[#C2D6CA]">
                  No pending transfers between trip members.
                </span>
              </div>
            </div>
          ) : (
            settlements.map((s) => (
              <div
                key={`${s.from}->${s.to}`}
                className="flex flex-wrap items-center justify-between gap-gutter-md p-gutter-md rounded-md bg-[#091D13]/48 backdrop-blur-sm border border-[#2D6A4F]/45"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-8 h-8 rounded-full bg-[#1B4332]/85 border border-[#2D6A4F] text-[#F8F9FA] font-label text-label-md inline-flex items-center justify-center shrink-0">
                    {s.from[0]}
                  </span>
                  <span className="font-label text-label-lg text-[#F8F9FA]">
                    {s.from}
                  </span>
                  <span
                    className="material-symbols-outlined text-title-md text-[#E8C547]"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#1B4332] border border-[#E8C547]/40 text-[#E8C547] font-label text-label-md inline-flex items-center justify-center shrink-0">
                    {s.to[0]}
                  </span>
                  <span className="font-label text-label-lg text-[#F8F9FA]">
                    {s.to}
                  </span>
                </div>
                <span className="font-mono text-mono-md tabular-nums text-[#E8C547]">
                  {formatINR(s.amount)}
                </span>
              </div>
            ))
          )}
        </div>
      </article>
    </section>
  );
};
