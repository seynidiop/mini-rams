package com.minirams.controller;

import com.minirams.model.*;
import com.minirams.service.AuditService;
import com.minirams.service.NotificationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"},
        methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PATCH, RequestMethod.OPTIONS})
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

    @PatchMapping("/audits/{id}/status")
    public AuditResponse updateAuditStatus(@PathVariable Long id, @Valid @RequestBody UpdateStatusRequest request) {
        return AuditResponse.from(auditService.updateStatus(id, request.statut()));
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
