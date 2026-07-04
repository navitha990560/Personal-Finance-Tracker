package com.finance.personalfinancetracker.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.finance.personalfinancetracker.entity.Expense;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByUserId(Long userId);

    List<Expense> findByUserIdAndDescriptionContainingIgnoreCase(
            Long userId,
            String keyword);

    List<Expense> findByUserIdAndDateBetween(
            Long userId,
            LocalDate startDate,
            LocalDate endDate);

    List<Expense> findTop5ByUserIdOrderByDateDesc(Long userId);

    @Query("SELECT COALESCE(SUM(e.amount),0) FROM Expense e WHERE e.user.id=:userId")
    Double getTotalExpense(@Param("userId") Long userId);
}