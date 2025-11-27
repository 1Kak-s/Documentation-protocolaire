# API CRUD - DOCUMENTATION PROTOCOLAIRE

API pour la gestion des utilisateurs, développée avec NestJS, TypeORM et MariaDB, accompagnée d'une interface frontend moderne en Next.js.


## Présentation

Ce projet est composé de deux parties :

**Backend** : Une API REST permettant de gérer les utilisateurs d'une application web avec les opérations CRUD (Créer, Récupérer, Modifier, Supprimer). La documentation interactive est générée automatiquement avec Swagger.

**Frontend** : Une interface moderne développée en Next.js avec une animation 3D Spline et un testeur d'API intégré permettant d'interagir directement avec le backend.

## Technologies utilisées

### Backend

| Technologie | Version | Description                               |
|-------------|---------|-------------------------------------------|
| Node.js     | 18+     | Environnement d'exécution JavaScript      |
| NestJS      | 10+     | Framework backend TypeScript              |
| TypeORM     | 0.3+    | ORM pour la gestion de la base de données |
| MariaDB     | 10.11   | Base de données relationnelle             |
| Docker      | 20+     | Conteneurisation de la base de données    |
| Swagger     | 7+      | Documentation automatique de l'API        |

### Frontend

| Technologie | Version | Description                               |
|-------------|---------|-------------------------------------------|
| Next.js     | 14+     | Framework React avec App Router           |
| React       | 18+     | Bibliothèque UI                           |
| TypeScript  | 5+      | Typage statique JavaScript                |
| Tailwind CSS| 3+      | Framework CSS utilitaire                  |
| Spline      | -       | Animations 3D interactives                |

## Prérequis

Avant de commencer, assurez-vous d'avoir installé les outils suivants sur votre machine.

### Node.js

Vérifiez l'installation :
```bash
node --version
npm --version
```

Si Node.js n'est pas installé, téléchargez-le sur https://nodejs.org/

### Docker

Vérifiez l'installation :
```bash
docker --version
docker-compose --version
```

Si Docker n'est pas installé sur Ubuntu :
```bash
sudo apt update
sudo apt install docker.io docker-compose -y
sudo usermod -aG docker $USER
newgrp docker
```

## Installation

### Etape 1 : Cloner le repository
```bash
git clone git@rendu-git.etna-alternance.net:module-10138/activity-54462/group-1068366.git
cd group-1068366
```

### Etape 2 : Installer les dépendances du backend
```bash
cd Backend
npm install
```

### Etape 3 : Installer les dépendances du frontend
```bash
cd ../frontend
npm install
```

## Lancer le projet

Le projet nécessite trois composants : la base de données MariaDB, l'API NestJS et le frontend Next.js.

### Etape 1 : Lancer la base de données

Depuis la racine du projet :
```bash
cd ~/group-1068366
docker-compose up -d
```

Vérifiez que le conteneur est bien lancé :
```bash
docker-compose ps
```

Vous devez voir le conteneur `user_api_mariadb` avec le statut `Up`.

### Etape 2 : Lancer l'API backend

Dans un terminal :
```bash
cd ~/group-1068366/Backend
npm run start:dev
```

L'API est accessible sur `http://localhost:3000`.

### Etape 3 : Lancer le frontend

Dans un nouveau terminal :
```bash
cd ~/group-1068366/frontend
npm run dev
```

Le frontend est accessible sur `http://localhost:3001`.

### Récapitulatif des URLs

| Service       | URL                              | Description                    |
|---------------|----------------------------------|--------------------------------|
| Frontend      | http://localhost:3001            | Interface utilisateur          |
| API Tester    | http://localhost:3001/api-tester | Testeur d'API intégré          |
| API Backend   | http://localhost:3000            | API REST                       |
| Swagger       | http://localhost:3000/api-docs   | Documentation interactive      |
| MariaDB       | localhost:3306                   | Base de données                |

## Documentation API

La documentation interactive Swagger est disponible à l'adresse suivante une fois l'API lancée :
```
http://localhost:3000/api-docs
```

Cette interface permet de visualiser tous les endpoints disponibles, consulter les paramètres attendus pour chaque requête, tester les endpoints directement depuis le navigateur et voir les codes de retour HTTP possibles.

## Endpoints

### Utilisateurs

| Méthode | Endpoint   | Description                     | Code succès |
|---------|------------|---------------------------------|-------------|
| POST    | /users     | Créer un utilisateur            | 201         |
| GET     | /users     | Récupérer tous les utilisateurs | 200         |
| GET     | /users/:id | Récupérer un utilisateur par ID | 200         |
| PUT     | /users/:id | Modifier un utilisateur         | 200         |
| DELETE  | /users/:id | Supprimer un utilisateur        | 204         |

### Exemples de requêtes

#### Créer un utilisateur

```
POST http://localhost:3000/users
Content-Type: application/json
```

Body :
```json
{
    "firstName": "Jean",
    "name": "Dupont",
    "mail": "jean.dupont@example.com",
    "password": "motdepasse123",
    "birthDate": "1990-01-01"
}
```

#### Récupérer tous les utilisateurs

```
GET http://localhost:3000/users
```

#### Récupérer un utilisateur par ID

```
GET http://localhost:3000/users/1
```

#### Modifier un utilisateur

```
PUT http://localhost:3000/users/1
Content-Type: application/json
```

Body :
```json
{
  "firstName": "Dourdan"
}
```

#### Supprimer un utilisateur

```
DELETE http://localhost:3000/users/1
```

## Frontend

### Page d'accueil

La page d'accueil présente une animation 3D interactive créée avec Spline, représentant un robot mascotte du projet. Deux boutons permettent d'accéder au testeur d'API ou à la documentation Swagger.

### API Tester

L'interface `/api-tester` permet de tester directement les endpoints de l'API depuis le navigateur. Elle offre des onglets pour chaque méthode HTTP (GET, POST, PUT, DELETE), des formulaires dynamiques selon la méthode sélectionnée, l'affichage des réponses JSON formatées et les codes de statut HTTP.



### Schéma de la table users

| Champ         | Type         | Contraintes                  | Description          |
|---------------|--------------|------------------------------|----------------------|
| id            | INT          | PRIMARY KEY, AUTO_INCREMENT  | Identifiant unique   |
| first_name    | VARCHAR(50)  | NOT NULL                     | Prénom               |
| name          | VARCHAR(50)  | NOT NULL                     | Nom de famille       |
| mail          | VARCHAR(100) | NOT NULL, UNIQUE             | Adresse email        |
| password_hash | VARCHAR(255) | NOT NULL                     | Mot de passe hashé   |
| birth_date    | DATE         | NULL                         | Date de naissance    |
| created_at    | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP    | Date de création     |
| updated_at    | TIMESTAMP    | ON UPDATE CURRENT_TIMESTAMP  | Date de modification |

### Accéder à la base de données

Pour accéder directement à MariaDB :
```bash
docker exec -it user_api_mariadb mysql -u api_user -papi_password bdd
```

Commandes utiles :
```sql
SHOW TABLES;
DESCRIBE User;
SELECT * FROM User;
```

## Arrêter le projet

### Arrêter le frontend

Dans le terminal où le frontend tourne, appuyez sur `Ctrl+C`.

### Arrêter l'API

Dans le terminal où l'API tourne, appuyez sur `Ctrl+C`.

### Arrêter la base de données
```bash
cd ~/group-1068366
docker-compose down
```

Pour supprimer également les données :
```bash
docker-compose down -v
```

## Problèmes courants

### Le port 3306 est déjà utilisé

Un autre service utilise le port 3306. Solutions possibles :
```bash
sudo systemctl stop mysql
sudo systemctl stop mariadb
docker-compose up -d
```

### Le port 3001 est déjà utilisé

Le frontend ne peut pas démarrer car le port est occupé :
```bash
lsof -i :3001
kill -9 <PID>
```

### Cannot find module

Les dépendances ne sont pas installées :
```bash
cd Backend && npm install
cd ../frontend && npm install
```

### Connection refused sur localhost:3000

L'API n'est pas lancée :
```bash
cd Backend
npm run start:dev
```

### Erreur CORS depuis le frontend

Le backend bloque les requêtes du frontend. Vérifiez que CORS est activé dans `Backend/src/main.ts` :
```typescript
app.enableCors({
  origin: 'http://localhost:3001',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  credentials: true,
});
```

### La base de données ne se connecte pas

Vérifiez que Docker est bien lancé :
```bash
docker-compose ps
docker-compose up -d
```

### Le robot 3D Spline ne s'affiche pas

Vérifiez votre connexion internet (Spline charge les assets depuis ses serveurs) et que le package est installé :
```bash
cd frontend
npm install @splinetool/react-spline
```

### Pour modifier les robots

Si vous souhaitez modifier les robots :

Page d'acceuil : https://prod.spline.design/6PTbKPq7OIDz85Vt/scene.splinecode

API-tester : https://prod.spline.design/mWMrFm-EiIrQ3o4X/scene.splinecode

Après vos modifications il vous suffit juste de cliquer sur "Export" puis sur "Update Code Export". 

Après ça, vous n'avez plus qu'à raffraichir la page pour voir vos modifications.