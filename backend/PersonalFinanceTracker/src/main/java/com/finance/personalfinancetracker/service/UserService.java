package com.finance.personalfinancetracker.service;

import com.finance.personalfinancetracker.entity.User;

public interface UserService {

    User registerUser(User user);
    
    boolean emailExists(String email);
    
    User loginUser(String email, String password);
}