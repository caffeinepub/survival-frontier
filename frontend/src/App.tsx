import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import GameLayout from './components/layout/GameLayout';
import LobbyPage from './pages/LobbyPage';
import GamePage from './pages/GamePage';

const rootRoute = createRootRoute({
  component: GameLayout,
});

const lobbyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LobbyPage,
});

const gameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/game/$serverId',
  component: GamePage,
});

const routeTree = rootRoute.addChildren([lobbyRoute, gameRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
