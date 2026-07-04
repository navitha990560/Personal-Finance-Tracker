package com.finance.personalfinancetracker.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.finance.personalfinancetracker.entity.Income;
import com.finance.personalfinancetracker.repository.IncomeRepository;
import com.finance.personalfinancetracker.service.IncomeService;

@Service
public class IncomeServiceImpl implements IncomeService {

    @Autowired
    private IncomeRepository incomeRepository;

    @Override
    public List<Income> getAllIncome(Long userId) {
        return incomeRepository.findByUserId(userId);
    }

    @Override
    public Income getIncomeById(Long id) {
        return incomeRepository.findById(id).orElse(null);
    }

    @Override
    public Income saveIncome(Income income) {
        return incomeRepository.save(income);
    }

    @Override
    public Income updateIncome(Income income) {
        return incomeRepository.save(income);
    }

    @Override
    public void deleteIncome(Long id) {
        incomeRepository.deleteById(id);
    }

    @Override
    public Double getTotalIncome(Long userId) {
        return incomeRepository.getTotalIncome(userId);
    }

    @Override
    public List<Income> getRecentIncome(Long userId) {
        return incomeRepository.findTop5ByUserIdOrderByDateDesc(userId);
    }

    @Override
    public List<Income> searchIncome(Long userId, String keyword) {
        return incomeRepository.findByUserIdAndDescriptionContainingIgnoreCase(
                userId,
                keyword
        );
    }

    @Override
    public List<Income> filterIncome(Long userId,
                                     LocalDate startDate,
                                     LocalDate endDate) {

        return incomeRepository.findByUserIdAndDateBetween(
                userId,
                startDate,
                endDate
        );
    }

}