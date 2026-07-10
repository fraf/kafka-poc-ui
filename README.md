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
