# ZenQuote - Random Quote Generator

A sophisticated random quote generator with smooth animations, user submissions, and social sharing built with React, TypeScript, and Express.

## Features

- 🎯 **Random Quote Display** - Beautiful card-based quote display with smooth animations
- 📝 **User Submissions** - Submit your own inspirational quotes
- 🖼️ **Quote Gallery** - Browse recently added quotes in an elegant grid
- 🌙 **Dark/Light Theme** - Toggle between themes with smooth transitions
- ⚡ **Auto-Refresh Mode** - Quotes change automatically every 5 seconds
- 📋 **Copy to Clipboard** - One-click quote copying
- 🐦 **Twitter Sharing** - Share quotes directly to Twitter
- 🎨 **Beautiful Animations** - Framer Motion powered transitions and effects
- 📱 **Responsive Design** - Works perfectly on all devices

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Backend**: Express.js, TypeScript
- **UI Components**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: TanStack Query
- **Icons**: Lucide React
- **Storage**: In-memory storage (development)

## Local Development Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- VS Code (recommended)

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5000`

### VS Code Setup

1. **Install recommended extensions**:
   - ES7+ React/Redux/React-Native snippets
   - TypeScript Importer
   - Tailwind CSS IntelliSense
   - Auto Rename Tag
   - Prettier - Code formatter
   - ESLint

2. **VS Code settings** (create `.vscode/settings.json`):
   ```json
   {
     "typescript.preferences.importModuleSpecifier": "relative",
     "editor.formatOnSave": true,
     "editor.defaultFormatter": "esbenp.prettier-vscode",
     "tailwindCSS.includeLanguages": {
       "typescript": "html",
       "typescriptreact": "html"
     }
   }
   ```

3. **Open the project**:
   ```bash
   code .
   ```

### Project Structure

```
zenquote/
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utilities and API client
│   │   ├── pages/          # Page components
│   │   └── main.tsx        # App entry point
│   └── index.html
├── server/                 # Backend Express server
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Data storage layer
│   └── vite.ts           # Vite integration
├── shared/                # Shared types and schemas
│   └── schema.ts         # Database schemas and types
└── package.json          # Project dependencies
```

### Available Scripts

- `npm run dev` - Start development server (frontend + backend)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint TypeScript files

### Development Workflow

1. **Backend**: The Express server runs on port 5000 and serves the API endpoints
2. **Frontend**: Vite dev server proxies API requests to the backend
3. **Hot Reload**: Both frontend and backend support hot reloading
4. **TypeScript**: Full type safety across the entire stack

### API Endpoints

- `GET /api/quotes` - Get all quotes
- `GET /api/quotes/random` - Get a random quote
- `GET /api/quotes/recent?limit=6` - Get recent quotes
- `POST /api/quotes` - Submit a new quote
- `GET /api/quotes/:id` - Get quote by ID

### Customization

- **Themes**: Modify colors in `client/src/index.css`
- **Quotes**: Add default quotes in `shared/schema.ts`
- **Animations**: Customize in component files using Framer Motion
- **Styling**: Use Tailwind classes or add custom CSS

### Troubleshooting

1. **Port conflicts**: The app runs on port 5000. Change in `server/index.ts` if needed
2. **Dependencies**: Run `npm install` if you encounter missing modules
3. **TypeScript errors**: Check the Problems panel in VS Code
4. **Hot reload not working**: Restart the dev server with `npm run dev`

### Production Deployment

The app is designed to work seamlessly on Replit, but can be deployed to:
- Vercel (frontend) + Railway/Render (backend)
- Netlify (frontend) + Heroku (backend)
- Full-stack platforms like Railway or Render

For production, you'll want to:
1. Set up a PostgreSQL database
2. Update the storage layer to use Drizzle ORM
3. Add environment variables for database connection
4. Build and deploy both frontend and backend

## Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for your own applications!