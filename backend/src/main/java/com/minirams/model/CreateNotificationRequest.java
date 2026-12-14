package com.minirams.model;

import jakarta.validation.constraints.NotBlank;

public record CreateNotificationRequest(@NotBlank String message, Long auditId) { }
