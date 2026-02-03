# 🎓 App-Édu : Professeur IA Interactif

Une application mobile éducative alimentée par l'intelligence artificielle qui offre un enseignement personnalisé et interactif.

## 📋 Description

App-Édu est une application React Native développée avec Expo qui met en relation les apprenants avec un professeur virtuel alimenté par l'IA. L'application permet aux utilisateurs de spécifier un sujet et un niveau d'étude, puis d'interagir avec un assistant pédagogique intelligent qui explique les concepts de manière simple et pose des questions pour renforcer l'apprentissage.

## ✨ Fonctionnalités

- **Interface intuitive** : Navigation simple entre l'écran d'accueil et la salle de cours
- **Professeur IA personnalisé** : Enseignement adapté au sujet et au niveau choisi
- **Chat interactif** : Conversation en temps réel avec l'assistant pédagogique
- **Support multiplateforme** : Fonctionne sur iOS, Android et Web
- **Thème adaptatif** : Mode sombre/clair automatique

## 🚀 Technologies Utilisées

- **Framework** : [Expo](https://expo.dev) (~54.0.33)
- **Langage** : [TypeScript](https://www.typescriptlang.org/) (~5.9.2)
- **Navigation** : [Expo Router](https://docs.expo.dev/router/introduction/) (~6.0.23)
- **UI** : [React Native](https://reactnative.dev/) (0.81.5)
- **IA** : [OpenRouter SDK](https://openrouter.ai/docs) (0.5.1)
- **Animations** : [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) (~4.1.1)

## 🛠️ Installation

### Prérequis

- [Node.js](https://nodejs.org/) (version 18 ou supérieure)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

### Étapes d'installation

1. **Cloner le repository**

   ```bash
   git clone <url-du-repository>
   cd app-edu
   ```

2. **Installer les dépendances**

   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**

   Créer un fichier `.env` à la racine du projet :

   ```env
   EXPO_PUBLIC_OPENROUTER_API_KEY="votre-clé-api-openrouter"
   ```

   > **⚠️ Sécurité** : Ne partagez jamais vos clés API. Le fichier `.env` est ignoré par Git.

4. **Démarrer l'application**
   ```bash
   npx expo start
   ```

## 📱 Utilisation

### Sur votre téléphone

1. **Scanner le QR code** affiché dans le terminal avec :
   - **iOS** : Appareil photo ou [Expo Go](https://expo.dev/go)
   - **Android** : [Expo Go](https://expo.dev/go)

### Sur le web

```bash
npm run web
```

### Sur émulateur

```bash
# Android
npm run android

# iOS (macOS uniquement)
npm run ios
```

## 🏗️ Structure du Projet

```
app-edu/
├── app/                    # Pages de l'application (routing Expo)
│   ├── _layout.tsx        # Layout principal
│   ├── index.tsx          # Écran d'accueil (saisie sujet/niveau)
│   └── course.tsx         # Écran de cours (chat IA)
├── assets/                # Images et ressources statiques
├── components/            # Composants réutilisables
├── constants/             # Constantes de l'application
├── hooks/                 # Hooks personnalisés
├── services/              # Services externes (API IA)
│   └── openai.js          # Service OpenRouter
├── .env                   # Variables d'environnement (ignoré par Git)
├── app.json               # Configuration Expo
└── package.json           # Dépendances et scripts
```

## 🔧 Scripts Disponibles

```bash
# Démarrer l'application
npm start

# Démarrer sur Android
npm run android

# Démarrer sur iOS
npm run ios

# Démarrer sur le web
npm run web

# Linting du code
npm run lint

# Réinitialiser le projet (déplace le code vers app-example)
npm run reset-project
```

## 🔐 Configuration API

L'application utilise [OpenRouter](https://openrouter.ai/) pour accéder à différents modèles d'IA :

1. **Créer un compte** sur [OpenRouter](https://openrouter.ai/)
2. **Ajouter des crédits** à votre compte
3. **Générer une clé API** dans les paramètres
4. **Ajouter la clé** dans votre fichier `.env`

### Modèles Supportés

- **GPT-4o Mini** : Modèle économique et performant
- Support d'autres modèles via OpenRouter

## 🎨 Personnalisation

### Thèmes

L'application supporte automatiquement les thèmes sombre et clair selon les préférences système.

### Styles

Les styles sont définis dans les fichiers `.tsx` avec StyleSheet de React Native. Les composants utilisent des thèmes adaptatifs.

## 🐛 Dépannage

### Problèmes Courants

1. **Erreur API 402** : Crédits insuffisants sur OpenRouter
   - Vérifiez votre solde sur [openrouter.ai/settings/credits](https://openrouter.ai/settings/credits)
   - Ajoutez des crédits ou utilisez un modèle moins coûteux

2. **Erreur de build** : Problème de dépendances

   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Variables d'environnement non chargées**
   - Redémarrez le serveur Expo après modification du `.env`
   - Vérifiez que les variables commencent par `EXPO_PUBLIC_`

### Logs et Debug

```bash
# Activer les logs détaillés
npx expo start --clear

# Ouvrir les outils de développement
npx expo start --dev-client
```
