### configuration

tsconfig.json

```
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "exclude": [
    "node_modules",
    "dist",
    "prisma"
  ]
}
```

### install lint

`npm install -D eslint @eslint/js @typescript-eslint/parser @typescript-eslint/eslint-plugin globals`
file `eslint.config.mjs`

```
import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import globals from 'globals';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';

export default [
  js.configs.recommended,
  // pretier
  prettierConfig,
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        sourceType: 'module',
        ecmaVersion: 'latest',
      },
      globals: {
        ...globals.node,
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      // pretier
      prettier: prettierPlugin,
    },
    rules: {
      'no-console': 'warn',
      '@typescript-eslint/no-unused-vars': 'error',
      // Go-style unused vars handling
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      // Prettier integration
      'prettier/prettier': 'warn',
    },
  },
];
```

### install prettier

`npm install -D prettier eslint-config-prettier eslint-plugin-prettier`
then create `.prettierrc` and put this script into it

```
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100
}
```

then on vscode extension find ` Prettier - Code formatter` and install it.
after the extension have been installed you need to create folder `.vscode/settings.json` and put this below code into settings.json.

```
{
  "editor.formatOnSave": true,

  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },

  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },

  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}
```

### install prisma

1. follow tutorial from this source: [Prisma Documentation](https://www.prisma.io/docs/getting-started/prisma-orm/quickstart/postgresql) to install prisma.
2. then create new folder inside prisma named schema it will to be `prisma/schema` and after you created the folder, move `schema.prisma` to the schema folder.
3. modify the `schema.prisma` to be:

```
generator client {
  provider = "prisma-client-js" // set to be prisma-client-js, because on default it prisma-client.
  // output   = "../generated/prisma" // one of most important things, disable this line.
}

datasource db {
  provider = "postgresql"
}
```

4. modify `prisma.config.ts` to be:

```
export default defineConfig({
  schema: 'prisma/schema/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env['DB_URL'],
  },
});
```

4. IMPORTANT - run `npx prisma generate --schema prisma/schema` to generate prisma client, on here you MUST use flag `--schema prisma/schema`.
5. create client configuration:

```
import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();
```

### config path for ts and express

install `npm install -D ts-node-dev tsconfig-paths`
on `package.json` must put this lines
{
"scripts": {
"dev": "ts-node-dev -r tsconfig-paths/register src/index.ts"
}
}

npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
npm install -D @typescript-eslint/parser @typescript-eslint/eslint-plugin
npm install -D prettier eslint-config-prettier eslint-plugin-prettier
npm run lint <- check eslint
npm run format <- formatter with prettier

install skyly
npm install kysely pg
npm install -D @types/pg

# FALSY Values

Comparison using `||`

- undefined
- null
- ""(empty string)
- 0
- false
- NaN

# NULLISH Values

Comparison using `??`

- undefined
- null
