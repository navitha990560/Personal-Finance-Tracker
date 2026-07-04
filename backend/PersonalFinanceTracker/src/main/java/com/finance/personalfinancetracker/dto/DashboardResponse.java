package com.finance.personalfinancetracker.dto;

public class DashboardResponse {

    private Double totalIncome;
    private Double totalExpense;
    private Double balance;
    private Long totalCategories;

    public DashboardResponse() {
    }

    public DashboardResponse(Double totalIncome,
                             Double totalExpense,
                             Double balance,
                             Long totalCategories) {

        this.totalIncome = totalIncome;
        this.totalExpense = totalExpense;
        this.balance = balance;
        this.totalCategories = totalCategories;
    }

    public Double getTotalIncome() {
        return totalIncome;
    }

    public void setTotalIncome(Double totalIncome) {
        this.totalIncome = totalIncome;
    }

    public Double getTotalExpense() {
        return totalExpense;
    }

    public void setTotalExpense(Double totalExpense) {
        this.totalExpense = totalExpense;
    }

    public Double getBalance() {
        return balance;
    }

    public void setBalance(Double balance) {
        this.balance = balance;
    }

    public Long getTotalCategories() {
        return totalCategories;
    }

    public void setTotalCategories(Long totalCategories) {
        this.totalCategories = totalCategories;
    }
}