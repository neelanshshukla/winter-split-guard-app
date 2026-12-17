/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AddExpenseCard } from './components/AddExpenseCard';
import { ExpenseLedgerCard } from './components/ExpenseLedgerCard';
import { GrinchGuardBar } from './components/GrinchGuardBar';
import { Header } from './components/Header';
import { InstantSettlementCard } from './components/InstantSettlementCard';
import { SnowfallCanvas } from './components/SnowfallCanvas';
import {
  DEFAULT_BUDGET_CAP,
  DEFAULT_GROUP_NAME,
  MEMBERS,
  SAMPLE_EXPENSES,
  type Expense,
} from './types/expense';
import { computeBalances } from './utils/settlement';

const STORAGE_KEY = 'winter_split_guard_v1';

interface PersistedState {
  groupName: string;
  budgetCap: number;
  grinchMode: boolean;
  expenses: Expense[];
  nextId: number;
}

function getDefaultState(): PersistedState {
  return {
    groupName: DEFAULT_GROUP_NAME,
    budgetCap: DEFAULT_BUDGET_CAP,
    grinchMode: true,
    expenses: SAMPLE_EXPENSES.map((e) => ({
      ...e,
      participants: [...e.participants],
    })),
    nextId: 6,
  };
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (!Array.isArray(parsed.expenses)) return getDefaultState();
    return {
      groupName:
        typeof parsed.groupName === 'string'
          ? parsed.groupName
          : DEFAULT_GROUP_NAME,
      budgetCap:
        typeof parsed.budgetCap === 'number' && Number.isFinite(parsed.budgetCap)
          ? Math.max(0, parsed.budgetCap)
          : DEFAULT_BUDGET_CAP,
      grinchMode:
        typeof parsed.grinchMode === 'boolean' ? parsed.grinchMode : true,
      expenses: parsed.expenses,
      nextId:
        typeof parsed.nextId === 'number' && Number.isFinite(parsed.nextId)
          ? parsed.nextId
          : parsed.expenses.reduce((max, e) => Math.max(max, e.id), 0) + 1,
    };
  } catch {
    return getDefaultState();
  }
}

export default function App() {
  const [initial] = useState<PersistedState>(() => loadInitialState());
  const [groupName, setGroupName] = useState<string>(initial.groupName);
  const [budgetCap, setBudgetCap] = useState<number>(initial.budgetCap);
  const [grinchMode, setGrinchMode] = useState<boolean>(initial.grinchMode);
  const [expenses, setExpenses] = useState<Expense[]>(initial.expenses);
  const [nextId, setNextId] = useState<number>(initial.nextId);
  const [feedback, setFeedback] = useState<{
    message: string;
    isError?: boolean;
  } | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        groupName,
        budgetCap,
        grinchMode,
        expenses,
        nextId,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [groupName, budgetCap, grinchMode, expenses, nextId]);

  const { share, totalSpend, settlements } = useMemo(
    () => computeBalances(expenses, MEMBERS),
    [expenses]
  );

  const { totalSavings, overspenderCount } = useMemo(() => {
    let savings = 0;
    let overspenders = 0;

    for (const member of MEMBERS) {
      const diff = budgetCap - (share[member] ?? 0);
      if (diff >= 0) {
        savings += diff;
      } else {
        overspenders += 1;
      }
    }

    return { totalSavings: savings, overspenderCount: overspenders };
  }, [budgetCap, share]);

  const handleAddExpense = (payload: {
    payer: string;
    item: string;
    amount: number;
    participants: string[];
  }) => {
    setExpenses((prev) => [
      {
        id: nextId,
        payer: payload.payer,
        item: payload.item,
        amount: payload.amount,
        participants: [...payload.participants],
      },
      ...prev,
    ]);
    setNextId((id) => id + 1);
  };

  const handleDeleteExpense = (id: number) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  const handleLoadSample = () => {
    const sample = getDefaultState();
    setGroupName(sample.groupName);
    setBudgetCap(sample.budgetCap);
    setGrinchMode(sample.grinchMode);
    setExpenses(sample.expenses);
    setNextId(sample.nextId);
    setFeedback({
      message: 'Loaded Manali & Secret Santa sample trip.',
      isError: false,
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-[#143D28] to-[#1B4D35] text-[#F8F9FA]">
      <SnowfallCanvas />

      <Header
        groupName={groupName}
        onGroupNameChange={setGroupName}
        budgetCap={budgetCap}
        onBudgetCapChange={setBudgetCap}
        onLoadSample={handleLoadSample}
      />

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin py-gutter-lg md:py-section flex flex-col gap-gutter-lg">
        <GrinchGuardBar
          members={MEMBERS}
          share={share}
          budgetCap={budgetCap}
          totalSavings={totalSavings}
          grinchMode={grinchMode}
          onToggleGrinchMode={() => setGrinchMode((prev) => !prev)}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <AddExpenseCard
            members={MEMBERS}
            feedback={feedback}
            onAddExpense={handleAddExpense}
            onFeedback={setFeedback}
          />

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <InstantSettlementCard
              totalSpend={totalSpend}
              avgPerPerson={totalSpend / MEMBERS.length}
              overspenderCount={overspenderCount}
              settlements={settlements}
            />

            <ExpenseLedgerCard
              expenses={expenses}
              onDeleteExpense={handleDeleteExpense}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
