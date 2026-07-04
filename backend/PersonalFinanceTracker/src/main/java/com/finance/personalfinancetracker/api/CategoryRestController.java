package com.finance.personalfinancetracker.api;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.finance.personalfinancetracker.entity.Category;
import com.finance.personalfinancetracker.entity.User;
import com.finance.personalfinancetracker.service.CategoryService;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "http://localhost:5173")
public class CategoryRestController {

    @Autowired
    private CategoryService categoryService;

    @GetMapping
    public List<Category> getAllCategories(
            @RequestParam Long userId) {

        return categoryService.getAllCategories(userId);
    }

    @GetMapping("/{id}")
    public Category getCategoryById(@PathVariable Long id) {
        return categoryService.getCategoryById(id);
    }

    @PostMapping
    public Category addCategory(
            @RequestParam Long userId,
            @RequestBody Category category) {

        User user = new User();
        user.setId(userId);

        category.setUser(user);

        return categoryService.saveCategory(category);
    }

    @PutMapping("/{id}")
    public Category updateCategory(
            @PathVariable Long id,
            @RequestParam Long userId,
            @RequestBody Category category) {

        category.setId(id);

        User user = new User();
        user.setId(userId);

        category.setUser(user);

        return categoryService.saveCategory(category);
    }

    @DeleteMapping("/{id}")
    public String deleteCategory(@PathVariable Long id) {

        categoryService.deleteCategory(id);

        return "Category Deleted Successfully";
    }

}