
package com.mova.controller;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class ProfileController {

    @GetMapping("/auth/me")
    public Map<String, Object> getMyProfile(
            @AuthenticationPrincipal Jwt jwt) {

        return Map.of(
                "email", jwt.getSubject(),
                "role", jwt.getClaimAsString("role"),
                "message", "Authenticated successfully"
        );
    }
}
