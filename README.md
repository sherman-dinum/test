# my-project

API NestJS / TypeScript pour la gestion des utilisateurs.

## Stack

- NestJS 11
- TypeORM + sql.js (in-memory, à remplacer par PostgreSQL en prod)
- JWT pour l'auth
- TypeScript strict

## Installation

```bash
npm install
```

## Démarrage

```bash
npm run start         # mode normal
npm run start:dev     # mode watch
```

L'API démarre sur le port 3000.

## Structure

```
src/
  app.module.ts           # Module racine
  main.ts                 # Bootstrap

  users/                  # Domaine utilisateurs
    user.entity.ts
    users.controller.ts
    users.service.ts
    users.module.ts

  auth/                   # Authentification
    auth.module.ts
    auth.service.ts
    jwt-auth.guard.ts

  mailer/                 # Envoi d'emails (mock)
    mailer.module.ts
    mailer.service.ts
```

## Tests

```bash
npm test            # unit
npm run test:e2e    # e2e
```
