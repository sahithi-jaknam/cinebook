package com.cinebook.auth.dto;

import com.cinebook.model.Role;

public record AuthResponse(String token, Long userId, String name, Role role) {
}
