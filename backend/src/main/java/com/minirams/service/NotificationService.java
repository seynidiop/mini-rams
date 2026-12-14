package com.minirams.service;

import com.minirams.model.Notification;

import java.util.List;

public interface NotificationService {
    List<Notification> findAll();
    Notification create(String message, Long auditId);
}
