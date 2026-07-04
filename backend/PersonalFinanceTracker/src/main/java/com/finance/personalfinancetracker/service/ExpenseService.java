package com.finance.personalfinancetracker.service;

import java.time.LocalDate;
import java.util.List;

import com.finance.personalfinancetracker.entity.Expense;

public interface ExpenseService {

    List<Expense> getAllExpenses(Long userId);

    Expense getExpenseById(Long id);

    Expense saveExpense(Expense expense);

    Expense updateExpense(Expense expense);

    void deleteExpense(Long id);

    Double getTotalExpense(Long userId);

    List<Expense> getRecentExpense(Long userId);

    List<Expense> searchExpense(Long userId, String keyword);

    List<Expense> filterExpense(Long userId,
                                LocalDate startDate,
                                LocalDate endDate);

}