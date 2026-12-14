# Mini-RAMS : suivi d'audits et notifications

Un seul projet backend (Spring Boot) + un frontend React TypeScript.

## Structure

```
mini-rams/
├── backend/                         un seul projet Maven
│   └── src/main/java/com/minirams/
│       ├── model/                   entités, requests, responses
│       ├── repository/              AuditRepository, NotificationRepository
│       ├── service/                 interfaces : AuditService, NotificationService
│       │   └── impl/                AuditServiceImpl, NotificationServiceImpl
│       └── controller/              GatewayController (le seul controller)
├── frontend/                        React 18 + TypeScript + Vite
└── docker-compose.yml               backend + frontend (optionnel)
```

`GatewayController` expose :

| Méthode | Route | Rôle |
|---|---|---|
| GET | `/api/audits` | liste des audits |
| POST | `/api/audits` | crée un audit (statut `OPEN`) **et** sa notification |
| PATCH | `/api/audits/{id}/status` | change le statut (`OPEN`, `IN_PROGRESS`, `CLOSED`) |
| GET | `/api/notifications` | liste des notifications |
| POST | `/api/notifications` | crée une notification |

À la création d'un audit, `AuditServiceImpl` appelle `NotificationService` (dans la même transaction) pour créer la notification `Nouvel audit créé : <titre>`.

## Lancer sans Docker

Prérequis : JDK 17, Maven, Node 20.

```bash
# terminal 1 : backend (http://localhost:8080)
cd backend
mvn spring-boot:run

# terminal 2 : frontend (http://localhost:5173)
cd frontend
npm install
npm run dev
```

## Lancer avec Docker (optionnel)

```bash
docker compose up --build
```

Application : http://localhost:3000. Backend : http://localhost:8080.

## Tests

```bash
cd backend
mvn test
```

- `GatewayControllerTest` : création d'audit (201, statut `OPEN`), notification créée automatiquement, validation (400), liste, PATCH (200, 404, 400), notifications (POST/GET), préflight CORS `PATCH`.
- `AuditServiceImplTest` : création + notification, changement de statut, audit introuvable (sans Spring, avec Mockito).
- `NotificationServiceImplTest` : création et lecture.

## Choix techniques

- **Un seul projet** : pas de communication réseau entre modules, la notification est créée par un simple appel de service. Plus facile à lancer, tester et déboguer.
- **H2 en mémoire + JPA** : aucune base à installer. Les données disparaissent à l'arrêt.
- **Singleton** : les `*ServiceImpl` sont des beans `@Scope(SINGLETON)` gérés par Spring. Côté frontend, `HttpClient.getInstance()` est un singleton (constructeur `private`).
- **SOLID** : controller (HTTP) / service (métier) / repository (données) séparés ; `AuditServiceImpl` dépend de l'interface `NotificationService`, pas de son implémentation ; injection par constructeur partout.
- **CORS** : `@CrossOrigin` sur le controller pour les ports 3000 (Docker) et 5173 (Vite).
- **Frontend** : React + TypeScript (`strict`), uniquement des appels vers `/api/...` du backend (`VITE_API_URL`, `http://localhost:8080` par défaut). Rafraîchissement toutes les 5 s. Vérification des types : `npm run typecheck`.
