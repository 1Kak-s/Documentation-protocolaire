# API CRUD - DOCUMENTATION PROTOCOLAIRE

API pour la gestion des utilisateurs, développée avec NestJS, TypeORM et MariaDB

## Table des matières

1. [Présentation](#présentation)
2. [Technologies utilisées](#technologies-utilisées)
3. [Prérequis](#prérequis)
4. [Installation](#installation)
5. [Lancer le projet](#lancer-le-projet)
6. [Documentation API](#documentation-api)
7. [Endpoints](#endpoints)
8. [Structure du projet](#structure-du-projet)
9. [Base de données](#base-de-données)
10. [Arrêter le projet](#arrêter-le-projet)
11. [Problèmes courants](#problèmes-courants)

## Présentation

Cette API permet de gérer les utilisateurs d'une application web avec les opérations CRUD :
- Créer un utilisateur
- Récupérer un ou plusieurs utilisateurs
- Modifier un utilisateur
- Supprimer un utilisateur

La documentation interactive est générée automatiquement avec Swagger.

## Technologies utilisées

| Technologie | Version | Description                               |
|-------------|---------|-------------------------------------------|
| Node.js     | 18+     | Environnement d'exécution JavaScript      |
| NestJS      | 10+     | Framework backend TypeScript              |
| TypeORM     | 0.3+    | ORM pour la gestion de la base de données |
| MariaDB     | 10.11   | Base de données relationnelle             |
| Docker      | 20+     | Conteneurisation de la base de données    |
| Swagger     | 7+      | Documentation automatique de l'API        |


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

---

## Installation

### Etape 1 : Cloner le repository
```bash
git clone <url-du-repository>
cd group-1068366
```

### Etape 2 : Installer les dépendances
```bash
cd Backend
npm install
```

---

## Lancer le projet

Le projet nécessite deux composants : la base de données MariaDB et l'API NestJS.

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

### Etape 2 : Lancer l'API

Dans un nouveau terminal :
```bash
cd ~/group-1068366/Backend
npm run start:dev
```

L'API est accessible sur `http://localhost:3000`.

### Etape 3 : Accéder à la documentation

Ouvrez votre navigateur et accédez à :
```
http://localhost:3000/api-docs
```


## Documentation API

La documentation interactive Swagger est disponible à l'adresse suivante une fois l'API lancée :
```
http://localhost:3000/api-docs
```

Cette interface permet de :
- Visualiser tous les endpoints disponibles
- Consulter les paramètres attendus pour chaque requête
- Tester les endpoints directement depuis le navigateur
- Voir les codes de retour HTTP possibles



## Endpoints

### Utilisateurs

| Méthode | Endpoint   | Description                     | Code succès           |
|---------|------------|---------------------------      |-----------------------|

| POST    | /users     | Créer un utilisateur            | 201                   |

| GET     | /users     | Récupérer tous les utilisateurs | 200                   |

| GET     | /users/:id | Récupérer un utilisateur par ID | 200                   |

| PUT     | /users/:id | Modifier un utilisateur         | 200                   |

| DELETE  | /users/:id | Supprimer un utilisateur        | 204                   |

### Tester l'API

Pour tester les différentes routes de l'API, utilisez un client HTTP comme **Thunder Client** (extension VS Code) ou **Postman**.

#### Configuration

- **URL de base** : `http://localhost:3000`
- **Header requis pour les requêtes POST/PUT** : `Content-Type: application/json`

---

#### Créer un utilisateur

| Paramètre | Valeur                        |
|-----------|-------------------------------|
| Méthode   | `POST`                        |
| URL       | `http://localhost:3000/users` |

**Body (JSON)** :
```json
{
    "firstName": "Jean",
    "name": "Dupont",
    "mail": "jean.dupont@example.com",
    "password": "motdepasse123",
    "birthDate": "1990-01-01"
}
```

---

#### Récupérer tous les utilisateurs

| Paramètre | Valeur |
|-----------|--------|
| Méthode   | `GET` |
| URL       | `http://localhost:3000/users` |

---

#### Récupérer un utilisateur par ID

| Paramètre | Valeur |
|-----------|--------|
| Méthode   | `GET` |
| URL       | `http://localhost:3000/users/1` |

---

#### Modifier un utilisateur

| Paramètre | Valeur |
|-----------|--------|
| Méthode   | `PUT` |
| URL       | `http://localhost:3000/users/1` |

**Body (JSON)** :
```json
{
  "firstName": "Jean-Michel"
}
```


#### Supprimer un utilisateur

| Paramètre | Valeur |
|-----------|--------|
| Méthode   | `DELETE` |
| URL       | `http://localhost:3000/users/1` |



## Base de données

### Configuration

| Paramètre | Valeur |
|-----------|--------|
| Host | localhost |
| Port | 3306 |
| Base de données | bdd |
| Utilisateur | api_user |
| Mot de passe | api_password |

### Schéma de la table users

| Champ | Type | Contraintes | Description |
|-------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Identifiant unique |

| first_name | VARCHAR(50) | NOT NULL | Prénom |

| name | VARCHAR(50) | NOT NULL | Nom de famille |

| mail | VARCHAR(100) | NOT NULL, UNIQUE | Adresse email |

| password_hash | VARCHAR(255) | NOT NULL | Mot de passe hashé |

| birth_date | DATE | NULL | Date de naissance |

| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Date de création |

| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Date de modification |

### Accéder à la base de données

Pour accéder directement à MariaDB :
```bash
docker exec -it user_api_mariadb mysql -u api_user -papi_password bdd
```

Commandes utiles :
```sql
-- Voir toutes les tables
SHOW TABLES;

-- Voir la structure de la table User
DESCRIBE User;

-- Voir tous les utilisateurs
SELECT * FROM User;
```

---

## Arrêter le projet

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

---

## Problèmes courants

### Le port 3306 est déjà utilisé

Un autre service utilise le port 3306. Solutions possibles :
```bash
# Arrêter MySQL/MariaDB local
sudo systemctl stop mysql
sudo systemctl stop mariadb

# Puis relancer Docker
docker-compose up -d
```

### Cannot find module

Les dépendances ne sont pas installées. Lancez :
```bash
cd Backend
npm install
```

### Connection refused sur localhost:3000

L'API n'est pas lancée. Lancez :
```bash
cd Backend
npm run start:dev
```

### La base de données ne se connecte pas

Vérifiez que Docker est bien lancé :
```bash
docker-compose ps
```

Si le conteneur n'est pas lancé :
```bash
docker-compose up -d
```

