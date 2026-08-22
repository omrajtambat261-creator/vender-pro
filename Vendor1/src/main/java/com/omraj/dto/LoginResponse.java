package com.omraj.dto;

public record LoginResponse(
        String token,
        Long id,
        String role,
        String name,
        String email
) {}
