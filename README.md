# 🛒 Nova Store — Mon projet e-commerce

🌐 **Voir le site web :** [Visiter Nova Store](https://bloommethod.github.io/panier---novembre-2026/)

## 📌 Description

Nova Store est une petite boutique en ligne développée avec HTML, CSS, Sass et JavaScript.

Ce projet permet de visualiser des produits, de les ajouter au panier et de gérer les quantités de chaque produit.

Il a également été amélioré afin d'adopter une structure de code plus claire, organisée et facile à maintenir.

## 🚀 Fonctionnalités

- Affichage des produits disponibles.
- Ajout de produits au panier.
- Augmentation et diminution des quantités.
- Suppression individuelle des produits du panier.
- Suppression automatique d'un produit lorsque sa quantité atteint zéro.
- Possibilité de vider complètement le panier.
- Calcul automatique du prix total.
- Sauvegarde du panier grâce à LocalStorage.
- Récupération automatique du panier après le rechargement de la page.
- Interface responsive adaptée aux petits écrans.

## 🛠️ Technologies utilisées

- **HTML5** : structure de la page.
- **CSS3** : mise en forme et design.
- **Sass (SCSS)** : organisation et gestion des styles.
- **JavaScript (ES6+)** : logique et fonctionnalités interactives.
- **ES Modules** : séparation du JavaScript en plusieurs fichiers.
- **LocalStorage** : sauvegarde des données du panier.
- **npm** : gestion des dépendances et scripts Sass.
- **Git et GitHub** : gestion des versions et hébergement du projet.

## 🏗️ Organisation du code

### Structure du projet

```text
nova-store/
│
├── index.html
│
├── css/
│   ├── styles.css
│   ├── styles.css.map
│   └── styles-original.css
│
├── scss/
│   ├── abstracts/
│   │   ├── _variables.scss
│   │   └── _mixins.scss
│   │
│   ├── base/
│   │   └── _base.scss
│   │
│   ├── layout/
│   │   ├── _navigation.scss
│   │   ├── _header.scss
│   │   ├── _content.scss
│   │   ├── _footer.scss
│   │   └── _responsive.scss
│   │
│   └── styles.scss
│
├── JS/
│   ├── data.js
│   ├── cart.js
│   ├── storage.js
│   ├── ui.js
│   └── main.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Organisation du JavaScript

Le code JavaScript est réparti en plusieurs modules afin de séparer les responsabilités :

- **data.js** : contient les données des produits.
- **cart.js** : gère les opérations du panier et le calcul du total.
- **storage.js** : gère la sauvegarde et la récupération du panier avec LocalStorage.
- **ui.js** : gère l'affichage des produits et du panier.
- **main.js** : initialise l'application et coordonne les différents modules.

### Organisation du Sass

Les styles sont organisés en plusieurs fichiers SCSS :

- **abstracts/** : variables et mixins réutilisables.
- **base/** : styles généraux.
- **layout/** : styles des différentes parties de la page et règles responsive.
- **styles.scss** : fichier principal qui importe les différents fichiers SCSS.

La méthodologie **BEM (Block, Element, Modifier)** est utilisée pour organiser et nommer les classes CSS.

## 💻 Installation et lancement

### 1. Cloner le dépôt GitHub

```bash
git clone https://github.com/bloomMethod/panier---novembre-2026.git
```

### 2. Ouvrir le dossier du projet

Ouvrir le dossier dans Visual Studio Code.

### 3. Installer les dépendances

Dans le terminal, exécuter :

```bash
npm install
```

### 4. Lancer la compilation Sass

Exécuter :

```bash
npm run sass
```

Cette commande surveille les fichiers SCSS et génère automatiquement le fichier CSS lorsque les styles sont modifiés.

### 5. Visualiser le projet

Ouvrir `index.html` avec un serveur local, par exemple l'extension Live Server de Visual Studio Code.

## 🧪 Tests effectués

Les principales fonctionnalités ont été vérifiées manuellement :

- Ajout de produits et mise à jour du total.
- Modification des quantités.
- Suppression individuelle des produits.
- Suppression automatique lorsque la quantité atteint zéro.
- Vidage complet du panier.
- Conservation du panier après rechargement de la page.
- Vérification du fonctionnement sur GitHub Pages.

## 👨‍💻 Auteur

Projet réalisé dans le but de montrer une simulation d'un panier d'achat en ligne.
**Mise à jour du projet : 17-11-2026**
**Mise à jour du projet : 26-11-2026**

