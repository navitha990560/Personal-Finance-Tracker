package com.finance.personalfinancetracker.api;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.finance.personalfinancetracker.dto.DashboardResponse;
import com.finance.personalfinancetracker.service.CategoryService;
import com.finance.personalfinancetracker.service.ExpenseService;
import com.finance.personalfinancetracker.service.IncomeService;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardRestController {

    @Autowired
    private CategoryService categoryService;

    @Autowired
    private IncomeService incomeService;

    @Autowired
    private ExpenseService expenseService;

    @GetMapping
    public DashboardResponse getDashboard(
            @RequestParam Long userId) {

        Double totalIncome = incomeService.getTotalIncome(userId);
        Double totalExpense = expenseService.getTotalExpense(userId);

        if (totalIncome == null)
            totalIncome = 0.0;

        if (totalExpense == null)
            totalExpense = 0.0;

        Double balance = totalIncome - totalExpense;

        Long totalCategories =
                (long) categoryService.getAllCategories(userId).size();

        return new DashboardResponse(
                totalIncome,
                totalExpense,
                balance,
                totalCategories
        );
    }
}