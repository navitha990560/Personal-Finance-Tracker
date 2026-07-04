package com.finance.personalfinancetracker.dto;

import java.time.LocalDate;

public class TransactionResponse {

    private String type;
    private Double amount;
    private String category;
    private String description;
    private LocalDate date;

    public TransactionResponse() {
    }

    public TransactionResponse(String type,
                               Double amount,
                               String category,
                               String description,
                               LocalDate date) {

        this.type = type;
        this.amount = amount;
        this.category = category;
        this.description = description;
        this.date = date;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

}