import { afterEach, describe, expect, it, vi } from "vitest";
import { Expense } from "../types";
import { sortExpenseByDate, todayInputValue } from "./expenseUtils";

function expense(id: number, date: string): Expense {
  return {
    id,
    amount: 100,
    description: `Expense ${id}`,
    category: "Food",
    date,
    created_at: date,
    updated_at: date,
  };
}

describe("expense utilities", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("formats today's date for date inputs", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 5, 7, 13, 30));

    expect(todayInputValue()).toBe("2026-06-07");
  });

  it("sorts expenses by date without changing the original list", () => {
    const expenses = [
      expense(1, "2026-06-02"),
      expense(2, "2026-06-01"),
      expense(3, "2026-06-03"),
    ];

    const sorted = sortExpenseByDate("asc", expenses);

    expect(sorted.map((item) => item.id)).toEqual([2, 1, 3]);
    expect(expenses.map((item) => item.id)).toEqual([1, 2, 3]);
  });
});
