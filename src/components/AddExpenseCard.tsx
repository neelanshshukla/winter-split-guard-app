import React, { useState } from 'react';
import { formatINR } from '../utils/settlement';

interface AddExpenseCardProps {
  members: readonly string[];
  feedback: { message: string; isError?: boolean } | null;
  onAddExpense: (payload: {
    payer: string;
    item: string;
    amount: number;
    participants: string[];
  }) => void;
  onFeedback: (feedback: { message: string; isError?: boolean } | null) => void;
}

export const AddExpenseCard: React.FC<AddExpenseCardProps> = ({
  members,
  feedback,
  onAddExpense,
  onFeedback,
}) => {
  const [payer, setPayer] = useState<string>(members[0]);
  const [item, setItem] = useState<string>('');
  const [amountInput, setAmountInput] = useState<string>('');
  const [selectedParticipants, setSelectedParticipants] = useState<string[]>([
    ...members,
  ]);

  const allSelected = selectedParticipants.length === members.length;

  const handleToggleParticipant = (member: string) => {
    setSelectedParticipants((prev) =>
      prev.includes(member)
        ? prev.filter((p) => p !== member)
        : [...prev, member]
    );
  };

  const handleToggleAll = () => {
    if (allSelected) {
      setSelectedParticipants([]);
    } else {
      setSelectedParticipants([...members]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedItem = item.trim();
    const amount = Number(amountInput);

    if (
      !trimmedItem ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      selectedParticipants.length === 0
    ) {
      onFeedback({
        message: 'Select at least 1 participant and enter a valid ₹ amount.',
        isError: true,
      });
      return;
    }

    onAddExpense({
      payer,
      item: trimmedItem,
      amount,
      participants: selectedParticipants,
    });

    setItem('');
    setAmountInput('');
    onFeedback({
      message: `Added ${trimmedItem} (${formatINR(amount)})`,
      isError: false,
    });
  };

  return (
    <section aria-labelledby="add-expense-heading" className="lg:col-span-5">
      <article className="bg-[#0D261A]/64 backdrop-blur-md text-[#F8F9FA] rounded-lg border border-[#E8C547]/25 shadow-xl p-gutter-lg flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-[#E8C547]/20">
          <div>
            <h2
              id="add-expense-heading"
              className="font-headline text-title-lg text-[#F8F9FA]"
            >
              Add Expense
            </h2>
            <p className="font-body text-body-sm text-[#C2D6CA]">
              Split winter trip costs or Secret Santa gifts
            </p>
          </div>
          <span
            className="material-symbols-outlined text-headline-md text-[#E8C547]"
            aria-hidden="true"
          >
            receipt_long
          </span>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          {/* Payer Select */}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#F8F9FA]">
              Who paid?
            </span>
            <select
              id="expense-payer"
              value={payer}
              onChange={(e) => setPayer(e.target.value)}
              className="w-full rounded-md border border-[#2D6A4F]/70 bg-[#091D13]/65 px-gutter-md py-gutter-sm font-body text-body-md text-[#F8F9FA] focus:border-[#E8C547] focus:bg-[#0D261A]/85 focus:ring-2 focus:ring-[#E8C547]/30 focus:outline-none transition-colors duration-state-change ease-state-change"
            >
              {members.map((member) => (
                <option
                  key={member}
                  value={member}
                  className="bg-[#0D261A] text-[#F8F9FA]"
                >
                  {member}
                </option>
              ))}
            </select>
          </label>

          {/* Item Input */}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#F8F9FA]">
              Item description
            </span>
            <input
              id="expense-item"
              type="text"
              required
              value={item}
              onChange={(e) => setItem(e.target.value)}
              placeholder="e.g., Solang Valley Ski Passes"
              className="w-full rounded-md border border-[#2D6A4F]/70 bg-[#091D13]/65 px-gutter-md py-gutter-sm font-body text-body-md text-[#F8F9FA] placeholder:text-[#C2D6CA]/60 focus:border-[#E8C547] focus:bg-[#0D261A]/85 focus:ring-2 focus:ring-[#E8C547]/30 focus:outline-none transition-colors duration-state-change ease-state-change"
            />
          </label>

          {/* Amount Input */}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#F8F9FA]">
              Amount (₹)
            </span>
            <div className="relative flex items-center">
              <span
                className="absolute left-gutter-md font-mono text-mono-md text-[#E8C547] pointer-events-none"
                aria-hidden="true"
              >
                ₹
              </span>
              <input
                id="expense-amount"
                type="number"
                min={1}
                step={1}
                required
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                placeholder="2400"
                inputMode="numeric"
                className="w-full rounded-md border border-[#2D6A4F]/70 bg-[#091D13]/65 pl-8 pr-gutter-md py-gutter-sm font-mono text-mono-md tabular-nums text-[#F8F9FA] placeholder:text-[#C2D6CA]/60 focus:border-[#E8C547] focus:bg-[#0D261A]/85 focus:ring-2 focus:ring-[#E8C547]/30 focus:outline-none transition-colors duration-state-change ease-state-change"
              />
            </div>
          </label>

          {/* Participants Multi-Select */}
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-[#F8F9FA]">
                Split among participants
              </span>
              <button
                id="select-all-participants"
                type="button"
                onClick={handleToggleAll}
                className="font-label text-label-sm text-[#E8C547] hover:text-[#F8F9FA] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C547] rounded-sm px-gutter-xs cursor-pointer whitespace-nowrap shrink-0"
              >
                {allSelected ? 'Deselect all' : 'Select all'}
              </button>
            </div>
            <div
              id="participants-checkboxes"
              className="flex flex-wrap gap-gutter-sm pt-gutter-xs"
            >
              {members.map((member) => {
                const checked = selectedParticipants.includes(member);
                return (
                  <label
                    key={member}
                    className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border cursor-pointer transition-colors duration-state-change ease-state-change ${
                      checked
                        ? 'border-[#E8C547]/65 bg-[#1B4332]/80 text-[#F8F9FA]'
                        : 'border-[#2D6A4F]/50 bg-[#091D13]/55 text-[#C2D6CA] hover:border-[#E8C547]/45'
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="participant"
                      value={member}
                      checked={checked}
                      onChange={() => handleToggleParticipant(member)}
                      className="rounded-sm accent-[#2D6A4F] focus:ring-[#E8C547]"
                    />
                    <span className="font-label text-label-md">{member}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <footer className="pt-gutter-sm border-t border-[#E8C547]/20 flex items-center justify-between gap-gutter-sm">
            <span
              id="form-feedback"
              role="status"
              className={`font-body text-body-sm ${
                feedback?.isError ? 'text-[#FCA5A5]' : 'text-[#E8C547]'
              }`}
            >
              {feedback?.message ?? ''}
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-11 rounded-md bg-[#BA181B] text-[#F8F9FA] shadow-sm hover:bg-[#D12226] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C547] active:scale-95 transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-title-md text-[#F8F9FA]"
                aria-hidden="true"
              >
                add_circle
              </span>
              <span className="font-label text-label-lg">Add Expense</span>
            </button>
          </footer>
        </form>
      </article>
    </section>
  );
};
