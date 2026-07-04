package com.finance.personalfinancetracker.service;

import java.util.List;

import com.finance.personalfinancetracker.entity.Category;

public interface CategoryService {

    Category saveCategory(Category category);

    List<Category> getAllCategories(Long userId);

    Category getCategoryById(Long id);

    void deleteCategory(Long id);

}