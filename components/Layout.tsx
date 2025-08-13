
import React from 'react';
import FloatingElement from './FloatingElement';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-lavender to-blush-pink font-quicksand">
      <FloatingElement type="heart" count={15} />
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        {children}
      </main>
    </div>
  );
};

export default Layout;
