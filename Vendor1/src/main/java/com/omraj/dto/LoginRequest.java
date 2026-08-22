package com.omraj.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record LoginRequest(
        @NotNull String role,
        @Email @NotBlank String email,
        @NotBlank String password
) {}
