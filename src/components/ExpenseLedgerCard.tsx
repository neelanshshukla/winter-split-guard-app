import React from 'react';
import type { Expense } from '../types/expense';
import { formatINR } from '../utils/settlement';

interface ExpenseLedgerCardProps {
  expenses: Expense[];
  onDeleteExpense: (id: number) => void;
}

export const ExpenseLedgerCard: React.FC<ExpenseLedgerCardProps> = ({
  expenses,
  onDeleteExpense,
}) => {
  return (
    <section aria-labelledby="expenses-heading">
      <article className="bg-[#0D261A]/64 backdrop-blur-md text-[#F8F9FA] rounded-lg border border-[#E8C547]/25 shadow-xl p-gutter-lg flex flex-col gap-gutter-md">
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-[#E8C547]/20">
          <div className="min-w-0">
            <h2
              id="expenses-heading"
              className="font-headline text-title-lg text-[#F8F9FA]"
            >
              Trip &amp; Secret Santa Ledger
            </h2>
            <p className="font-body text-body-sm text-[#C2D6CA]">
              All logged expenses split across the group
            </p>
          </div>
          <span
            id="expense-count-badge"
            role="status"
            className="inline-flex items-center justify-center shrink-0 px-gutter-md py-gutter-xs rounded-full bg-[#1B4332] border border-[#2D6A4F] text-[#F8F9FA]"
          >
            <span className="font-label text-label-md tabular-nums">
              {expenses.length} item{expenses.length === 1 ? '' : 's'}
            </span>
          </span>
        </header>

        <div
          id="expense-list"
          className="flex flex-col divide-y divide-[#2D6A4F]/35"
        >
          {expenses.length === 0 ? (
            <p className="py-gutter-lg text-center font-body text-body-md text-[#C2D6CA]">
              No expenses logged yet. Add one on the left or click Load Sample
              Winter Trip.
            </p>
          ) : (
            expenses.map((exp) => (
              <div
                key={exp.id}
                className="py-gutter-md flex items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-lg text-[#F8F9FA]">
                    {exp.item}
                  </span>
                  <span className="font-body text-body-sm text-[#C2D6CA]">
                    Paid by {exp.payer} &middot; Split {exp.participants.length}{' '}
                    way{exp.participants.length === 1 ? '' : 's'} (
                    {exp.participants.join(', ')})
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm shrink-0">
                  <span className="font-mono text-mono-md tabular-nums text-[#E8C547]">
                    {formatINR(exp.amount)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteExpense(exp.id)}
                    aria-label={`Remove ${exp.item}`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#C2D6CA] hover:bg-[#1B4332]/80 hover:text-[#FCA5A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C547] transition-colors duration-state-change ease-state-change cursor-pointer"
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      delete
                    </span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </article>
    </section>
  );
};
