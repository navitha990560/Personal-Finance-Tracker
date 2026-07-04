package com.finance.personalfinancetracker.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.finance.personalfinancetracker.entity.Income;

public interface IncomeRepository extends JpaRepository<Income, Long> {

    // All income of a user
    List<Income> findByUserId(Long userId);

    // Search income by description for a user
    List<Income> findByUserIdAndDescriptionContainingIgnoreCase(
            Long userId,
            String keyword);

    // Filter income by date for a user
    List<Income> findByUserIdAndDateBetween(
            Long userId,
            LocalDate startDate,
            LocalDate endDate);

    // Recent 5 income records of a user
    List<Income> findTop5ByUserIdOrderByDateDesc(Long userId);

    // Total income of a user
    @Query("SELECT COALESCE(SUM(i.amount),0) FROM Income i WHERE i.user.id = :userId")
    Double getTotalIncome(@Param("userId") Long userId);
}