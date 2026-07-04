package com.finance.personalfinancetracker.service;

import java.time.LocalDate;
import java.util.List;

import com.finance.personalfinancetracker.entity.Income;

public interface IncomeService {

    List<Income> getAllIncome(Long userId);

    Income getIncomeById(Long id);

    Income saveIncome(Income income);

    Income updateIncome(Income income);

    void deleteIncome(Long id);

    Double getTotalIncome(Long userId);

    List<Income> getRecentIncome(Long userId);

    List<Income> searchIncome(Long userId, String keyword);

    List<Income> filterIncome(Long userId,
                              LocalDate startDate,
                              LocalDate endDate);
}