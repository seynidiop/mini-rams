package com.minirams.controller;

import com.minirams.model.*;
import com.minirams.service.AuditService;
import com.minirams.service.NotificationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class GatewayController {
    private final AuditService auditService;
    private final NotificationService notificationService;

    public GatewayController(AuditService auditService, NotificationService notificationService) {
        this.auditService = auditService;
        this.notificationService = notificationService;
    }

    // ---------- /api/audits/**
    @GetMapping("/audits")
    public List<AuditResponse> listAudits() {
        return auditService.findAll().stream().map(AuditResponse::from).toList();
    }

    @PostMapping("/audits")
    @ResponseStatus(HttpStatus.CREATED)
    public AuditResponse createAudit(@Valid @RequestBody CreateAuditRequest request) {
        return AuditResponse.from(auditService.create(request.titre(), request.description()));
    }

    /** Tout utilisateur connecté peut changer le statut, sauf vers CLOSED (réservé aux ADMIN). */
    @PatchMapping("/audits/{id}/status")
    @PreAuthorize("hasRole('ADMIN') or #request.statut().name() != 'CLOSED'")
    public AuditResponse updateAuditStatus(@PathVariable Long id, @Valid @RequestBody UpdateStatusRequest request) {
        return AuditResponse.from(auditService.updateStatus(id, request.statut()));
    }

    /** Réservé aux ADMIN (règle aussi déclarée dans SecurityConfig). */
    @DeleteMapping("/audits/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAudit(@PathVariable Long id) {
        auditService.delete(id);
    }

    // ---------- /api/notifications/**
    @GetMapping("/notifications")
    public List<NotificationResponse> listNotifications() {
        return notificationService.findAll().stream().map(NotificationResponse::from).toList();
    }

    @PostMapping("/notifications")
    @ResponseStatus(HttpStatus.CREATED)
    public NotificationResponse createNotification(@Valid @RequestBody CreateNotificationRequest request) {
        return NotificationResponse.from(notificationService.create(request.message(), request.auditId()));
    }
}