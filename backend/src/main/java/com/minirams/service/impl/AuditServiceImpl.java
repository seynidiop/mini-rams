package com.minirams.service.impl;

import com.minirams.model.Audit;
import com.minirams.model.AuditStatus;
import com.minirams.repository.AuditRepository;
import com.minirams.service.AuditNotFoundException;
import com.minirams.service.AuditService;
import com.minirams.service.NotificationService;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/** Singleton Spring. Dépend d'interfaces uniquement (AuditRepository, NotificationService). */
@Service
@Scope(ConfigurableBeanFactory.SCOPE_SINGLETON)
public class AuditServiceImpl implements AuditService {
    private final AuditRepository repository;
    private final NotificationService notificationService;

    public AuditServiceImpl(AuditRepository repository, NotificationService notificationService) {
        this.repository = repository;
        this.notificationService = notificationService;
    }

    @Override
    public List<Audit> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    /** Crée l'audit puis la notification associée, dans la même transaction. */
    @Override
    @Transactional
    public Audit create(String titre, String description) {
        Audit saved = repository.save(new Audit(titre, description));
        notificationService.create("Nouvel audit créé : " + saved.getTitre(), saved.getId());
        return saved;
    }

    @Override
    public Audit updateStatus(Long id, AuditStatus statut) {
        Audit audit = repository.findById(id).orElseThrow(() -> new AuditNotFoundException(id));
        audit.setStatut(statut);
        return repository.save(audit);
    }

    @Override
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new AuditNotFoundException(id);
        }
        repository.deleteById(id);
    }
}
