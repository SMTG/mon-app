# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Configuration de git

Je vérifie la procédure actuelle dans la documentation officielle de VS Code.

## 1. Prérequis

- Installer [Git](https://git-scm.com/downloads), car VS Code utilise la distribution officielle de Git, que GitHub Desktop ne remplace pas.
- Avoir un compte GitHub.
- Redémarrer VS Code, puis vérifier dans le terminal :
  git --version

## 2. Configurer son identité Git

git config --global user.name "SMTG"
git config --global user.email "serignemortallagueye@gmail.com"
git config --global init.defaultBranch main

## 4. Utiliser les dépôts

**Publier un projet local**

1. Ouvrir le dossier, puis la vue Contrôle de code source (`Ctrl+Shift+G`).
2. **Initialiser le dépôt**.
3. Ajouter un `.gitignore` (`node_modules/`, `venv/`, `.env`, `target/`...).
4. Indexer (`+`), saisir un message, **Commit**.
5. **Publier la branche**, puis choisir dépôt privé ou public.

**Cloner un dépôt existant** : `Ctrl+Shift+P` → `Git: Clone` → coller l'URL ou choisir **Cloner depuis GitHub**.

**Au quotidien** : modifier → indexer → commit → **Synchroniser les modifications** (pull puis push).
