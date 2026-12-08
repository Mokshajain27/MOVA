
package com.mova.service;

import com.mova.dto.UserRequest;
import com.mova.dto.UserResponse;
import com.mova.entity.User;
import com.mova.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponse registerUser(UserRequest request) {

        String email = request.getEmail()
                .trim()
                .toLowerCase();

        // Check duplicate email
        if (userRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Email already registered"
            );
        }

        // Create user
        User user = new User();

        user.setFullName(request.getFullName().trim());
        user.setEmail(email);

        // Hash password using BCrypt
        user.setPasswordHash(
            passwordEncoder.encode(request.getPassword())
        );

        user.setRole(request.getRole());
        user.setActive(true);

        // Save to Supabase
        User savedUser = userRepository.save(user);

        // Return safe response
        return new UserResponse(
            savedUser.getId(),
            savedUser.getFullName(),
            savedUser.getEmail(),
            savedUser.getRole(),
            savedUser.isActive(),
            savedUser.getCreatedAt()
        );
    }
}
