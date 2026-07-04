package com.finance.personalfinancetracker.controller.api;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import com.finance.personalfinancetracker.dto.DashboardResponse;
import com.finance.personalfinancetracker.dto.LoginRequest;
import com.finance.personalfinancetracker.entity.User;
import com.finance.personalfinancetracker.service.CategoryService;
import com.finance.personalfinancetracker.service.ExpenseService;
import com.finance.personalfinancetracker.service.IncomeService;
import com.finance.personalfinancetracker.service.UserService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private IncomeService incomeService;

    @Autowired
    private ExpenseService expenseService;

    @Autowired
    private CategoryService categoryService;
    
    @PostMapping("/register")
    public User register(@RequestBody User user) {

        if (userService.emailExists(user.getEmail())) {

            throw new RuntimeException("Email already exists");

        }

        return userService.registerUser(user);

    }

    @PostMapping("/login")
    public User login(@RequestBody LoginRequest request) {

        return userService.loginUser(
                request.getEmail(),
                request.getPassword()
        );
    }
}