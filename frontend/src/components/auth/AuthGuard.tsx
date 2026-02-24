import { ReactNode } from 'react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Shield } from 'lucide-react';

export default function AuthGuard({ children }: { children: ReactNode }) {
  const { identity, login, loginStatus } = useInternetIdentity();

  if (!identity) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-accent/10">
        <div className="text-center space-y-6 max-w-md px-4">
          <div className="flex justify-center">
            <div className="p-4 bg-primary/10 rounded-full">
              <Shield className="h-16 w-16 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Authentication Required</h1>
            <p className="text-muted-foreground">Please log in to access Survival Frontier and join the game.</p>
          </div>
          <Button onClick={login} disabled={loginStatus === 'logging-in'} size="lg" className="w-full">
            {loginStatus === 'logging-in' ? 'Logging in...' : 'Login with Internet Identity'}
          </Button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
