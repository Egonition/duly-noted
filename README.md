# Duly Noted

[![CI](https://github.com/Egonition/duly-noted/actions/workflows/test.yml/badge.svg)](https://github.com/Egonition/duly-noted/actions/workflows/test.yml)

Duly Noted is a responsive note-taking application that allows users to create, edit, organize, archive, and share notes through a simple and modern interface.

Originally developed as a college project in 2025, the application was modernized in 2026 to improve its architecture, maintainability, reliability, test coverage, and user experience.

## Screenshots

### Notes

![Notes page in light mode](docs/screenshots/notes-light.png)

### Note Editor

![Note editor](docs/screenshots/editor-light.png)

### Archived Notes

![Archived notes](docs/screenshots/archived-light.png)

### Dark Mode

![Notes page in dark mode](docs/screenshots/notes-dark.png)

## Features

- Create, edit, and delete notes.
- Archive notes for future reference.
- Markdown support for formatted note previews.
- Share individual notes or all active notes.
- Automatic creation and modification timestamps.
- Persistent note storage.
- Responsive desktop and mobile layouts.
- Automatic light and dark mode support.
- English and Spanish localization.
- Loading states, error messages, and retry functionality.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Ionic |
| Backend | Node.js, Apollo Server |
| API | GraphQL, Apollo Client |
| Storage | JSON file-based persistence |
| Routing | React Router |
| Localization | i18next |
| Build Tools | Vite |
| Testing | Vitest, React Testing Library, Node.js Test Runner, Cypress |
| Component Documentation | Storybook |
| Code Quality | ESLint, TypeScript |
| Continuous Integration | GitHub Actions |

## Project Architecture

The application uses a client-server architecture. The React frontend communicates with a Node.js backend through a GraphQL API.

The backend separates GraphQL resolvers, business logic, validation, and storage operations to improve maintainability and reliability.

```text
React / Ionic Frontend
         |
    Apollo Client
         |
     GraphQL API
         |
    Note Service
         |
   Note Repository
         |
    JSON Storage
```

### Project Structure

```text
duly-noted/
├── .github/workflows/   # Continuous integration
├── .storybook/          # Storybook configuration
├── cypress/             # End-to-end tests
├── docs/screenshots/    # Application screenshots
├── public/              # Public assets
├── server/
│   ├── errors/          # Backend error definitions
│   ├── graphql/         # GraphQL schema and resolvers
│   ├── services/        # Business logic
│   ├── storage/         # Persistence and validation
│   ├── tests/           # Backend tests
│   └── index.js         # Server entry point
├── src/
│   ├── components/      # Reusable UI components
│   ├── context/         # Application state
│   ├── graphql/         # GraphQL operations and cache
│   ├── hooks/           # Reusable application logic
│   ├── pages/           # Application pages
│   ├── routing/         # Route definitions
│   ├── stories/         # Storybook stories
│   ├── theme/           # Application styling
│   └── utils/           # Utility functions
├── .env.example
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Egonition/duly-noted.git
cd duly-noted
```

Install the project dependencies:

```bash
npm ci
```

### Environment Configuration

The application includes default configuration values, so creating an environment file is optional.

To customize the configuration, copy `.env.example` to `.env`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Linux or macOS:

```bash
cp .env.example .env
```

Available environment variables:

| Variable | Default | Description |
|---|---|---|
| `VITE_GRAPHQL_URL` | `http://localhost:3030` | GraphQL API endpoint |
| `SERVER_HOST` | `127.0.0.1` | Backend listening address |
| `SERVER_PORT` | `3030` | Backend listening port |

### Running the Application

Start the backend server:

```bash
npm run server
```

In a separate terminal, start the frontend development server:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

The GraphQL API is available at:

```text
http://localhost:3030
```

### Production Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The backend server must also be running for note management functionality to work.

## Testing and Code Quality

The project includes frontend unit and component tests, backend unit and integration tests, and end-to-end testing.

| Command | Description |
|---|---|
| `npm run typecheck` | Verify TypeScript types |
| `npm run lint` | Check code quality |
| `npx vitest run` | Run frontend tests |
| `npm run test:server` | Run backend tests |
| `npm run test.e2e` | Run Cypress end-to-end tests |
| `npm run build` | Verify the production build |

The frontend and backend development servers must be running before executing Cypress tests.

## Storybook

Storybook provides an isolated environment for developing, documenting, and reviewing reusable UI components.

Start Storybook:

```bash
npm run storybook
```

Open:

```text
http://localhost:6006
```

Create a static Storybook build:

```bash
npm run build-storybook
```

## Continuous Integration

GitHub Actions is configured to automatically verify the project when changes are pushed or pull requests are opened against the main branch.

The workflow includes:

- Dependency installation.
- TypeScript verification.
- ESLint verification.
- Frontend automated testing.
- Backend automated testing.
- Production build verification.
- Storybook build verification.

## Project History

### Original Development — 2025

Duly Noted was originally developed as part of the Mobile Device Development 2 course in the Web and Software Development program at Lakeshore College.

The original project focused on building a functional note-taking application using React, Ionic, and GraphQL.

### Modernization — 2026

The project was revisited and modernized as part of my professional development portfolio.

Major improvements included:

- Updated dependencies and development tooling.
- Refactored backend architecture.
- Improved data validation and storage reliability.
- Modernized the GraphQL schema.
- Strengthened TypeScript type safety.
- Improved frontend state management and routing.
- Expanded automated testing and component documentation.
- Improved loading states and error handling.
- Added configurable environment settings.
- Redesigned the user interface.
- Modernized the continuous integration workflow.

The original Git history was preserved to demonstrate the progression of the project.

## Current Limitations

- The application is designed for local, single-user use.
- Authentication and multi-user support are not implemented.
- Notes are stored in a JSON file rather than a database.
- Sharing functionality depends on browser support for the Web Share API.
- The backend should not be exposed publicly without additional security measures.

## Author

**Brandon Rehme**

Web and Software Development

- GitHub: [Egonition](https://github.com/Egonition)
- Portfolio: [egonition.com](https://egonition.com)