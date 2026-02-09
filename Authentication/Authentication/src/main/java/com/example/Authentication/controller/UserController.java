package com.example.Authentication.controller;

import com.example.Authentication.entity.User;
import com.example.Authentication.service.JwtService;
import com.example.Authentication.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.autoconfigure.WebMvcProperties;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")   // base path add karo
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtService jwtService;

    // ✅ REGISTER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {

        User savedUser = userService.addUser(user);

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "User registered successfully",
                "user", savedUser
        ));
    }


    // ✅ LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {

        User loggedUser = userService.login(user);

        String token = jwtService.generateToken(loggedUser.getEmail());

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Login successful",
                "user", loggedUser,
                "token", token
        ));
    }


    // ✅ get all user
    @GetMapping("/users")
    public ResponseEntity<?> allUser() {
        List<User> allUser = userService.allUser();
        return ResponseEntity.ok(allUser);
    }


    // ✅ get User by Email(id)
    @GetMapping("/users/{email}")
    public ResponseEntity<User> userById(@PathVariable String email) {

        User user = userService.userById(email);

        return ResponseEntity.ok(user);
    }

}
