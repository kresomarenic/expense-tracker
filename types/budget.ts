export type BudgetCycle = {
    id: string;
    startDate: string;
    salaryAmount: number;
};

export type Expense = {
    id: string;
    cycleId: string;
    date: string;
    description: string;
    amount: number;
    weekIndex: number;
};