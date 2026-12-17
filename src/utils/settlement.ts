import type { BalanceSummary, Expense, Settlement } from '../types/expense';

export function formatINR(value: number): string {
  return '₹' + Math.round(value).toLocaleString('en-IN');
}

export function computeBalances(
  expenses: Expense[],
  members: readonly string[]
): BalanceSummary {
  const paid: Record<string, number> = {};
  const share: Record<string, number> = {};

  for (const member of members) {
    paid[member] = 0;
    share[member] = 0;
  }

  let totalSpend = 0;

  for (const exp of expenses) {
    totalSpend += exp.amount;
    if (paid[exp.payer] !== undefined) {
      paid[exp.payer] += exp.amount;
    }
    const count = exp.participants.length || 1;
    const perHead = exp.amount / count;
    for (const participant of exp.participants) {
      if (share[participant] !== undefined) {
        share[participant] += perHead;
      }
    }
  }

  const net: Record<string, number> = {};
  for (const member of members) {
    net[member] = paid[member] - share[member];
  }

  const debtors: Array<{ name: string; amount: number }> = [];
  const creditors: Array<{ name: string; amount: number }> = [];

  for (const member of members) {
    if (net[member] < -1) {
      debtors.push({ name: member, amount: -net[member] });
    } else if (net[member] > 1) {
      creditors.push({ name: member, amount: net[member] });
    }
  }

  debtors.sort((a, b) => b.amount - a.amount);
  creditors.sort((a, b) => b.amount - a.amount);

  const settlements: Settlement[] = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const transfer = Math.min(debtors[i].amount, creditors[j].amount);
    if (transfer >= 1) {
      settlements.push({
        from: debtors[i].name,
        to: creditors[j].name,
        amount: transfer,
      });
    }
    debtors[i].amount -= transfer;
    creditors[j].amount -= transfer;
    if (debtors[i].amount < 1) i++;
    if (creditors[j].amount < 1) j++;
  }

  return { paid, share, net, totalSpend, settlements };
}
