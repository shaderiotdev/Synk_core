import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-6">
      <div className="text-center max-w-md">
        <h1 className="mb-4 text-7xl font-bold text-primary tracking-tight">404</h1>
        <h2 className="mb-2 text-2xl font-semibold text-foreground">Page not found</h2>
        <p className="mb-8 text-muted-foreground leading-relaxed">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};
