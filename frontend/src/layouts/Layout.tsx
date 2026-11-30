import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Play } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import icon from '../assets/icon.png';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <Toaster
        position="top-center"
        toastOptions={{
          success: {
            style: {
              background: 'var(--primary)',
              color: 'var(--primary-foreground)',
            },
            iconTheme: {
              primary: 'var(--primary-foreground)',
              secondary: 'var(--primary)',
            },
          },
          error: {
            style: {
              background: 'var(--error)',
              color: 'var(--primary-foreground)',
            },
            iconTheme: {
              primary: 'var(--primary-foreground)',
              secondary: 'var(--error)',
            },
          },
        }}
      />

      {/* Header */}
      <header className="border-border bg-background/80 sticky top-0 z-40 border-b backdrop-blur-sm">
        <div className="bg-primary text-background border-border border-b">
          <div className="container mx-auto flex max-w-5xl items-center justify-center px-4 py-2">
            <a
              href="https://www.youtube.com/watch?v=q9ao-LVQBLE"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 text-center text-sm font-semibold underline underline-offset-2 transition-opacity hover:opacity-80 md:text-base"
            >
              <Play className="h-3.5 w-3.5 opacity-85 md:h-4 md:w-4" />
              <span>This project is currently offline. Watch the demo!</span>
            </a>
          </div>
        </div>
        <div className="container mx-auto max-w-5xl px-4 py-4">
          <div className="flex items-center justify-between">
            <RouterLink
              to="/"
              className="group flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <div className="inline-flex h-10 w-12 items-center justify-center">
                <img
                  src={icon}
                  alt="Bytesize logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span
                className={`text-lg font-bold transition-colors md:text-2xl ${
                  isHome
                    ? 'text-primary'
                    : 'text-foreground group-hover:text-primary'
                }`}
              >
                bytesize
              </span>
            </RouterLink>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-background/80 border-border border-t backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 md:py-8">
          <div className="text-muted-foreground text-center text-xs md:text-sm">
            <p>© {new Date().getFullYear()} Bytesize. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
