
package com.mova.dto;

import com.mova.enums.UserRole;

public class AuthResponse {

    private String token;
    private String tokenType;
    private String fullName;
    private String email;
    private UserRole role;

    public AuthResponse(String token, String fullName,
                        String email, UserRole role) {
        this.token = token;
        this.tokenType = "Bearer";
        this.fullName = fullName;
        this.email = email;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public String getTokenType() {
        return tokenType;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public UserRole getRole() {
        return role;
    }
}
