package com.minirams.service;

import com.minirams.model.Audit;
import com.minirams.model.AuditStatus;

import java.util.List;

public interface AuditService {
    List<Audit> findAll();
    Audit create(String titre, String description);
    Audit updateStatus(Long id, AuditStatus statut);
    void delete(Long id);
}
