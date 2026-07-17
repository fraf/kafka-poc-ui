# KafkaPocUi

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.0.5.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

---

## Initial Commit

Commandes appliquées :

```
nvm install latest
nvm use 26.4.0
nvm list
npm install -g @angular/cli@latest
ng version
ng new kafka-poc-ui --defaults --no-routing --prefix=kp --package-manager=npm
ng serve
```

## Next commit

Commandes appliquées :

```
npm uninstall karma karma-chrome-launcher karma-coverage karma-jasmine karma-jasmine-html-reporter jasmine-core
npm uninstall @types/jasmine
ng add @playwright/test
ng add @angular-eslint/schematics
npm install --save-dev eslint-config-prettier eslint-plugin-prettier
```

Des erreurs de ESLint avec angular 22 ont nécessité les commandes suivantes :

```
# Désinstallation propre
npm uninstall @angular-eslint/eslint-plugin @angular-eslint/eslint-plugin-template

#eslint.config.js à remplacer pour être conforme à Angular 22
npm install --save-dev @eslint/js typescript-eslint angular-eslint

#maj package.json
"scripts": {
  "lint": "eslint . --max-warnings 0"
}
```

Les commandes de routine en développement quotidien

```
#Lance Vitest (Unit tests)
ng test
#Lance Playwright (E2E tests).
ng e2e
#Lance ESLint (Qualité de code)
npm run lint
#Nettoie tout ton code selon tes règles Prettier
npx prettier --write .
```

Dans eslint.config.js, mettre à jour le prefix des selector de composants comme précisé à la création de l'app angular ; càd "kp" (cf. angular.json)

## Installation de PrimeNG
npm install primeng@latest @primeng/themes (ajouter --legacy-peer-deps pour ignorer les dependances et forcer l'install même si non aligné avec version angular)

## Lancement de l'interface Angular
ng serve --proxy-config proxy.conf.json (si proxy CORS présent côté front end au lieu de backend)

## Installation Cursor (Branche VSCode optimisé pour le développement par IA)


## Installation Mistral VIBE

1. Aller sur https://mistral.ai/fr/products/vibe/
2. Prendre la version gratuite, créer un compte. Configurer l'espace admin, notamment obtenir une API KEY.
3. Se rendre à l'URL du chat (devenu vibe) : https://chat.mistral.ai/chat
4. Suivre la documentation vibe pour l'installation : https://docs.mistral.ai/vibe/code/cli/install-setup
ou
1. Possibilité d'utilisé le plugin cline sous VSCode et de le brancher sur mistral AI (API KEY à préciser requise)

# Installation de Mistral Vibe CLI (<=> Claude Code avec console)
1. Télécharger mistral vide cli
  - Suivre la procédure d'install sous powershell : https://docs.mistral.ai/vibe/code/cli/install-setup
  ```powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"```
  puis
  ```uv tool install mistral-vibe```
2. Entrer son Api key et créer le fichier de conf dans rootProject/.vibe/config.toml pour configurer les serveurs MCP
3. Installer les skills . https://agentskills.io/specification
  - Créez le dossier où Vibe cherche les skills du projet
  ```mkdir -p .vibe/skills```
4. Installer les skills de base
  ```npx skills add vercel-labs/agent-skills -a mistral-vibe```
  Choisir, dans le cadre d'angular, uniquement 
  ```web-design-guidelines``` et ```writing-guidelines```

4. Installer les skills Angular
  ```npx skills add analogjs/angular-skills -a mistral-vibe```
  Choisir tous les skills

5. Vérification
  - Entrer la commande ```vibe``` et voir les skills, models et serveurs MCP chargé


NOTE : 
1. pour changer de model, entrer : 
  - ```/model mistral-large``` : Le cerveau le plus puissant. À utiliser quand vous avez un problème complexe, une architecture Angular à restructurer, ou une erreur de build persistante que vous ne comprenez pas. Il réfléchit plus longtemps mais est bien plus précis.
  - ```mistral-medium``` : C'est le parfait équilibre pour 90% de vos tâches : écrire des composants, générer des tests, comprendre votre maquette Figma. C'est votre "développeur de terrain".
  - ```mistral-small``` : Très rapide, idéal pour les petites tâches rapides comme : "Renomme ce fichier", "Ajoute ce commentaire", "Donne-moi le code de ce bouton".
2. entrer une nouvelle api key :
  - ```vibe --setup``` : relance une version init de vibe

Switcher de model permet d'économiser des tokens.



