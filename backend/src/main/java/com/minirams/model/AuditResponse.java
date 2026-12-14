package com.minirams.model;

import java.time.Instant;

public record AuditResponse(Long id, String titre, String description, AuditStatus statut, Instant createdAt) {
    public static AuditResponse from(Audit a) {
        return new AuditResponse(a.getId(), a.getTitre(), a.getDescription(), a.getStatut(), a.getCreatedAt());
    }
}
