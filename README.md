# testpermis

Application React + TypeScript + Vite pour la gestion de stages de permis.

## Déploiement sur GitHub Pages

Cette application est configurée pour être déployée automatiquement sur GitHub Pages.

### Configuration effectuée

1. ✅ Configuration de Vite avec le base path `/testpermis/`
2. ✅ Configuration de React Router avec le basename `/testpermis`
3. ✅ Workflow GitHub Actions pour le déploiement automatique
4. ✅ Fichier `.nojekyll` pour désactiver Jekyll
5. ✅ Fichier `404.html` pour gérer les routes React Router

### Étapes pour activer GitHub Pages

1. Allez dans les paramètres de votre repository GitHub (`Settings` > `Pages`)
2. Sous "Source", sélectionnez "GitHub Actions"
3. Le workflow se déclenchera automatiquement à chaque push sur la branche `main`
4. Votre site sera disponible à l'adresse : `https://pnyxxx.github.io/testpermis/`

### Développement local

```bash
npm install
npm run dev
```

### Build

```bash
npm run build
```

Le dossier `dist/` contiendra les fichiers à déployer.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
