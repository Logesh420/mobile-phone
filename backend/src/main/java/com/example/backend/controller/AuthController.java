package com.example.backend.controller;

import com.example.backend.model.Role;
import com.example.backend.model.User;
import com.example.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.HashSet;
import java.util.Set;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired UserRepository userRepository;
    @Autowired PasswordEncoder encoder;

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody Map<String, String> request) {
        if (userRepository.existsByUsername(request.get("username"))) {
            return ResponseEntity.badRequest().body("Error: Username is already taken!");
        }

        User user = new User();
        user.setUsername(request.get("username"));
        user.setPassword(encoder.encode(request.get("password")));
        
        Set<Role> roles = new HashSet<>();
        String roleStr = request.get("role");
        if (roleStr != null && roleStr.equalsIgnoreCase("admin")) {
            roles.add(Role.ADMIN);
        } else {
            roles.add(Role.USER);
        }
        user.setRoles(roles);
        
        userRepository.save(user);
        return ResponseEntity.ok("User registered successfully!");
    }
    
    @GetMapping("/user")
    public ResponseEntity<?> getCurrentUser(java.security.Principal principal) {
        if (principal == null) return ResponseEntity.ok(null);
        return ResponseEntity.ok(userRepository.findByUsername(principal.getName()).get());
    }
}
