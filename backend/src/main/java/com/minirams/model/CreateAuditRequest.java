package com.minirams.model;

import jakarta.validation.constraints.NotBlank;

public record CreateAuditRequest(@NotBlank String titre, String description) { }
