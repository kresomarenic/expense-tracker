import { BudgetCycle, Expense } from '@/types/budget';

export const currentCycle: BudgetCycle = {
    id: 'cycle-1',
    startDate: '2026-02-25',
    salaryAmount: 2500,
};

export const expenses: Expense[] = [
    {
        id: '1',
        cycleId: 'cycle-1',
        date: '2026-02-26',
        description: 'Krafne',
        amount: 2.99,
        weekIndex: 0,
    },
    {
        id: '2',
        cycleId: 'cycle-1',
        date: '2026-03-02',
        description: 'Jana limun',
        amount: 1.69,
        weekIndex: 1,
    },
];