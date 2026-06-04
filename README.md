#  Centre de Bien-Être — Application Web

Projet réalisé par **Adil Tahiri** dans le cadre du cours de **M. Khalid Housni**.

---

##  Description

Application web complète de gestion d'un centre de bien-être permettant :
- La consultation des services (massage, spa, soins...)
- La réservation de rendez-vous en ligne
- La gestion des comptes utilisateurs
- Un tableau de bord avec statistiques

---

##  Technologies utilisées

### Backend
- Java 17
- Spring Boot 3.5.14
- Spring Security
- Spring Data JPA / Hibernate
- MySQL
- REST API

### Frontend
- React.js
- React Router DOM
- Axios
- Chart.js / React-Chartjs-2
- Bootstrap 5

---

##  Structure du projet

Mr_Khalid_Housni_spring_react_project_tahiri_adil/
├── backend/        → Spring Boot REST API (port 8080)
├── frontend/       → React.js Application (port 3000)
├── docs/           → Documentation
├── .gitignore
└── README.md

---

##  Installation et lancement

### Prérequis
- Java JDK 17
- MySQL Server
- Node.js (LTS)
- Eclipse IDE for Enterprise Java 2025-12
- VS Code

### 1. Base de données
Ouvrir MySQL Workbench et exécuter :
```sql
CREATE DATABASE bienetre_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend (Eclipse)

1. Importer le dossier backend/ dans Eclipse (Maven Project)
2. Configurer src/main/resources/application.properties
3. Run As → Spring Boot App
4. API disponible sur : http://localhost:8080

### 3. Frontend (VS Code)
```bash
cd frontend
npm install
npm start
# Application disponible sur : http://localhost:3000
```

---

##  Endpoints REST API

| Méthode | URL | Description |
|---------|-----|-------------|
| POST | /api/auth/register | Inscription |
| POST | /api/auth/login | Connexion |
| POST | /api/auth/logout | Déconnexion |
| GET | /api/auth/me | Utilisateur connecté |
| GET | /api/services | Liste des services |
| GET | /api/services/{id} | Détail d'un service |
| POST | /api/services | Créer un service |
| GET | /api/rendezvous | Mes rendez-vous |
| POST | /api/rendezvous | Créer un rendez-vous |
| PUT | /api/rendezvous/{id} | Modifier un rendez-vous |
| DELETE | /api/rendezvous/{id} | Supprimer un rendez-vous |
| GET | /api/dashboard | Statistiques |

---

Encadré par : **M. Khalid Housni** 

##  Auteur
**Tahiri Adil**   
Année universitaire : 2025-2026

