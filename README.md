# 🎬 CineBook – Application de réservation de cinéma

## Table des matières

1. [Introduction](#introduction)
2. [Présentation du projet](#presentation-du-projet)
3. [Objectifs du projet](#objectifs-du-projet)
4. [Architecture technique du projet](#architecture-technique-du-projet)
5. [Prérequis](#prerequis)
6. [Installation et lancement du projet](#installation-et-lancement-du-projet)
7. [Structure des fichiers](#structure-des-fichiers)
8. [Partie Front-end (React JS)](#partie-front-end-react-js)
   - [Page d'accueil](#page-daccueil)
   - [Gestion des films](#gestion-des-films)
   - [Système de réservation](#systeme-de-reservation)
   - [Sélection des places](#selection-des-places)
   - [Confirmation de réservation](#confirmation-de-reservation)
   - [Mes réservations](#mes-reservations)
   - [Page introuvable](#page-introuvable)
9. [Gestion d'état avec Redux](#gestion-detat-avec-redux)
10. [Stockage des données avec LocalStorage](#stockage-des-donnees-avec-localstorage)
11. [Tests et résultats](#tests-et-resultats)
12. [Conclusion générale](#conclusion-generale)

---

<a id="introduction"></a>
## 1. Introduction

Dans le cadre de notre formation en développement digital, nous avons réalisé un projet web intitulé **CineBook**, une application de réservation de cinéma.

Ce projet a été développé avec React JS. Il permet aux utilisateurs de consulter les films disponibles, choisir une date, une séance et des places, puis confirmer leur réservation.

L'application propose également un espace d'administration pour gérer les films.

<a id="presentation-du-projet"></a>
## 2. Présentation du projet

CineBook est une application web qui facilite la réservation des places de cinéma.

Elle offre deux parties principales :

- Une interface utilisateur pour consulter les films et effectuer des réservations.
- Une interface administrateur pour gérer les films.

L'application permet de suivre les réservations et de consulter leur récapitulatif.

<a id="objectifs-du-projet"></a>
## 3. Objectifs du projet

Les principaux objectifs de ce projet sont :

- Développer une application web avec React JS.
- Comprendre le fonctionnement des composants React.
- Utiliser React Router pour la navigation.
- Utiliser Redux pour la gestion de l'état global.
- Mettre en place un système de réservation.
- Gérer la disponibilité des places.
- Utiliser LocalStorage pour conserver les réservations.
- Réaliser les opérations CRUD pour la gestion des films.

<a id="architecture-technique-du-projet"></a>
## 4. Architecture technique du projet

![Architecture technique du projet CineBook](./public/images/architecture-cinebook.png.png)

Le projet utilise les technologies suivantes :

| Technologie | Utilisation |
|---|---|
| React JS | Développement de l'interface utilisateur |
| JavaScript | Logique de l'application |
| Redux | Gestion de l'état global |
| React Router | Navigation entre les pages |
| jsx | Structure des composants React et création des éléments de l'interface utilisateur. |
| CSS | Mise en forme et design |
| LocalStorage | Sauvegarde des réservations |
| Vite | Création et lancement du projet |

L'application est développée côté Front-end. Elle ne nécessite pas de serveur Backend ni de base de données.

<a id="prerequis"></a>
## 5. Prérequis

Pour installer et exécuter le projet, il faut avoir :

- Node.js
- npm
- Visual Studio Code
- Un navigateur web
- Git (pour récupérer le projet)

<a id="installation-et-lancement-du-projet"></a>
## 6. Installation et lancement du projet

### Étape 1 : Cloner le projet

```bash
git clone https://github.com/fatimanakar279-ai/CineBook.git
```

### Étape 2 : Accéder au dossier

```bash
cd CineBook
```

### Étape 3 : Installer les dépendances

```bash
npm install
```

### Étape 4 : Lancer l'application

```bash
npm run dev
```

Après le lancement, Vite affiche une adresse locale permettant d'accéder à l'application dans le navigateur.

<a id="structure-des-fichiers"></a>
## 7. Structure des fichiers

Le projet est organisé de la manière suivante :

```text
CineBook/
│
├── public/
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── FilmCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   └── Seat.jsx
│   │
│   ├── data/
│   │   └── films.js
│   │
│   ├── pages/
│   │   ├── Accueil.jsx
│   │   ├── AdminFilms.jsx
│   │   ├── Confirmation.jsx
│   │   ├── MesReservations.jsx
│   │   ├── PageIntrouvable.jsx
│   │   └── Reservation.jsx
│   │
│   ├── redux/
│   │   ├── actions.js
│   │   ├── reducer.js
│   │   └── store.js
│   │
│   ├── styles/
│   │   └── style.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

<a id="partie-front-end-react-js"></a>
## 8. Partie Front-end (React JS)

Cette partie représente l'interface utilisateur de l'application.

<a id="page-daccueil"></a>
### 8.1 Page d'accueil

**Présentation de l'interface :**

La page d'accueil représente la première interface de l'application CineBook. Elle permet aux utilisateurs de découvrir les films disponibles et de consulter leurs informations.

**Fonctionnalités :**

- Affichage des films.
- Présentation des titres et des prix.
- Accès à la réservation à travers le bouton « Réserver ».

**Capture d'écran :**

![Page d'accueil](./public/images/accueil.png)

![Films et prix](./public/images/prix.png)

**Explication du fonctionnement :**

La page utilise des composants React pour afficher les films et faciliter la navigation vers le système de réservation.

<a id="gestion-des-films"></a>
### 8.2 Gestion des films

L'application contient un espace d'administration qui permet de gérer les films disponibles.

**1. Formulaire d'ajout d'un film**

Cette interface permet à l'administrateur d'ajouter un nouveau film en remplissant le formulaire.

![Formulaire d'ajout](./public/images/form.png)

**2. Liste des films et opérations CRUD**

Cette interface affiche la liste des films avec les actions permettant de modifier ou de supprimer un film.

![Gestion des films](./public/images/crud.png)

Les opérations CRUD utilisées sont :

- **Create :** Ajouter un nouveau film.
- **Read :** Afficher la liste des films.
- **Update :** Modifier les informations d'un film.
- **Delete :** Supprimer un film.

**Explication du code**

**1. Initialisation et gestion de l'état**

![Code 1](./public/code1.png)

**2. Ajout et modification d'un film**

![Code 2](./public/code2.jpeg)

**3. Suppression et affichage des films**

![Code 3](./public/code3.jpeg)

<a id="systeme-de-reservation"></a>
### 8.3 Système de réservation

Le système de réservation permet aux utilisateurs de réserver leurs places de cinéma facilement.

L'utilisateur peut :

- Choisir un film.
- Sélectionner une date.
- Choisir une séance.
- Sélectionner les places disponibles.
- Confirmer sa réservation.

Les informations sélectionnées sont utilisées pour préparer la confirmation de réservation.

![Page de réservation](./public/images/reserver.png)

<a id="selection-des-places"></a>
### 8.4 Sélection des places

L'utilisateur peut sélectionner les places disponibles dans la salle de cinéma.

- Les places disponibles peuvent être sélectionnées.
- Les places déjà réservées ne peuvent pas être sélectionnées.
- Les places sélectionnées sont utilisées pour calculer le prix total.

![Sélection des places](./public/images/selection-place.png)

**Scénario complet d'une réservation**

Pour expliquer le fonctionnement du système de réservation, prenons l'exemple d'un utilisateur qui souhaite réserver des places pour le film **Avatar**.

**1. Première réservation**

L'utilisateur accède à la page de réservation et effectue les choix suivants :

- Film : Avatar
- Date : 19/12/2026
- Séance : 18h00

Après avoir sélectionné ces informations, le système affiche les 10 places disponibles dans la salle de cinéma.

À ce moment-là, toutes les places sont affichées en **gris**, car aucune place n'a encore été réservée pour ce film, cette date et cette séance.

**2. Sélection des places**

L'utilisateur choisit deux places, par exemple les places 1 et 2.

Dès qu'il sélectionne une place, sa couleur change et devient **violette**, ce qui indique qu'elle est sélectionnée.

Les autres places restent en gris et sont toujours disponibles.

**3. Confirmation de la réservation**

Après avoir choisi ses places, l'utilisateur clique sur le bouton de confirmation.

Le système enregistre les informations de la réservation dans LocalStorage :

- Le film : Avatar
- La date : 19/12/2026
- La séance : 18h00
- Les places : 1 et 2
- Le prix total de la réservation

L'utilisateur est ensuite dirigé vers la page de confirmation où il peut consulter le récapitulatif de sa réservation.

**4. Nouvelle consultation de la même séance**

L'utilisateur retourne sur la page de réservation et sélectionne exactement les mêmes informations :

- Film : Avatar
- Date : 19/12/2026
- Séance : 18h00

Cette fois, le système vérifie les réservations déjà enregistrées dans LocalStorage.

Les places 1 et 2 apparaissent maintenant en **marron**, car elles sont déjà réservées. Elles ne peuvent donc plus être sélectionnées.

Les autres places restent en gris, car elles sont encore disponibles.

**5. Nouvelle sélection des places disponibles**

L'utilisateur peut alors choisir d'autres places disponibles, par exemple les places 3 et 4.

Lorsqu'il les sélectionne, elles deviennent violettes.

Il peut ensuite confirmer une nouvelle réservation sans pouvoir choisir les places 1 et 2 déjà réservées.

**6. Vérification de la disponibilité**

Le système vérifie la disponibilité des places selon trois éléments :

- Le film sélectionné.
- La date choisie.
- La séance sélectionnée.

Ainsi, une place réservée pour Avatar le 19/12/2026 à 18h00 ne sera pas considérée comme réservée pour un autre film, une autre date ou une autre séance.

Ce fonctionnement permet d'éviter la réservation deux fois des mêmes places pour une même séance.

**Signification des couleurs :**

- **Gris :** place disponible.
- **Violet :** place sélectionnée par l'utilisateur.
- **Marron :** place déjà réservée et indisponible.

![Scénario complet de réservation](./public/images/meme.png)

<a id="confirmation-de-reservation"></a>
### 8.5 Confirmation de réservation

Après avoir sélectionné le film, la date, la séance et les places, l'utilisateur peut confirmer sa réservation.

La page de confirmation affiche un récapitulatif des informations :

- Le film choisi.
- La date de réservation.
- La séance sélectionnée.
- Les places réservées.
- Le prix total à payer.

![Confirmation de réservation](./public/images/confirmation.png)

<a id="mes-reservations"></a>
### 8.6 Mes réservations

Cette page permet à l'utilisateur de consulter la liste de ses réservations enregistrées.

L'utilisateur peut voir :

- Le titre du film.
- La date de réservation.
- La séance choisie.
- Les places réservées.
- Le prix total.

Il peut également annuler une réservation.

![Mes réservations](./public/images/mesReservation.png)

<a id="page-introuvable"></a>
### 8.7 Page introuvable (404)

Cette page s'affiche lorsque l'utilisateur accède à une adresse qui n'existe pas dans l'application.

Elle permet d'informer l'utilisateur que la page demandée est introuvable et de retourner à la page d'accueil.

![Page introuvable](./public/page-introuvable.png)

<a id="gestion-detat-avec-redux"></a>
## 9. Gestion d'état avec Redux

Redux est utilisé pour centraliser les données partagées entre les différents composants de l'application.

Le projet utilise Redux traditionnel avec trois éléments principaux :

**1. actions.js**

Ce fichier contient les actions permettant de transmettre les informations au reducer.

Exemples :

- choisirFilm
- choisirDate
- choisirSeance
- choisirPlaces

**2. reducer.js**

Le reducer reçoit les actions et retourne un nouvel état selon l'action effectuée.

Il permet de mettre à jour les informations du film, de la date, de la séance et des places sélectionnées.

**3. store.js**

Le store contient l'état global de l'application et permet aux composants d'accéder aux données Redux.

<a id="stockage-des-donnees-avec-localstorage"></a>
## 10. Stockage des données avec LocalStorage

LocalStorage est utilisé pour conserver les réservations dans le navigateur.

Les données restent disponibles même après le rechargement de la page.

Cela permet de retrouver les réservations précédentes sans utiliser une base de données externe.

<a id="tests-et-resultats"></a>
## 11. Tests et résultats

Plusieurs tests ont été réalisés pour vérifier le fonctionnement de l'application :

| Fonctionnalité | Résultat |
|---|---|
| Affichage des films | Réussi |
| Ajout d'un film | Réussi |
| Modification d'un film | Réussi |
| Suppression d'un film | Réussi |
| Choix de la date | Réussi |
| Choix de la séance | Réussi |
| Sélection des places | Réussi |
| Confirmation de réservation | Réussi |
| Affichage des réservations | Réussi |
| Annulation d'une réservation | Réussi |
| Navigation entre les pages | Réussi |

Les tests effectués ont permis de vérifier le bon fonctionnement des principales fonctionnalités de CineBook.

<a id="conclusion-generale"></a>
## 12. Conclusion générale

La réalisation du projet CineBook nous a permis de mettre en pratique nos connaissances en développement Front-end avec React JS.

Nous avons appris à créer des composants réutilisables, gérer les états avec Redux, organiser la navigation avec React Router et sauvegarder les données avec LocalStorage.

Ce projet représente une expérience pratique importante dans notre apprentissage du développement web.

---

**Projet : CineBook**

**Technologies : React JS, Redux, React Router, JavaScript et CSS.**
