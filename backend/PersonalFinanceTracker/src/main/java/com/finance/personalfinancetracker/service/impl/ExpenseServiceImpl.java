package com.finance.personalfinancetracker.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.finance.personalfinancetracker.entity.Expense;
import com.finance.personalfinancetracker.repository.ExpenseRepository;
import com.finance.personalfinancetracker.service.ExpenseService;

@Service
public class ExpenseServiceImpl implements ExpenseService {

    @Autowired
    private ExpenseRepository expenseRepository;

    @Override
    public Expense saveExpense(Expense expense) {
        return expenseRepository.save(expense);
    }

    @Override
    public List<Expense> getAllExpenses(Long userId) {
        return expenseRepository.findByUserId(userId);
    }

    @Override
    public Expense getExpenseById(Long id) {
        return expenseRepository.findById(id).orElse(null);
    }

    @Override
    public Expense updateExpense(Expense expense) {
        return expenseRepository.save(expense);
    }

    @Override
    public void deleteExpense(Long id) {
        expenseRepository.deleteById(id);
    }

    @Override
    public Double getTotalExpense(Long userId) {
        return expenseRepository.getTotalExpense(userId);
    }

    @Override
    public List<Expense> getRecentExpense(Long userId) {
        return expenseRepository.findTop5ByUserIdOrderByDateDesc(userId);
    }

    @Override
    public List<Expense> searchExpense(Long userId, String keyword) {

        return expenseRepository.findByUserIdAndDescriptionContainingIgnoreCase(
                userId,
                keyword
        );

    }

    @Override
    public List<Expense> filterExpense(Long userId,
                                       LocalDate startDate,
                                       LocalDate endDate) {

        return expenseRepository.findByUserIdAndDateBetween(
                userId,
                startDate,
                endDate
        );

    }

}