package com.minirams.model;

import jakarta.validation.constraints.NotNull;

public record UpdateStatusRequest(@NotNull AuditStatus statut) { }
