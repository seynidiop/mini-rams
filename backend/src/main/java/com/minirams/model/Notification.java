package com.minirams.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 1000)
    private String message;
    private Long auditId;
    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected Notification() { } // JPA

    public Notification(String message, Long auditId) {
        this.message = message;
        this.auditId = auditId;
    }

    @PrePersist
    void onCreate() { createdAt = Instant.now(); }

    public Long getId() { return id; }
    public String getMessage() { return message; }
    public Long getAuditId() { return auditId; }
    public Instant getCreatedAt() { return createdAt; }
}
