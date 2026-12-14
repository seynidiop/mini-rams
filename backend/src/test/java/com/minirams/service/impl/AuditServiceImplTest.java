package com.minirams.service.impl;

import com.minirams.model.Audit;
import com.minirams.model.AuditStatus;
import com.minirams.repository.AuditRepository;
import com.minirams.service.AuditNotFoundException;
import com.minirams.service.NotificationService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/** Test unitaire sans Spring : les dépendances sont des interfaces, donc faciles à simuler. */
class AuditServiceImplTest {
    AuditRepository repository = mock(AuditRepository.class);
    NotificationService notificationService = mock(NotificationService.class);
    AuditServiceImpl service = new AuditServiceImpl(repository, notificationService);

    @BeforeEach
    void setUp() {
        when(repository.save(any(Audit.class))).thenAnswer(i -> i.getArgument(0));
    }

    @Test
    void create_savesAuditAsOpen_andCreatesNotification() {
        Audit audit = service.create("Audit X", "Desc");

        assertEquals(AuditStatus.OPEN, audit.getStatut());
        verify(notificationService).create("Nouvel audit créé : Audit X", audit.getId());
    }

    @Test
    void updateStatus_changesStatus() {
        Audit audit = new Audit("T", null);
        when(repository.findById(1L)).thenReturn(Optional.of(audit));

        assertEquals(AuditStatus.CLOSED, service.updateStatus(1L, AuditStatus.CLOSED).getStatut());
        verify(repository).save(audit);
    }

    @Test
    void updateStatus_unknownId_throws() {
        when(repository.findById(42L)).thenReturn(Optional.empty());
        assertThrows(AuditNotFoundException.class, () -> service.updateStatus(42L, AuditStatus.CLOSED));
    }
}
