package com.minirams.service.impl;

import com.minirams.model.Notification;
import com.minirams.repository.NotificationRepository;
import com.minirams.service.NotificationService;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

/** Singleton Spring (une seule instance, sans état mutable). */
@Service
@Scope(ConfigurableBeanFactory.SCOPE_SINGLETON)
public class NotificationServiceImpl implements NotificationService {
    private final NotificationRepository repository;

    public NotificationServiceImpl(NotificationRepository repository) {
        this.repository = repository;
    }

    @Override
    public List<Notification> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    @Override
    public Notification create(String message, Long auditId) {
        return repository.save(new Notification(message, auditId));
    }
}
