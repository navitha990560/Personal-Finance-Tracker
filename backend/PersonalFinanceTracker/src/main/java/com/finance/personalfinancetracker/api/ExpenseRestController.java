package com.finance.personalfinancetracker.api;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.finance.personalfinancetracker.entity.Expense;
import com.finance.personalfinancetracker.entity.User;
import com.finance.personalfinancetracker.service.ExpenseService;

@RestController
@RequestMapping("/api/expense")
@CrossOrigin(origins = "http://localhost:5173")
public class ExpenseRestController {

    @Autowired
    private ExpenseService expenseService;

    @GetMapping
    public List<Expense> getAllExpenses(
            @RequestParam Long userId) {

        return expenseService.getAllExpenses(userId);
    }

    @PostMapping
    public Expense saveExpense(
            @RequestParam Long userId,
            @RequestBody Expense expense) {

        User user = new User();
        user.setId(userId);

        expense.setUser(user);

        return expenseService.saveExpense(expense);
    }

    @PutMapping("/{id}")
    public Expense updateExpense(
            @PathVariable Long id,
            @RequestParam Long userId,
            @RequestBody Expense expense) {

        expense.setId(id);

        User user = new User();
        user.setId(userId);

        expense.setUser(user);

        return expenseService.updateExpense(expense);
    }

    @DeleteMapping("/{id}")
    public String deleteExpense(@PathVariable Long id) {

        expenseService.deleteExpense(id);

        return "Expense Deleted Successfully";
    }

    @GetMapping("/search")
    public List<Expense> searchExpense(
            @RequestParam Long userId,
            @RequestParam String keyword) {

        return expenseService.searchExpense(userId, keyword);
    }

    @GetMapping("/filter")
    public List<Expense> filterExpense(
            @RequestParam Long userId,
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate) {

        return expenseService.filterExpense(
                userId,
                startDate,
                endDate
        );
    }
}