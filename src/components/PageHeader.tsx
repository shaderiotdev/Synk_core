import React from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  children,
}) => {
  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/40 via-background to-background" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] bg-gradient-to-br from-primary/10 via-secondary/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="relative container mx-auto px-6">
        <div className="max-w-3xl">
          <p className="dm-11 uppercase text-primary mb-5">
            {eyebrow}
          </p>
          <h1 className="tanker-h1 text-foreground mb-6">
            {title}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-[1.6] max-w-[62ch]">
            {description}
          </p>
          {children && <div className="mt-10">{children}</div>}
        </div>
      </div>
    </section>
  );
};
