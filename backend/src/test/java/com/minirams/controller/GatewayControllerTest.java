package com.minirams.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class GatewayControllerTest {

    @Autowired MockMvc mvc;

    private String createAudit(String titre) throws Exception {
        return mvc.perform(post("/api/audits").with(jwt()).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"titre\":\"" + titre + "\",\"description\":\"Desc\"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
    }

    // ---------- authentification (401)
    @Test
    void withoutToken_returns401() throws Exception {
        mvc.perform(get("/api/audits")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/notifications")).andExpect(status().isUnauthorized());
        mvc.perform(post("/api/audits").contentType(MediaType.APPLICATION_JSON).content("{\"titre\":\"X\"}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void invalidToken_returns401() throws Exception {
        mvc.perform(get("/api/audits").header("Authorization", "Bearer not-a-valid-jwt"))
                .andExpect(status().isUnauthorized());
    }

    // ---------- avec un jeton valide (simulé par jwt())
    @Test
    void createAudit_returns201_withOpenStatus() throws Exception {
        mvc.perform(post("/api/audits").with(jwt()).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"titre\":\"Audit ISO\",\"description\":\"Revue annuelle\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.statut").value("OPEN"))
                .andExpect(jsonPath("$.createdAt").exists());
    }

    @Test
    void createAudit_createsANotification() throws Exception {
        createAudit("Audit avec notification");

        mvc.perform(get("/api/notifications").with(jwt()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@.message=='Nouvel audit créé : Audit avec notification')]").exists());
    }

    @Test
    void createAudit_withoutTitle_returns400() throws Exception {
        mvc.perform(post("/api/audits").with(jwt()).contentType(MediaType.APPLICATION_JSON).content("{\"titre\":\"\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void listAudits_containsCreatedAudit() throws Exception {
        createAudit("Audit liste");
        mvc.perform(get("/api/audits").with(jwt()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@.titre=='Audit liste')]").exists());
    }

    @Test
    void patchStatus_updatesAudit() throws Exception {
        String id = createAudit("Audit statut").replaceAll(".*\"id\":(\\d+).*", "$1");

        mvc.perform(patch("/api/audits/" + id + "/status").with(jwt()).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"statut\":\"IN_PROGRESS\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.statut").value("IN_PROGRESS"));
    }

    @Test
    void patchStatus_unknownAudit_returns404() throws Exception {
        mvc.perform(patch("/api/audits/99999/status").with(jwt()).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"statut\":\"CLOSED\"}"))
                .andExpect(status().isNotFound());
    }

    @Test
    void patchStatus_invalidStatus_returns400() throws Exception {
        mvc.perform(patch("/api/audits/1/status").with(jwt()).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"statut\":\"NOPE\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void postNotification_returns201_andIsListed() throws Exception {
        mvc.perform(post("/api/notifications").with(jwt()).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"message\":\"Notification manuelle\",\"auditId\":1}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber());

        mvc.perform(get("/api/notifications").with(jwt()))
                .andExpect(jsonPath("$[?(@.message=='Notification manuelle')]").exists());
    }

    @Test
    void postNotification_withoutMessage_returns400() throws Exception {
        mvc.perform(post("/api/notifications").with(jwt()).contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isBadRequest());
    }

    // ---------- CORS : le préflight n'a pas de jeton et doit passer
    @Test
    void preflight_isAllowedWithoutToken() throws Exception {
        mvc.perform(options("/api/audits/1/status")
                        .header("Origin", "http://localhost:3000")
                        .header("Access-Control-Request-Method", "PATCH")
                        .header("Access-Control-Request-Headers", "authorization,content-type"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Methods", containsString("PATCH")));
    }
}