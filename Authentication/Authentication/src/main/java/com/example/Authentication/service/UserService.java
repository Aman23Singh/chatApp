package com.example.Authentication.service;

import com.example.Authentication.entity.User;
import com.example.Authentication.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepo userRepo;


    /// ///////////////////////
    public User addUser(User user) {
        return userRepo.save(user);
    }

    /// /////////////////////////
    public User login(User loginUser) {

        User dbUser = userRepo.findById(loginUser.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!loginUser.getPassword().equals(dbUser.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return dbUser;
    }

    /// /////////////////////////////
    public List<User> allUser() {
        return userRepo.findAll();
    }

    /// ////////////////////////////////
    public User userById(String email) {
        return userRepo.findById(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

}
