import { Outlet } from '@tanstack/react-router';

export default function GameLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Outlet />
      <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm py-4 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Survival Frontier. Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                window.location.hostname
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
