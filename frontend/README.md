# StockUp-dashboard

This is the repository for the Stock Up Dashboard front-end application.

# Useful links

- [Github Repository](https://github.com/StockUp-tn-2026/stockup-frontend.git)

# Prerequisites

|                        | Summary                                                        |
| ---------------------- | -------------------------------------------------------------- |
| Node (version 22.15.0) | Node is the server running environment of JavaScript language. |

# Requirements

## Node.js

```
$ sudo apt-get update
$ curl -sL https://deb.nodesource.com/setup_12.x | sudo -E bash -
$ sudo apt install nodejs
$ node -v
v22.15.0
$ npm -v
10.9.2
```

## pnpm

```
$ curl -fsSL https://get.pnpm.io/install.sh | sh -
$ export PNPM_HOME="$HOME/.local/share/pnpm"
$ export PATH="$PNPM_HOME:$PATH"
$ sudo apt update
$ sudo apt install pnpm
$ pnpm --version
10.12.4

```
# Technologies

- Bundler: Vite
- UI application: library: React
- Typescript
- UI component framework: Shadcn UI
- Style: tailwindcss
- State management: Zustand
- Navigation: Tanstack Router
- API communication: REST Api
- Code formatting tools: ESlint and Prettier


## Getting Started 🚀

You can start by cloning this repository and using:

```sh
$ git clone https://github.com/StockUp-tn-2026/stockup-frontend.git
```

## Setup environments

To define which env you want to use we should using .env:

```sh
$ cp .env.example .env
```

Change your environment variables accordingly :

```sh
VITE_ENV=xxxxxxxxxxxxxx
VITE_SENTRY_DSN=xxxxxxxxxxxxxxxxxx
VITE_STOCKUP_API_BASE_URL=XXXXXXXXXXXXXXXXXXXXXXXXX
VITE_CRYPTO_JS_SECRET=XXXXXXXXXXXXXXXXXXXXXXXXX
VITE_CLOUDINARY_CLOUD_NAME=XXXXXXXXXXXXXXXXXXXXXXXXX
VITE_CLOUDINARY_UPLOAD_PRESET=XXXXXXXXXXXXXXXXXXXXXXXXX
VITE_CLOUDINARY_API_KEY=XXXXXXXXXXXXXXXXXXXXXXXXX
```

`VITE_*` values are injected by Vite at build time and are visible in the
browser bundle. Do not store private secrets in `VITE_*` variables. CI/CD must
provide the Cloudinary values as Docker build arguments for staging and
production builds.


# Commands

- Install dependencies: `pnpm i`
- Start locally: `pnpm run dev`

## Folder structure

This template follows a very simple project structure:

- `src`: This folder is the main container of all the code inside your application.
  - `assets`: Folder that contains all images, SVG icons etc. for your project. Pretty much anything that isn't code related will be stored in this folder .
  - `routes`: This folder consists of all routes of the application. It consists of private, protected, and all types of routes. Here we can even call our sub-route.
  - `i18n`: internalisations & files translations
  - `shared`: Folder to store shared components.
  - `configs`: global configurations, exported env variables etc.
  - `styles`: global styles
  - `features`: Folder that is a common organizational structure for grouping related components and logic that make up a specific feature or functionality if the application.
  - `main.ts`: Entry point of your application as per React standards.
  - `App.ts`: Is the main file in React which acts as a container for all other components
