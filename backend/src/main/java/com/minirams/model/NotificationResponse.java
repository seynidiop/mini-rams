package com.minirams.model;

import java.time.Instant;

public record NotificationResponse(Long id, String message, Long auditId, Instant createdAt) {
    public static NotificationResponse from(Notification n) {
        return new NotificationResponse(n.getId(), n.getMessage(), n.getAuditId(), n.getCreatedAt());
    }
}
