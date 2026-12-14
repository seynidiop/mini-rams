package com.minirams.service.impl;

import com.minirams.model.Notification;
import com.minirams.repository.NotificationRepository;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.Sort;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class NotificationServiceImplTest {
    NotificationRepository repository = mock(NotificationRepository.class);
    NotificationServiceImpl service = new NotificationServiceImpl(repository);

    @Test
    void create_savesNotificationWithMessageAndAuditId() {
        when(repository.save(any(Notification.class))).thenAnswer(i -> i.getArgument(0));

        Notification n = service.create("Nouvel audit créé : A", 3L);

        assertEquals("Nouvel audit créé : A", n.getMessage());
        assertEquals(3L, n.getAuditId());
    }

    @Test
    void findAll_delegatesToRepository() {
        Notification n = new Notification("m", null);
        when(repository.findAll(any(Sort.class))).thenReturn(List.of(n));
        assertEquals(List.of(n), service.findAll());
    }
}
