# Event Vendor Dashboard - React Application

A modern event management vendor dashboard built with React, TypeScript, and React Router.

## Features

- **React 18** with TypeScript for type safety
- **React Router v6** for client-side routing
- **Context API** for global state management
- **Chart.js** with react-chartjs-2 for data visualization
- **Modern React patterns** (Hooks, Functional Components)
- **Responsive design** with glassmorphism UI
- **Component-based architecture**

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Sidebar.tsx     # Navigation sidebar
│   └── TopNavbar.tsx   # Top navigation bar
├── contexts/           # Context API providers
│   └── DashboardContext.tsx  # Global state management
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Services.tsx    # Service management
│   ├── Bookings.tsx    # Booking management
│   └── ...             # Other pages
├── css/                # Stylesheets (copied from original)
├── App.tsx             # Main app component with routing
├── main.tsx            # Entry point
└── index.css           # Global styles

```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## React Features Implemented

### 1. **Context API for State Management**
- Global state management with `DashboardContext`
- Shared state for services, bookings, payments across components
- Persistent storage with localStorage

### 2. **React Router**
- Client-side routing without page refreshes
- Nested routes for related pages
- URL parameters for dynamic content

### 3. **React Hooks**
- `useState` for local component state
- `useEffect` for side effects and data fetching
- `useContext` for accessing global state
- Custom hooks for reusable logic

### 4. **Component Composition**
- Layout component wrapping all pages
- Sidebar and TopNavbar as separate components
- Page components for each route

### 5. **TypeScript Integration**
- Full type safety with TypeScript
- Interface definitions for data models
- Type-safe props and state

### 6. **Modern React Patterns**
- Functional components
- Hooks instead of class components
- Proper separation of concerns
- Reusable component architecture

## Key Pages

- **Dashboard** - Overview with charts and statistics
- **Services** - Manage your event services
- **Bookings** - View and manage booking requests
- **Calendar** - Event calendar view
- **Payments** - Payment and transaction history
- **Analytics** - Business analytics and insights

## State Management

The application uses React Context API for state management:

```typescript
const { services, bookings, payments } = useDashboard()
```

State is persisted in localStorage for demo purposes.

## Styling

All original CSS files are preserved in `src/css/`. The styling uses:
- CSS Variables for theming
- Glassmorphism design patterns
- Responsive layouts
- Font Awesome icons

## Development

- Development server with Hot Module Replacement (HMR)
- TypeScript for type checking
- ESLint for code quality
- Vite for fast build times

## Migration Notes

This React application was converted from the original vanilla HTML/JS application:
- All functionality preserved
- Same UI/UX experience
- Modern React patterns applied
- Better maintainability
- Component reusability improved

## License

This project is for demonstration purposes.
