package com.finance.personalfinancetracker.api;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.finance.personalfinancetracker.service.ExpenseService;
import com.finance.personalfinancetracker.service.IncomeService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class RecentTransactionController {

    @Autowired
    private IncomeService incomeService;

    @Autowired
    private ExpenseService expenseService;

    @GetMapping("/recent-transactions")
    public Map<String, Object> getRecentTransactions(
            @RequestParam Long userId) {

        Map<String, Object> response = new HashMap<>();

        response.put("income", incomeService.getRecentIncome(userId));

        response.put("expense", expenseService.getRecentExpense(userId));

        return response;
    }

}