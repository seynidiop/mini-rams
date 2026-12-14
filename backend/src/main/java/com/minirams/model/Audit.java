package com.minirams.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class Audit {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String titre;
    @Column(length = 2000)
    private String description;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AuditStatus statut = AuditStatus.OPEN;
    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected Audit() { } // JPA

    public Audit(String titre, String description) {
        this.titre = titre;
        this.description = description;
    }

    @PrePersist
    void onCreate() { createdAt = Instant.now(); }

    public Long getId() { return id; }
    public String getTitre() { return titre; }
    public String getDescription() { return description; }
    public AuditStatus getStatut() { return statut; }
    public void setStatut(AuditStatus statut) { this.statut = statut; }
    public Instant getCreatedAt() { return createdAt; }
}
