# Dev Container for Wine Maker Website

This directory contains the development container configuration for working with this Next.js website in GitHub Codespaces or VS Code with Docker.

## What's Included

- **Node.js 20**: LTS version for optimal Next.js 15 support
- **GitHub CLI**: Pre-installed for GitHub operations
- **VS Code Extensions**:
  - ESLint - Code linting
  - Prettier - Code formatting
  - Tailwind CSS IntelliSense - CSS class autocomplete
  - TypeScript tooling - Enhanced TypeScript support
  - MDX support - For potential documentation needs

## Features

- **Automatic Setup**: Runs `npm install` automatically when the container is created
- **Port Forwarding**: Port 3000 is automatically forwarded for the Next.js dev server
- **Format on Save**: Automatically formats code when you save files
- **TypeScript Integration**: Uses the workspace TypeScript version

## Getting Started

### GitHub Codespaces

1. Navigate to the repository on GitHub
2. Click the green "Code" button
3. Select "Codespaces" tab
4. Click "Create codespace on main" (or your branch)
5. Wait for the container to build and initialize
6. Run `npm run dev` to start the development server
7. Open the forwarded port 3000 in your browser

### VS Code with Docker

1. Install Docker Desktop
2. Install the "Dev Containers" extension in VS Code
3. Open the repository folder in VS Code
4. Click the green button in the bottom-left corner
5. Select "Reopen in Container"
6. Wait for the container to build
7. Run `npm run dev` to start development

## Development Workflow

Once the container is running:

```bash
# Start the development server with Turbopack
npm run dev

# Build for production
npm run build

# Start the production server
npm start
```

The development server will be available at http://localhost:3000
