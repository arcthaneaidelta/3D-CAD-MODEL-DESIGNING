import React from 'react';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';

interface PublicLayoutProps {
  children: React.ReactNode;
  transparentHeader?: boolean;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({
  children,
  transparentHeader = false
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-porcelain text-charcoal">
      <PublicHeader transparentOverHero={transparentHeader} />
      <main className={transparentHeader ? 'flex-1' : 'flex-1 pt-20'}>{children}</main>
      <PublicFooter />
    </div>
  );
};
