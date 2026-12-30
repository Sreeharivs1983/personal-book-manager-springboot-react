package com.bookmanager.service;

import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.Map;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.bookmanager.dto.LoginRequest;
import com.bookmanager.dto.RegisterRequest;
import com.bookmanager.dto.UserResponse;
import com.bookmanager.model.User;
import com.bookmanager.repository.UserRepository;
import com.bookmanager.security.JwtService;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public Map<String, Object> register(RegisterRequest request) {

        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(email)) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "User already exists"
            );
        }

        if (request.password()
                .getBytes(StandardCharsets.UTF_8).length > 72) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Password is too long"
            );
        }

        User user = new User();

        user.setName(request.name().trim());
        user.setEmail(email);

        user.setPassword(
            passwordEncoder.encode(request.password())
        );

        User savedUser;

        try {

            savedUser = userRepository.save(user);

        } catch (DuplicateKeyException e) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "User already exists"
            );
        }

        String token = jwtService.generateToken(
            savedUser.getId()
        );

        return Map.of(
            "success", true,
            "message", "User Registered Successfully",
            "token", token,
            "user", UserResponse.from(savedUser)
        );
    }

    public Map<String, Object> login(LoginRequest request) {

        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password"
            ));

        if (request.password()
                .getBytes(StandardCharsets.UTF_8).length > 72
                || !passwordEncoder.matches(
                    request.password(),
                    user.getPassword()
                )) {

            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password"
            );
        }

        String token = jwtService.generateToken(user.getId());

        return Map.of(
            "success", true,
            "message", "Login Successful",
            "token", token,
            "user", UserResponse.from(user)
        );
    }
}