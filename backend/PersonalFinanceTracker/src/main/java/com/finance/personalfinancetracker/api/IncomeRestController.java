package com.finance.personalfinancetracker.api;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.finance.personalfinancetracker.entity.Income;
import com.finance.personalfinancetracker.entity.User;
import com.finance.personalfinancetracker.service.IncomeService;

@RestController
@RequestMapping("/api/income")
@CrossOrigin(origins = "http://localhost:5173")
public class IncomeRestController {

    @Autowired
    private IncomeService incomeService;

    @GetMapping
    public List<Income> getAllIncome(
            @RequestParam Long userId) {

        return incomeService.getAllIncome(userId);
    }

    @GetMapping("/{id}")
    public Income getIncomeById(@PathVariable Long id) {
        return incomeService.getIncomeById(id);
    }

    @PostMapping
    public Income saveIncome(
            @RequestParam Long userId,
            @RequestBody Income income) {

        User user = new User();
        user.setId(userId);

        income.setUser(user);

        return incomeService.saveIncome(income);
    }

    @PutMapping("/{id}")
    public Income updateIncome(
            @PathVariable Long id,
            @RequestParam Long userId,
            @RequestBody Income income) {

        income.setId(id);

        User user = new User();
        user.setId(userId);

        income.setUser(user);

        return incomeService.updateIncome(income);
    }

    @DeleteMapping("/{id}")
    public String deleteIncome(@PathVariable Long id) {

        incomeService.deleteIncome(id);

        return "Income Deleted Successfully";
    }

    @GetMapping("/search")
    public List<Income> searchIncome(
            @RequestParam Long userId,
            @RequestParam String keyword) {

        return incomeService.searchIncome(userId, keyword);
    }

    @GetMapping("/filter")
    public List<Income> filterIncome(
            @RequestParam Long userId,
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate) {

        return incomeService.filterIncome(
                userId,
                startDate,
                endDate
        );
    }
}