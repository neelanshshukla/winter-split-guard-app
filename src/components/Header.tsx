import React from 'react';

interface HeaderProps {
  groupName: string;
  onGroupNameChange: (name: string) => void;
  budgetCap: number;
  onBudgetCapChange: (cap: number) => void;
  onLoadSample: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  groupName,
  onGroupNameChange,
  budgetCap,
  onBudgetCapChange,
  onLoadSample,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#0D261A]/70 backdrop-blur-md border-b border-[#E8C547]/25">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-md">
        {/* Brand & Group Name */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-10 h-10 rounded-md bg-[#1B4332]/75 border border-[#E8C547]/40 flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-headline-md text-[#E8C547]"
                aria-hidden="true"
              >
                ac_unit
              </span>
            </div>
            <div className="flex flex-col">
              <h1 className="font-headline text-title-lg md:text-headline-md text-[#F8F9FA] text-balance">
                Winter Split Guard
              </h1>
              <div className="flex items-center gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-body-sm text-[#E8C547]"
                  aria-hidden="true"
                >
                  group
                </span>
                <label htmlFor="group-name-input" className="sr-only">
                  Group name
                </label>
                <input
                  id="group-name-input"
                  type="text"
                  value={groupName}
                  onChange={(e) => onGroupNameChange(e.target.value)}
                  placeholder="Enter trip or group name"
                  className="bg-transparent border-0 border-b border-[#E8C547]/35 px-0 py-0 font-body text-body-sm text-[#F8F9FA] placeholder:text-[#C2D6CA]/65 focus:border-[#E8C547] focus:ring-0 focus:outline-none w-52 sm:w-64"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Per-Person Budget Cap & Sample Loader */}
        <div className="flex flex-wrap items-center gap-gutter-sm md:gap-gutter-md">
          <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-[#091D13]/60 border border-[#2D6A4F]/60">
            <span
              className="material-symbols-outlined text-title-md text-[#E8C547]"
              aria-hidden="true"
            >
              shield
            </span>
            <label
              htmlFor="budget-cap-input"
              className="font-label text-label-md text-[#C2D6CA] whitespace-nowrap"
            >
              Per-Person Cap:
            </label>
            <div className="flex items-center gap-gutter-xs">
              <span
                className="font-mono text-mono-md text-[#E8C547]"
                aria-hidden="true"
              >
                ₹
              </span>
              <input
                id="budget-cap-input"
                type="number"
                min={0}
                step={100}
                value={budgetCap}
                inputMode="numeric"
                onChange={(e) => {
                  const val = Number(e.target.value);
                  onBudgetCapChange(Number.isFinite(val) ? Math.max(0, val) : 0);
                }}
                className="w-24 rounded-sm border border-[#2D6A4F]/70 bg-[#112A1D]/85 px-gutter-sm py-gutter-xs font-mono text-mono-md tabular-nums text-[#F8F9FA] focus:border-[#E8C547] focus:ring-1 focus:ring-[#E8C547] focus:outline-none"
              />
            </div>
          </div>

          <button
            id="load-sample-btn"
            type="button"
            onClick={onLoadSample}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm min-h-10 rounded-md bg-[#BA181B] text-[#F8F9FA] hover:bg-[#D12226] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C547] active:scale-95 transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
          >
            <span
              className="material-symbols-outlined text-title-md text-[#F8F9FA]"
              aria-hidden="true"
            >
              celebration
            </span>
            <span className="font-label text-label-lg">
              Load Sample Winter Trip
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
